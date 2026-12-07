# ROOTED - Project 3

By Salwa Syed

*Every family has stories worth keeping.*

## About the Project

ROOTED is a web interface for a shared family archive, designed and built for Project 3: using interface design to have a positive impact on the world. It gives a family one place to keep its stories, traditions, photos, and voices together, organized by the people they belong to, so that they can be found, shared, and passed down.

### Why this problem matters
Cultural knowledge, family stories, and traditions are often lost between generations. They live in scattered phone galleries and group chats, or only in conversation, and when a grandparent passes, the stories behind the photos and traditions can go with them. Many of us mean to ask and never do. Preserving family memory is a quiet but real part of preserving culture and identity, especially for families whose histories span countries and generations.

### How ROOTED addresses it
- **It lowers the effort of saving a memory.** Adding a memory takes a story, a photo, or a voice note and a place to put it. Everything else is optional.
- **It brings a family into one shared place.** Instead of memories scattered across individual phones, each side of a family has its own space that everyone in it can contribute to.
- **It connects memories to each other.** Memories can be linked, placed on a timeline, filtered by person, and gathered into collections, so a story, the tradition it belongs to, and the photos from that day live together.
- **It encourages people to ask.** The home page offers a gentle "Ask someone this week" prompt, since the people who hold these stories are usually the ones we have not asked yet.

### The concept
ROOTED is built around **Family Spaces**: a private *My Archive* plus a shared space for each side of a family. My own extended family is the example in the prototype, with a **Syed Family** space (my dad's side) and a **Khan/Asif Family** space (my mom's side). My immediate family belongs to both. A single switcher in the header moves between spaces, and every page updates to match.

### Design direction
The interface is meant to feel like a family album and not like a database or a social feed: warm, editorial, and a little nostalgic. It uses a palette of linen, sand, clay, olive, and ink, an elegant serif (Fraunces) for headings, a clean sans-serif (DM Sans) for the interface, large photographs, thin borders, and generous whitespace.

### What is in the prototype
- 54 real members of my extended family, grouped by household across two family spaces
- 11 memories from 10 family members, with photos, stories, and tagged people
- 6 collections, and a timeline from 2010 to 2025

This is a frontend prototype. All data is held in the browser, so anything added or edited during a session resets when the page is refreshed. Voice recording and playback are simulated.

## Research

### Family survey
To understand what my family wishes was preserved and how they would want to contribute, I made a short Google Form and sent it to relatives.

Questions:
1. Your name
2. What do you most wish was written down or recorded in our family? (Stories from the past / Recipes / Traditions and celebrations / Photos with their stories / How the family got here / Other)
3. Who in the family do you go to for stories?
4. If you shared a memory, you'd rather... (Type it / Say it out loud / Upload a photo with a caption / Fill in a quick template)
5. *(Optional)* A family story you love
6. *(Optional)* A tradition we always do, and what it means to you
7. *(Optional)* One fun fact about you, or what you're known for in the family

**Responses:** I received **7 responses**: my sister and six cousins, from both sides of the family. This is a small sample and it leans young, which fits who I expect to use something like this. The older relatives who hold many of the stories were not surveyed, but the respondents told me who they are. I treated the results as direction for the design, not proof.

**What the 7 responses showed:**
- **What people want to keep:** Stories from the past, Traditions and celebrations, and Photos with their stories were each chosen by 5 of 7. *How the family got here* was chosen by 3. Nobody chose recipes.
- **Who the stories come from:** Every respondent named an older generation: parents (4 people), aunts and uncles (4), or grandparents (3). Nobody named a sibling or a cousin.
- **How people would share:** Photo with a caption (3) and saying it out loud (3) were the most popular, with typing (1) well behind. Nobody chose the structured template.
- **Optional questions:** Four people shared a tradition, two shared a story, and two shared a fun fact. People were more willing to answer short questions than to write a story from scratch.
- **A shared tradition:** Three different people independently named the same one: matching pajamas at Thanksgiving. One of them also said, "I also miss the Thanksgiving PowerPoints we used to do," which became its own memory in the archive.
- **Real content:** The stories and traditions people shared became memories in the prototype.

