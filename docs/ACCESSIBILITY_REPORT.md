# Accessibility report

Automated axe-core checks pass on the homepage at desktop and mobile viewports. Playwright also covers keyboard-visible navigation, mobile drawer opening/closing, image-dialog controls, form validation, semantic breadcrumbs, no-overflow responsive layouts and fail-closed admin behavior.

The application includes a skip link, semantic `header`/`main`/`footer` landmarks, visible focus rings, descriptive visual alt-text metadata, keyboard-operable galleries, labelled fields and reduced-motion CSS handling. Remaining manual verification before production should cover screen-reader announcements, full keyboard traversal on every route, real client image alt text and contrast review after branding changes.
