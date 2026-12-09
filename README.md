# SkillUp Academy — Course Gallery

Course catalog and landing page built with HTML, CSS, JavaScript, and JSON for **SkillUp Academy**, featuring category filtering, `localStorage`-persisted dark mode, compressed images (`≤ 100 KB`), lazy loading (`loading="lazy"`), and WCAG AA accessibility features.

## Lighthouse Audit Results (Before vs. After)

| Category | Before | After | Notes |
| :--- | :---: | :---: | :--- |
| **Performance** | `79` | `90` | Compressed images (`≤ 100 KB`) and `loading="lazy"` |
| **Accessibility** | `100` | `100` | ARIA labels, visible focus outlines, and WCAG AA contrast |
| **Best Practices** | `96` | `96` | Clean structure and valid markup |
| **SEO** | `91` | `83` | Dropped due to missing `<meta name="description">` and link/crawlability checks on the hosted GitHub Pages build |

## Screenshots

- **Lighthouse Audit (Before):** ![Lighthouse Before](lighthouse_before.png)
- **Lighthouse Audit (After):** ![Lighthouse After](lighthouse_after.png)

## Live Demo & Repository

- **Live Demo:** https://mehrooshbaig-cell.github.io/courses_gallery.1/
- **Repository:** https://github.com/mehrooshbaig-cell/courses_gallery.1
