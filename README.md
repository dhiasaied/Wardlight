# Wardlight

**A training house for sociosanitary care.** Wardlight teaches caregiving inside an interactive 3D residence: each room is a course, each lesson has a hands-on lab, and every finished lesson makes a lamp shine brighter.

![Wardlight home page: a cutaway 3D care residence at night](docs/screenshots/home.jpg)

## Project Name

**Wardlight** joins two words: the *ward*, where care happens, and the *light* a learner switches on with every completed lesson.

## Overview

Wardlight is a single-page educational platform for people who care for dependent persons in residences, day centres and at home. It began as a static HTML, CSS and JavaScript campus prototype and has been rebuilt as a React application with real-time 3D scenes.

The learner walks through a cutaway house. The bedroom teaches how support is organised, the kitchen covers hygiene and nutrition, the clinic covers health care support, the living room covers communication, and the first aid bay covers emergencies. When these five courses are passed, the final exam opens and lights the lantern on the roof. A second house, the annex, adds eight optional courses, each with its own room, assessment and certificate.

| Course | Room | Title | Lessons | Guided study |
| --- | --- | --- | ---: | ---: |
| M1 | The bedroom | Organising Support in Institutional Care | 4 | 55 min |
| M2 | The kitchen | Hygiene and Nutrition Care | 4 | 53 min |
| M3 | The clinic | Social and Health Care Support | 4 | 53 min |
| M4 | The living room | Psychosocial and Communicative Support | 3 | 38 min |
| M5 | The first aid bay | First Aid in the Residence | 4 | 54 min |
| M6 | The bathroom | Personal Care, Skin and Falls | 3 | 35 min |
| M7 | The memory garden | Alzheimer’s, Disorientation and Agitation | 3 | 35 min |
| M8 | The mobility room | Transfers, Hoists and Your Back | 3 | 33 min |
| M9 | The quiet room | Palliative Care, Families and Grief | 3 | 33 min |
| M10 | The staff room | Rights, Safety and the Team | 4 | 44 min |
| M11 | The calm studio | Mental Health and Disability | 3 | 35 min |
| M12 | The flat | Care at Home | 3 | 32 min |
| M13 | The observation room | Common Illnesses: Observe and Alert | 4 | 45 min |
| | | **All courses** | **45** | **9 h 05 min** |

M1 to M5 form the core programme of 19 lessons and 4 h 13 min.

> **Please note.** Wardlight is a learning tool. Its certificates are not an accredited professional qualification, and its first aid course does not replace supervised, hands-on training. In an emergency call 112, and at work follow your centre's protocols.

## Project Objectives

- Turn a simple campus prototype into a complete, engaging learning platform while keeping its subject and course structure.
- Teach by doing: every lesson pairs a short reading with a practical 3D lab.
- Make progress visible and rewarding through one clear idea, the lamps of a house.
- Keep the experience accessible, with keyboard-friendly controls, a calm-motion mode and text alternatives for the 3D scenes.
- Support daily work, families and trainers with tools that remain useful after the lessons.
- Respect the learner's privacy by keeping all records in their own browser.

## Features

### Learning

- **Thirteen courses and 45 lessons**, each divided into *Read*, *Practise* and *Check*.
- **Seven learning paths**, from the complete core programme to dementia and mental health, home care and accompanying people.
- **Fifteen kinds of 3D lab**:

| Lab | What the learner does |
| --- | --- |
| Sorting | Sends objects to the right container, such as sharps or general waste |
| Room check | Finds the hazards in a room and leaves alone what is safe |
| Step by step | Puts a procedure in order and watches it happen |
| Adjustable bed | Sets the backrest to the angle a situation requires |
| Vital signs monitor | Reads five values and decides whether to call the nurse |
| Conversation | Chooses replies that build trust with a resident or colleague |
| CPR trainer | Keeps compressions between 100 and 120 a minute |
| Hands and protection | Cleans every part of the hands, then puts on and removes protective equipment in order |
| Pressure points | Marks the areas at risk, repositions the resident and relieves the pressure |
| Meals for dysphagia | Matches textures and drinks to the care plan |
| Warning signs | Observes a person and decides how quickly to react |
| In the resident's shoes | Tries everyday tasks with blurred sight, reduced hearing, trembling hands or disorientation |
| Fire evacuation | Makes the decisions of the first minutes of a fire |
| Without words | Reads gestures, faces and pictograms |
| Adapt a home | Adds grab rails and light, and removes obstacles |

