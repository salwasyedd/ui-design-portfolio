# ROOTED — Master Project Blueprint
**Status:** Product concept and core decisions finalized; implementation not yet started  
**Project:** UI Design & Development Project 3 — 1-week interactive prototype  
**Working title:** ROOTED  
**Tagline:** Every family has stories worth keeping.

---

## 0. Instructions for Claude — Read This First

This document is the source of truth for the ROOTED project decisions made during planning.

- Preserve these decisions unless the user explicitly asks to revisit or change them.
- Do not silently remove, replace, or reinterpret selected features, product priorities, privacy decisions, or visual direction.
- Help keep scope achievable for a one-week UI project. Recommend cutting/stretching implementation details rather than changing the core concept.
- Use mock data and simulated interactions where appropriate. No real backend, authentication, or database is required for the prototype.
- Work frontend-first. The goal is a polished, interactive, publicly deployed prototype, not production infrastructure.
- Before making a major product/design tradeoff, explain it and ask if it would materially change this blueprint.
- When implementing, keep a running progress log and update the project checklist. Avoid losing decisions between sessions.
- Sample data can be fictionalized and inspired by the user's family/cultural background, but do not invent or expose private real family details. The user may choose what actual names, photographs, and stories to include.

## 1. Concept

ROOTED is a collaborative digital family archive: a space for families to preserve, share, connect, discover, and pass down stories, traditions, photographs, videos, religious/cultural practices, milestones, keepsakes, migration and life journeys, and everyday memories.

**Concept statement:**  
A digital space for preserving the stories, traditions, and memories that connect generations.

**Unifying idea:** Memories are interconnected. A story can connect to the person it is about, a celebration where it was told, photographs of that celebration, and a tradition that grew from it. ROOTED should feel like a living archive, not just a folder or photo gallery.

## 2. Problem

Family memories and knowledge can be scattered across phones, group chats, social media, physical albums, documents, and conversations. Stories may be passed down orally and never recorded. Younger generations may know traditions but not the histories or people behind them. Families may be large, spread across places, or separated by generations, making it difficult to collect and preserve shared history. People intend to ask their parents, grandparents, aunts, uncles, and relatives about their experiences, but may never get around to it.

ROOTED makes preserving memories approachable, meaningful, and collaborative rather than overwhelming.

## 3. Mission & Vision

**Mission:** Make it easy for families to preserve, share, and connect the stories, traditions, and memories that shape who they are.

**Vision:** A future where no family's history, traditions, or stories are lost simply because they were never written down.

## 4. Audience

**Primary audience:** Young adults and families who want to preserve family history, culture, traditions, and memories across generations.

**Secondary audiences:**
- Families spread across multiple cities or countries.
- People who want to learn more about parents, grandparents, and extended family.
- Families with meaningful cultural traditions and oral histories they want to preserve.
- People who want to create a legacy/archive for future generations.

The product should be universal, not limited to a particular ethnicity, religion, or family structure. Prototype content may be inspired by the user's family and cultural background.

## 5. Personal Motivation — Why the User Built ROOTED

The user's family is one of the most important parts of her life. She grew up surrounded by a large, close-knit family and values the time they spend together, their traditions, and the stories connecting them. She continually realizes there is more to learn: stories she has not heard, experiences she has not asked about, recipes she wants to learn, traditions whose histories she wants to understand, and little details about loved ones she doesn't want to take for granted.

Much of a family's history exists only in conversations, memories, photographs, and the people who remember them. These may not be documented and can be lost over time.

ROOTED is meant to give family members a place to contribute stories, share traditions, save photographs, preserve recipes, and learn about one another. More than an archive, it can help bring generations closer together and encourage people to ask questions, listen, and appreciate stories they might otherwise never know.

The user wants something she would genuinely use with her own family and continue building over time, preserving and passing it down to future generations.

