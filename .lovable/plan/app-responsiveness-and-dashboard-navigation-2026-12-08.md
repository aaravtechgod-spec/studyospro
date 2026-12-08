# App responsiveness and dashboard navigation

## User-facing changes
- Remove the appearance switch from the sidebar while keeping the saved choice in Settings.
- Give the desktop sidebar its own viewport-height scroll area, separate from the page; keep mobile content compact and avoid bottom-dock overlap.
- Improve route responsiveness and make dashboard navigation recover cleanly after fast tab changes without a manual refresh.

## Technical approach
- Keep `AppLayout` as the shared navigation shell; use a nested page loading/error boundary so route transitions do not blank the whole app.
- Split page loading by route and tune React Query caching to reuse fresh data instead of refetching on every tab visit.
- Validate rapid in-app navigation, dashboard return, independent desktop scrolling, and mobile overflow in the signed-in preview.
