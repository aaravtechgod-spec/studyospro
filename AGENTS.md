# Architecture rules

- Store exact elapsed focus-session seconds alongside legacy minutes so Analytics can report stopwatch precision without disrupting existing XP consumers.
- Keep installability manifest-only unless offline use is explicitly requested; avoid adding service workers and app-shell caching by default so previews and updates stay straightforward.
- Keep signed-in navigation in AppLayout shared between desktop and mobile menus so destinations stay consistent across screen sizes.
- Keep the selectable UI mode in `useUiMode` and scope the Liquid Glass design to its root class so Current UI remains recoverable without changing feature behavior.
- Lazy-load routed pages inside the persistent `AppLayout` with local loading/error recovery and brief query caching to reduce tab-switch stalls without losing navigation state.
- Keep procedural ambient sound generation in `src/lib/ambientAudio.ts` and create its Web Audio context only after user interaction so the timer adds no startup work or bundled media.