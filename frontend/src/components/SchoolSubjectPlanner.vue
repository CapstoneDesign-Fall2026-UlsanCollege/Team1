<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, reactive, ref, useId, watch } from 'vue'
import {plannerTeacherReason,subjectTeacherIds} from '../planner-teachers'
import { days } from '../schedules'
import {browserDragScroller} from '../drag-scroll'
const props = defineProps<{ state: any; classId: number; yearId: number; busy: boolean; error?: string; classLabel?: string; save: (path: string, method: string, value: object) => Promise<any> }>()
const cl = computed(() => props.state.classes.find((c: any) => c.id === props.classId))
const terms = computed(() => props.state.terms.filter((t: any) => t.year_id === props.yearId))
const termId = ref(0), search = ref(''), selected = ref<{ kind: string; id: number } | null>(null), feedback = ref('')
const weekend = ref(false), outsideHours = ref(false)
const catalogListOpen = ref(false), catalogListId = useId()
const catalogForm = reactive({ course_id: 0, course_code: '', course_name: '' }), teacherForm = reactive({ name: '', staff_code: '' })
const gradeLibrary = computed(() => props.state.catalog.filter((c:any)=>props.state.grade_subjects.some((g:any)=>g.year_id===props.yearId&&g.grade_label===cl.value?.grade_label&&g.course_id===c.id)))
const matchesSearch=(c:any)=>(c.course_name+' '+c.course_code).toLowerCase().includes(search.value.trim().toLowerCase())
const library = computed(() => gradeLibrary.value.filter(matchesSearch))
const catalogSuggestions = computed(() => props.state.catalog.filter((c:any)=>!gradeLibrary.value.some((g:any)=>g.id===c.id)&&matchesSearch(c)))
async function addExistingToGrade(c:any){if(props.busy)return;const result=await props.save('grade-subjects','POST',{year_id:props.yearId,grade_label:cl.value.grade_label,course_id:c.id});if(result)feedback.value=c.course_name+' is now in this grade’s library. Select its card to choose a teacher.'}

