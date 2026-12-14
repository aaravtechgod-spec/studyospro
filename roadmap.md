# Roadmap

## User-agreed upgrade sequence
1. **Ambient focus sounds in the Study Timer** — procedural soundscapes, volume control, and timer sync. Complete.
2. **Liquid Glass on secondary tabs** — Notes, Tasks, Flashcards, Schedule, and Analytics. Next.
3. **Public landing page and guest preview** — connect the prepared public welcome and sample demo pages after step 2.

## In progress
1. **Liquid Glass on secondary tabs** — extend the existing theme to Notes, Tasks, Flashcards, Schedule, and Analytics.

## Completed
**App responsiveness and dashboard reliability** — removed the sidebar mode switch, isolated sidebar scrolling, improved mobile dashboard fit, and stabilized rapid tab-to-dashboard navigation.
**Timer ambient focus audio** — added four generated soundscapes, persistent volume/sound preferences, timer sync, and controls for manual playback.
9. **StudyOS Liquid Glass redesign** — applied the bright glass theme across existing screens, added responsive navigation and dashboard progress, and verified the persistent Current UI switch.
8. **StudyOS clean glass redesign** — refreshed the shared navigation and Dashboard while preserving study workflows.
6. **PWA installability** — manifest-only home-screen setup, StudyOS icons, and browser metadata verified; publish required for the live site.
7. **Audience growth research** — reviewed 30-day analytics, live entry flow, SEO scan, and relevant student-study resources; recommendations saved for owner review.

## In progress
0. **Timer + stopwatch analytics accuracy** — record exact elapsed seconds and make saved sessions appear in Analytics. Completed.
1. **Terms & Conditions page** — `/terms`, linked from Auth + Settings, sign-up agreement checkbox.
2. **Career Tracks hub** — `/careers` with AI/ML, Software Engineering, Cybersecurity, Cloud, UI/UX roadmaps.
3. **Upload Notes / PDF → AI Flashcards** — customizer modal (count, difficulty, topic, source) + `flashcards-generate` edge function.
4. **XP System overhaul** — streak multipliers, daily quests, level titles, XP breakdown card.

## Queued
6. **Audience growth research** — review StudyOS pages, traffic, search visibility, and audience needs; recommend the strongest first growth action based on evidence.
5. **AI/ML Career Command Center** (`/career-command`) — personal long-term career OS for Aarav (Class 9 → B.Tech CSE → AI/ML Engineer).
   Sections: Hero, Mission, Long-term Roadmap timeline (2026→2034+), Skill Matrix, Project Lab,
   Learning Tracker, AI/ML Learning Tree, Achievements (honest empty state), Research/Experiments,
   GitHub panel (placeholders, API-ready), Career Scoreboard, Next Milestones checklist,
   Career Principles, Resume Preview, Future Vision.
   Components: CareerHero, RoadmapTimeline, SkillMatrix, ProjectLab, LearningTracker, AIMLTree,
   AchievementWall, ResearchLab, GithubPanel, CareerScoreboard, MilestoneTracker, ResumePreview.
   Data in `src/lib/careerData.ts`; editable trackers persisted to localStorage.
   Constraints: no fabricated achievements, stats, links, or credentials. Dark premium UI,
   subtle glassmorphism, responsive (horizontal timelines collapse to vertical on mobile).