### Feedback on the first version
Once the main screens were built, I showed an early version of the interface to three relatives who had filled out the survey, and I chose which part to show each of them based on what they had said they would want to do. I watched them use it and asked what they thought.

| Who | What I showed | What they said | What I changed |
|---|---|---|---|
| Cousin 1 | Uploading a photo (their choice in the survey) | Positive about the upload experience. They wanted some kind of confirmation that the photo had been uploaded. | Added a "Memory saved" message that appears after saving. |
| Cousin 2 | Recording a voice note | Loved the recording feature and how easy it was to use. They wanted to be able to edit the description and other details afterward. | Added editing, so you can change anything about a memory you shared. |
| Cousin 3 | Adding a memory and making a collection | Loved both and found them very easy to use. | No changes needed. |

### What changed because of the research
- **Photos and voice come first.** Because photo with a caption and saying it out loud were the favorite ways to share, the Add a Memory page leads with three choices: write a story, add a photo, or record a voice note. Since nobody chose the structured template, I did not build one.
- **A prompt to ask older relatives.** Because everyone named an older generation as their source of stories, the home page includes an "Ask someone this week" prompt.
- **Three focused categories.** Stories, traditions, and photos were what people wanted most, so memories are organized into Stories & Journeys, Traditions & Culture, and Moments & Keepsakes. Nobody chose recipes, which matched my decision to leave them out.
- **Linked memories and a Thanksgiving collection.** Because several people described the same Thanksgiving traditions in their own words, memories can be linked to each other, and there is a Thanksgiving Traditions collection.
- **Feedback sessions.** The "Memory saved" confirmation and the ability to edit your own memories came directly from the sessions above.

## Interface Walkthrough

### Space switcher
The dropdown in the header chooses which space you are looking at: My Archive, Syed Family, or Khan/Asif Family. My immediate family belongs to both family spaces, while each side's extended family appears only in its own. Everything below changes with the space.

<img src="docs/screenshots/space-switcher.png" alt="Space switcher" width="480">

### Home
The home page opens with the space's name and a short description beside a cover photo of the family. A row of counts shows how many people, households, memories, and contributors the space has. Below that are the three most recent memories, an olive "Ask someone this week" card with a conversation starter and a button to get another question, and a list of who has been sharing.

<img src="docs/screenshots/home.png" alt="Home" width="560">

### Archive
The archive holds every memory in the space. Category chips with counts filter by Stories & Journeys, Traditions & Culture, or Moments & Keepsakes, and the search box looks through titles, stories, places, and the names of the people involved. A toggle switches between a grid of cards and a compact list. When a filter is active, a note shows how many memories match and offers a quick way to clear it.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/archive-grid.png" alt="Archive grid view" width="100%"></td>
    <td width="50%"><img src="docs/screenshots/archive-list.png" alt="Archive list view" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub>Grid view</sub></td>
    <td align="center"><sub>List view</sub></td>
  </tr>
</table>

### Memory page
Opening a memory shows its photos, the full story, who shared it, the people in it, and related memories. Photos are sized so people at the sides are never cropped, and the story starts near the top of the page. If I shared the memory, I also see Edit and Delete buttons. Memories shared by other people are protected. The Back button returns to wherever I came from.

<img src="docs/screenshots/memory-page.png" alt="Memory page" width="560">

### Timeline
The timeline places memories by year, with category filters, a filter for any person who shared or appears in a memory, and a button to switch between oldest first and newest first. Memories without a year appear in an "Undated" group at the end.

<img src="docs/screenshots/timeline.png" alt="Timeline" width="560">

### Collections
Collections gather memories around a theme, such as "Thanksgiving Traditions." Each collection card shows a collage of photos from its memories and a short description. A collection's page shows all its memories. I can create my own collections by naming one and ticking the memories that belong in it, and I can edit or delete the ones I made.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/collections.png" alt="Collections" width="100%"></td>
    <td width="50%"><img src="docs/screenshots/collection-detail.png" alt="Collection page" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub>All collections</sub></td>
    <td align="center"><sub>Inside a collection</sub></td>
  </tr>
</table>

