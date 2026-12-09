# SkillUp Academy — Course Gallery

Course catalog and landing page built with HTML, CSS, JavaScript, and JSON for **SkillUp Academy**, featuring category filtering, `localStorage`-persisted dark mode, compressed images (`≤ 100 KB`), lazy loading (`loading="lazy"`), meta description optimization, and WCAG AA accessibility features.

## Lighthouse Audit Results (Before vs. After)

| Category | Before | After | Notes |
| :--- | :---: | :---: | :--- |
| **Performance** | `100` | `99` | Compressed images (`≤ 100 KB`), lazy loading, and live GitHub Pages delivery |
| **Accessibility** | `100` | `100` | ARIA labels, visible focus outlines, and WCAG AA color contrast |
| **Best Practices** | `96` | `96` | Clean structure and valid markup |
| **SEO** | `100` | `100` | Added `<meta name="description">` and maintained crawlable structure on live site |

## Screenshots

- **Lighthouse Audit (Before):** ![Lighthouse Before](lighthouse_before.png)
- **Lighthouse Audit (After):** ![Lighthouse After](lighthouse_after.png)

## Live Demo & Repository

- **Live Demo:** https://mehrooshbaig-cell.github.io/courses_gallery.1/
- **Repository:** https://github.com/mehrooshbaig-cell/courses_gallery.1

## Hand-over Note

- **What was done:** Added `<meta name="description">`, verified compressed images (`≤ 100 KB`), lazy loading, dark mode, and accessibility features, and re-ran Lighthouse audits across local and live builds.
- **Challenges faced:** Fixed the initial live SEO drop by adding the meta description, matched screenshot file names, and resolved an edit conflict after uploading files.
- **What was left/skipped:** Left deletion of remaining screenshot files from the repository and extra cross-device/browser checks for later.
