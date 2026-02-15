## 2023-12-28 - Modal Accessibility
**Learning:** Modals often miss form labels compared to page-based forms. This creates a significant accessibility barrier. Always check for visible labels in modal forms, even if the design uses placeholders.
**Action:** When auditing or building modals, explicitly check for and add visible `<label>` elements linked via `htmlFor`/`id` and ensure `aria-invalid` is used for validation feedback.
