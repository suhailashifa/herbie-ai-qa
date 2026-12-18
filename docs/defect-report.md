# Defect Report

## DEF-01: Exported Markdown omits inline citation markers from assistant replies
- **Type:** Confirmed Defect *(illustrative example)*
- **Severity & Reason:** Medium — Reduces auditability when reviewers rely on exported chats to verify claims against source files.
- **Environment & Workspace:** `https://frontend-production-8351.up.railway.app` | Browser: Chrome 143 (assumed) | Workspace: Workspace A
- **Prerequisites:** Logged into Workspace A with `doc_a1.txt` uploaded and at least one cited assistant reply in thread.
- **Steps to Reproduce:**
  1. Open a conversation containing a citation-backed answer.
  2. Click **Export** and choose Markdown.
  3. Open the downloaded `.md` file and inspect the assistant message.
- **Expected Result:** Exported Markdown retains inline citation markers or a reference list mapping back to `doc_a1.txt`.
- **Actual Result:** Prose exports cleanly, but `[1]` markers and source mappings are stripped.
- **Reproducibility / Model Variability:** Always (3/3) — Export formatting is deterministic rather than model-dependent.
- **Evidence:** `evidence/export-missing-citations.png`, `evidence/sample-export-redacted.md` (place actual redacted files in `evidence/`).
