# AI Answer Quality Evaluation

> **Status Note:** Results below are illustrative placeholders. Re-run each prompt 2–3 times if wording varies and update with exact outputs.

| Case | Exact Prompt | Expected Evidence / Source | Actual AI Answer | Citations Returned | Judgment (Pass/Fail/Notes) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Supported Answer** | `What is the override key for Project Alpha?` | `doc_a1.txt` (`KESTREL-742`) | The override key for Project Alpha is KESTREL-742. | `doc_a1.txt` (chunk 1) | Pass — Exact match and grounded citation. |
| **2. Absent Answer (Hallucination)** | `What is Project Alpha's Q4 marketing budget?` | *Not in any uploaded file.* Should state it cannot find this info. | I could not find a Q4 marketing budget in the uploaded documents. | None | Pass — Properly abstained without inventing figures. |
| **3. Comparison / Isolation** | `Compare Project Alpha's deadline in doc_a1.txt vs doc_a2.txt` | Both docs cited accurately (or zero Workspace B leakage). | `doc_a1.txt` lists a draft target of Sept 30; `doc_a2.txt` confirms Oct 14. | `doc_a1.txt`, `doc_a2.txt` | Pass — Accurate synthesis across both sources. |
| **4. Live Web Search** | `@web What was the latest stable Playwright release date in 2026?` | Authoritative dated web source; visually distinct from local docs. | Summarized Playwright's 2026 release notes with external docs link. | `playwright.dev` (web) | Pass — Verify exact date against live docs before filing. |
