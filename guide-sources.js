// Sources shown in the "Where to find information" map of The Key for Sussex, with access steps,
// Tech-specific use and where each resource lives. Read on 1 Dec 2026 from the MBA2028 Career Portal
// course on Canvas (Career Centre pages and sector guides), GraduatesFirst's sign-in page and public sites.
// Text is written in our own words: LBS documents are linked where they live (LBS login), never copied here.
const C = "2026-12-01";
const CANVAS = "https://learning.london.edu/courses/12248/pages/";
const R = (label, url, kind, note) => ({label, url, kind, note: note || ""}); // kind: lbs (LBS login) | web | file (download built into this page)

const sources = [
  {id: "careercentre", group: "lbs", name: "Career Centre", short: "Sector advisers, 1:1s, peer leaders",
   types: ["practice", "insight", "jobs"], best: "Getting a plan for Tech recruiting and practising interviews with someone who knows the sector.",
   what: "The Career Centre runs sector teams. For Tech, Media & Telecoms the sector adviser is David Morris; FinTech is led by Ania Mirkowska; HealthTech and ClimateTech list David Morris and Lizzie Turner (Relationship Manager). Peer leaders (second-years) help from September to May.",
   steps: ["Open Career Portal Plus (12twenty) and go to Appointments", "Book a 1:1 with the Tech sector team or a career coach (open after orientation)", "Ask for a peer leader in your sector (September–May)", "Bring your target list and CV to the meeting"],
   tech: ["Tech Careers Evenings run on campus between February and May: FinTech recruiters join those rather than giving presentations", "Ask the adviser which companies run structured MBA programmes this year (e.g. Amazon, Samsung GSG) and which hire directly"],
   resources: [R("Book a 1:1", "https://lbs.12twenty.com/appointments/", "lbs"), R("Professional Standards for Students (incl. non-attendance policy)", CANVAS + "how-do-i", "lbs", "Canvas · Career Portal → How do I")]},

  {id: "canvas", group: "lbs", name: "Career Portal (Canvas)", short: "Sector guides, templates, directories",
   types: ["insight", "practice", "people"], best: "Understanding how Tech hires, and finding the Career Centre's templates, guides and internship directories.",
   what: "The Career Portal course on Canvas is the Career Centre's handbook: interactive sector guides (TMT, FinTech, HealthTech, ClimateTech), how hiring works for MBAs, and downloadable guides and examples hosted on LBS's file service.",
   steps: ["Open Canvas (learning.london.edu) with your LBS account", "Open the course \"Career Portal\" for your programme", "Sectors: pick Technology Media and Telecoms, FinTech, HealthTech or ClimateTech", "Use full-screen on the interactive guide and open each tile (Roles, Hiring process, Interview prep, Further insights)"],
   tech: ["Outreach, per the Career Centre: find what you share (same event, school or past employer), say it in one line, ask for 20 minutes, and chase only once after 1–2 weeks", "TMT guide: most Tech employers hire year-round into open roles, often about three months before the start date; only a few run structured MBA programmes", "Strategy roles usually include a case interview, not always about Tech", "Product management roles at some companies (e.g. Google, Meta) may ask for a technical degree; SQL, Python and advanced Excel help everywhere"],
   resources: [
     R("Sample outreach messages (PDF)", CANVAS + "build-relationships-2", "lbs", "Build relationships → \"our very own outreach message creations\""),
     R("Preparing your outreach messages (interactive)", CANVAS + "build-relationships-2", "lbs", "Build relationships: pick how well you know the person, then four steps: research the shared link, state the connection, make a specific ask (e.g. 20 minutes this week), follow up once after 1–2 weeks"),
     R("Internship directories and employment reports", CANVAS + "market-research", "lbs", "Market research → Employment reports and Internship Directories. Contains classmates' personal data: for your own use only"),
     R("Student Directory guide (Career Portal Plus)", CANVAS + "market-research", "lbs", "Market research"),
     R("Technology Interview Guide", CANVAS + "technology-media-and-telecoms", "lbs", "TMT guide → Interview Prep"),
     R("Example cover letter paragraphs · application forms · online tests handout", CANVAS + "application-process", "lbs", "Application process"),
     R("Interview preparation process and alumni advice", CANVAS + "selection-process", "lbs", "Selection process"),
     R("Tech internships at LBS, 2022–2025 (counts by company, no names)", "tech-internships", "file"),
     R("Outreach templates for Tech (The Key)", "outreach-templates", "file")]},

  {id: "12twenty", group: "lbs", name: "Career Portal Plus (12twenty)", short: "Jobs, events, Job IQ, 1:1s",
   types: ["jobs", "insight", "people"], best: "Finding open internships and deadlines, and how many LBS students a company hires.",
   what: "LBS's jobs platform: postings, employer events, appointment booking, a resource library and Job IQ (past LBS hires, salaries and how people got the job).",
   steps: ["Go to lbs.12twenty.com and sign in with your LBS account", "Jobs: filter by Internship and an industry starting with \"Tech\"", "Companies → a company → Research tab for Job IQ", "Save searches to get alerts"],
   tech: ["Structured MBA programmes (e.g. Amazon) are advertised here in the autumn, with interviews September–November", "FinTech summer internships are usually posted between January and July", "Check Job IQ before a coffee chat: how many LBS hires and through which channel"],
   resources: [R("Career Portal Plus", "https://lbs.12twenty.com", "lbs"), R("Resource library", "https://lbs.12twenty.com/resource-library/", "lbs")]},

  {id: "gf", group: "lbs", name: "GraduatesFirst", short: "Online test and video interview practice",
   types: ["practice", "insight"], best: "Practising the online tests and video interviews a company uses, before you apply.",
   what: "A practice platform licensed by LBS, with four areas in the left menu. Home: four intro videos, an \"Assessment Selection\" wizard (industry package → assessment package → finish) and the 2026/27 Employer Job Application Guides (148 companies, searchable). My Practice: the tests picked for you, plus every test type (numerical, verbal, logical, abstract, diagrammatic, spatial, game assessments, video interview, personality, situational judgement, coding, Watson Glaser and more). My Results: your scores. My Learning: short videos filtered by topic (interview, CV, assessment centre, each test type).",
   steps: ["Go to app.graduatesfirst.com/LONDON", "Under \"Login using\", click Current LBS student (not the username and password boxes)", "Sign in with your LBS account (the school's Microsoft sign-in) and tick \"Stay signed in\"", "First visit: on Home, choose the Technology industry package (and any other sector you are targeting), then finish the wizard", "Open My Practise: your packages appear there, with one button per test", "Before an application: on Home, search the Employer Job Application Guides for the company and read its process"],
   tech: ["The Technology package in My Practise holds: Abstract Reasoning (ART2), Technology SJT (situational judgement), a Technology video interview, Coding assessments and Assessment Exercises", "Coding practice covers Python, C# and other languages at Easy, Medium, Hard or Mixed level: useful if a product or data role includes a coding screen", "Company guides for Tech and Tech-adjacent employers include Amazon, Google, Apple, Microsoft, Meta, IBM, Intel, Samsung, ASML, HP, Revolut, Visa, Mastercard, American Express, Capital One, Bloomberg, LSEG, Expedia, Sage, Vodafone, Sky, BT and Dyson", "Amazon's 2026/27 guide says corporate and student roles take a work style assessment and/or a work sample simulation, and software roles a coding test; it links each to the matching practice in My Practise", "In My Learning, filter by Interview for STAR and \"Why this company?\" answers, and by Game for gamified tests (Arctic Shores, Pymetrics)", "Guides are written for all levels (many for graduate schemes): check the MBA process with the Career Centre and second-years"],
   resources: [R("GraduatesFirst (LBS)", "https://app.graduatesfirst.com/LONDON", "lbs"),
     R("My Practise (your packages)", "https://app.graduatesfirst.com/LONDON#home/mypractice", "lbs"),
     R("My Learning (videos by topic)", "https://app.graduatesfirst.com/LONDON#home/youtubevideos", "lbs"),
     R("Coding assessments", "https://app.graduatesfirst.com/LONDON#home/assessment/22", "lbs"),
     R("Video interview practice", "https://app.graduatesfirst.com/LONDON#home/assessment/8", "lbs"),
     R("Amazon guide 2026/27", "https://app.graduatesfirst.com/LONDON#Home/EmployerJobGuide/1620", "lbs", "Example of a company guide: process, tests and free practice questions"),
     R("All company guides", "https://app.graduatesfirst.com/LONDON#home/overview", "lbs", "Home → 2026/27 Employer Job Application Guides → search the company")]},

  {id: "aced", group: "lbs", name: "Aced (formerly Exponent) · Attensi", short: "Tech interview courses and mocks",
   types: ["practice"], best: "Preparing product, strategy and BizOps interviews with real questions from Tech companies.",
   what: "Aced, recommended in the Career Centre's TMT guide, has interview courses for product management, BizOps and strategy, product marketing and data roles, peer mock interviews, company guides and real interview questions. Attensi is the Career Centre's interview-practice hub for fit interviews.",
   steps: ["Aced: open the sign-up page", "Use your LBS email (it must be your school email)", "Create a password and click Get started", "Attensi: open portal.attensi.com/lbs and sign in with LBS"],
   tech: ["Start with the course for your target role (PM, BizOps, PMM)", "Book peer mocks a few weeks before interviews"],
   resources: [R("Aced sign-up", "https://www.tryexponent.com/signup", "web"), R("Attensi (LBS)", "https://portal.attensi.com/lbs", "lbs")]},

  {id: "mylbs", group: "lbs", name: "myLBS", short: "Alumni and student directory",
   types: ["people"], best: "Finding LBS alumni and second-years to ask for a coffee chat.",
   what: "The LBS community directory: alumni and students by organisation, role, location and programme, with what they are open to (mentoring, hiring alumni, student projects).",
   steps: ["Go to mylbs.london.edu and sign in", "People → More filters → Organisations: type the exact company name", "Filter by programme year: second-years (MBA2027) know the latest process", "Note who is open to being contacted or mentoring"],
   tech: ["Pair it with the internship directories: they show which classmates interned where", "Write to people with a specific question, not a request for a job"],
   resources: [R("myLBS", "https://mylbs.london.edu/", "lbs")]},

  {id: "clubs", group: "lbs", name: "Clubs and library", short: "Tech Club, PitchBook, news access",
   types: ["people", "insight"], best: "Meeting people in the sector and researching companies in depth.",
   what: "Student clubs (Technology, Entrepreneurship, PE & VC) bring speakers and treks. The library gives access to PitchBook, The Economist, FT and other databases.",
   steps: ["Join clubs at clubs.london.edu", "Library → Databases A–Z for PitchBook; register for The Economist via the library"],
   tech: ["Build your target list from VC portfolios and recent funding rounds in PitchBook: funded growth-stage companies are more likely to hire", "Attend Crack-a-Case sessions (Consulting Club) for strategy-role case interviews"],
   resources: [R("Clubs", "https://clubs.london.edu/", "lbs"), R("Library databases", "https://library.london.edu/az/databases", "lbs")]},

  {id: "linkedin", group: "ext", name: "LinkedIn", short: "People, posts and job ads", url: "https://www.linkedin.com", urlLabel: "linkedin.com",
   plans: [{"name":"Free","price":"£0","what":"Job posts, Easy Apply, connect with classmates and colleagues, recommendations"},{"name":"Premium Career","price":"Price shown at checkout (not on LinkedIn's public page; not checked yet)","what":"Top-applicant jobs, AI insights on job posts, who viewed your profile (365 days), 5 InMails a month, profile and message writing help, LinkedIn Learning. Free trial available"},{"name":"Premium Business / Sales Navigator","price":"Not checked yet","what":"For sales and business development: more searches and InMails. Rarely needed for internship recruiting"}], plansSrc: {"label":"LinkedIn · Compare Career plans","url":"https://premium.linkedin.com/careers/compare-plans","checked":"2026-12-01"},
   types: ["people", "jobs", "insight"], best: "Seeing who works where, their career path, and reaching out.",
   what: "The main tool to find alumni at a company and follow what its leaders talk about.",
   steps: ["Search the company → People → filter School: London Business School", "Check the interviewer's profile before an interview", "Keep your profile current and join groups in your field"],
   tech: ["Follow founders and executives: what they post often shows the business's current challenges", "Keep connection notes under 300 characters and specific"],
   resources: [R("LinkedIn", "https://www.linkedin.com", "web"), R("LinkedIn essentials (Know-How blog)", "https://know-how.london.edu/", "web")]},

  {id: "hunter", group: "ext", name: "Hunter.io", short: "Find work emails of people outside LBS", url: "https://hunter.io", urlLabel: "hunter.io",
   plans: [{"name":"Free","price":"£0","what":"50 credits a month (Email Finder, Email Verifier and Domain Search use credits), 1 connected email account. Enough for a handful of contacts a week"},{"name":"Starter","price":"£41/month, or £28/month paid yearly (£336)","what":"2,000 credits a month, auto-verification, lead enrichment, 3 email accounts"},{"name":"Growth","price":"£125/month, or £87/month paid yearly (£1,044)","what":"10,000 credits a month, 10 email accounts"},{"name":"Scale · Enterprise","price":"£175/month paid yearly · custom","what":"25,000 credits a month or more: for sales teams, not students"}], plansSrc: {"label":"hunter.io/pricing","url":"https://hunter.io/pricing","checked":"2026-12-01"},
   types: ["people"], best: "Finding the work email of someone outside the LBS network when LinkedIn gets no reply.",
   what: "Hunter finds and checks professional email addresses: Domain Search lists the public emails at a company, Email Finder guesses a person's address from name and company, and Email Verifier checks it. Each search uses credits; the free plan gives 50 a month.",
   steps: ["Create an account at hunter.io", "Email Finder: type first name, last name and the company's website", "Look at the confidence score and verify the address before writing", "Note the source and date next to the contact in your CRM"],
   tech: ["Use it after myLBS and LinkedIn, for people with no LBS link", "One short, specific email; follow up once after about a week"],
   resources: [R("Hunter.io", "https://hunter.io", "web")]},

  {id: "careers", group: "ext", name: "Company careers sites", short: "Official roles and processes",
   plans: [{"name":"Free","price":"£0","what":"Job alerts by email after creating a candidate account"}], plansSrc: {"label":"Company careers sites","url":"","checked":"2026-12-01"},
   types: ["jobs", "insight"], best: "Official dates, eligibility and the values interviews test.",
   what: "Most Tech employers advertise roles directly on their careers pages, open to the whole market.",
   steps: ["Create job alerts on each target company's careers site", "Read the values or principles page before writing your stories"],
   tech: ["Be a power user of the product before interviews: interviewers ask what you like and what you'd change"],
   resources: []},

  {id: "boards", group: "ext", name: "Start-up job boards", short: "Roles at start-ups and scale-ups",
   types: ["jobs"], best: "Finding the start-up roles that never reach Career Portal Plus.",
   what: "Job boards suggested in the Career Centre's TMT guide for start-ups, scale-ups and VC-backed companies.",
   steps: ["Pick two or three boards and set alerts", "Cross-check each company on LinkedIn and PitchBook"],
   tech: ["Wellfound, Welcome to the Jungle, Work in Startups, Escape the City, Jumpstart, Movemeon, Ventureloop, Entrepreneur First and Y Combinator jobs"],
   resources: [R("Wellfound", "https://wellfound.com/jobs", "web"), R("Welcome to the Jungle", "https://www.welcometothejungle.com", "web"), R("Work in Startups", "https://workinstartups.com", "web"), R("Y Combinator jobs", "https://www.workatastartup.com", "web")]},

  {id: "news", group: "ext", name: "News, events and podcasts", short: "Sifted, TechCrunch, London Tech Week",
   plans: [{"name":"Sifted · Registered user","price":"Free","what":"Limited articles a month, daily newsletter, reports, guides and virtual talks"},{"name":"Sifted · Individual Pro","price":"£1,750 a year","what":"Unlimited articles, briefings, deal, market and investor trackers. Too expensive for most students: use the free tier and LBS library access"},{"name":"FT and The Economist","price":"Through the LBS library","what":"See Clubs and library: register with your LBS account"}], plansSrc: {"label":"sifted.eu/subscribe","url":"https://sifted.eu/subscribe","checked":"2026-12-01"},
   types: ["insight", "people"], best: "Knowing the market before an interview and meeting people at events.",
   what: "News sources and events from the Career Centre's TMT guide.",
   steps: ["Subscribe to one European and one global newsletter", "Pick one event a month (Luma lists London tech meetups)"],
   tech: ["News: Sifted, Tech.eu, UKTN, TechCrunch, The Verge, CB Insights, Dealroom, 20VC (podcast)", "Events: London Tech Week, CogX, Silicon Milkroundabout, ProductTank, Startup Grind, Web Summit, Slush, VivaTech"],
   resources: [R("Sifted", "https://sifted.eu", "web"), R("Luma (London events)", "https://lu.ma/london", "web"), R("London Tech Week", "https://londontechweek.com", "web")]},
];
sources.forEach(s => { s.checked = C; s.get = s.tech; s.how = s.steps; });

