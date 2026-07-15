window.HRM = {
  course: {
    title: "Human Resource Management",
    credits: 4,
    hoursPerCredit: 30,
    totalHours: 120,
    recordedUnits: 5,
    recordedHoursPerUnit: 4,
    totalRecordedHours: 20,
    teachingWeeksPlanned: 14,
    ugcWeeks: 12,
    level: "MBA / BBA",
    creditRule:
      "UGC DEB Online Mode (Table 3 / Annexure VII): 1 credit = 30 hours → 4 credits = 120 hours. Source: UGC (ODL & Online Programmes) Regulations, 2020.",
    sourceUrl: "https://deb.ugc.ac.in/pdf/20200906.pdf"
  },

  ugcNorms: [
    {
      component: "Synchronous live (Interactive lectures / counselling)",
      ugc: "1 hr per week × 12 weeks = 12 hrs",
      institutional: "1 hr per week × 14 teaching weeks = 14 hrs (as currently planned)",
      hours: 12
    },
    {
      component: "Discussion forum / asynchronous mentoring",
      ugc: "2 hrs per week × 12 weeks = 24 hrs",
      institutional: "Continue mentoring across 14 weeks as advised by Coordinators",
      hours: 24
    },
    {
      component: "e-Tutorial (Quadrant-I) — VIDEO TO RECORD",
      ugc: "20 hours",
      institutional: "Frame as 5 Units × 4 hours recorded lectures",
      hours: 20
    },
    {
      component: "e-Content (self-learning text / notes)",
      ugc: "20 hours",
      institutional: "Unit notes + readings mapped to same 5 units",
      hours: 20
    },
    {
      component: "Self-study including assessment etc.",
      ugc: "44 hours",
      institutional: "Pre/post read, quizzes, case, project, mid & end term",
      hours: 44
    }
  ],

  assessment: [
    { label: "Mid Term Assessment", hours: "2 hrs", weight: "20%" },
    { label: "End Term Assessment", hours: "3 hrs", weight: "40%" },
    { label: "Pre-Read", hours: "14 hrs", weight: "—" },
    { label: "Post-Read", hours: "14 hrs", weight: "—" },
    { label: "Group Case Study", hours: "6 hrs", weight: "15%" },
    { label: "Quiz (4 × 30 mins each)", hours: "2 hrs", weight: "10%" },
    { label: "Individual Assignment / Project", hours: "3 hrs", weight: "15%" }
  ],

  delivery: {
    teachingWeeks: 14,
    liveHoursPerWeek: 1,
    totalLiveHoursInstitutional: 14,
    ugcLiveHours: 12,
    eTutorialHours: 20,
    eContentHours: 20,
    selfStudyHours: 44,
    discussionHours: 24,
    totalHours: 120,
    credits: 4,
    note:
      "Follow UGC Online Mode Table 3 for 4 credits (120 hrs). Institution is presently planning 14 teaching weeks with 1 hour/week live interactive component; remaining learning comes from E-Content. Develop each topic in 3 quadrants and stay in touch with Course Coordinators for clarifications."
  },

  quadrants: [
    {
      id: "q1",
      title: "Quadrant 1 — e-Tutorial (Record)",
      short: "20 hrs video",
      items: [
        "Faculty records lecture videos — 5 Units × 4 hours = 20 hours",
        "Break each unit into short modules (about 30–45 min) for easier learning",
        "Same spoken script is on the Record tab — padhkar / bolkar record karein",
        "Slides can follow the same headings as the lecture outline"
      ]
    },
    {
      id: "q2",
      title: "Quadrant 2 — e-Content (Notes)",
      short: "20 hrs text",
      items: [
        "Self-learning notes for each unit (definitions, tables, exam points)",
        "Pre-read and post-read extracts aligned to the unit",
        "Summary / glossary for revision",
        "Curated extra links only if Coordinators approve"
      ]
    },
    {
      id: "q3",
      title: "Quadrant 3 — Assessment & Engagement",
      short: "Practice + forum",
      items: [
        "Quizzes, case tasks, assignment prompts, self-checks",
        "Discussion-forum mentoring (UGC: ~2 hrs/week)",
        "Use weekly live hour for doubt clearing / case debrief only",
        "Keep assessment items mapped to the same unit outcomes"
      ]
    }
  ],

  weekPlan: [
    { week: 1, unitId: "u1", topic: "Unit 1 · Modules A–B", live: "Orientation + what is HRM", recordFocus: "Record Module A & B", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 2, unitId: "u1", topic: "Unit 1 · Modules C–D", live: "HRM vs Personnel + SHRM doubts", recordFocus: "Record Module C & D (Unit 1 complete = 4 hrs)", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 3, unitId: "u1", topic: "Unit 1 consolidation", live: "Forum highlights + quiz drill", recordFocus: "Students watch remaining Unit 1 cuts", liveHrs: 1, eTutorialChunk: "watch backlog", forumHrs: "2 hrs*" },
    { week: 4, unitId: "u2", topic: "Unit 2 · Modules A–B", live: "HRP / JD clinic", recordFocus: "Record Unit 2 Module A & B", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 5, unitId: "u2", topic: "Unit 2 · Modules C–D", live: "Recruitment–selection practice", recordFocus: "Record Unit 2 Module C & D (4 hrs done)", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 6, unitId: "u2", topic: "Unit 2 wrap + Quiz 1", live: "Quiz 1 debrief", recordFocus: "e-Content reading Unit 2", liveHrs: 1, eTutorialChunk: "revision", forumHrs: "2 hrs*" },
    { week: 7, unitId: "u3", topic: "Unit 3 · Modules A–B + Mid Term", live: "Mid-term prep (Units 1–2)", recordFocus: "Record Unit 3 A–B; Mid Term sitting", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 8, unitId: "u3", topic: "Unit 3 · Modules C–D", live: "Kirkpatrick + appraisal errors", recordFocus: "Record Unit 3 C–D (4 hrs done)", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 9, unitId: "u3", topic: "Unit 3 wrap + Quiz 2", live: "Training transfer case", recordFocus: "e-Content Unit 3", liveHrs: 1, eTutorialChunk: "revision", forumHrs: "2 hrs*" },
    { week: 10, unitId: "u4", topic: "Unit 4 · Modules A–B", live: "Pay & incentives discussion", recordFocus: "Record Unit 4 A–B", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 11, unitId: "u4", topic: "Unit 4 · Modules C–D", live: "Grievance / bargaining role-play", recordFocus: "Record Unit 4 C–D (4 hrs done)", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 12, unitId: "u4", topic: "Unit 4 wrap + Quiz 3", live: "IR case debrief", recordFocus: "e-Content Unit 4", liveHrs: 1, eTutorialChunk: "revision", forumHrs: "2 hrs*" },
    { week: 13, unitId: "u5", topic: "Unit 5 · Modules A–B", live: "Labour law checklist for managers", recordFocus: "Record Unit 5 A–B", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" },
    { week: 14, unitId: "u5", topic: "Unit 5 · Modules C–D + close", live: "Case/project presentations + end-term plan", recordFocus: "Record Unit 5 C–D (20 hrs total complete)", liveHrs: 1, eTutorialChunk: "1.0 hr", forumHrs: "2 hrs*" }
  ],

  units: [
    {
      id: "u1",
      number: 1,
      title: "Foundations of Human Resource Management",
      short: "HRM basics, roles, SHRM, HR planning intro",
      hours: "4 hrs recorded (e-Tutorial)",
      topics:
        "Meaning & nature of HRM; objectives & functions; HRM vs Personnel; line–staff role; Strategic HRM; introduction to HRP",
      summary:
        "This unit builds the foundation of HRM and links people practices to business strategy. Record total 4 hours across 4 modules.",
      recordTip:
        "Recording tip: Camera on, speak slowly, keep each module ~55–60 minutes. Use the Lecture Script tab wording almost as-is.",
      modules: [
        {
          id: "u1a",
          code: "1A",
          title: "What is HRM? Meaning, Nature & Objectives",
          duration: "60 min",
          outline: [
            "Welcome + unit outcomes (3 min)",
            "Definitions of HRM (10 min)",
            "Nature / features (12 min)",
            "Objectives — societal, organisational, functional, personal (15 min)",
            "Why HRM matters today (10 min)",
            "Summary + self-check (10 min)"
          ],
          script: `
            <p><strong>Opening (bolkar start karein):</strong></p>
            <p>“Namaste / Hello students. Main Human Resource Management ke is 4-credit course ka Unit 1 shuru kar rahi hoon. Yeh unit Foundations of HRM hai. Is module mein hum samjhenge — HRM kya hai, uski nature kya hai, aur uske objectives kya hain.”</p>
            <p><strong>Definition:</strong> “Human Resource Management organisation ke logon ko systematically manage karne ki process hai — unhe acquire karna, develop karna, motivate karna, aur retain karna — taaki organisation aur individual dono ke goals mile.”</p>
            <p>“Simple line yaad rakhna: Right people, right job, right time, right cost — aur unhe grow karte huye motivate rakhna.”</p>
            <p><strong>Standard definitions (exam ke liye):</strong></p>
            <ul>
              <li>Flippo: planning, organizing, directing, controlling of procurement, development, compensation, integration, maintenance and separation of human resources.</li>
              <li>Dessler: acquiring, training, appraising and compensating employees; labour relations, health, safety and fairness.</li>
            </ul>
            <p><strong>Nature / Features — clearly number karke bolo:</strong> people-oriented; continuous; development-oriented; pervasive (har department mein); challenging; interdisciplinary.</p>
            <p><strong>Objectives:</strong> Societal (law, ethics, fairness); Organisational (business goals + productivity); Functional (HR department efficient rahe); Personal (career, pay, satisfaction, security).</p>
            <p><strong>Close:</strong> “Is module ka key takeaway — HRM sirf paperwork nahi, strategic people process hai. Agle module mein scope, functions aur HRM vs Personnel Management dekhenge.”</p>
          `
        },
        {
          id: "u1b",
          code: "1B",
          title: "Scope, Functions & HRM vs Personnel Management",
          duration: "60 min",
          outline: [
            "Scope map of HRM (15 min)",
            "Operative functions with examples (20 min)",
            "HRM vs Personnel table (15 min)",
            "Line and staff role of HR (10 min)"
          ],
          script: `
            <p>“Is module mein HRM ka scope aur functions clear karenge, aur UGC/exam yfavourite comparison — HRM versus Personnel Management.”</p>
            <p><strong>Scope / operative areas:</strong></p>
            <ul>
              <li>Acquisition — HRP, recruitment, selection, induction</li>
              <li>Development — training, career, OD</li>
              <li>Motivation — job design, appraisal, incentives</li>
              <li>Maintenance — welfare, safety, IR</li>
              <li>Separation — resignation, retirement, retrenchment, exit interview</li>
            </ul>
            <p><strong>Comparison table padhate hue:</strong> Personnel = administrative, reactive, people as cost; HRM = developmental, proactive, people as asset / business partner; decisions shared with line managers.</p>
            <p><strong>Line–staff:</strong> HR ke paas apne department mein line authority hoti hai; baaki departments ko advice/support staff role se milta hai. Hiring decision usually line manager ke paas, process quality HR ensure karta hai.</p>
            <p><strong>Close:</strong> “Agle module mein Strategic HRM — kaise HR policies business strategy se align hoti hain.”</p>
          `
        },
        {
          id: "u1c",
          code: "1C",
          title: "Strategic HRM — Aligning People with Business",
          duration: "60 min",
          outline: [
            "Meaning of SHRM (10 min)",
            "Strategy–HR fit examples (20 min)",
            "HR as business partner (15 min)",
            "High-performance work idea (intro) (10 min)",
            "Summary (5 min)"
          ],
          script: `
            <p>“Strategic HRM ka matlab hai — HR policies aur practices ko business strategy ke saath align karna, taaki people practices competitive advantage bane.”</p>
            <p><strong>Examples bolkar samjhao:</strong></p>
            <ul>
              <li>Cost leadership → lean staffing, multi-skilling, efficiency focus</li>
              <li>Differentiation / innovation → quality hiring, learning culture, autonomy</li>
              <li>Growth / expansion → fast hiring, strong onboarding, leadership pipeline</li>
            </ul>
            <p>“HR ab sirf record-keeper nahi — business partner hai. Poochein: Humare talent decisions se revenue, quality, customer experience kaise badlega?”</p>
            <p><strong>Close:</strong> “Agle module mein Human Resource Planning ka introduction — numbers aur skills dono.”</p>
          `
        },
        {
          id: "u1d",
          code: "1D",
          title: "Human Resource Planning — Process & Gap Actions",
          duration: "60 min",
          outline: [
            "Meaning & importance of HRP (10 min)",
            "HRP process steps (15 min)",
            "Demand & supply forecasting (20 min)",
            "Shortage / surplus actions (10 min)",
            "Unit 1 recap (5 min)"
          ],
          script: `
            <p>“Human Resource Planning ensure karti hai — right number of people, right skills, right jobs, right time, right cost.”</p>
            <p><strong>Process:</strong> objectives → demand forecast → supply forecast → gap analysis → action plan → review.</p>
            <p><strong>Demand methods:</strong> managerial judgment, ratio-trend, work-study, Delphi, statistical models.</p>
            <p><strong>Supply:</strong> internal (skills inventory, succession, Markov) + external (labour market, campuses, demographics).</p>
            <p><strong>Shortage:</strong> recruit, OT, temps, train, improve retention. <strong>Surplus:</strong> freeze hiring, redeploy, retrain, VRS — layoff last legal option.</p>
            <p><strong>Unit close:</strong> “Unit 1 complete — Foundation ready. Unit 2 mein Job Analysis, Recruitment aur Selection detail mein aayenge. Dhanyavaad.”</p>
          `
        }
      ],
      notes: [
        {
          heading: "e-Content notes — key exam points",
          html: `
            <ul>
              <li>HRM = acquire + develop + motivate + retain</li>
              <li>Remember Flippo & Dessler definitions</li>
              <li>Four objective levels: societal / organisational / functional / personal</li>
              <li>HRM ≠ Personnel (asset vs cost; proactive vs reactive)</li>
              <li>SHRM = alignment of HR with business strategy</li>
              <li>HRP process + shortage/surplus actions are frequent long answers</li>
            </ul>
          `
        }
      ],
      quadrants: {
        q1: [
          "4 recorded modules (1A–1D) = 4 hours video",
          "Slide deck matching module outlines",
          "Optional 5-min unit trailer"
        ],
        q2: [
          "Unit notes + definition sheet",
          "Pre-read: evolution of HR / people as asset",
          "Post-read: one SHRM company short article",
          "Glossary: SHRM, HRP, KSA, attrition"
        ],
        q3: [
          "10 MCQs on Unit 1",
          "Forum: HR cost centre or profit partner?",
          "Self-check short answers before live hour"
        ]
      }
    },
    {
      id: "u2",
      number: 2,
      title: "Talent Acquisition",
      short: "Job analysis, recruitment, selection, induction",
      hours: "4 hrs recorded (e-Tutorial)",
      topics:
        "Job analysis (JD/JS); job design; recruitment sources; selection process; tests & interviews; induction",
      summary:
        "How organisations define jobs and bring the right talent in. Record 4 hours across modules 2A–2D.",
      recordTip: "For JD/JS module, screen pe blank template open karke live-demo style record karein.",
      modules: [
        {
          id: "u2a",
          code: "2A",
          title: "Job Analysis & Job Design",
          duration: "60 min",
          outline: [
            "Job analysis meaning & outputs (15 min)",
            "Process & methods of data collection (15 min)",
            "JD vs JS with example (15 min)",
            "Job design: enlarge / enrich / rotate (15 min)"
          ],
          script: `
            <p>“Job Analysis job ka systematic study hai — duties, responsibilities, conditions, aur human requirements.”</p>
            <p><strong>Do outputs:</strong> Job Description = kya kaam hai; Job Specification = kaun kar sakta hai (education, skills, experience).”</p>
            <p>“Process: identify job → decide info → collect data (interview/questionnaire/observation) → verify → write JD/JS → update.”</p>
            <p><strong>Job design:</strong> enlargement = more similar tasks; enrichment = more responsibility/autonomy; rotation = move across jobs. Enrichment ≠ enlargement — yeh common trap hai.”</p>
          `
        },
        {
          id: "u2b",
          code: "2B",
          title: "Recruitment — Sources & Factors",
          duration: "60 min",
          outline: [
            "Meaning of recruitment (5 min)",
            "Internal sources + pros/cons (20 min)",
            "External sources + pros/cons (25 min)",
            "Factors affecting recruitment (10 min)"
          ],
          script: `
            <p>“Recruitment prospective employees ko search karke apply karne ke liye attract karna hai.”</p>
            <p><strong>Internal:</strong> promotion, transfer, job posting, referrals — cheap, fast, known performance; but limited pool, politics, less fresh ideas.</p>
            <p><strong>External:</strong> ads, campus, consultants, portals, walk-ins — wider choice & fresh talent; costlier & longer.</p>
            <p>“Factors: employer brand, pay policy, labour market, law/reservation, job location.”</p>
          `
        },
        {
          id: "u2c",
          code: "2C",
          title: "Selection Process, Tests & Interviews",
          duration: "60 min",
          outline: [
            "Selection steps (15 min)",
            "Types of tests (15 min)",
            "Interview types + STAR (20 min)",
            "Bias errors to avoid (10 min)"
          ],
          script: `
            <p>“Selection best fit choose karna hai. Yeh mostly a rejection process hai — filter karte jao.”</p>
            <p><strong>Steps:</strong> screening → tests → interview(s) → background check → medical (if needed) → offer → joining/onboarding.</p>
            <p><strong>Tests:</strong> cognitive, aptitude, trade, personality, situational judgment / assessment centre.</p>
            <p><strong>STAR interview:</strong> Situation–Task–Action–Result. Structured interview + scorecard = fairer hiring.</p>
            <p><strong>Bias:</strong> halo, stereotype, similarity-to-me, first impression — naam lekar warn karein.”</p>
          `
        },
        {
          id: "u2d",
          code: "2D",
          title: "Induction / Onboarding & Unit Wrap",
          duration: "60 min",
          outline: [
            "Induction objectives (15 min)",
            "What to cover in first 90 days (20 min)",
            "Campus hiring / offer dropouts mini case (15 min)",
            "Unit 2 recap (10 min)"
          ],
          script: `
            <p>“Induction naye employee ko culture, policies, people aur role se introduce karta hai. First 90 days critical hote hain — early attrition yahin se kam hota hai.”</p>
            <p>“Cover: rules, safety, benefits, role clarity, buddy support, quick wins.”</p>
            <p><strong>Mini case prompt:</strong> campus offers late reject ho rahe hain — brand, candidate experience, pre-boarding kya improve karein?”</p>
            <p><strong>Close:</strong> “Unit 2 complete — Talent Acquisition done. Unit 3 Training, Development aur Performance Management.”</p>
          `
        }
      ],
      notes: [
        {
          heading: "e-Content notes — key exam points",
          html: `
            <ul>
              <li>JD vs JS difference is a must-write short answer</li>
              <li>Enlargement (horizontal) vs Enrichment (vertical)</li>
              <li>Internal vs external recruitment — always write pros & cons</li>
              <li>Full selection process in order</li>
              <li>Structured interviews reduce bias</li>
            </ul>
          `
        }
      ],
      quadrants: {
        q1: ["Modules 2A–2D recorded (4 hrs)", "JD/JS screen demo", "STAR interview demo clip"],
        q2: ["Unit notes + JD/JS blank templates", "Pre-read on employer branding", "Post-read on interview bias"],
        q3: ["Quiz 1", "Write JD+JS for one role", "Forum on campus offer dropouts"]
      }
    },
    {
      id: "u3",
      number: 3,
      title: "Learning, Development & Performance",
      short: "Training, career development, appraisal systems",
      hours: "4 hrs recorded (e-Tutorial)",
      topics:
        "Training vs development; TNI; methods; Kirkpatrick; career/MDP; performance appraisal methods; errors; feedback",
      summary:
        "How organisations build capability and manage performance. Record 4 hours (3A–3D).",
      recordTip: "Kirkpatrick levels board/slide pe 1–4 clearly dikhakar record karein — exam favourite.",
      modules: [
        {
          id: "u3a",
          code: "3A",
          title: "Training & Development — Concepts & TNI",
          duration: "60 min",
          outline: [
            "Training vs Development vs Education (15 min)",
            "Why training fails without need analysis (10 min)",
            "TNI: organisation–task–person (25 min)",
            "Summary (10 min)"
          ],
          script: `
            <p>“Training present job performance improve karti hai; Development future roles ke liye prepare karti hai.”</p>
            <p><strong>TNI three levels:</strong> Organisational analysis; Task/job analysis; Person analysis. Sources: appraisal, complaints, new tech, accidents, quality issues.”</p>
          `
        },
        {
          id: "u3b",
          code: "3B",
          title: "Training Methods & Kirkpatrick Evaluation",
          duration: "60 min",
          outline: [
            "On-the-job methods (15 min)",
            "Off-the-job methods (15 min)",
            "Kirkpatrick 4 levels with examples (25 min)",
            "Transfer of training (5 min)"
          ],
          script: `
            <p><strong>On-the-job:</strong> coaching, mentoring, job rotation, apprenticeship, understudy.</p>
            <p><strong>Off-the-job:</strong> lecture, case, role play, games, vestibule, e-learning, simulation.</p>
            <p><strong>Kirkpatrick:</strong> 1 Reaction → 2 Learning → 3 Behaviour → 4 Results. Happy smiley (level 1) kaafi nahi — job pe use aur business metric chahiye.”</p>
          `
        },
        {
          id: "u3c",
          code: "3C",
          title: "Performance Appraisal — Objectives & Methods",
          duration: "60 min",
          outline: [
            "PA meaning & objectives (15 min)",
            "Traditional methods (15 min)",
            "Modern: MBO, BARS, 360, Assessment Centre (25 min)",
            "Summary (5 min)"
          ],
          script: `
            <p>“Performance Appraisal employee ke job performance aur potential ka systematic evaluation hai.”</p>
            <p><strong>Objectives:</strong> promotion/increment, training need, feedback, validate hiring/training, counselling.</p>
            <p><strong>Modern methods detail:</strong> MBO = joint goals; BARS = behaviour anchors; 360 = multi-rater; Assessment Centre = multiple exercises + assessors.”</p>
          `
        },
        {
          id: "u3d",
          code: "3D",
          title: "Rating Errors, Feedback & Unit Wrap",
          duration: "60 min",
          outline: [
            "Common rating errors (20 min)",
            "Effective feedback guidelines (20 min)",
            "Career development / succession intro (10 min)",
            "Unit 3 recap (10 min)"
          ],
          script: `
            <p><strong>Errors:</strong> halo/horn, central tendency, leniency/strictness, recency, similar-to-me.</p>
            <p><strong>Feedback:</strong> behaviour-based, specific, balanced, action plan + follow-up. Continuous check-ins > annual surprise.</p>
            <p><strong>Close:</strong> “Unit 3 complete. Unit 4 Compensation aur Employee Relations / IR.”</p>
          `
        }
      ],
      notes: [
        {
          heading: "e-Content notes — key exam points",
          html: `
            <ul>
              <li>Training vs Development table</li>
              <li>Kirkpatrick 4 levels with one example each</li>
              <li>MBO and 360-degree explained</li>
              <li>List rating errors + how to reduce (training, evidence, calibration)</li>
            </ul>
          `
        }
      ],
      quadrants: {
        q1: ["Modules 3A–3D (4 hrs)", "Kirkpatrick diagram slide", "Feedback demo dialogue"],
        q2: ["Unit notes", "Sample appraisal form annotated", "Post-read: training that did not transfer"],
        q3: ["Quiz 2", "Map failed training to Kirkpatrick", "Write a behaviour-based feedback script"]
      }
    },
    {
      id: "u4",
      number: 4,
      title: "Compensation & Employee Relations",
      short: "Pay systems, incentives, IR, grievance, discipline",
      hours: "4 hrs recorded (e-Tutorial)",
      topics:
        "Compensation components; wage policy; job evaluation; incentives; benefits; IR system; unions; collective bargaining; grievance; discipline",
      summary:
        "Rewards that motivate, and relationships that keep workplace peace. Record 4 hours (4A–4D).",
      recordTip: "IR module mein 3 actors (management–union–government) diagram zaroor use karein.",
      modules: [
        {
          id: "u4a",
          code: "4A",
          title: "Compensation Management — Components & Objectives",
          duration: "60 min",
          outline: [
            "Total compensation components (20 min)",
            "Objectives of sound wage policy (20 min)",
            "Internal equity vs external competitiveness (15 min)",
            "Summary (5 min)"
          ],
          script: `
            <p>“Compensation = basic + allowances + incentives/variable pay + benefits + perks + non-financial rewards (recognition, growth, flexibility).”</p>
            <p><strong>Wage policy objectives:</strong> attract, retain, internal equity, external competitiveness, motivate, legal compliance, ability to pay.”</p>
          `
        },
        {
          id: "u4b",
          code: "4B",
          title: "Job Evaluation, Incentives & Benefits",
          duration: "60 min",
          outline: [
            "Job evaluation meaning & methods (20 min)",
            "Incentive plans — individual/group/org (20 min)",
            "Statutory vs voluntary benefits (15 min)",
            "Total rewards idea (5 min)"
          ],
          script: `
            <p>“Job evaluation job ki relative worth nikalta hai — person nahi, job ko value karta hai. Methods: ranking, grading, factor comparison, point rating.”</p>
            <p>“Good incentive: clear standard, fair, timely, understood, linked to controllable results.”</p>
            <p>“Benefits: PF/ESI/gratuity/maternity (statutory themes) + voluntary welfare. Total Rewards = pay + benefits + work-life + career + recognition.”</p>
          `
        },
        {
          id: "u4c",
          code: "4C",
          title: "Industrial Relations, Unions & Collective Bargaining",
          duration: "60 min",
          outline: [
            "IR meaning & actors (15 min)",
            "Objectives of good IR (10 min)",
            "Trade unions — meaning & functions (15 min)",
            "Collective bargaining process (20 min)"
          ],
          script: `
            <p>“Industrial Relations management, workers/unions aur government ke beech employment relationship ka system hai.”</p>
            <p><strong>Objectives:</strong> peace, fair conditions, voice, less conflict, productivity + trust.</p>
            <p><strong>Collective bargaining steps:</strong> prepare → negotiate → agreement → implement → review. Styles: distributive vs integrative.”</p>
          `
        },
        {
          id: "u4d",
          code: "4D",
          title: "Grievance, Discipline & Unit Wrap",
          duration: "60 min",
          outline: [
            "Grievance meaning & procedure (20 min)",
            "Discipline & natural justice (20 min)",
            "Workers’ participation snapshot (10 min)",
            "Unit 4 recap (10 min)"
          ],
          script: `
            <p>“Grievance = work related dissatisfaction communicated by employee. Typical path: supervisor → higher manager → HR/IR → committee → arbitration as policy.”</p>
            <p><strong>Natural justice:</strong> charge sheet, opportunity to be heard, unbiased enquiry, speaking order — exam mein likhna zaroori.”</p>
            <p><strong>Close:</strong> “Unit 4 complete. Last unit — Labour law snapshot, analytics aur contemporary HR.”</p>
          `
        }
      ],
      notes: [
        {
          heading: "e-Content notes — key exam points",
          html: `
            <ul>
              <li>Components of compensation + wage policy objectives</li>
              <li>Job evaluation values the job, not the person</li>
              <li>IR actors and collective bargaining steps</li>
              <li>Natural justice steps in discipline</li>
            </ul>
          `
        }
      ],
      quadrants: {
        q1: ["Modules 4A–4D (4 hrs)", "Incentive plan critique demo", "Grievance flowchart slide"],
        q2: ["Unit notes + benefits checklist", "Pre-read on total rewards", "Post-read on industrial peace"],
        q3: ["Quiz 3", "Critique one incentive plan", "Case reflection on OT conflict"]
      }
    },
    {
      id: "u5",
      number: 5,
      title: "Labour Framework, Analytics & Contemporary HR",
      short: "Labour laws snapshot, metrics, digital HR, trends",
      hours: "4 hrs recorded (e-Tutorial)",
      topics:
        "Why managers need labour law literacy; key acts & codes overview; HR metrics/analytics; HRIS/digital HR; emerging trends; course integration",
      summary:
        "Close the course with compliance literacy, data-minded HR, and future-of-work themes. Record 4 hours (5A–5D).",
      recordTip: "Law module mein clearly bolo: concepts for managers; current notification status Coordinators / latest rules se verify.",
      modules: [
        {
          id: "u5a",
          code: "5A",
          title: "Labour Laws Snapshot for Managers",
          duration: "60 min",
          outline: [
            "Why HR/managers need law (10 min)",
            "Classic acts overview table (30 min)",
            "Four Labour Codes map (15 min)",
            "Disclaimer / update habit (5 min)"
          ],
          script: `
            <p>“Managers ko working literacy chahiye — penalties avoid, rights protect, fair separations, safe workplace.”</p>
            <p><strong>Touch classic themes:</strong> Factories (health/safety/hours); Industrial Disputes (strikes, layoff, retrenchment themes); Trade Unions; wages/bonus themes; PF/ESI/gratuity/maternity; contract labour themes.</p>
            <p><strong>Four Codes:</strong> Wages; Industrial Relations; Social Security; OSH & Working Conditions. Bolo: state rules/notification status confirm with Coordinators.</p>
          `
        },
        {
          id: "u5b",
          code: "5B",
          title: "Managerial Compliance Checklist & POSH note",
          duration: "60 min",
          outline: [
            "Registers, appointment letters, working hours (20 min)",
            "Safety & wellbeing basics (15 min)",
            "Fair separation practices (15 min)",
            "Ethics of compliance (10 min)"
          ],
          script: `
            <p>“Checklist mindset: appointment letters, attendance/wage records, OT norms, leave, safety, respectful workplace including POSH compliance, lawful separation process.”</p>
            <p>“Cost cutting by breaking law — short-term saving, long-term risk. Ethical + legal compliance is good management.”</p>
          `
        },
        {
          id: "u5c",
          code: "5C",
          title: "HR Analytics, Metrics & Digital HR",
          duration: "60 min",
          outline: [
            "Why measure HR (10 min)",
            "Core metrics table (25 min)",
            "Descriptive → predictive → prescriptive (15 min)",
            "HRIS / ATS / caution on AI bias (10 min)"
          ],
          script: `
            <p><strong>Metrics:</strong> attrition, time-to-hire, cost-per-hire, training hours/ROI signals, absenteeism, revenue per employee, engagement/eNPS.</p>
            <p>“Analytics maturity: what happened → who may leave → what action to take. Digital HR helps, but fairness audits zaroori hain.”</p>
          `
        },
        {
          id: "u5d",
          code: "5D",
          title: "Emerging Trends & Full Course Integration",
          duration: "60 min",
          outline: [
            "Hybrid work, gig, DEI, EX, wellbeing, Green HRM (25 min)",
            "Link back to all 5 units (20 min)",
            "Exam strategy & farewell (15 min)"
          ],
          script: `
            <p>“Trends: hybrid/remote, gig talent, DEI, employee experience, mental health, Green HRM/ESG people practices, employer branding.”</p>
            <p><strong>Course thread:</strong> Unit1 foundation/strategy → Unit2 acquire → Unit3 develop & appraise → Unit4 reward & relate → Unit5 comply & measure.</p>
            <p><strong>Final line:</strong> “Technology tools badal sakti hai — fair treatment, competence aur trust hi great HR banate hain. Yeh raha aapka 20-hour recorded e-Tutorial pack across 5 units. Best wishes.”</p>
          `
        }
      ],
      notes: [
        {
          heading: "e-Content notes — key exam points",
          html: `
            <ul>
              <li>Managerial implications of labour themes > rote section numbers</li>
              <li>Four Labour Codes names</li>
              <li>HR metrics list with meaning</li>
              <li>At least 5 emerging trends with one line each</li>
              <li>Integrate answers with earlier units for long questions</li>
            </ul>
          `
        }
      ],
      quadrants: {
        q1: ["Modules 5A–5D (4 hrs)", "Acts/codes overview slide", "Metrics dashboard walkthrough"],
        q2: ["Law snapshot notes + metrics glossary", "Trend brief", "Full-course revision sheet"],
        q3: ["Quiz 4", "Metrics worksheet", "Group case / project wrap + end-term checklist"]
      }
    }
  ],

  questions: [
    {
      title: "2-Mark / Short (from 5 Units)",
      items: [
        "Define HRM.",
        "What is Strategic HRM?",
        "JD vs JS — difference.",
        "What is induction?",
        "Kirkpatrick Level 3 means what?",
        "What is job evaluation?",
        "Define grievance.",
        "Name the four Labour Codes.",
        "What is attrition rate?",
        "List two internal sources of recruitment."
      ]
    },
    {
      title: "5–8 Mark / Medium",
      items: [
        "Explain scope/functions of HRM.",
        "HRM vs Personnel Management.",
        "Process of Human Resource Planning.",
        "Internal vs external recruitment.",
        "Selection process steps.",
        "Training methods with examples.",
        "Common appraisal errors and remedies.",
        "Collective bargaining — meaning and steps.",
        "Objectives of a sound wage policy."
      ]
    },
    {
      title: "10–15 Mark / Long",
      items: [
        "“HRM is a strategic business partner.” Discuss with Unit 1–5 link.",
        "Design a basic talent acquisition system (job analysis to induction).",
        "Explain performance management with modern methods.",
        "Compensation + IR together create employee engagement — discuss.",
        "How HR analytics and labour compliance support managerial decisions."
      ]
    },
    {
      title: "Applied prompts (live hour / forum)",
      items: [
        "High early attrition in 90 days — diagnose onboarding.",
        "Sales up 30%, hiring frozen — HRP actions?",
        "All rated ‘average’ — fix appraisal culture.",
        "Compulsory OT conflict — IR approach."
      ]
    }
  ],

  cases: [
    {
      title: "Case 1 — Campus Offer Dropouts (Unit 2)",
      body: `
        <p><strong>Situation:</strong> 40 campus selects; 18 late offer declines.</p>
        <p><strong>Use in:</strong> Live hour after Unit 2 recording; forum mentoring.</p>
        <p><strong>Teaching points:</strong> employer brand, candidate experience, pre-boarding, buffer hiring.</p>
      `
    },
    {
      title: "Case 2 — Training Did Not Transfer (Unit 3)",
      body: `
        <p><strong>Situation:</strong> Soft-skills training gets great reaction scores; customer metrics unchanged.</p>
        <p><strong>Teaching points:</strong> Kirkpatrick 3–4, manager support, aligned incentives.</p>
      `
    },
    {
      title: "Case 3 — Appraisal Politics (Unit 3/4)",
      body: `
        <p><strong>Situation:</strong> Ratings feel relationship-based; top talent leaving.</p>
        <p><strong>Teaching points:</strong> structured goals, calibration, evidence logs, rater training.</p>
      `
    },
    {
      title: "Case 4 — Overtime Conflict (Unit 4/5)",
      body: `
        <p><strong>Situation:</strong> Compulsory OT announced; union cites no consultation + fatigue risk; slowdown begins.</p>
        <p><strong>Teaching points:</strong> IR consultation, safety, temporary capacity, trust repair, compliance mindset.</p>
      `
    }
  ]
};