const assigned = computed(() => props.state.subjects.filter((s: any) => s.semester_id === termId.value && props.state.links.some((l: any) => l.class_id === props.classId && l.offering_id === s.id)))
const meetings = computed(() => props.state.meetings.filter((m: any) => assigned.value.some((s: any) => s.id === m.course_offering_id)))
const visibleDays = computed(() => weekend.value || meetings.value.some((m: any) => m.day_of_week === 6) ? [7, 1, 2, 3, 4, 5, 6] : [7, 1, 2, 3, 4, 5])
const minutes = (v: string) => Number(v.slice(0, 2)) * 60 + Number(v.slice(3, 5))
const hours = computed(() => { if (!outsideHours.value) return [10, 11, 12, 13, 14, 15]; const first = Math.min(10, ...meetings.value.map((m: any) => Math.floor(minutes(m.start_time) / 60))), last = Math.max(16, ...meetings.value.map((m: any) => Math.ceil(minutes(m.end_time) / 60))); return Array.from({ length: last - first }, (_, i) => first + i) })
const copyDialog=ref<HTMLDialogElement|null>(null),copySource=ref(7),copyTargets=ref<number[]>([1,2,3,4,5]),copyError=ref('')
const copyLessons=computed(()=>meetings.value.filter((m:any)=>m.day_of_week===copySource.value).sort((a:any,b:any)=>a.start_time.localeCompare(b.start_time)))
watch(copySource,day=>{copyTargets.value=[7,1,2,3,4,5].filter(d=>d!==day)})
async function openCopy(){copySource.value=meetings.value.some((m:any)=>m.day_of_week===7)?7:meetings.value[0]?.day_of_week??7;copyTargets.value=[7,1,2,3,4,5].filter(d=>d!==copySource.value);copyError.value='';await nextTick();copyDialog.value?.showModal()}
function closeCopy(){if(!props.busy)copyDialog.value?.close()}
async function copyRoutine(){if(props.busy||!copyTargets.value.length||!copyLessons.value.length)return;copyError.value='';try{const result=await props.save('schedules/copy-day','POST',{class_id:props.classId,semester_id:termId.value,source_day:copySource.value,target_days:copyTargets.value});if(result){feedback.value='';copyDialog.value?.close()}else copyError.value=props.error||'Unable to copy this routine. No lessons were copied.'}catch(e){copyError.value=e instanceof Error?e.message:'Unable to copy this routine.'}}
const outsideCount = computed(() => meetings.value.filter((m: any) => minutes(m.start_time) < 600 || minutes(m.end_time) > 960).length)
const teachers = computed(() => props.state.teachers.filter((t: any) => t.is_active))
const subject = (id: number) => assigned.value.find((s: any) => s.id === id)
const teacherFor = (id: number) => props.state.subject_teachers.find((t: any) => t.offering_id === id)?.teacher_id ?? 0
const time = (hour: number) => String(hour).padStart(2, '0') + ':00'
function inSlot(day: number, hour: number) { return meetings.value.filter((m: any) => m.day_of_week === day && minutes(m.start_time) < (hour + 1) * 60 && minutes(m.end_time) > hour * 60) }
function pick(kind: string, id: number) { selected.value = { kind, id }; feedback.value = kind === 'catalog' ? 'Drop into Class subjects to choose a teacher in the popup form.' : 'Choose a timetable slot to review the lesson in a popup form.' }
const root = ref<HTMLElement | null>(null), dragging = ref(false), pointerX = ref(0), pointerY = ref(0)
const dragScroller=browserDragScroller(()=>root.value)
let cleanupDrag: (() => void) | undefined, suppressClick = false
function nativeDrag(event:DragEvent,kind:string,id:number){if(props.busy){event.preventDefault();return}pick(kind,id);event.dataTransfer?.setData('application/x-studenthub',JSON.stringify({kind,id}));if(event.dataTransfer)event.dataTransfer.effectAllowed='move'}
function allowNativeDrop(event:DragEvent){event.preventDefault();if(event.dataTransfer)event.dataTransfer.dropEffect='move'}
function nativeDrop(event:DragEvent,day?:number,hour?:number){event.preventDefault();event.stopPropagation();cleanupDrag?.();if(props.busy || popup.value?.open)return;try{const value=JSON.parse(event.dataTransfer?.getData('application/x-studenthub')||'null');if(!value||!['catalog','subject','meeting'].includes(value.kind)||!Number.isSafeInteger(value.id))return;selected.value=value;if(day!==undefined && hour!==undefined)void place(day,hour);else void addSubject()}catch{feedback.value='Select a subject card and click the destination to open its form.'}}
function choose(kind: string, id: number) { if (suppressClick || props.busy) return; pick(kind,id); if(kind==='catalog')void addSubject();else if(kind==='subject')void place(7,10) }
function startPointer(event: PointerEvent, kind: string, id: number) {
  if (props.busy || event.button !== 0 || !event.isPrimary) return
  cleanupDrag?.()
  const startX = event.clientX, startY = event.clientY, source = event.currentTarget as HTMLElement
  const touch = event.pointerType !== 'mouse'
  let holdTimer: ReturnType<typeof setTimeout> | undefined
  pointerX.value = startX; pointerY.value = startY
  source.setPointerCapture(event.pointerId)
  function beginDrag() {
    dragging.value = true; pick(kind, id)
    dragScroller.start(() => ({ x: pointerX.value, y: pointerY.value }))
  }
  function blockClick() {
    suppressClick = true; window.setTimeout(() => { suppressClick = false }, 400)
  }
  if (touch) holdTimer = setTimeout(beginDrag, 350)
  function move(e: PointerEvent) {
    if (e.pointerId !== event.pointerId) return
    if (!dragging.value && Math.hypot(e.clientX - startX, e.clientY - startY) > (touch ? 12 : 6)) {
      // A swipe before the hold finishes is not a tap or a drag.
      if (touch) { blockClick(); cleanupDrag?.(); return }
      beginDrag()
    }
    pointerX.value = e.clientX; pointerY.value = e.clientY
    if (dragging.value) e.preventDefault()
  }
  function stop(e: PointerEvent) {
    if (e.pointerId !== event.pointerId) return
    const didDrag = dragging.value
    const destination = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-planner-target]')
    cleanupDrag?.()
    if (!didDrag || popup.value?.open) return
    blockClick()
    if (!destination || !root.value?.contains(destination)) { feedback.value = 'Drop onto Class subjects or a timetable slot.'; return }
    if (destination.dataset.plannerTarget === 'class') void addSubject()
    else void place(Number(destination.dataset.day), Number(destination.dataset.hour))
  }
  function cancel() { if (dragging.value) blockClick(); cleanupDrag?.() }
  function keyCancel(e:KeyboardEvent){if(e.key==='Escape'){cleanupDrag?.();selected.value=null;feedback.value='Drag cancelled.'}}
  cleanupDrag = () => { clearTimeout(holdTimer); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', stop); window.removeEventListener('pointercancel', cancel);window.removeEventListener('blur',cancel);window.removeEventListener('keydown',keyCancel);source.removeEventListener('lostpointercapture',cancel);dragScroller.stop(); dragging.value = false; if (source.hasPointerCapture(event.pointerId)) source.releasePointerCapture(event.pointerId); cleanupDrag = undefined }
  window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', stop); window.addEventListener('pointercancel', cancel);window.addEventListener('blur',cancel);window.addEventListener('keydown',keyCancel);source.addEventListener('lostpointercapture',cancel)
}
onBeforeUnmount(() => {cleanupDrag?.();dragScroller.stop()})
const pendingSlot = ref<{day:number;hour:number}|null>(null)
const popup = ref<HTMLDialogElement | null>(null), popupMode = ref(''), popupError = ref('')
const draft = reactive({ course_id:0, offering_id:0, meeting_id:0, teacher_id:0, day_of_week:7, start_time:'10:00', end_time:'11:00', location:'' })
const popupCourseId=computed(()=>popupMode.value==='subject'?draft.course_id:subject(draft.offering_id)?.course_id??0)
const teacherSlots=computed(()=>pendingSlot.value?[{day_of_week:pendingSlot.value.day,start_time:time(pendingSlot.value.hour),end_time:time(pendingSlot.value.hour+1)}]:props.state.meetings.filter((m:any)=>popupMode.value==='teacher'&&m.course_offering_id===draft.offering_id))
const teacherChoices=computed(()=>{const ids=subjectTeacherIds(popupCourseId.value,props.state);return teachers.value.filter((t:any)=>ids.has(t.id)).map((t:any)=>({...t,status:plannerTeacherReason(t.id,termId.value,teacherSlots.value,props.state,popupMode.value==='teacher'?draft.offering_id:0)}))})
const selectedTeacherStatus=computed(()=>teacherChoices.value.find((t:any)=>t.id===draft.teacher_id)?.status??'')
const popupSubject = computed(() => popupMode.value === 'subject' ? props.state.catalog.find((c:any)=>c.id===draft.course_id)?.course_name : subject(draft.offering_id)?.course_name)
function closePopup() { if (!props.busy) { popup.value?.close(); popupMode.value=''; popupError.value='';pendingSlot.value=null } }
async function showPopup(mode:string) { popupMode.value=mode;popupError.value='';await nextTick();if(popup.value && !popup.value.open)popup.value.showModal() }
async function addSubject() {
  if (props.busy) return
  if (selected.value?.kind !== 'catalog') { feedback.value='Select a subject from the grade library first.';return }
  if (!termId.value) { feedback.value='Choose a school term first.';return }
  if (!library.value.some((c:any)=>c.id===selected.value!.id)) return
  Object.assign(draft,{course_id:selected.value.id,teacher_id:0});await showPopup('subject')
}
async function place(day:number,hour:number) {
  if(hour===13){feedback.value='1-2 PM is tiffin break. Choose another period.';return}
  if(props.busy || !selected.value)return
  if(selected.value.kind==='catalog'){pendingSlot.value={day,hour};await addSubject();return}
  const old=selected.value.kind==='meeting'?meetings.value.find((m:any)=>m.id===selected.value!.id):null
  const offeringId=old?.course_offering_id??selected.value.id
  if(!subject(offeringId)||(selected.value.kind==='meeting' && !old))return
  const duration=old?minutes(old.end_time)-minutes(old.start_time):60,end=hour*60+duration
  if(end>=1440){feedback.value='This lesson would extend beyond the end of the day.';return}
  Object.assign(draft,{offering_id:offeringId,meeting_id:old?.id??0,day_of_week:day,start_time:time(hour),end_time:String(Math.floor(end/60)).padStart(2,'0')+':'+String(end%60).padStart(2,'0'),location:old?.location??''})
  await showPopup('lesson')
}
async function editLesson(m:any){if(props.busy||suppressClick)return;Object.assign(draft,{offering_id:m.course_offering_id,meeting_id:m.id,day_of_week:m.day_of_week,start_time:m.start_time.slice(0,5),end_time:m.end_time.slice(0,5),location:m.location??''});await showPopup('lesson')}
async function openTeacher(id:number){if(props.busy)return;Object.assign(draft,{offering_id:id,teacher_id:teacherFor(id)});await showPopup('teacher')}
async function confirmPopup(){
  if(props.busy)return
  if((popupMode.value==='subject'||popupMode.value==='teacher')&&(!teacherChoices.value.some((t:any)=>t.id===draft.teacher_id)||selectedTeacherStatus.value.startsWith('Unavailable'))){popupError.value='Choose an available teacher linked to this subject.';return}
  popupError.value='';let result
  try{
    if(popupMode.value==='subject')result=await props.save('subjects','POST',{class_id:props.classId,course_id:draft.course_id,semester_id:termId.value,teacher_id:draft.teacher_id})
    else if(popupMode.value==='teacher')result=await props.save('subjects/'+draft.offering_id+'/teacher','PUT',{teacher_id:draft.teacher_id})
    else result=await props.save(draft.day_of_week===0?'schedules/routine':'schedules'+(draft.meeting_id?'/'+draft.meeting_id:''),draft.day_of_week===0?'POST':draft.meeting_id?'PUT':'POST',{course_offering_id:draft.offering_id,day_of_week:draft.day_of_week,start_time:draft.start_time,end_time:draft.end_time,location:draft.location,...(draft.day_of_week===0&&draft.meeting_id?{meeting_id:draft.meeting_id}:{})})
    if(result){const slot=popupMode.value==='subject'?pendingSlot.value:null;selected.value=null;feedback.value=popupMode.value==='lesson'?'Timetable saved.':popupMode.value==='teacher'?'Teacher assignment saved.':'Subject added. Tap its name or drag it into the timetable.';closePopup();if(slot && result.id){selected.value={kind:'subject',id:result.id};await place(slot.day,slot.hour)}}
    else popupError.value=props.error || 'Unable to save. Review the form and try again.'
  }catch(e){popupError.value=e instanceof Error?e.message:'Unable to save.'}
}
async function removeMeeting(id: number) { if (window.confirm('Remove this meeting from the timetable?')) await props.save('schedules/' + id, 'DELETE', {}) }
async function removeSubject(id: number) { if (window.confirm('Unlink this subject from the class? Original records remain saved.')) await props.save('classes/' + props.classId + '/subjects/' + id, 'DELETE', {}) }
async function addCatalog() { if (await props.save('grade-subjects', 'POST', { year_id: props.yearId, grade_label: cl.value.grade_label, ...(catalogForm.course_id ? { course_id: catalogForm.course_id } : { course_code: catalogForm.course_code, course_name: catalogForm.course_name }) })) Object.assign(catalogForm, { course_id: 0, course_code: '', course_name: '' }) }
async function addTeacher() { if (await props.save('teachers', 'POST', teacherForm)) Object.assign(teacherForm, { name: '', staff_code: '' }) }
watch(() => [props.classId, props.yearId], () => { cleanupDrag?.();selected.value = null; feedback.value = ''; search.value=''; catalogListOpen.value=false; termId.value = terms.value[0]?.id ?? 0 }, { immediate: true })
watch(() => props.state, () => { if (!terms.value.some((t: any) => t.id === termId.value)) termId.value = terms.value[0]?.id ?? 0;  })
watch(termId, () => { cleanupDrag?.();selected.value = null })
watch(()=>props.busy,value=>{if(value)cleanupDrag?.()})
</script>
<template>
<section ref="root" class="planner" :class="{ dragging }" :aria-busy="busy"><div v-if="dragging" class="drag-ghost" :style="{ left: pointerX + 14 + 'px', top: pointerY + 14 + 'px' }">Place selected subject</div>
  <div class="planner-top"><div><h3>Plan this class’s week</h3><p class="class-identity">{{classLabel || 'Grade '+cl?.grade_label+' · Class '+cl?.name}}</p><p>1. Tap a library subject · 2. Choose a teacher · 3. Save</p></div><label>School term<select v-model="termId" :disabled="busy"><option :value="0">Choose a term</option><option v-for="t in terms" :key="t.id" :value="t.id">{{ t.name }}</option></select></label></div>
  <p v-if="!terms.length" class="notice">Create or link a term in Years and classes first.</p>
  <p role="status" class="notice">{{ feedback || 'Tap a subject name to open its form. Hold its name briefly, then drag to assign or move it. Scroll using the space around the cards; hold near an edge while dragging to scroll. Nepal time (NPT).' }}</p>
  <div class="workspace">
    <aside class="library"><h4>Grade {{ cl?.grade_label }} subject library <span>{{ gradeLibrary.length }}</span></h4>
      <label>Find a subject<input v-model="search" type="search" placeholder="Subject name or code"></label>

      <p class="hint">{{library.length}} of {{gradeLibrary.length}} grade subjects shown.<button v-if="search" type="button" class="text-button" :disabled="busy" @click="search=''">Clear search</button></p>
      <div class="library-list"><div v-for="c in library" :key="c.id" class="library-entry"><button type="button" class="subject-card" :class="{ picked: selected?.kind === 'catalog' && selected.id === c.id }" draggable="false" :disabled="busy" @dragstart="nativeDrag($event, 'catalog', c.id)" @contextmenu.prevent @pointerdown="startPointer($event, 'catalog', c.id)" @click="choose('catalog', c.id)"><strong>{{ c.course_name }}</strong><small>{{ c.course_code }} · Tap to add →</small></button></div><p v-if="!library.length" class="hint">{{gradeLibrary.length?'No grade subjects match your search.':'No subjects are linked to Grade '+cl?.grade_label+' for this academic year yet.'}}</p></div>
      <button type="button" :disabled="busy || selected?.kind !== 'catalog' || !termId" @click="addSubject()">Add selected to class →</button>
      <section v-if="catalogSuggestions.length" class="catalog-suggestions" :class="{expanded:catalogListOpen}"><div class="catalog-heading"><h4>Other school subjects</h4><button type="button" class="catalog-toggle" :aria-expanded="catalogListOpen" :aria-controls="catalogListId" @click="catalogListOpen=!catalogListOpen">{{catalogListOpen?'Hide list':'Show list'}} <span>({{catalogSuggestions.length}})</span></button></div><div :id="catalogListId" class="catalog-content"><p class="hint">Add an existing subject to Grade {{cl?.grade_label}}. Then select its card above to assign a teacher.</p><div class="library-list"><article v-for="c in catalogSuggestions" :key="c.id"><strong>{{c.course_name}}</strong><small>{{c.course_code}}</small><button type="button" :disabled="busy" :aria-label="'Add '+c.course_name+' to Grade '+cl?.grade_label" @click="addExistingToGrade(c)">Add to Grade {{cl?.grade_label}}</button></article></div></div></section>
      <p v-else-if="!library.length" class="hint">{{search?'No other school subjects match this search. Clear it or create a subject below.':'The school catalogue is empty. Create a subject below.'}}</p>
      <details><summary>Manage subject library</summary><form @submit.prevent="addCatalog"><fieldset :disabled="busy"><label>Use existing subject<select v-model="catalogForm.course_id"><option :value="0">Create a new subject</option><option v-for="c in state.catalog" :key="c.id" :value="c.id">{{ c.course_name }} · {{ c.course_code }}</option></select></label><template v-if="!catalogForm.course_id"><label>Subject code<input v-model="catalogForm.course_code" required maxlength="50"></label><label>Subject name<input v-model="catalogForm.course_name" required maxlength="150"></label></template><button>Save to grade library</button></fieldset></form></details>
      <details><summary>Add a teacher</summary><form @submit.prevent="addTeacher"><fieldset :disabled="busy"><label>Staff code<input v-model="teacherForm.staff_code" required maxlength="40"></label><label>Teacher name<input v-model="teacherForm.name" required maxlength="150"></label><button>Save teacher</button></fieldset></form></details>
    </aside>
    <div class="planning-area">
      <section class="class-tray" data-planner-target="class" @dragover="allowNativeDrop" @drop="nativeDrop($event)"><div class="tray-heading"><h4>Class subjects <span>{{ assigned.length }}</span></h4><span>Drop library subjects here</span></div><p v-if="!assigned.length">Add a subject from the library to get started.</p><div class="class-cards"><article v-for="s in assigned" :key="s.id" class="assigned-card"><button type="button" class="subject-card" :class="{ picked: selected?.kind === 'subject' && selected.id === s.id }" aria-haspopup="dialog" :aria-label="'Schedule '+s.course_name" draggable="false" :disabled="busy" @dragstart="nativeDrag($event, 'subject', s.id)" @contextmenu.prevent @pointerdown="startPointer($event, 'subject', s.id)" @click="choose('subject', s.id)"><strong>{{ s.course_name }}</strong></button><p class="teacher-label">{{ s.professor || 'Teacher not assigned' }}</p><div class="subject-actions"><button type="button" class="text-button" :disabled="busy" @click="openTeacher(s.id)">Change teacher</button><button type="button" class="text-button" :disabled="busy" @click="removeSubject(s.id)">Unlink</button></div></article></div></section>
      <div class="week-heading"><h4>Weekly timetable</h4><div class="week-actions"><button type="button" class="copy-routine" :disabled="busy||!meetings.length||!termId" @click="openCopy">Copy routine</button><label class="weekends"><input v-model="weekend" type="checkbox">Include Saturday</label></div></div>
      <p class="hint">10:00 AM–4:00 PM · Tap a class subject to choose its day and time, or drag it onto a + slot. Tap a saved lesson to edit it.</p>
      <p v-if="outsideCount" class="hint">{{ outsideCount }} saved lesson(s) extend outside 10:00 AM–4:00 PM. <button type="button" class="text-button" @click="outsideHours = !outsideHours">{{ outsideHours ? 'Return to 10 AM–4 PM' : 'Show outside hours' }}</button></p>
      <div class="grid-scroll" tabindex="0" aria-label="Weekly timetable, scroll horizontally on small screens"><table><thead><tr><th scope="col">Time</th><th v-for="day in visibleDays" :key="day" scope="col">{{ days[day - 1] }}</th></tr></thead><tbody><tr v-for="hour in hours" :key="hour"><th scope="row">{{ time(hour) }}<small>{{ time(hour + 1) }}</small></th><td v-for="day in visibleDays" :key="day" :data-planner-target="hour===13?undefined:'slot'" :data-day="day" :data-hour="hour" @dragover="allowNativeDrop" @drop="nativeDrop($event,day,hour)"><span v-if="hour===13" class="tiffin-label">Tiffin break</span><article v-for="m in inSlot(day, hour)" :key="m.id" class="lesson"><button type="button" draggable="false" :disabled="busy" @dragstart="nativeDrag($event, 'meeting', m.id)" :class="{ picked: selected?.kind === 'meeting' && selected.id === m.id }" @contextmenu.prevent @pointerdown.stop="startPointer($event, 'meeting', m.id)" @click="editLesson(m)"><strong>{{ subject(m.course_offering_id)?.course_name }}</strong><small>{{ m.start_time.slice(0, 5) }}–{{ m.end_time.slice(0, 5) }}</small><small>{{ subject(m.course_offering_id)?.professor || 'Teacher unassigned' }}</small></button><button type="button" class="text-button" :disabled="busy" :aria-label="'Remove ' + subject(m.course_offering_id)?.course_name + ' on ' + days[day - 1]" @click="removeMeeting(m.id)">Remove</button></article><button v-if="hour!==13 && !inSlot(day, hour).length" type="button" class="slot" :disabled="busy || !selected" :aria-label="'Place selected subject on ' + days[day - 1] + ' at ' + time(hour)" @click="place(day, hour)">+</button></td></tr></tbody></table></div>
    </div>
  </div>
  <dialog ref="copyDialog" aria-labelledby="copy-routine-title" @cancel.prevent="closeCopy"><div class="popup-heading"><div><p class="hint">{{classLabel}} · {{terms.find((t:any)=>t.id===termId)?.name}}</p><h3 id="copy-routine-title">Copy routine</h3></div><button type="button" class="text-button" :disabled="busy" @click="closeCopy">Close</button></div><p class="hint">Copy one saved day’s lessons within this class and term. Existing lessons stay saved; identical copies are skipped. A conflict on any destination stops the entire copy.</p><p v-if="copyError" class="popup-error" role="alert">{{copyError}}</p><form @submit.prevent="copyRoutine"><fieldset :disabled="busy"><label>Copy from<select v-model="copySource"><option v-for="d in [7,1,2,3,4,5,6]" :key="d" :value="d">{{days[d-1]}}</option></select></label><p v-if="!copyLessons.length" class="hint">No saved lessons on this source day. Choose another day.</p><ul class="copy-preview"><li v-for="m in copyLessons" :key="m.id">{{m.start_time.slice(0,5)}}–{{m.end_time.slice(0,5)}} · {{subject(m.course_offering_id)?.course_name}}</li></ul><p>Copy to</p><div class="copy-days" role="group" aria-label="Copy to"><label v-for="d in [7,1,2,3,4,5,6]" :key="d"><input v-model="copyTargets" type="checkbox" :value="d" :disabled="copySource===d">{{days[d-1]}}<small v-if="copySource===d">Source</small></label></div><p class="hint">{{copyLessons.length}} source lesson(s) · {{copyTargets.length}} destination day(s). Saturday is included only if selected. Room bookings are not copied.</p><div class="popup-actions"><button :disabled="!copyLessons.length||!copyTargets.length">{{busy?'Copying…':'Copy selected routine'}}</button><button type="button" class="text-button" @click="closeCopy">Cancel</button></div></fieldset></form></dialog>
  <dialog ref="popup" aria-labelledby="subject-popup-title" @cancel.prevent="closePopup">
    <div class="popup-heading"><div><p class="hint">{{classLabel || 'Grade '+cl?.grade_label+' · Class '+cl?.name}} · {{terms.find((t:any)=>t.id===termId)?.name}}</p><h3 id="subject-popup-title">{{popupMode==='subject'?'Add class subject':popupMode==='teacher'?'Assign subject teacher':draft.meeting_id?'Edit lesson':'Add lesson'}}</h3></div><button type="button" class="text-button" :disabled="busy" aria-label="Close planner form" @click="closePopup">Close</button></div>
    <p class="popup-subject">{{popupSubject}}</p><p v-if="pendingSlot" class="hint">Step 1: confirm this subject and teacher. Next, review the lesson for {{days[pendingSlot.day-1]}} at {{time(pendingSlot.hour)}}. Each step saves only after confirmation.</p>
    <p v-if="popupError" class="popup-error" role="alert">{{popupError}}</p>
    <form @submit.prevent="confirmPopup"><fieldset :disabled="busy">
      <template v-if="popupMode==='subject' || popupMode==='teacher'"><label>Subject teacher<select v-model="draft.teacher_id" required><option :value="0" disabled>Choose a teacher</option><option v-for="t in teacherChoices" :key="t.id" :value="t.id" :disabled="t.status.startsWith('Unavailable')">{{t.name}} · {{t.staff_code}} — {{t.status}}</option></select></label><p v-if="!teacherChoices.length" class="hint">No active teachers are linked to this subject. Create or update a teacher’s teaching subject in Accounts → Teacher list.</p><p v-else class="hint">{{selectedTeacherStatus || (teacherSlots.length?'Availability is checked across this term. Unavailable teachers cannot be selected.':'Choose a timetable slot to check teacher availability.')}}</p><p v-if="popupMode==='teacher'" class="hint">This changes the teacher for all lessons of this subject offering, including its Sunday homeroom responsibility.</p></template>
      <template v-else><p class="hint">Teacher: {{subject(draft.offering_id)?.professor || 'Not assigned'}} · Nepal time (NPT)</p><div class="popup-fields"><label>Day<select v-model="draft.day_of_week"><option :value="0" :disabled="!!draft.meeting_id && meetings.find((m:any)=>m.id===draft.meeting_id)?.day_of_week===6">Sunday–Friday (same time daily)</option><option v-for="day in [7,1,2,3,4,5,6]" :key="day" :value="day">{{days[day-1]}}</option></select></label><label>Start time<input v-model="draft.start_time" type="time" required></label><label>End time<input v-model="draft.end_time" type="time" required></label></div><p v-if="draft.day_of_week===0" class="hint">Applies to Sunday through Friday at the same time. Updates matching lessons from this routine and adds missing days. Other lessons and Saturday stay unchanged. A conflict on any day prevents the whole save.</p><label>Location note (optional)<input v-model="draft.location" maxlength="150" placeholder="For example, usual classroom"></label><p class="hint">Repeats weekly in this subject’s term. Shared offerings update every linked class. Shared-room bookings are managed separately in Rooms.</p></template>
      <div class="popup-actions"><button :disabled="(popupMode==='subject'||popupMode==='teacher') && (!draft.teacher_id || selectedTeacherStatus.startsWith('Unavailable') || !teacherChoices.some((t:any)=>t.id===draft.teacher_id))">{{busy?'Saving…':popupMode==='subject'?'Confirm subject':popupMode==='teacher'?'Save teacher':draft.day_of_week===0?'Save Sunday–Friday':'Save lesson'}}</button><button type="button" class="text-button" @click="closePopup">Cancel</button></div>
    </fieldset></form>
  </dialog>