// What the Career Centre sector guides say, by sector in this guide (summarised).
const ccView = {
  bigtech: {guide: "Technology, Media & Telecoms", adviser: "David Morris", text: "Most hire year-round into open roles, often about three months before the start date. A few run structured MBA programmes advertised in the autumn on Career Portal Plus (e.g. Amazon, Samsung GSG), and some larger firms run summer internships that can turn into offers (e.g. Amazon, American Express, Expedia, Rakuten). Expect two to four interview rounds mixing fit and case or technical questions."},
  consumer: {guide: "Technology, Media & Telecoms", adviser: "David Morris", text: "Media and consumer Tech firms (e.g. Google, Meta, Uber, BBC) mostly hire directly when they need people, close to the start date, so networking matters: many roles are never advertised."},
  ai: {guide: "Technology, Media & Telecoms", adviser: "David Morris", text: "Start-ups and scale-ups hire when funding arrives. Build the list from VC portfolios and recent rounds (PitchBook), and reach out before roles are posted."},
  fintech: {guide: "FinTech", adviser: "Ania Mirkowska", text: "FinTech recruiters come from January, often through the Tech Careers Evenings (February–May). Internships and term projects are posted between January and July. Processes range from a few weeks to fixed timelines: application, a short call, one or two interviews (often a case or product exercise) and a meeting with founders or leaders. Payment firms may ask for a cover letter; start-ups rarely do."},
  climate: {guide: "ClimateTech", adviser: "David Morris · Lizzie Turner", text: "Rolling, year-round hiring through careers pages and job boards. Mission fit is assessed as much as skills; processes are lean and can pause with funding cycles. Cases are often practical: regulation, unit economics or emissions impact."},
  health: {guide: "HealthTech", adviser: "David Morris · Lizzie Turner", text: "Rolling, year-round hiring with two to four interview rounds. Show you understand the health system (NHS, private providers, payers), regulation and reimbursement, and the product's clinical and economic evidence."},
};

// Counts from the LBS MBA internship directories (MBA2023–MBA2026). No names or emails.
const techStats = require("./tech-internship-stats.json");

module.exports = {sources, ccView, techStats, canvasBase: CANVAS};