### Draft personal documentation copy (editable)
> My family is one of the most important parts of my life. Growing up surrounded by a large, close-knit family, I've always valued the time we spend together, the traditions we share, and the stories that connect us to one another. But as much as I know about my family, I constantly realize how much more there is to learn.
>
> There are stories I haven't heard, experiences I haven't asked about, recipes I want to learn, traditions whose histories I want to understand, and little details about the people I love that I don't want to take for granted. I want to know more about where we came from, what shaped the people around me, and the things that have been passed down through generations.
>
> It made me think about how much of a family's history exists only in conversations, memories, old photographs, and the people who remember them. These things aren't always documented, and as time passes, there is a real possibility that they may be forgotten.
>
> I created ROOTED as a way to make preserving these memories more accessible and meaningful. I wanted to create a space where family members could contribute their own stories, share traditions, save photographs, preserve recipes, and learn more about one another. More than an archive, I wanted ROOTED to be a way of bringing generations closer together and encouraging people to ask questions, listen, and appreciate the stories they might otherwise never know.
>
> Ultimately, ROOTED is something I would want for my own family. I want to be able to look back on what we've preserved, continue adding to it, and pass it on to future generations. I hope it encourages others to do the same, because I believe every family has stories worth keeping.

## 6. Defining Product Architecture: Spaces

ROOTED is not just one archive. It supports personal and shared archives.

### My Archive
- Individual/private archive.
- Private by default.
- Contains personal memories, stories, notes, photos, and items not yet shared.
- Personal memories remain separate from shared spaces.

### Family Spaces
- Collaborative archives.
- A user can belong to multiple family spaces, such as different sides of their family.
- Shared space contents are accessible to its members.
- Members can contribute memories and media.
- Each space has its own archive, timeline, collections, members, and content.
- Users can switch between spaces.

Example/mock space names may include “Syed Family” and “Maternal Family,” but they are illustrative. Use fictional or user-approved details in public-facing mock content.

**Spaces are a defining feature and should be emphasized in the UI.**

## 7. Core Features and Priority

### Tier 1 — Must-have, should be interactive
1. Home dashboard: My Archive, Family Spaces, recent memories, featured stories.
2. Memory archive: visually browse memories, categories, dates, people, tags.
3. Memory creation: add photo/video, audio, story, or other memory with optional details.
4. Family timeline: chronological exploration.
5. Family contributions: display who contributed and recent contributions.
6. Collections: curate/group related memories.

### Tier 2 — Strong additions, if time allows
- Link related memories.
- Alternate archive views (grid, masonry, list).
- Optional prompts/inspiration.
- Switch between multiple spaces.
- Search/filter by people, category, year, tags, keyword.

### Tier 3 — Stretch
- Member profiles and contribution history.
- Family tree.
- Audio playback and transcripts.
- Visual memory relationship graph.
- Downloadable archive/book.
- Real invitation flows.

**Scope rule:** Do not sacrifice core UI quality to implement stretch features. Some stretch features can be visually represented or simulated.

## 8. Memory Categories

Categories are navigation/filter organization, not rigid content types. A memory can belong to more than one category.

1. **Stories & Journeys** — life stories, childhood, migration, journeys, experiences, family history.
2. **Traditions & Culture** — celebrations, customs, religious practices, rituals, traditions (including food traditions).
3. **Moments & Keepsakes** — photos, videos, milestones, letters, objects, everyday memories.

Example: a wedding memory could be in Traditions & Culture and Moments & Keepsakes.

## 9. Memory Creation

There is one universal **+ Add a memory** button. Users do not need to navigate to a category first.

Capture options:
- Photo / Video
- Voice / Audio
- Write a story

### Two capture levels
**Quick Capture (roughly 10 seconds):**
- Upload/capture media.
- Optional title.
- Select destination (default to current space).
- Save.

**Detailed Memory:**
- Story/description.
- Exact or approximate date.
- Location.
- People.
- Tags.
- Category.
- Destination space.
- Attach additional media.
- Related memories.

### Memory fields
| Field | Required? |
|---|---|
| Media (photo, video, audio) | No |
| Title | No |
| Story / description | No |
| Date | No |
| Location | No |
| People | No |
| Tags | No |
| Category | No |
| Destination archive | Yes (default to current space) |
| Related memories | No |

Everything should be optional except the destination. Saving a memory should never feel like homework.

