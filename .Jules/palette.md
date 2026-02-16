## 2024-05-21 - Inconsistent Form Accessibility
**Learning:** Reusable form logic (like `useForm`) without reusable form *UI* components leads to accessibility drift. `Contact.jsx` had proper labels, but `HireMeModal.jsx` (created separately) missed them entirely.
**Action:** When auditing forms, check *all* instances, not just the main contact page. Future refactoring should create a `<FormField>` component that enforces label + input + error structure.
