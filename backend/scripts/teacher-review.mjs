// Disposable teacher UI review. Never connects to the application's DB_NAME.
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import {randomBytes} from 'node:crypto';
import {createDatabaseApp} from '../dist/database-app.js';
import {ensureSchoolSchema} from '../dist/school-schema.js';
import {ensureTeacherSchema} from '../dist/teacher-workspace.js';
import {ensureActivitySchema} from '../dist/activity-log.js';
import {canteenMenuSchema} from '../dist/canteen-menu.js';
import {canteenInfoSchema} from '../dist/canteen-info.js';
import {resetSchema} from '../dist/password-resets.js';
import {favouritesSchema} from '../dist/job-favourites.js';
const config={host:process.env.DB_HOST??'127.0.0.1',port:Number(process.env.DB_PORT??3307),user:process.env.DB_USER??'root',password:process.env.DB_PASSWORD};
const name='studenthub_teacher_review_'+randomBytes(6).toString('hex');
if(!/^studenthub_teacher_review_[a-f0-9]{12}$/.test(name))throw Error('Unsafe fixture schema name');
const root=await mysql.createConnection(config);let pool,server,closing=false;
async function close(){if(closing)return;closing=true;if(server){server.closeAllConnections();await new Promise(r=>server.close(r))}await pool?.end();try{await root.query('DROP DATABASE IF EXISTS `'+name+'`')}finally{await root.end();process.stdin.pause()}}
try{
 await root.query('CREATE DATABASE `'+name+'`');pool=mysql.createPool({...config,database:name,connectionLimit:5});
    for(const statement of [
      "CREATE TABLE users(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,login_id VARCHAR(50) UNIQUE,password_hash VARCHAR(255),role ENUM('admin','student','canteen_head'),is_active TINYINT DEFAULT 1)",
      'CREATE TABLE student_profiles(user_id INT UNSIGNED PRIMARY KEY,full_name VARCHAR(150),university VARCHAR(150),major VARCHAR(150),year_of_study INT,email VARCHAR(254),phone_number VARCHAR(30),address VARCHAR(500))',
      'CREATE TABLE semesters(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),academic_year INT,start_date DATE,end_date DATE)',
      'CREATE TABLE courses(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,course_code VARCHAR(50) UNIQUE,course_name VARCHAR(150),credits INT)',
      'CREATE TABLE course_offerings(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,course_id INT UNSIGNED,semester_id INT UNSIGNED,major VARCHAR(150),professor VARCHAR(150),section VARCHAR(10),UNIQUE KEY(course_id,semester_id,major,section),FOREIGN KEY(semester_id) REFERENCES semesters(id),FOREIGN KEY(course_id) REFERENCES courses(id))',
      'CREATE TABLE student_semesters(student_user_id INT UNSIGNED,semester_id INT UNSIGNED)',
      'CREATE TABLE class_schedules(id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,course_offering_id INT UNSIGNED,day_of_week INT,start_time TIME,end_time TIME,location VARCHAR(150))',
      'CREATE TABLE enrollments(student_user_id INT UNSIGNED,course_offering_id INT UNSIGNED,PRIMARY KEY(student_user_id,course_offering_id))',
      canteenMenuSchema,resetSchema,favouritesSchema,
    ])await pool.query(statement);

 await ensureSchoolSchema(pool);await ensureTeacherSchema(pool);await pool.query(canteenInfoSchema);
 const password=randomBytes(18).toString('base64url'),hash=await bcrypt.hash(password,4);
 for(const [id,login,role]of[[1,'review_admin','admin'],[2,'review_teacher','teacher'],[3,'review_teacher_b','teacher'],[4,'review_pupil_01','student'],[5,'review_pupil_02','student'],[6,'review_pupil_b','student']])await pool.execute('INSERT INTO users VALUES(?,?,?,?,1)',[id,login,hash,role]);
 await pool.query("INSERT INTO student_profiles(user_id,full_name,university) VALUES(4,'Aarav Example','Mahendra School'),(5,'Bina Example','Mahendra School'),(6,'Chandra Example','Mahendra School')");
 await pool.query("INSERT INTO school_profile VALUES(1,'Mahendra School','high')");
 await pool.query("INSERT INTO school_years VALUES(1,'2026–2027','2026-04-15','2027-04-14')");
 await pool.query("INSERT INTO semesters VALUES(1,'School term 2026–2027',2026,'2026-04-15','2027-04-14')");
 await pool.query("INSERT INTO school_terms VALUES(1,1)");
 await pool.query("INSERT INTO school_classes VALUES(1,1,'6','A',1),(2,1,'6','B',1)");
 await pool.query("INSERT INTO school_memberships(student_user_id,year_id,class_id,starts_on) VALUES(4,1,1,'2026-04-15'),(5,1,1,'2026-04-15'),(6,1,2,'2026-04-15')");
 await pool.query("INSERT INTO school_teachers(id,staff_code,name,is_active) VALUES(1,'REVIEW-T01','Asha Example',1),(2,'REVIEW-T02','Bikash Example',1)");
 await pool.query('INSERT INTO school_teacher_accounts VALUES(2,1),(3,2)');
 await pool.query("INSERT INTO courses VALUES(1,'MATH','Mathematics',1),(2,'ENG','English',1)");
 await pool.query("INSERT INTO course_offerings VALUES(1,1,1,NULL,'Asha Example','A'),(2,1,1,NULL,'Asha Example','B'),(3,2,1,NULL,'Bikash Example','B')");
 await pool.query('INSERT INTO school_class_offerings VALUES(1,1),(2,2),(2,3)');
 await pool.query('INSERT INTO school_offering_teachers VALUES(1,1),(2,1),(3,2)');
 for(const day of [7,1,2,3,4,5])for(const [off,start,end,room]of [[1,'10:00','11:00','Room 101'],[2,'11:00','12:00','Room 102'],[3,'10:00','11:00','Room 102']])await pool.execute('INSERT INTO class_schedules(course_offering_id,day_of_week,start_time,end_time,location) VALUES(?,?,?,?,?)',[off,day,start,end,room]);
 // Optional, explicitly fictional saved marks for monthly-register browser checks.
 if(process.env.TEACHER_REVIEW_ATTENDANCE==='1'){
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kathmandu',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  for(const [day,status]of [[1,'late'],[2,'late'],[3,'late'],[4,'absent']]){
   const date=today.slice(0,7)+'-'+String(day).padStart(2,'0');if(date>today)continue;
   await pool.execute('INSERT INTO school_attendance_sheets VALUES(1,?,1,2)',[date]);
   await pool.execute("INSERT INTO school_attendance(class_id,attendance_date,student_user_id,status,recorded_by) VALUES(1,?,4,?,2),(1,?,5,'present',2)",[date,status,date]);
  }
 }
 if(process.env.UI_REVIEW==='1'){
  await pool.execute("INSERT INTO users(login_id,password_hash,role,is_active) VALUES('review_canteen',?,'canteen_head',1)",[hash]);
  await pool.execute('UPDATE semesters SET name=? WHERE id=1',['School term 2026–2027 · First academic term']);
  await pool.query('INSERT INTO school_class_rooms(year_id,class_id,room_id) VALUES(1,1,101)');
  console.log('Fictional responsive-review login: review_canteen. Same temporary password below.');
 }
 await ensureActivitySchema(pool);
 process.env.SERVE_FRONTEND='true';process.env.NODE_ENV='test';delete process.env.FRONTEND_ORIGIN;
 server=createDatabaseApp(pool).listen(3019,'127.0.0.1');
 await new Promise((resolve,reject)=>{server.once('listening',resolve);server.once('error',reject)});
 if(process.env.PARENT_REVIEW==='1'){
  const base='http://127.0.0.1:3019/api';
  async function api(path,body,cookie){const response=await fetch(base+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-StudentHub':'1',...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify(body)}:{})});if(!response.ok)throw Error('Parent fixture failed at '+path+': '+response.status);return {data:await response.json(),cookie:response.headers.get('set-cookie')?.split(';')[0]}}
  const admin=(await api('/auth/login',{login_id:'review_admin',password})).cookie;
  const guardian={login_id:'Preview_parent',password:password+'-initial',full_name:'Fictional Guardian',email:'guardian@example.test',phone_number:'9800000001',student_id:4,relationship:'Mother',identity_verified:true};
  const created=await api('/admin/parents',guardian,admin);
  await api('/admin/parents/'+created.data.id+'/children',{student_id:5,relationship:'Mother',identity_verified:true},admin);
  const initial=(await api('/auth/login',{login_id:guardian.login_id,password:guardian.password})).cookie;
  await api('/parent/password',{current_password:guardian.password,new_password:password},initial);
  await api('/admin/parents',{...guardian,login_id:'Preview_parent_initial',password,full_name:'Fictional Initial Guardian'},admin);
  const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kathmandu',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  await api('/admin/notices',{title:'Fictional parent meeting',message:'Please review the timetable with your child before the school meeting.',starts_on:date,ends_on:'2027-04-14',published:true},admin);
  await pool.execute("INSERT INTO school_homework(class_id,offering_id,teacher_id,created_by,assigned_on,due_on,title,instructions) VALUES(1,1,1,2,?,?,'Fictional maths practice','Complete the sample questions and bring your notebook.')",[date,date]);
  await pool.execute("INSERT INTO canteen_menus(service_date,published,currency,items,version) VALUES(?,1,'NPR','[{\"id\":\"fixture-meal\",\"name\":\"School lunch\",\"price\":70,\"status\":\"available\"}]',1)",[date]);
  console.log('Fictional parent logins: Preview_parent (ready), Preview_parent_initial (password change required). Same temporary review password below.');
 }
 console.log('TEMPORARY FICTIONAL TEACHER REVIEW ONLY: http://127.0.0.1:3019/');
 console.log('Logins: review_admin, review_teacher, review_teacher_b, review_pupil_01');
 console.log('Temporary password (never publish): '+password);
 console.log('Enter stop to end and remove the disposable schema. No application data was copied.');
 process.stdin.setEncoding('utf8');process.stdin.on('data',s=>{if(s.trim()==='stop')void close()});
 for(const sig of ['SIGINT','SIGTERM'])process.on(sig,()=>void close());
}catch(e){await close();throw e}
