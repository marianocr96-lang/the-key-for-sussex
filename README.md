# The Key for Sussex

A Tech internship recruiting assistant and personal CRM for LBS MBA students. It runs as a Claude artifact: one HTML page, built from the files in this repo.

**Keep this repository private.** `extra-lbs.js` and `guia-tech.html` list LBS people (name, programme, role) taken from myLBS and LinkedIn.

## What's in the page

- **Chapter 1 · Internship Recruiting Assistant:** where to find information (the sources map), Tech sectors, the LBS Alumni Network, company guides and a chat.
- **Chapter 2 · My CRM:** a home page with KPIs, contacts by stage and this week's critical items. It also has:
  - next steps proposed automatically;
  - message templates with "Improve with Claude";
  - Weekly update with calendar files (.ics);
  - Outreach messages;
  - CSV export.

  Each student's contacts are private to them.
- **Chapter 3 · Key materials:** Career Centre documents.
- **Add-ons:** a Chrome profile guide and prompts.

## Files

| File | What it is |
|---|---|
| `key.src.html` | The app: markup, styles and code. **Edit here.** `__DATA__` is replaced at build time. |
| `build-key.js` | Builds `key-sussex.html` from the source and the data files. |
| `guia-tech.html` | The first company guides (its JSON block is read by the build). |
| `extra-companies.js`, `extra-lbs.js` | More companies and their LBS people. |
| `guide-sources.js` | The sources map, subscription plans and GraduatesFirst links. |
| `tech-internship-stats.json` | Counts from the Career Centre internship directories (numbers only). |
| `materials.js` | The list of Key materials (titles, descriptions, Canvas links). |
| `scripts/build-network.js` | Builds `network-data.json` from the internship directories (Excel). |

## Build

Needs [Node.js](https://nodejs.org) 20 or later. No packages to install.

```bash
node build-key.js <artifact-id>
```

This writes `key-sussex.html`. Without the artifact id, the "Make your own copy" prompt shows a placeholder link.

## Not in this repo (on purpose)

These hold LBS personal data or school documents. They stay only in the private artifact:

- `network-data.json`: classmates' names and emails from the internship directories. Without it, the LBS Alumni Network page says the data isn't loaded, and the rest works.
- `materials/`: the Career Centre PDFs. Without them, the download buttons in Key materials don't work; the links to Canvas still do.

To rebuild them on your own computer:

1. Download the directories from Canvas and run `node scripts/build-network.js "<folder with the Excel files>"`.
2. Put the PDFs in `materials/`.

`.gitignore` keeps both out of every commit.

## Publish to the artifact

Publish `key-sussex.html` to the same artifact, together with `materials/*.pdf`. Keep the declared capabilities as they are: `db`, `user`, `sample`, `downloads`, `assets`.

## Rules for the data

- Never invent facts, numbers, names or dates. Anything not checked says "not checked yet".
- Every fact keeps its source and date.
- People: only public professional details (name, programme, role, location).
- Keys and passwords never go into the repo.
