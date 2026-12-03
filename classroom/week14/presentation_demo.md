# One School. Connected Information. Clearer Responsibilities.

**StudentHub final speaking notes**

**Format** — Presentation without a live demonstration  
**Duration** — About 12–13 minutes, followed by questions coordinated by Bishal  
**Speaker order** — Bishal → Bal Raju → Ansh Sharma → Budha Raj Giri

Speaking assignments are separate from implementation ownership. Confirm personal contribution statements before presenting.

| Presenter | Slides | Focus | Time |
| --- | --- | --- | --- |
| Bishal, lead | 1–5 | Vision, problem, objectives, technology and architecture | 4 minutes |
| Bal Raju | 6–8 | Development journey, challenges and verification | 3 minutes |
| Ansh Sharma | 9–10 | Contributions, documentation and learning | 2½ minutes |
| Budha Raj Giri | 11–14 | Product value, wider opportunities, future and closing | 3 minutes |

## Bishal

*Confident, persuasive and technically clear.*

### Slide 1 · Opening

**On screen** — A connected school day starts with clear information.

> Good morning, respected professor and fellow students.
>
> Before we begin, imagine a school preparing for tomorrow.
>
> An administrator is organising classes. A teacher is checking homework. A student is looking for the next lesson. A parent wants to understand how their child is doing.
>
> Different people. Different responsibilities. But they depend on the same information.
>
> When that information is scattered, even a simple task becomes complicated.
>
> We asked ourselves: how could we make the school day easier to follow?
>
> Our answer is StudentHub.
>
> We are Team 1 from Ulsan College, and today we will explain the problem we addressed, the system we developed and the experience we gained.

### Slide 2 · The problem

**On screen** — Information exists. The connection is missing.

> Schools do not lack information.
>
> They have student lists, timetables, attendance records, assignments and announcements.
>
> The difficulty is keeping those records connected and making them available to the right person.
>
> A teacher may record homework in one place while students search for it somewhere else. A timetable change may affect a class, a teacher and a room at the same time.
>
> Our motivation was to reduce this separation.
>
> We wanted users to spend less effort navigating information and more attention on their actual responsibilities.

### Slide 3 · Objectives and scope

**On screen** — Plan. Teach. Record. Communicate.

> Our objective was to develop a connected, role-based school platform.
>
> Administrators organise school years, classes, accounts, subjects, teachers and rooms.
>
> Teachers access their schedules and class rosters, assign homework, publish notices and record attendance.
>
> Students view their own class information, lessons, assignments and published updates.
>
> Canteen staff maintain menus, prices and availability.
>
> We also implemented a parent dashboard as a stretch feature, while job search remains optional.
>
> Our main focus is Nepal middle and high schools. We are not claiming to replace every school system. Examination management, payroll and payments are outside this release.
>
> Defining that boundary helped us focus on a connected daily workflow.

### Slide 4 · Languages, technologies and platforms

**On screen**

- **Interface** — Vue 3, TypeScript, HTML and CSS
- **Backend** — Node.js and Express
- **Database** — MySQL and SQL
- **Development** — Vite, npm, Git and GitHub
- **Hosting** — Docker and Railway
- **Checks** — Node.js test runner and GitHub Actions

> We combined several technologies to turn the idea into an application.
>
> Vue provides the interactive interface. TypeScript helps us identify certain mistakes during development. HTML and CSS define the structure and appearance.
>
> Node.js and Express handle requests, authentication and application rules. MySQL stores the connected records.
>
> Git and GitHub maintain development history, issues and collaboration. Docker packages the application, and Railway hosts it.
>
> We also used Codex and Copilot assistance for development and supporting work. That assistance is disclosed. Understanding the results and verifying them remain our responsibility.

### Slide 5 · System architecture

**On screen** — User interface → Backend and permissions → MySQL.

> Our architecture has three main layers.
>
> The frontend presents information and receives user actions.
>
> The backend checks permissions, validates requests and applies the rules.
>
> The database stores the resulting records.
>
> For example, assigning homework is more than displaying a form. The system must connect the teacher, class, subject and assignment, then expose the saved information to the appropriate student.
>
> That connection is the central idea behind StudentHub.
>
> I coordinated product priorities, integration, deployment and documentation, alongside implementation with disclosed AI assistance.
>
> Building those connections also brought challenges. Bal Raju will now explain our development journey.

## Bal Raju

*Practical, honest and reflective.*

### Slide 6 · Our development journey

**On screen** — From individual features to connected workflows.

> Thank you, Bishal.
>
> At the beginning, we had many ideas. During development, we discovered that creating a complete application is different from completing a small programming exercise.
>
> A page can look correct while its data is wrong. A feature can work alone but fail when another role uses it.
>
> We therefore worked through smaller steps: planning, implementation, integration, checking and improvement.
>
> We used GitHub issues and development records to organise problems and follow changes.
>
> Progress came through repeated improvements rather than one final moment when everything suddenly worked.

### Slide 7 · Challenges and our responses

| Challenge | Response |
| --- | --- |
| Growing scope | Prioritise the core workflow |
| Difficult mobile layouts | Compact controls and responsive layouts |
| Conflicting schedules | Validate teacher, room and time |
| Unclear persistence | Refresh and read back saved records |
| Different environments | Check configuration and document blockers |