## 10. Interconnected Memories

Memories can link to each other. Example:
- A story about a grandparent
- A celebration where that story is retold (e.g., Eid)
- Photos of that gathering
- A tradition that never changed
- Another memory about the same person

Implementation can be simple: a “Related memories” section on a memory detail page, with the ability to link/unlink existing memories. No graph database is needed.

## 11. Privacy

- **My Archive:** private by default.
- **Family Spaces:** shared with the members of that space.
- **Memory-level sharing:** users can choose whether an individual memory is private or shared with a family space.

Prototype privacy can be simulated through UI state and mock profiles; no actual authentication or security backend is required. Do not represent a simulation as real security.

## 12. Family Timeline

The timeline is a major feature.
- Memories appear chronologically.
- Browse by year.
- Entries can use exact or approximate dates.
- Undated memories can still exist in the archive but need not appear on the timeline.
- Timeline entries are clickable to open full memory details.
- Filters may narrow by category or person.

Mock timeline events should be fictional or approved by the user.

## 13. Optional Prompts — No Gamification

Prompts should be optional and inspirational, not forced or gamified.
- Optional dashboard card (“Need inspiration?”).
- Optional prompt in the memory creation flow.
- Browseable prompt library for interviews and storytelling.
- Topics could include childhood, migration, traditions, food, relationships, life lessons.

No streaks, deadlines, pressure, guilt-inducing notifications, or forced prompts.

## 14. UI & Visual Design

**Design direction:** warm editorial + modern minimalism + nostalgic imagery. It should feel like a beautifully curated family archive, not a database, generic SaaS dashboard, social media feed, or scrapbook gimmick.

### Palette
- Linen / cream: `#F5F0E7`
- Sand: `#D8C5AD`
- Clay: `#A47C58`
- Olive: `#53664F`
- Ink: `#40362F`

### Typography
- Refined serif for expressive headings and large display text.
- Clean sans-serif for navigation, body, and UI.

### Design characteristics
- Restrained rounded corners.
- Large, expressive typography.
- Warm neutral backgrounds.
- Organic photo layouts.
- Thin borders and subtle shadows.
- High-quality, meaningful imagery.
- Whitespace.
- Soft olive and clay accents.

### Design rules
| Element | Style |
|---|---|
| Background | Warm cream/linen |
| Cards | Cream-white or subtly tinted |
| Headings | Elegant serif |
| Body | Modern sans-serif |
| Primary buttons | Olive |
| Secondary accents | Clay/muted brown |
| Photo treatment | Large and prominent |
| Navigation | Simple and quiet |
| Layout | Editorial, structured, not crowded |
| Interactions | Subtle and smooth |

Dashboard style: **mix of functional archive dashboard and warm editorial design** (chosen).

## 15. Pages and Navigation

### Navigation
- Home
- My Archive
- Family Spaces
- Timeline
- Collections

Include a clearly visible Add Memory button.

### Page 1 — Home Dashboard
Purpose: connect all personal and shared archives.
Sections:
- Greeting and introduction.
- Universal Add a memory button.
- My Archive.
- Family Spaces.
- Recently added memories.
- Featured memory or optional inspiration.
- Recent family contributions, if feasible.

### Page 2 — Family Space Overview
- Family name and cover photo.
- Members and avatars.
- Description.
- Add a memory button.
- Overview.
- Recent memories.
- Featured memory.
- Recent contributions.
- Collections.

Family Space tabs:
- Overview
- Memories
- Timeline
- Collections
- Members

### Page 3 — Memory Archive
- Search.
- Category filters.
- People filters.
- Tags.
- Date filter.
- Grid (default).
- Masonry.
- List.
- Timeline as separate mode.

The memory display should offer a combo/switchable view approach (selected).

### Page 4 — Memory Detail
- Large media display.
- Title.
- Date and location.
- Story.
- Contributors.
- People associated with the memory.
- Tags.
- Category.
- Related memories.
- Edit/share options.

### Page 5 — Timeline
- Vertical chronological timeline.
- Year markers.
- Memory cards.
- Category indicators.
- Click to open memory.
- Filtering.