- **Lesson checks** with four questions and an explanation for each answer.
- **Course assessments and a final exam**, drawn at random and reviewed question by question.
- **Certificates** for each course and for the whole programme, available as PNG or through the browser's print dialog.

| Milestone | Questions | To pass | Time limit | Opens when |
| --- | ---: | ---: | --- | --- |
| Lesson check | 4 | 3 | None | Always |
| Course assessment | 10 | 7 | None | Every lesson in the course is complete |
| Final exam | 25 | 19 | 30 minutes | The five core assessments are passed |

A lesson counts as complete once its lab is finished and its check is passed.

### Practice

- **Shift.** A simulated working day with four fictional residents, priorities to set, unplanned events, an SBAR handover and a final review.
- **Stories.** Four branching stories about refused care, a family conflict, a fall at night and suspected abuse, with 20 endings in total.
- **Case of the day.** A practical case to solve in two minutes.
- **Missed questions.** Wrong answers return after 1, 3, 7, 14 and 30 days.
- **In the resident's shoes.** The empathy lab, open without starting a lesson.

### Toolbox

| Tool | Purpose |
| --- | --- |
| Reflex cards | Eight emergencies, one printable page each |
| Call 112 | A direct call link and what to say |
| Care checklists | Five routines to tick off and print |
| Turning timer | On-screen reminders for each room while Wardlight is open |
| Fluid balance | Intake, output and difference, ready to print |
| Handover templates | SBAR, end of shift and incident report |
| Activity maker | Fifteen activities by theme, time and level of help |
| Life story | A booklet to complete and print, with nothing saved |
| Communication board | Large pictures that speak |
| Care phrasebook | 36 phrases in five languages, with audio |

### Support

- **For families.** Six short steps in plain language.
- **Your wellbeing.** A private self-check, guided breathing and recovery advice.
- **Finding work.** Seven jobs in care, a practice interview and a printable CV.
- **For trainers.** Group sessions on a large screen, a quiz builder and quizzes shared as files.

### Languages and reading comfort

- The interface, toolbox and family path are available in English, French, Spanish, Italian and Arabic, with a right-to-left layout for Arabic.
- Lessons, quizzes, stories, the shift, the daily cases, the glossary, the practice interview and certificates are currently in English. A notice appears where this applies.
- Text can be read aloud with the voices installed on the device.
- Three text sizes, a high-contrast mode and calm motion.

### My house

- A personal 3D house and annex whose lamps follow the learner's real progress.
- The next recommended step, recent activity and progress by course.
- A skills review that shows strengths, gaps and the next recommended lesson.
- A logbook of 25 skills that a trainer can sign on screen or on paper.
- A planner with a calendar, personal events and an automatic study plan.
- Grades with CSV export, and lesson notes with text export.
- A profile with calm motion, and export, import or deletion of the whole record.

### Library, community and help

- A glossary of 124 terms with search.
- Eleven curated links to external YouTube videos and playlists.
- *Word Lamp*, a word-guessing game built from the glossary.
- Four discussion boards. They are stored locally and are not shared between users.
- Frequently asked questions, and a contact form that prepares a message in the visitor's own email application.

## Technologies Used

