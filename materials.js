// "Key materials" chapter: Career Centre files from the MBA2028 Career Portal on Canvas (downloaded and read on 1 Dec 2026)
// plus The Key's own templates. Files live in materials/ and are published next to the page.
// LBS documents are shared with LBS students; the owner chose to host them in the private artifact (1 Dec 2026).
const CANVAS = "https://learning.london.edu/courses/12248/pages/";
const F = (file, title, what, type, page, size) => ({file: "materials/" + file, title, what, type, src: CANVAS + page, srcLabel: "Career Portal · " + ({"cv": "CV", "application-process": "Application process", "build-relationships-2": "Build relationships", "selection-process": "Selection process"}[page] || page), size});
module.exports = {
  checked: "2026-12-01",
  groups: [
    {id: "cv", title: "CV", es: "CV", items: [
      F("lbs-cv-template-mba.pdf", "LBS CV template (MBA & MiF)", "The Career Centre's CV template, saved as PDF to show the format VMock and the CV book expect. The editable Word file is on the Career Portal's CV page.", "PDF", "cv", "97 KB"),
      F("lbs-cv-example-with-comments.pdf", "Example CV with comments", "A filled-in LBS CV with the Career Centre's notes on each section: dates, company descriptions, bullet length, languages.", "PDF", "cv", "235 KB"),
      F("lbs-cv-guidelines-faqs.pdf", "General LBS CV FAQs", "19 questions: CV book standards (one page, VMock 75–90%), GMAT/GPA, gaps, bullets, financial shorthand, tailoring.", "PDF", "cv", "200 KB"),
      F("lbs-cv-action-words.pdf", "Action words for CVs", "A–Z list of action verbs, plus lists by role (consulting, managerial, communication, created, fixed).", "PDF", "cv", "95 KB"),
      F("lbs-cv-sector-advice.pdf", "Sector-specific CV advice", "What recruiters look for by sector. The Technology, FinTech and Venture Capital pages matter most for Tech.", "PDF", "cv", "169 KB")]},
    {id: "cover", title: "Cover letters and applications", es: "Cover letters y postulaciones", items: [
      F("lbs-cover-letter-paragraphs.pdf", "Example paragraphs for cover letters", "Structure (intro, why the company, how you meet the criteria, closing) with example paragraphs, one for a Tech career switcher.", "PDF", "application-process", "129 KB"),
      F("lbs-application-form-examples.pdf", "Examples of application forms", "Two answered application-form questions (150 words) and a list of common questions.", "PDF", "application-process", "113 KB")]},
    {id: "outreach", title: "Outreach and networking", es: "Outreach y networking", items: [
      F("lbs-sample-outreach-messages.pdf", "Sample outreach messages", "Career Centre examples: short advice-request emails, a message after meeting someone, what not to write, and LinkedIn request templates by relationship.", "PDF", "build-relationships-2", "143 KB"),
      {file: "", dl: "outreach-templates", title: "Outreach templates for Tech (The Key)", what: "Our own templates in English: LinkedIn note under 300 characters, second-year, event contact, Hunter email, thank-you and one follow-up.", type: "TXT", src: "", srcLabel: "Written for The Key for Sussex", size: ""}]},
    {id: "interviews", title: "Interviews and online tests", es: "Entrevistas y tests online", items: [
      F("lbs-technology-interview-guide.pdf", "Technology Interview & Resource Guide", "The Career Centre's Tech guide (2021): key prep steps, example interview questions by sector (Internet, FinTech, VC) and for Product Management, case examples, news sources, job boards, events and training.", "PDF", "selection-process", "838 KB"),
      F("lbs-online-tests-handout.pdf", "Online psychometric tests handout", "What each test type measures (numerical, verbal, logical, situational judgement, personality, gamified) and how to prepare with GraduatesFirst.", "PDF", "application-process", "120 KB")]},
  ],
  note: "LBS Career Centre documents for LBS students. Please don't share them outside the school.",
};