### Page 6 — Collections
Collections are curated groups of memories, not necessarily chronological. Each collection includes a cover, title, description, and memories.
Example collection names:
- Eid Through the Years
- Childhood
- Family Weddings
- Our Travels
- Stories from Grandparents
- The Old Neighborhood
- Letters & Keepsakes

### Page 7 — Members
- Member profile cards.
- Profile photographs.
- Name.
- Number of contributions.
- View contributions.
- Optional bio.
Can be mocked.

## 16. Demo User Journey

A coherent demo journey:
1. Open dashboard: show personal archive and multiple family spaces.
2. Enter a family space: demonstrate collaborative archive.
3. Browse memories: demonstrate visual archive.
4. Open a memory: show context/story behind the photo.
5. Explore related memories: demonstrate interconnected archive.
6. Switch to timeline: show chronological history.
7. Create a memory: demonstrate universal capture.
8. Add memory to a collection: demonstrate organization.

## 17. Mock Data and Content

Use a fictionalized family archive inspired by the user's family and cultural background, if she chooses. Do not use real names, private stories, or photos unless she explicitly decides to.

Potential mock space: “The Syed Family” (only if user is comfortable) with a description such as “A place for the stories, traditions, and memories we've shared across generations.”

Example memories:
| Memory | Category | Type |
|---|---|---|
| Eid at Grandma's house | Traditions & Culture | Photo collection |
| The story of our first home | Stories & Journeys | Written story |
| The summer we all came together | Moments & Keepsakes | Photo |
| How the family got here | Stories & Journeys | Timeline story |
| A tradition that never changed | Traditions & Culture | Story + photos |
| A letter from years ago | Moments & Keepsakes | Scanned document |

Aim for rich, believable mock content instead of generic placeholder text. Images, illustrations, and sample stories should make the archive feel alive.

## 18. Technical Plan

| Component | Technology |
|---|---|
| Frontend | React |
| Build tool | Vite |
| Styling | Tailwind CSS or custom CSS |
| Icons | Lucide |
| Mock data | JSON / JavaScript objects |
| Interactions | React state |
| Media | Static assets |
| Deployment | Vercel |
| Repository | GitHub |

### Functional vs simulated
| Feature | Target |
|---|---|
| Navigation | Functional |
| Space switching | Functional |
| Archive browsing | Functional |
| Search | Functional |
| Filters | Functional |
| View switching | Functional |
| Memory detail | Functional |
| Add memory | Functional form |
| Quick capture | Functional form |
| Categories | Functional |
| Collections | Functional |
| Timeline | Functional |
| Related memories | Functional |
| Member pages | Mock interaction |
| Privacy controls | UI simulation |
| Audio recording | Simulated or sample audio |
| Video uploads | Simulated or sample video |
| Authentication | Not needed |
| Database | Not needed |

Prioritize a convincing, interactive experience using mock data rather than backend infrastructure.

## 19. One-Week Build Plan

### Day 1 — Product & Setup
- Finalize requirements and scope.
- Create repository.
- Set up React + Vite.
- Set up styling and fonts.
- Create mock data.
- Establish navigation and page structure.

### Day 2 — Visual Foundation
- Establish palette and typography.
- Build navigation.
- Build dashboard.
- Build family-space overview.
- Create reusable components.

### Day 3 — Archive & Memory Detail
- Build archive.
- Build filters and search.
- Build grid, masonry, and list views.
- Build memory details.
- Implement related memories.

### Day 4 — Core Interactions
- Implement add memory.
- Implement quick capture.
- Implement destination selection.
- Implement collections.
- Implement timeline.

### Day 5 — Family & Polish
- Build member page.
- Implement space switching.
- Implement mock contributions.
- Add optional prompts.
- Polish UI and transitions.

### Day 6 — Deploy & Document
- Deploy to Vercel.
- Test interactions.
- Create screenshots.
- Write documentation.
- Record demo video.

### Day 7 — Final Polish
- Fix bugs.
- Refine responsive layout.
- Improve interactions.
- Finalize documentation and submission.
- Prepare presentation.

