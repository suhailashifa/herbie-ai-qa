# Herbie AI Workspace — QA Take-Home Assignment

## Scope & Overview
This repository contains the test plan, exploratory test notes, Postman API collection (assumed routes), Playwright end-to-end automation suite, AI answer quality evaluation notes, and defect report for the **Herbie AI Workspace** (`https://frontend-production-8351.up.railway.app`).

> **Note:** API endpoints, Postman responses, and illustrative test results included here use an **assumed structure** as a ready-to-edit template. Replace placeholder routes and illustrative outcomes with actual observations captured during live testing before final submission.

## Repository Structure
```text
suhaila-akhtar-shifa-herbie-ai-qa/
├── README.md
├── .gitignore
├── docs/
│   ├── exploratory-notes.md
│   ├── ai-evaluation.md
│   └── defect-report.md
├── evidence/
│   └── README.md
├── postman/
│   ├── herbie-ai-collection.json
│   └── herbie-ai-environment.example.json
└── e2e/
    ├── package.json
    ├── playwright.config.js
    ├── fixtures/
    │   └── doc_a1.txt
    └── project-rag.spec.js
```

## Test Accounts & Fixtures
- **Workspace A Account:** `qa_user_a@example.com` (never commit passwords or tokens)
- **Workspace B Account:** `qa_user_b@example.com`
- **Synthetic Fixtures:**
  - `e2e/fixtures/doc_a1.txt` — Contains unique Project Alpha fact (`KESTREL-742`) and budget (`$42,500`)

## Setup & Run Commands

### Playwright E2E Automation
```bash
cd e2e
npm install
npx playwright install
npx playwright test project-rag.spec.js
```

### Postman API Collection
1. Import `postman/herbie-ai-collection.json` and `postman/herbie-ai-environment.example.json` into Postman.
2. Duplicate the environment file locally (do **not** commit real tokens).
3. Populate `base_url`, `token_a`, `token_b`, and project IDs captured from DevTools (**Network** → `Fetch/XHR`).

## Assumptions & Blockers
- Formal API documentation was assumed unavailable; routes follow a RESTful `/api/v1` convention to be updated with actual network traces.
- Handle variable AI wording using deterministic semantic anchors (regex matching unique facts) and structural citation invariants rather than exact full-sentence assertions.