### Add a memory
Adding a memory starts with a choice of three types: write a story, add a photo, or record a voice note. Only the content and the space it goes in are required, so a quick capture is possible in seconds. An "Add more details" section is available for anyone who wants to say more: category, year, a description of when it happened, a place, the people in it, and links to related memories. Choosing a year places the memory on the timeline.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/add-memory.png" alt="Add a memory" width="100%"></td>
    <td width="50%"><img src="docs/screenshots/add-details.png" alt="Add more details" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub>Quick capture</sub></td>
    <td align="center"><sub>With more details</sub></td>
  </tr>
</table>

### Voice notes
Voice recording is simulated in this prototype. Tapping the microphone starts a timer, and tapping again stops it. On the memory page, a voice note appears with a play button and a progress bar.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/voice-recording.png" alt="Recording a voice note" width="100%"></td>
    <td width="50%"><img src="docs/screenshots/voice-player.png" alt="Voice note player" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><sub>Recording</sub></td>
    <td align="center"><sub>Playing it back</sub></td>
  </tr>
</table>

### Editing and deleting
On a memory I shared, the Edit button opens the same form with everything filled in. Delete asks for confirmation first, so a memory cannot be removed by accident. The same applies to collections I made.

<img src="docs/screenshots/delete-confirm.png" alt="Delete confirmation" width="480">

### Saved messages
After saving, editing, or deleting, a small message appears at the bottom of the screen to confirm what happened. This was added after feedback from a relative who wanted to be sure their photo had gone through.

<img src="docs/screenshots/saved-message.png" alt="Saved message" width="480">

### Members
Members are grouped by household (for example, "Moqeeth & Maleha's family") so a large family reads as families and people, not a long list of names. Each person has an initials avatar and their relationship to me. The first household is labeled "Your family," and grandparents who have passed are marked "In loving memory."

<img src="docs/screenshots/members.png" alt="Members" width="560">

## Implementation

Built as a React single-page app with Vite. It is a frontend prototype: all data is mock data held in the browser, with no backend, accounts, or database.

**Stack:**
- React 18 and React Router (pages and routing)
- Vite (dev server and build)
- Plain CSS with custom design tokens (palette, type, spacing) in `src/styles/tokens.css`
- Lucide icons
- Fonts: Fraunces and DM Sans (Google Fonts)

**State & data:**
- `src/data/members.js`: the family, with spaces, households, and 54 members. The immediate family belongs to both spaces.
- `src/data/memories.js`: the three categories and the memories. Each memory has a category, a year, tagged people, a contributor, a space, a photo, and links to related memories.
- `src/data/collections.js`: the collections and the memories each one holds.
- `src/data/prompts.js`: the conversation-starter questions.
- `ArchiveContext`: holds the current space, memories, collections, and the saved-message state in React state, and provides the functions to add, edit, and delete. Deleting a memory also removes it from any collection and from other memories' links.

**Structure:**
- `src/components/layout/`: header, navigation, space switcher, scroll-to-top
- `src/components/memory/`: memory card, list row, timeline entry, voice player
- `src/components/collection/`: collection card
- `src/components/ui/`: initials avatars, saved-message notice
- `src/pages/`: Home, Archive, Memory page, Add/Edit memory, Timeline, Collections, Collection page, Collection form, and Members
- `src/styles/`: tokens, global, layout, page, and memory styles

## AI Usage

I used AI tools throughout the project to assist with implementation, troubleshooting, and documentation.

- **Claude:** helped me plan the scope and schedule, write and refine the code, and debug problems.
- **Writing:** AI was also used to refine the writing in this documentation and to summarize the survey responses.

AI tools were used as supporting resources. I came up with the idea, made the design decisions, ran the research, gathered the photos and stories from my family, tested the interface with relatives, and reviewed the resulting implementation and documentation.

## Project Demo

[Watch the demo video](https://drive.google.com/file/d/136PxbMzVwy1m9FbBXG9-xCOSof0-mdM2/view?usp=sharing)

## Links

- **Source code:** [GitHub repository](https://github.com/salwasyedd/ui-design-portfolio/tree/main/project3-rooted)
- **Live app:** [Click Here](https://ui-design-portfolio-project3-rooted.vercel.app)

## Running locally
```
npm install
npm run dev
```
