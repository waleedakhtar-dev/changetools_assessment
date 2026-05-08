# Accessibility

## Overview

ChangeTools targets WCAG 2.1 Level AA conformance. Accessibility is addressed at the component level through semantic HTML, ARIA attributes, keyboard operability, and support for reduced-motion preferences. All interactive controls are reachable and operable without a pointing device.

---

## Keyboard Navigation

| Interaction | Key |
|---|---|
| Move focus forward | `Tab` |
| Move focus backward | `Shift+Tab` |
| Activate button / link | `Enter` or `Space` |
| Advance slide carousel | `ArrowRight` |
| Go back in slide carousel | `ArrowLeft` |
| Close modal / sheet | `Escape` |
| Expand / collapse accordion section | `Enter` or `Space` |
| Sort table column (when focused) | `Enter` |

A **skip-to-content** link is the first focusable element on every page. It is visually hidden until focused and jumps keyboard users directly to `#main-content`, bypassing the top navigation bar.

Tab order follows document order. The resizable panel handle receives focus and can be adjusted with `ArrowLeft` / `ArrowRight`.

---

## Screen Reader Support

### Live Regions

- **Processing stepper**: Each step transition announces the new step label via an `aria-live="polite"` region so screen reader users hear progress without focus being moved.
- **Chat messages**: Incoming AI messages are appended to an `aria-live="polite"` container, ensuring each new message is announced without interrupting the current reading position.
- **Toast notifications**: Sonner toasts use `role="status"` and are announced automatically.

### Tables (Raw Data, Risks)

- `<th>` elements carry `scope="col"` on all column headers via the shared `TableHead` component.
- Sortable columns expose the current sort direction via `aria-sort="ascending"` / `aria-sort="descending"`. Unsorted columns omit the attribute entirely (the HTML-correct default).

### Slide Carousel

- The carousel root element has `aria-roledescription="carousel"` and an accessible `aria-label`.
- Each slide has `aria-roledescription="slide"` and an `aria-label` of "Slide N of M: Title" (e.g. "Slide 2 of 8: Risk Analysis").
- Previous / Next buttons have descriptive `aria-label` attributes.

### Branding Sheet

- The sheet is rendered as a `<dialog>` equivalent via Radix UI `Sheet`, which sets `role="dialog"`, `aria-modal="true"`, and moves focus inside on open.
- The close button carries `aria-label="Close brand settings"`.
- The logo dropzone has `role="button"`, `tabIndex={0}`, and `aria-label="Upload logo image"`, set explicitly alongside `react-dropzone` props.

### Document Dropzone

- The dropzone region has `role="button"`, `tabIndex={0}`, `aria-label="Upload documents"`, and `aria-describedby` linked to the format hint element listing accepted file types.

---

## Visual Considerations

- **Contrast**: All text/background combinations meet WCAG 2.1 AA minimum contrast ratios (4.5:1 for normal text, 3:1 for large text and UI components).
- **Focus indicators**: Focus rings are always visible - the default browser outline is not suppressed without a replacement. Focus styles use `outline` or a box shadow with sufficient contrast.
- **Color is never the sole indicator**: Status badges pair colour with a text label. The processing stepper uses both colour and an icon to indicate step state. Error states include text descriptions in addition to red colouring.
- **Branding colour picker**: Includes a hex text input field alongside the colour swatch, allowing users who cannot perceive colour to enter values directly.

---

## Reduced Motion

The application respects the `prefers-reduced-motion: reduce` media query at two levels:

**Global CSS rule**: A `@media (prefers-reduced-motion: reduce)` block in `globals.css` forces all `animation-duration` and `transition-duration` to near-zero across the entire application. This covers carousel transitions, accordion expand/collapse, hover effects, and any other CSS-driven motion.

**Component-level**: The processing stepper checks `window.matchMedia('(prefers-reduced-motion: reduce)')` and skips its entrance animation when reduced motion is preferred.

---

## Component-Specific Notes

### Dropzone (`UploadZone`)

- Keyboard activatable via `Enter` / `Space`.
- Announces accepted file names and error messages (e.g., unsupported type) via an `aria-live` region.

### Tables (`RisksTable`, `RawDataTab`)

- Column sort controls are `<button>` elements inside `<th>` to ensure keyboard access and correct semantics.
- `aria-sort` updates on each sort toggle.
- Empty states render a `<caption>` or supplementary `<p>` so screen readers announce "no data available".

### Slide Carousel (`SlidePreview`)

- Carousel position is announced as "Slide N of M: Title" via `aria-label` on each slide panel.

### Branding Sheet (`BrandingSheet`)

- Focus is trapped inside the sheet while open (Radix UI default).
- Pressing `Escape` closes the sheet and returns focus to the trigger element.

### Processing Stepper

- The active step carries `aria-current="step"` to indicate the current processing stage.
- Completed steps have an `aria-label` that includes a "(completed)" suffix so screen readers can distinguish finished from in-progress steps.

---

## Testing Approach

- **Manual keyboard testing**: All interactive flows (upload → chat → output tabs → branding sheet) verified by tabbing through without a mouse.
- **VoiceOver spot checks** (macOS Safari): Chat messages, processing steps, table sort announcements, and carousel navigation verified aurally.
- **axe DevTools**: Automated scan run on the main page to catch ARIA misuse and missing labels.

---

## Known Limitations

- **Dynamic content updates**: Rapid successive AI message updates may cause announcement queuing in some screen readers. Additional `aria-atomic` tuning may be needed.
- **User-defined branding colours**: The application does not validate the contrast ratio of custom primary/secondary colours chosen by users. Generated slide content may fail contrast requirements depending on user selections.
- **Resizable panel handle**: Announced as a generic `separator` in some screen readers; a more descriptive `aria-label` and `aria-valuenow` / `aria-valuemin` / `aria-valuemax` would improve the experience.