**If behind schedule: cut stretch features, not visual quality or core functionality.**

## 20. Deliverables to Prepare

- Publicly deployed website.
- GitHub repository.
- Project documentation covering problem, importance, concept, process, features, impact, screenshots.
- Demo video with short walkthrough.
- Screenshots of key pages/interactions.
- Personal “Why I built this” section.
- Impact statement.
- Design process (decisions, structure, visual system, user journey).

### Impact statement (draft)
ROOTED is about more than preserving files. It encourages intergenerational connection, cultural preservation, storytelling, and the intentional act of learning about the people around us. By creating a collaborative archive, families can preserve the knowledge, traditions, experiences, and memories that might otherwise be lost over time.

## 21. Award Potential / Project Strengths

- Emotional relevance: universally relatable problem and genuine personal motivation.
- Visual potential: rich photography, typography, and storytelling.
- Interactive depth: multiple spaces, filters, collections, timelines, and connected memories.
- Meaningful impact: cultural, familial, and intergenerational preservation.
- Achievable scope: polished experience without a backend.

## 22. Decisions to Protect

- Name: ROOTED.
- Tagline: Every family has stories worth keeping.
- Product: collaborative digital family archive.
- Personal and multiple shared family spaces.
- Broad preservation scope: stories, traditions, photos/videos, religious/cultural practices, milestones, keepsakes, journeys, and more (recipes and language dropped; see Decision Log).
- Nostalgic, intimate, beautiful, immersive emotional experience.
- Dashboard direction: functional archive + warm editorial.
- Family Space includes Overview, Memories, Collections, Timeline, Members.
- Memory browsing supports switchable grid, masonry, list, timeline.
- Universal memory creation with quick and detailed options.
- Related memories, if implementation remains simple.
- Privacy: private My Archive, member-shared Family Spaces, per-memory sharing control.
- Timeline is a major feature.
- Prompting is optional, never gamified.
- Use family-inspired/fictionalized sample data, not private details without approval.
- Frontend-first React/Vite prototype with mock data, deployed publicly.
- One-week scope; cut stretch features as necessary.

## 23. Progress Tracker (update as work progresses)

- [ ] Project repository created
- [ ] React + Vite setup
- [ ] Visual system / fonts / palette
- [ ] Mock data model
- [ ] Navigation
- [ ] Dashboard
- [ ] My Archive
- [ ] Family Space overview
- [ ] Memory archive views
- [ ] Search / filters
- [ ] Memory detail
- [ ] Related memories
- [ ] Add memory workflow
- [ ] Quick capture
- [ ] Collections
- [ ] Timeline
- [ ] Members page
- [ ] Space switching
- [ ] Optional prompts
- [ ] Privacy simulation
- [ ] Responsive layout
- [ ] Testing
- [ ] Deployment
- [ ] Documentation
- [ ] Screenshots
- [ ] Demo video
- [ ] Final polish

## 24. Decision Log

| Date | Decision |
|---|---|
| 11/29/2026 | Dropped **Food & Recipes** and **Words & Language** categories, the **Recipe** capture type, the "Recipes from Home" collection, and the dedicated recipe presentation stretch feature. Categories are now three: Stories & Journeys, Traditions & Culture, Moments & Keepsakes. Food traditions live under Traditions & Culture. |
| 11/29/2026 | Two Family Spaces: **Syed Family** (dad's side) and **Khan/Asif Family** (mom's side). Members are the real extended family (parents' siblings, spouses, first cousins); only ~10-12 are active contributors, mostly cousins. |
| 11/29/2026 | Content sourced from a family survey (name, what to preserve, storyteller, preferred format, a story, a tradition, a fun fact). Placeholder entries use the same data structure so real responses drop in. |
| 11/29/2026 | Build with plain CSS variables (not Tailwind); fonts Fraunces (serif) + DM Sans. Sandbox can't run npm, so the user runs install/dev locally. |
| 12/7/2026 | App due. Documentation due 12/8. Showcase 12/9. |

---

**This blueprint should remain the project's source of truth. Keep it updated as decisions are made or implementation changes occur.**