| Technology | Version | Role |
| --- | --- | --- |
| [React](https://react.dev) | 19 | User interface |
| [Vite](https://vite.dev) | 8 | Development server and production build |
| [React Router](https://reactrouter.com) | 7 | Client-side routing |
| [Three.js](https://threejs.org) | 0.188 | 3D rendering |
| [React Three Fiber](https://r3f.docs.pmnd.rs) | 9 | Three.js scenes as React components |
| [Drei](https://drei.docs.pmnd.rs) | 10 | 3D helpers |
| [GSAP](https://gsap.com) | 3 | Scroll-driven tour and animation |
| [Lenis](https://lenis.darkroom.engineering) | 1 | Smooth scrolling |
| [Zustand](https://zustand.docs.pmnd.rs) | 5 | State management and local persistence |
| Web Speech API | Browser | Reading aloud |
| Service worker | Browser | Offline use |
| [Fontsource](https://fontsource.org) | 5 | Self-hosted fonts |
| Node.js test runner | Built in | Unit tests |

## UI/UX Design

**One idea carries the interface.** A dark window is something still to learn and a lit window is something learned. The same sign appears in the logo, lesson lists, learning paths, certificates and 3D house.

**Solid colours only.** The interface uses flat colour throughout. Each course has its own colour, inspired by the scrubs worn on a ward.

| Colour | Hex | Use |
| --- | --- | --- |
| Night | `#1B2F57` | Navigation and page headers |
| Ink | `#13213F` | Text and outlines |
| Lamp | `#FFC738` | Main actions and progress |
| Page | `#EEF3F5` | Background |
| Course blue | `#2F69B8` | M1 |
| Course green | `#1F7F62` | M2 |
| Course plum | `#8C3A5E` | M3 |
| Course orange | `#B9500F` | M4 |
| Course red | `#C42D35` | M5 |
| Annex colours | `#0F7387` `#4F7424` `#8A5A00` `#5B4B9A` `#46566B` `#A83F78` `#A6452B` `#1B6A9C` | M6 to M13 |

**Typography.** Familjen Grotesk is used for headings. Atkinson Hyperlegible Next, designed for readers with low vision, is used for body text.

**Accessibility.** Labs can be completed with standard buttons as well as by clicking the 3D scene. Canvases have text descriptions, feedback is announced to assistive technology, and the CPR trainer offers a demonstration for people who cannot press in rhythm. Calm motion follows the system's reduced-motion preference and can also be switched on in the reading menu, beside text size and high contrast.

## Project Architecture

Wardlight runs entirely in the browser. Course content, learning rules, 3D scenes and pages are kept in separate layers, so each can change independently.

```mermaid
flowchart LR
  Data["src/data<br/>Courses, glossary, support"] --> Pages["src/pages<br/>Routes"]
  Rules["src/learning/progress.js<br/>Learning rules"] --> Store["src/learning/store.js<br/>Zustand"]
  Store <--> Storage[("localStorage")]
  Store --> Pages
  Words["src/i18n<br/>Dictionaries"] --> Pages
  UI["src/components<br/>Shared interface"] --> Pages
  Scenes["src/three<br/>House and labs"] --> Pages
```

- **Content is data.** Lessons, labs and questions are plain objects in `src/data`.
- **Rules are pure functions.** Completion, scoring, exam access and study plans do not depend on React and are covered by unit tests.
- **Translation happens at render time.** A small JSX runtime in `src/i18n` looks up each interface text in the active dictionary. Languages other than English are loaded only when chosen.
- **3D models are code.** Rooms, furniture, people and objects are built from geometry in `src/three`, so there are no external model files.

| Route | Page |
| --- | --- |
| `/` | Home and guided 3D tour |
| `/courses`, `/courses/:id` | Course list and course page |
| `/learn/:id/:lessonId` | Lesson |
| `/assessment/:id`, `/assessment/exam` | Course assessment and final exam |
| `/paths` | Learning paths |
| `/practice` | Hub, with `/shift`, `/stories`, `/today`, `/review` and `/shoes` |
| `/toolbox`, `/toolbox/:tool` | Toolbox and its ten tools |
| `/support` | Hub, with `/family`, `/wellbeing`, `/career` and `/trainer` |
| `/library` | Glossary, videos and game |
| `/community` | Discussion boards |
| `/help` | Questions and contact |
| `/house` | Overview, with `/planner`, `/skills`, `/logbook`, `/grades`, `/notes`, `/certificates` and `/profile` |

## Installation

**Requirements:** a current version of [Node.js](https://nodejs.org) with npm, and a browser with WebGL 2. The project was developed with Node.js 26 and npm 11.

From the project folder, install the dependencies:

```bash
npm install
```

## Getting Started

Start the development server, then open <http://localhost:5242>:

```bash
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server on port 5242 |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally on port 5242 |
| `npm test` | Run the unit tests |

The development and preview servers share a port, so run one at a time. Offline use is part of the production build and is not active in development.

**First steps in the app:** choose **Enroll**, enter the name to print on certificates, pick a path and open the first lesson. No password is required.

## Project Structure

```text
.
├── docs/screenshots/      Images used in this document
├── legacy/                Original HTML, CSS and JavaScript prototype
├── public/
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   └── rooms/             Still images of the 3D rooms
├── src/
│   ├── components/        Navigation, dialogs, quiz, pictograms and printing
│   ├── data/              Courses, glossary, stories, shift and tools
│   ├── i18n/              Dictionaries and translation runtime
│   ├── learning/          Rules, saved record, speech and certificates
│   ├── offline/           Service worker template
│   ├── pages/             Pages and their tools
│   ├── styles/main.css    Design system
│   ├── three/             House, characters, furniture and materials
│   │   └── labs/          The interactive labs
│   ├── App.jsx            Layout and routes
│   └── main.jsx           Entry point
├── tests/                 Unit tests for rules, content and tools
├── index.html
├── package.json
└── vite.config.js
```

The `legacy/` folder is kept for reference. It is not part of the application or its build.

## Configuration

The application works without any configuration. One optional variable sets the address used by the Help page:

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_SUPPORT_EMAIL` | `campus-support@example.com` | Recipient of messages prepared by the contact form |

The default is a placeholder, so set a real address before publishing. Copy the example file and edit it:

```bash
cp .env.example .env
```

| To change | Edit |
| --- | --- |
| Port and build options | `vite.config.js` |
| Pass marks and exam duration | `RULES` in `src/learning/progress.js` |
| Lessons, labs and questions | `src/data/m1.js` to `src/data/m13.js` |
| Toolbox, stories and shift | `src/data/toolbox.js`, `stories.js` and `shift.js` |
| Translations | `src/i18n/fr.js`, `es.js`, `it.js` and `ar.js` |
| Colours, type and spacing | `src/styles/main.css` |

Offline use needs HTTPS, or `localhost` when testing. When deploying, configure the host to return `index.html` for unknown paths so that direct links to inner pages work.

## Screenshots & Preview

### Guided tour

| A room | The finale |
| --- | --- |
| ![Living room stop of the tour](docs/screenshots/tour-living-room.jpg) | ![The house in daylight with every lamp on](docs/screenshots/tour-finale.jpg) |

### Courses

| Course list | Course page |
| --- | --- |
| ![Course list](docs/screenshots/courses.jpg) | ![Clinic course page](docs/screenshots/course.jpg) |

### Labs

| CPR trainer | Room check | Vital signs |
| --- | --- | --- |
| ![CPR trainer](docs/screenshots/lab-cpr.jpg) | ![Room check lab](docs/screenshots/lab-room-check.jpg) | ![Vital signs lab](docs/screenshots/lab-vital-signs.jpg) |

| Using a hoist | Pressure points |
| --- | --- |
| ![Hoist lab](docs/screenshots/lab-hoist.jpg) | ![Pressure points lab](docs/screenshots/lab-pressure.jpg) |

| Fire evacuation | Adapt a home |
| --- | --- |
| ![Fire evacuation lab](docs/screenshots/lab-evacuation.jpg) | ![Home adaptation lab](docs/screenshots/lab-home.jpg) |

### Practice and tools

| Shift | Branching story |
| --- | --- |
| ![Setting priorities during a shift](docs/screenshots/shift.jpg) | ![Opening scene of a story](docs/screenshots/story.jpg) |

| Toolbox | Communication board | Arabic interface |
| --- | --- | --- |
| ![Toolbox](docs/screenshots/toolbox.jpg) | ![Communication board](docs/screenshots/board.jpg) | ![Toolbox in Arabic](docs/screenshots/arabic.jpg) |

### Progress

| My house | Annex | Certificates |
| --- | --- | --- |
| ![Personal house with lit rooms](docs/screenshots/my-house.jpg) | ![The annex and its eight rooms](docs/screenshots/annex.jpg) | ![Course certificates](docs/screenshots/certificates.jpg) |

### Mobile

<p>
  <img src="docs/screenshots/mobile-course.jpg" alt="Course page on a phone" width="260">
  <img src="docs/screenshots/mobile-lab.jpg" alt="Conversation lab on a phone" width="260">
</p>

## Video Presentation

A video presentation is not available yet. This section will be updated when one is published.

## Performance & Optimization

- **Code splitting.** Pages and labs load on demand, and Three.js and the animation libraries are built as separate chunks.
- **Merged geometry.** Static objects that share a material are combined to reduce draw calls.
- **Shared materials.** Materials and procedural textures are cached and reused.
- **Controlled shadows.** The house refreshes its shadow map only when needed, with one shadow-casting light that follows the room in focus.
- **Adaptive resolution.** The house lowers its drawing resolution when the frame rate falls below 45 frames per second.
- **Idle scenes stop.** The home page house stops rendering when it is off screen.
- **Offline cache.** After the first complete visit to the production build, the site opens without a connection.
- **Light assets.** Fonts are self-hosted, room images use WebP, and no 3D model files are downloaded.

In the production build, the Three.js chunk is about 272 kB compressed and the main application chunk about 155 kB. Each additional language adds about 40 kB when selected.

## Responsive Design

The layout adapts to phones, tablets and desktops, with main breakpoints at 960 px and 640 px. Pages were checked for horizontal overflow at 360 and 1280 px, and in the translated languages at 360 px.

- The navigation becomes a full menu on small screens.
- The 3D camera reframes each room for portrait screens, with course cards placed below the scene.
- Layouts mirror for right-to-left reading.
- Labs stack the scene above its controls.
- Wide tables scroll inside their own container.

## Security

- **No accounts or passwords.** Enrolling only asks for a name.
- **Local data.** Progress, notes, boards and events are stored in the browser's `localStorage`. The application has no backend and no analytics.
- **Safe rendering.** Text written by the learner is displayed as text and never interpreted as HTML.
- **Sensitive tools save nothing.** The life story, CV, handover text, fluid balance and wellbeing answers disappear when the page is left.
- **Validated imports.** Imported records and quizzes are checked before they replace existing data.
- **Clean dependencies.** `npm audit` reported no known vulnerabilities at the time of writing.

Because everything runs on the learner's device, results and certificates can be altered by that person. Wardlight also cannot confirm who signed a logbook entry. Verifiable certificates and signatures would require a server. Learners should never write residents' names or health details in notes or boards.

## Future Improvements

- Optional accounts with synchronisation between devices.
- Server-side assessment and verifiable certificates.
- Shared, moderated discussion boards.
- Translation of lessons, quizzes and stories.
- Proofreading of the translations by native speakers.
- An online space for trainers to follow groups of learners.
- Review of the course content by accredited professionals.
- Automated end-to-end tests in the repository.

## Author

Dhia Eddine Saied - Full Stack Developer and UI/UX Designer

* GitHub: [@dhiasaied](https://github.com/dhiasaied)
* LinkedIn: [saied-dhia](https://www.linkedin.com/in/saied-dhia)
* TikTok: [@devdhia](https://www.tiktok.com/@devdhia)

## License

© Dhia Eddine Saied — All Rights Reserved.