> One challenge was managing scope. Adding features was easier than making every feature convenient and dependable.
>
> We also encountered mobile usability problems. Wide tables, crowded controls and dragging interactions were difficult on phones.
>
> We responded with clearer tabs, compact rows, popup forms and improved scrolling.
>
> Timetables introduced another difficulty: the class, teacher, room and time must agree.
>
> Database and deployment configuration also required careful investigation.
>
> Some problems were addressed through code changes. Others remain verification or handoff work. We learned to distinguish those situations instead of treating every issue as the same kind of failure.

### Slide 8 · Testing and responsibility

**On screen** — Written code needs observable results.

> Testing taught us to look beyond the success message.
>
> If homework is saved, can the student see it? Does it remain after refresh? Does a draft menu stay hidden until publication?
>
> My recorded evidence includes an iPhone Safari canteen sequence covering account access, menu editing, prices and publication.
>
> We also used automated checks and assistant-run local checks. These support development, but they are different from an independent person completing a signed-in workflow.
>
> That independent handoff remains an important acceptance step.
>
> Our lesson was simple: describe what was actually tested, under which conditions, and what still needs checking.
>
> Ansh will now explain how documentation and teamwork support that responsibility.

## Ansh Sharma

*Calm, organised and clear.*

### Slide 9 · Team contributions and documentation

**On screen** — A shared product needs visible contributions and a clear handoff.

> Thank you, Raju.
>
> StudentHub brought together implementation, integration, testing, documentation and coordination.
>
> Bishal coordinated the technical direction and substantial implementation work, with disclosed AI assistance.
>
> Raju’s recorded evidence includes canteen testing. My evidence includes testing and a fresh-clone handoff attempt. Budha’s individual contribution should be described through his confirmed receipt.
>
> We use repository history and individual evidence to distinguish those contributions accurately.
>
> Documentation became especially important during handoff.
>
> Another person needs to understand the requirements, configuration, startup steps and expected results without depending on the original developer.
>
> During my setup attempt, installs and builds completed, but database authentication blocked startup. I recorded that result rather than claiming the application workflow passed.

### Slide 10 · What we learned

**On screen** — Technical knowledge. Better judgement. Greater responsibility.

> We learned how interfaces, APIs, databases and hosting work together.
>
> We also learned that software quality depends on communication, realistic scope and clear evidence.
>
> A working screen does not automatically prove correct permissions. A passing build does not establish a successful handoff.
>
> We still need to reconcile the permanent database baseline and first-administrator setup evidence. That is a specific documentation and evidence gap, not proof that all existing workflows are broken.
>
> This project helped us move from studying technologies separately to understanding their connections.
>
> It also taught us that responsible engineering means explaining limitations as clearly as achievements.
>
> Budha will now discuss the value of our work and where this experience can take us next.

## Budha Raj Giri

*Clear, optimistic and purposeful.*

### Slide 11 · The value of StudentHub

**On screen** — One action becomes useful information for the next person.

> Thank you, Ansh.
>
> StudentHub’s value comes from connecting responsibilities.
>
> The administrator establishes the school structure. The teacher uses that structure to manage lessons, homework and attendance. Students receive information relevant to their own class.
>
> Canteen staff maintain menus that readers can see after publication.
>
> Each role has a different interface, but the information remains connected.
>
> This is the practical outcome we aimed for: fewer disconnected steps and clearer access to everyday school information.

### Slide 12 · Opportunities beyond education

**On screen** — The skills extend beyond one project.

> The knowledge we gained can support work in other sectors.
>
> Training centres need schedules and participant records. Restaurants need menus, availability and staff responsibilities. Community organisations need announcements and member information.
>
> Database design, authentication, APIs and cloud deployment are useful foundations across these areas.
>
> However, each sector has different needs. We would begin by understanding its users rather than assume the school application can simply be copied.
>
> StudentHub is one application of our learning, with opportunities to explore many others.

### Slide 13 · Future goals

**On screen** — Finish carefully. Learn continuously. Build responsibly.

> For the current release, our priority is verification and handoff. During the freeze, we want to strengthen the existing work rather than expand the feature list.
>
> Later improvements could include accessibility, installation reliability, recovery checks and feedback from real school users.
>
> Beyond this project, our possible learning directions include software engineering, cybersecurity, cloud computing, mobile development, artificial intelligence and IoT.
>
> Our individual paths may differ. What connects them is the ability to understand a problem, build a solution and take responsibility for its quality.

### Slide 14 · Closing

**On screen** — The project has a deadline. Our learning continues.

> We began this project with an idea.
>
> Through development, we encountered technical problems, design decisions and unexpected limitations.
>
> We learned to connect systems, investigate failures and explain results.
>
> StudentHub represents the application we developed and the experience we gained while developing it.
>
> We thank our professor for the guidance and feedback throughout this process.
>
> We are Team 1, and this is StudentHub.
>
> Thank you for your attention. Bishal will coordinate the questions, and each of us will explain our area.

## Rehearsal notes

- Read the script aloud during rehearsal. Give each slide one headline, a few supporting points and a relevant screenshot or diagram.
- Confirm individual contribution wording before presenting.
- Keep the strongest pauses at Bishal’s opening and Budha’s closing.