</section>
</template>
<style scoped>
.library-entry,.assigned-card,.lesson{position:relative}@media(pointer:coarse),(max-width:700px){.grid-scroll{-webkit-overflow-scrolling:touch}.slot{min-height:44px}}

.week-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.week-actions .weekends{margin:0}.week-actions .copy-routine{min-height:34px;height:34px;padding:6px 11px;font-size:12px;font-weight:600;line-height:20px;border:1px solid #cbdcd0;background:var(--ui-soft);color:var(--ui-accent)}.week-actions .weekends{font-size:12px;font-weight:500;line-height:20px}.week-actions .weekends input{width:16px;height:16px;padding:0;min-height:0;accent-color:var(--ui-accent)}.copy-days{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.copy-days label{display:flex;align-items:center;gap:8px;margin:0;padding:10px;border:1px solid var(--ui-rule);border-radius:8px}.copy-days input{width:18px;height:18px;margin:0}.copy-days small{font-weight:400;color:#687a74}.copy-preview{max-height:180px;overflow:auto;padding-left:20px;font-size:13px;line-height:1.8}

.catalog-suggestions{border-top:1px solid var(--ui-rule);padding-top:14px;margin-top:14px}.catalog-suggestions article{border:1px solid var(--ui-rule);border-radius:9px;padding:10px;background:#f7faf8}.catalog-suggestions strong,.catalog-suggestions small{display:block}.catalog-suggestions small{color:#65796e;font-size:11px;margin:4px 0}.catalog-suggestions button{width:100%;padding:8px 10px;font-size:12px;margin:6px 0 0;min-height:40px}

.catalog-heading{display:flex;align-items:center;justify-content:space-between;gap:8px}.catalog-heading h4{margin:0}.catalog-suggestions .catalog-toggle{display:none;width:auto;margin:0;flex-shrink:0;background:#e8f0eb;color:#345e49;border:1px solid #cbdcd0;font-size:12px;min-height:44px;padding:8px 10px}
@media(max-width:650px) and (orientation:portrait){.catalog-suggestions .catalog-toggle{display:block}.catalog-heading h4{font-size:14px}.catalog-suggestions:not(.expanded) .catalog-content{display:none}}

.class-cards{grid-auto-rows:1fr}.assigned-card{display:flex;flex-direction:column}.assigned-card>.subject-card{min-height:44px;flex:none;padding:8px 10px}.assigned-card>.subject-card strong{font-size:14px;line-height:1.35;overflow-wrap:anywhere}.assigned-card>.teacher-label{min-height:0;margin:6px 2px;font-size:12px;line-height:1.4}.subject-actions{display:flex;justify-content:space-between;gap:2px;flex-wrap:wrap;margin-top:0}.subject-actions .text-button{min-height:32px}

.planner{color:#233c35}.class-identity{font-weight:600;color:#345b48!important}.teacher-label{font-size:.8rem;color:#61766a;margin:10px 4px 3px}dialog{box-sizing:border-box;width:min(580px,calc(100vw - 24px));max-height:90vh;max-height:90dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #d1ded4;border-radius:16px;padding:24px;color:#294333}dialog::backdrop{background:#14332280}.popup-heading{display:flex;align-items:center;justify-content:space-between;gap:16px}.popup-heading h3{margin:0;font-size:21px}.popup-heading .hint{margin-top:0}.popup-subject{padding:12px;background:var(--ui-soft);border-radius:8px;font-weight:600}.popup-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:12px}.popup-error{background:#fbefeb;color:#9c4030;padding:12px;border-radius:8px;font-size:13px}.popup-actions{display:flex;gap:12px;margin-top:18px}.subject-card,.lesson>button:first-child{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.drag-ghost{position:fixed;z-index:1000;pointer-events:none;background:#284e3b;color:white;padding:12px;border-radius:8px;box-shadow:0 4px 15px #0003}.dragging [data-planner-target]{outline:1px dashed #98b49e}.dragging .slot{background:#f1f7f2}.planner-top,.week-heading,.tray-heading{display:flex;align-items:center;justify-content:space-between;gap:16px}.planner-top h3{font-size:1.4rem;margin:0}.planner-top p,.hint{color:#687a74;font-size:.88rem}.planner-top label{min-width:180px}h4{margin:0 0 12px;font-size:1rem}h4 span{background:#e0ece5;border-radius:20px;padding:2px 8px;font-size:.8rem}.notice{background:#e9f2ec;border-radius:10px;padding:12px 16px;font-size:.9rem;min-height:24px}.workspace{display:grid;grid-template-columns:255px minmax(0,1fr);gap:20px;align-items:start}.library,.class-tray{background:white;border:1px solid var(--ui-rule);border-radius:16px;padding:18px}.class-tray{padding:12px}.class-tray .tray-heading{gap:8px}.class-tray .tray-heading h4{margin-bottom:8px}.library{position:sticky;top:12px;max-height:calc(100vh - 48px);overflow:auto}.library-list{display:grid;gap:8px;max-height:300px;overflow:auto;margin:12px 0}.subject-card{display:block;text-align:left;width:100%;background:var(--ui-soft);color:#294c40;border:1px solid #ccded2;padding:12px;border-radius:10px;cursor:grab}.subject-card strong,.subject-card small{display:block}.subject-card small{margin-top:5px;color:#60766b;font-size:.75rem}.picked{outline:3px solid #b47e24!important;outline-offset:1px}label{display:block;font-size:.8rem;font-weight:600;margin:10px 0}input,select{display:block;box-sizing:border-box;max-width:100%;width:100%;padding:10px;border:1px solid #c9d8ce;border-radius:7px;background:white;margin-top:5px;color:#253c33}button{font:inherit;background:var(--ui-accent);color:white;border:0;border-radius:8px;padding:10px 12px;cursor:pointer}button:disabled{opacity:.5;cursor:default}button:focus-visible,summary:focus-visible{outline:3px solid #b47e24;outline-offset:2px}fieldset{padding:0;border:0;min-width:0}details{border-top:1px solid #e2e9e4;margin-top:14px;padding-top:12px}summary{cursor:pointer;font-size:.85rem}.planning-area{min-width:0}.class-tray{border:2px dashed #bdcfc2}.tray-heading>span{font-size:.75rem;color:#6c7f73}.class-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:8px}.assigned-card{border:1px solid #dae5de;border-radius:9px;padding:6px}.assigned-card label{margin:8px 0 0}.assigned-card select{font-size:.8rem}.text-button{background:transparent;color:#76604a;padding:5px;font-size:.73rem}.week-heading{margin-top:24px}.weekends{display:flex;gap:7px;align-items:center;white-space:nowrap}.weekends input{width:auto;margin:0}.grid-scroll{max-height:65vh;overflow:auto;border:1px solid #d3dfd7;border-radius:12px;background:white}table{border-collapse:separate;border-spacing:0;width:100%;min-width:620px;table-layout:fixed}th{background:var(--ui-soft);font-size:.77rem;padding:12px 5px;position:sticky;top:0;z-index:1}th:first-child{width:60px}th small{display:block;font-weight:400;color:#718278;margin-top:5px}td{height:76px;vertical-align:top;border-top:1px solid var(--ui-rule);border-left:1px solid var(--ui-rule);padding:4px}.slot{width:100%;height:72px;background:transparent;color:#588367;font-size:1.3rem;border:1px dashed transparent}.slot:not(:disabled):hover{background:#e8f2e9;border-color:#86a48c}.lesson{background:#e3efe6;border-radius:7px;margin-bottom:3px}.lesson>button:first-child{width:100%;text-align:left;background:transparent;color:#284e35;padding:7px;font-size:.78rem}.lesson small{display:block;font-size:.68rem;margin-top:3px}.lesson .text-button{padding:0 7px 5px}.hint{line-height:1.5}@media(max-width:850px){.workspace{grid-template-columns:210px minmax(0,1fr);gap:12px}.library{padding:12px}}@media(max-width:650px){.planner-top{align-items:stretch;flex-direction:column}.workspace{grid-template-columns:1fr}.library{position:static;max-height:none}.library-list{grid-template-columns:repeat(2,minmax(0,1fr));max-height:180px}.class-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.week-heading,.tray-heading{align-items:start}.planner-top h3{font-size:1.2rem}}
.tiffin-label{display:block;padding:14px 4px;color:#795a25;background:#fff3d9;text-align:center;font-size:12px;border-radius:6px}

@media(max-width:650px){.class-cards{grid-template-columns:1fr}.library,.class-tray{padding:12px}.planner input,.planner select{font-size:16px}.planner button{min-height:44px}.week-heading{flex-wrap:wrap}.library-list{max-height:230px}.planner dialog{max-height:calc(100dvh - 24px);padding:16px;overscroll-behavior:contain}.popup-fields{grid-template-columns:1fr}}
</style>
