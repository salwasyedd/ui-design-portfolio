# ROOTED — Project 3

By Salwa Syed

*Every family has stories worth keeping.*

## About the Project

ROOTED is a web UI for a shared family archive, designed and built as a UI design course project (Project 3: using interface design to positively impact the world). It imagines a single place where a family can keep its stories, traditions, photos, and memories together, organized by who they belong to.

### Why this problem matters
Cultural knowledge, family stories, and traditions are often lost between generations. They live in scattered phone galleries and group chats, or only in conversation, and when a grandparent passes, the stories behind the photos and traditions can go with them. Many of us mean to ask and never do. Preserving family memory is a quiet but real part of preserving culture and identity, especially for families whose histories span countries and generations.

### The concept
ROOTED is built around **Family Spaces**: a private *My Archive* plus a shared space for each side of the family. My own extended family is the example in the prototype, with a **Syed Family** space (my dad's side) and a **Khan/Asif Family** space (my mom's side). A single switcher in the header moves between them, and everything on the page updates to match.

## Current Features

- **Family Spaces and a space switcher** — switch between My Archive, Syed Family, and Khan/Asif Family from the header; the home page and members list update for the space you pick
- **Home** — a welcome section for the current space, summary counts (people, households, memories saved, contributors), recent memories, an "Ask someone this week" prompt, and a list of who has been sharing
- **Memories** — memory cards sorted into three categories (Stories & Journeys, Traditions & Culture, Moments & Keepsakes), with a full memory page showing the story, who shared it, who is in it, and related memories
- **Members** — everyone in a family space, grouped by household with their relationship shown; grandparents who have passed are marked "In loving memory"
- **Responsive layout and navigation** — a sticky header with navigation that collapses to a scrollable row on small screens

## Interface Walkthrough

### Space switcher
The dropdown in the header controls which space you are viewing. The immediate family (my parents, my sister, and I) belongs to both family spaces, while each side's extended family appears only in its own space. My Archive is a private space containing only me.

### Home
The home page opens with the space name and a short description, followed by a row of counts for that space. Below that, "Recent memories" shows the newest memory cards, and a space with no memories yet shows an empty state that invites the first one. An olive "Ask someone this week" card offers a conversation starter, such as "What is a tradition you hope we never stop doing?", with a button to get another question. Next to it, "Who's been sharing" lists the contributors in the space and how many memories each has added.

### Memories
Each memory card shows its category, title, when it happened, and who shared it. Cards that do not have a photo show a pull-quote from the story on a tinted background, with a different tint for each category. Clicking a card opens the memory page, which shows the full story, who shared it, the people in it, and any related memories. For example, two family members each shared a memory about the same Thanksgiving pajama tradition, and the two are linked to each other.

### Members
Members are grouped by household (for example, "Moqeeth & Maleha's family") so a large family reads as families and people instead of a long list of names. Each person has an initials avatar and a label for how they are related to me. Switching to a different space shows that space's households. My Archive shows a note that it is private.

## Design Process

### Research: family survey
To understand what my family wishes was preserved and how they would want to contribute, I made a short Google Form and sent it to relatives. Most of the people I asked are my cousins, since I expect younger family members to be the ones most likely to use something like this, plus a few aunts and uncles. I also used the optional questions to gather real stories, traditions, and fun facts that can become content in the prototype.

Questions:
1. Your name
2. What do you most wish was written down or recorded in our family? (Stories from the past / Recipes / Traditions and celebrations / Photos with their stories / How the family got here / Other)
3. Who in the family do you go to for stories?
4. If you shared a memory, you'd rather... (Type it / Say it out loud / Upload a photo with a caption / Fill in a quick template)
5. *(Optional)* A family story you love
6. *(Optional)* A tradition we always do, and what it means to you
7. *(Optional)* One fun fact about you, or what you're known for in the family

**Responses and findings:** The survey received 5 responses. One person answered the optional questions in a way that didn't match what I was asking, so I set it aside and used the remaining 4 for the findings below. This is a small sample, so I treated it as direction for the design, not proof.

- **What people want to keep:** All 4 chose *Stories from the past*, *Traditions and celebrations*, and *Photos with their stories*. Two also chose *How the family got here*. Nobody chose recipes, which is why ROOTED focuses on stories, traditions, and moments instead.
- **Who the stories come from:** Everyone named the older generation (parents, aunts and uncles, or grandparents) as the people they go to for stories.
- **How people would share:** Half chose *Upload a photo with a caption*, one chose *Say it out loud*, and one chose *Type it*. Nobody picked the structured template.
- **Optional questions:** Only one person wrote both a story and a tradition, and one more shared a tradition. People were willing to answer short questions but less willing to write something from scratch, which is part of why ROOTED includes conversation-starter prompts.
- **Real content:** The stories and traditions that people shared are used as real memories in the prototype.

### Design decisions so far
- **Warm editorial look.** The palette of linen, sand, clay, olive, and ink, paired with an elegant serif (Fraunces) for headings and a clean sans-serif (DM Sans) for the interface, is meant to feel more like a family album than a database or a social feed.
- **Spaces as the organizing idea.** Families are not one group, and mine is two large sides, so the interface is organized around switching between spaces and keeping each one's members and memories separate.
- **Households for large families.** Grouping members by household keeps the Members page readable at 40+ people.
- **Initials avatars.** They keep the interface consistent and avoid depending on a photo of every person.
- **Three categories.** The survey showed people care about stories, traditions, and photos, so memories are organized into Stories & Journeys, Traditions & Culture, and Moments & Keepsakes.
- **Pull-quote cards.** Memories without a photo show a quote from the story so every card still feels designed and not empty.
- **Prompts with no pressure.** Since many people mean to ask older relatives about their stories and never do, the home page offers an optional conversation starter, with no streaks or reminders.

## Implementation

Built as a React single-page app with Vite. It is a frontend prototype: all data is mock data held in the browser, with no backend, accounts, or database.

**Stack:**
- React 18 and React Router (pages and routing)
- Vite (dev server and build)
- Plain CSS with custom design tokens (palette, type, spacing) in `src/styles/tokens.css`
- Lucide icons
- Fonts: Fraunces and DM Sans

**State & data:**
- `src/data/members.js` — the family: spaces, households, and members (54 people across the two family spaces; the immediate family belongs to both)
- `src/data/memories.js` — the categories and the memories, each with its category, people, contributor, space, and related memories
- `src/data/prompts.js` — the conversation-starter questions
- `ArchiveContext` — holds the current space and the memories in React state, and derives the households, members, and memories shown for that space

**Structure:**
- `src/components/layout/` — header, navigation, and space switcher
- `src/components/memory/` — the memory card
- `src/components/ui/` — reusable pieces (initials avatars)
- `src/pages/` — Home, Members, and the memory page
- `src/styles/` — tokens, global, layout, page, and memory styles

## Running locally
```
npm install
npm run dev
```
