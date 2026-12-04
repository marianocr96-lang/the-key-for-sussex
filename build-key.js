// node build-key.js [artifactId] -> key-sussex.html
const fs = require("fs");
const self = process.argv[2] || "";
const guide = fs.readFileSync("guia-tech.html", "utf8");
const G = JSON.parse(guide.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/)[1]);

const companies = G.companies.map(c => ({...c, cat: c.key === "allye" ? "ClimateTech" : c.cat}));
companies.push(...require("./extra-companies.js"));

const sectors = [
  {id: "bigtech", name: "Big Tech", short: "The largest platforms: cloud, search, devices, software.",
   desc: "Very large companies with several businesses at once: cloud computing, advertising, operating systems, devices and marketplaces. They run structured MBA internship programmes with set timelines, online tests and several interview rounds.",
   roles: "Typical MBA intern roles: product management, product marketing, strategy and business operations, finance.",
   companies: [{name: "Amazon", key: "amazon"}, {name: "Google", key: "google"}, {name: "Microsoft", key: "microsoft"},
     {name: "Meta", key: "meta"},
     {name: "Apple", key: "apple"}]},
  {id: "consumer", name: "Consumer & media tech", short: "Apps people use every day: streaming, social, marketplaces.",
   desc: "Companies whose product is an app or service for consumers: music and video streaming, social video, delivery and marketplaces. Growth, engagement and monetisation are the core topics.",
   roles: "Typical MBA intern roles: product, growth and marketing, strategy, partnerships.",
   companies: [{name: "Spotify", key: "spotify"}, {name: "TikTok", key: "tiktok"},
     {name: "Deliveroo", key: "deliveroo"}]},
  {id: "fintech", name: "Fintech", short: "Banking, payments and money apps built as software.",
   desc: "Technology companies in financial services: digital banks, payment processors and consumer money apps. They combine product work with regulation, risk and unit economics.",
   roles: "Typical MBA intern roles: product, strategy, commercial and partnerships, finance.",
   companies: [{name: "Revolut", key: "revolut"}, {name: "Monzo", key: "monzo"}, {name: "Adyen", key: "adyen"}, {name: "Currensea", key: "currensea"},
     {name: "Stripe", key: "stripe"}]},
  {id: "ai", name: "AI & data", short: "Companies building AI models, agents and data tools.",
   desc: "Start-ups and scale-ups that build AI products: agents for professional work, research tools and developer tools. Teams are small, so interns often own a full project.",
   roles: "Typical MBA intern roles: go-to-market, strategy and operations, product, founder's associate.",
   companies: [{name: "Rogo", key: "rogo"},
     {name: "Hebbia", key: "hebbia"},
     {name: "Cognition", key: "cognition"}]},
  {id: "climate", name: "ClimateTech", short: "Tech for energy, batteries and lower emissions.",
   desc: "Companies using technology to cut emissions: energy supply and software, battery storage, electric mobility and carbon tools. Many are hardware-heavy and fast-growing.",
   roles: "Typical MBA intern roles: strategy, commercial, operations, business development.",
   companies: [{name: "Allye", key: "allye"},
     {name: "Octopus Energy", key: "octopus"}]},
  {id: "health", name: "HealthTech", short: "Software and services for patients and care providers.",
   desc: "Companies digitising healthcare: appointment booking, remote monitoring, home care and clinical software. Regulation and clinical evidence shape how fast products launch.",
   roles: "Typical MBA intern roles: strategy, operations, product, partnerships.",
   companies: [{name: "Doctolib", key: "doctolib"},
     {name: "Cera", key: "cera"},
     {name: "Huma", key: "huma"}]}
];

const GS = require("./guide-sources.js");
const sources = GS.sources;
const chips = {
  en: ["Who from LBS interned at Tech companies?", "How do I practise for Amazon's online tests?", "Who at LBS worked at Revolut?", "When does Google hire interns?", "Practice links for online tests"],
  es: ["¿Quién de LBS hizo internship en empresas de Tech?", "¿Cómo practico los tests online de Amazon?", "¿Quién de LBS trabajó en Revolut?", "¿Cuándo contrata Google internos?", "Links para practicar tests online"]
};

const P = (title, why, body) => ({title, why, body});
const prompts = [
  P("Make your own copy", "Your own version you can edit and extend.",
`Open this artifact: __SELF__
Make me my own copy of "The Key for Sussex" as a new artifact. Keep the same design, data and features. Then tell me the link to my copy.`),
  P("Read LBS sites for a company", "Needs the Chrome profile above. Claude reads 12twenty, myLBS and GraduatesFirst for you.",
`Use Claude in Chrome, only in my Chrome profile "The Key". For [COMPANY]:
1. lbs.12twenty.com: its open MBA internships, deadlines and events.
2. myLBS directory: LBS people who work or worked there (name, programme, role, location only).
3. app.graduatesfirst.com/LONDON: its Employer Job Application Guide, if there is one.
Open one page at a time. If a page asks me to sign in, stop and tell me: don't type or click anything there. Don't send messages, connection requests or applications.
Give every fact its source and date, mark anything you couldn't read as "not checked yet", then add it to my copy of The Key for Sussex.`),
  P("Add an industry", "Phase 2 and beyond: Consulting, Finance, Consumer goods…",
`In my copy of The Key for Sussex, add a new industry: [INDUSTRY, e.g. Consulting].
1. Add a phase with 4 to 6 sectors, each with a short description, typical MBA intern roles and 3 to 5 example companies with one line on what each does.
2. Mark companies as "example" unless you have checked their internship programme.
3. Keep the same layout, tone and click-to-open behaviour.`),
  P("Add alumni from myLBS", "Bring in people from the LBS directory.",
`In my copy of The Key for Sussex, add LBS people for [COMPANY].
Here is what I copied from myLBS (name, programme, role, location):
[PASTE ROWS]
Add them to the company's "LBS people" list. Keep only public professional details: name, programme, role, location. Put recent interns (MBA2026, MBA2027) first.`),
  P("Add LinkedIn people", "Add people you found on LinkedIn.",
`In my copy of The Key for Sussex, add these people I found on LinkedIn to [COMPANY]:
[NAME · ROLE · LINKEDIN URL]
Show name, role and a LinkedIn link. Don't add anything I didn't paste.`),
  P("Add a company for GraduatesFirst", "Add a company and its practice links.",
`In my copy of The Key for Sussex, add [COMPANY] to the [SECTOR] sector.
1. One line on what the company does.
2. Its MBA internship process (application, tests, interviews) from its careers site.
3. The matching GraduatesFirst practice links (base: https://app.graduatesfirst.com/LONDON — numerical #home/assessment/1, verbal /2, logical /3, personality /4, situational /6, video /8) and its GraduatesFirst guide if one exists.
4. Five practice questions based on its public values.`),
  P("Weekly update", "Turn your CRM into a short status note.",
`Here is my weekly update from The Key for Sussex CRM:
[PASTE THE WEEKLY UPDATE TEXT]
Write a 5-line summary: what moved, what is overdue, my top 3 actions for next week. Don't add contacts that aren't in the text.`),
  P("Coffee-chat prep", "Prepare for a networking call in 10 minutes.",
`I have a coffee chat with [NAME], [ROLE] at [COMPANY], on [DATE].
Using my notes: [WHAT I KNOW ABOUT THEM]
Give me: a 30-second intro for me, 5 specific questions about their team and the internship, and a short thank-you message to send after.`),
  P("Mock interview", "Practise with Claude as the interviewer.",
`Act as an interviewer for the [ROLE] MBA internship at [COMPANY].
Ask me one behavioural question at a time, based on the company's public values. After each answer, give feedback on structure (STAR), clarity and impact, then ask the next one. Stop after 5 questions with a summary.`)
];

const network = fs.existsSync("network-data.json") ? JSON.parse(fs.readFileSync("network-data.json", "utf8")) : null; // personal data: private artifact only
const materials = require("./materials.js");
const data = {companies, gf: G.gf, sectors, sources, chips, prompts, ccView: GS.ccView, techStats: GS.techStats, network, materials};
let html = fs.readFileSync("key.src.html", "utf8")
  .replace("__DATA__", () => JSON.stringify(data).replace(/</g, "\\u003c"))
  .replace("https://claude.ai/artifact/__SELF__", "https://claude.ai/artifact/" + (self || "__SELF__"));
fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/index.html", html);
console.log("ok", html.length);
