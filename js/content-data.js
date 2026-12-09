// DH101 Content Data Store
// Provides all structured content, reflections, weekly makes, course pages, and CV data.

const DH101_DATA = {
  course: {
    code: "DH 101",
    title: "Critical Making & Digital Humanities",
    author: "Adeline Bohi",
    githubRepo: "https://github.com/adelinebohi/DH101",
    authorGithub: "https://github.com/adelinebohi",
    subtitle: "A digital portfolio exploring critical making, generative algorithms, labor, ecology, and computational culture.",
    semester: "Fall 2026",
    intro: "Hello, DH! This digital portfolio documents my hands-on critical making, process notes, AI interaction logs, and weekly theoretical reflections throughout this semester in Digital Humanities 101. Through iterative fabrication, reverse engineering, distant reading, and counter-mapping, this site critically examines the intersections of technology, culture, and ethics."
  },

  weeks: [
    {
      num: 1,
      makeNum: 1,
      title: "Portfolio Website",
      tag: "Foundations",
      pastelColor: "lavender",
      prompt: "What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?",
      artifactOverview: "Design and engineering of a responsive, pastel-themed DH 101 portfolio website with dark mode, markdown rendering, AI provenance logging, and a CV tab.",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 2,
      makeNum: null,
      title: "Human vs. Pattern",
      tag: "Ontology",
      pastelColor: "mint",
      prompt: "Can AI help us define what it means to be human, or does it reduce us to patterns?",
      artifactOverview: "Examining pattern recognition versus lived human experience in digital humanities inquiry.",
      hasMakeFile: false,
      hasReflection: true
    },
    {
      num: 3,
      makeNum: 2,
      title: "Selfie & Identity",
      tag: "Identity & Vision",
      pastelColor: "rose",
      prompt: "What does “authenticity” mean when identity is co-constructed with AI?",
      artifactOverview: "Investigating facial recognition, generative self-portraits, and algorithmic self-presentation.",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 4,
      makeNum: 3,
      title: "Comic & Storytelling",
      tag: "Narrative",
      pastelColor: "butter",
      prompt: "Is AI a collaborator, tool, or plagiarist in storytelling?",
      artifactOverview: "Sequential narrative generation blending human scripting with algorithmic image framing.",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 5,
      makeNum: 4,
      title: "GIF & Remix Culture",
      tag: "Remix & Appropriation",
      pastelColor: "sky",
      prompt: "How does AI alter authorship and remix culture? Who owns AI-made art?",
      artifactOverview: "Micro-animation loop, remixing athletic motion and digital media into stylized repetition.",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 6,
      makeNum: 5,
      title: "Text & Distant Reading",
      tag: "Cultural Analytics",
      pastelColor: "orchid",
      prompt: "What do we gain/lose when machines “read” literature for us?",
      artifactOverview: "Corpus analysis and n-gram computational visualization of literary and historical archives.",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 7,
      makeNum: 6,
      title: "Mapping AI Worlds",
      tag: "Cartography & Supply Chains",
      pastelColor: "mint",
      prompt: "How does AI reshape global geographies of power, labor, and environment?",
      artifactOverview: "Critical counter-mapping of server hubs, subsea cables, and mineral extraction zones.",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 8,
      makeNum: 7,
      title: "Networks of Knowledge & Power",
      tag: "Network Analysis",
      pastelColor: "butter",
      prompt: "Who is visible/invisible in AI networks? How does visualization reveal or obscure power?",
      artifactOverview: "Graph topology mapping citation networks and institutional gatekeeping in AI datasets.",
      externalUrl: "makes/network/index.html",
      externalLabel: "Open Network Page",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 9,
      makeNum: 8,
      title: "Bots & Generators",
      tag: "Procedural Generation",
      pastelColor: "lavender",
      prompt: "What is creativity when AI can generate endlessly? Where is the human in generative work?",
      artifactOverview: "Autonomous or semi-autonomous generative text bots interrogating endless repetition.",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 10,
      makeNum: 9,
      title: "Games & Play",
      tag: "Interactive Systems",
      pastelColor: "rose",
      prompt: "How does AI change our relationship to play, rules, and narrative?",
      artifactOverview: "Twine or interactive procedural experience exploring algorithmic choices and agency.",
      externalUrl: "makes/game/index.html",
      externalLabel: "Play Twine Story",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 11,
      makeNum: 10,
      title: "AI & Labor",
      tag: "Invisible Labor",
      pastelColor: "sky",
      prompt: "Who does the invisible work of AI, and who profits from it?",
      artifactOverview: "Data annotator tracking and investigation of global gig labor fueling foundation models.",
      externalUrl: "https://adelinebohi.github.io/who-taught-the-robot/",
      externalLabel: "Open the Zine",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 12,
      makeNum: 11,
      title: "AI & Ecology",
      tag: "Ecological Footprint",
      pastelColor: "mint",
      prompt: "Is AI sustainable? What ecological trade-offs are we willing to accept?",
      artifactOverview: "Carbon, megawatt, and water consumption accounting for model inference cycles.",
      externalUrl: "sustainability-ethics.html",
      externalLabel: "Open Sustainability Page",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 13,
      makeNum: 12,
      title: "Futures of AI & Humanity",
      tag: "Speculative Futures",
      pastelColor: "orchid",
      prompt: "Do we imagine AI futures as utopian, dystopian, or something in between? What do those visions reveal about us?",
      artifactOverview: "Speculative design scenario projecting algorithmic governance 20 years into the future.",
      hasMakeFile: true,
      hasReflection: true
    },
    {
      num: 14,
      makeNum: 13,
      title: "Final Showcase & Synthesis",
      tag: "Final Synthesis",
      pastelColor: "butter",
      prompt: "How has your understanding of critical making, digital humanities, and AI agency evolved over this semester? What responsibilities do critical makers hold?",
      artifactOverview: "Culminating semester portfolio synthesis and curated showcase of critical making artifacts.",
      hasMakeFile: true,
      hasReflection: true
    }
  ],

  reflections: {
    1: "I think “making” with AI still involves having an idea coming from a human and deciding what to do with the result. But typing a prompt feels different from creating something yourself, so how much the person contributes matters. AI can help people try new ideas and make things they might not have the skills to create otherwise. At the same time, we might lose some of the practice, personal touches/identity, and unexpected discoveries that come from figuring things out ourselves.",
    2: "I think AI can help us question what makes us human, especially when it can do things we usually connect with creativity or intelligence. But being human also involves feelings, experiences, and relationships that aren’t fully captured by patterns that AI can replicate. AI might notice habits we don’t see in ourselves, but that doesn’t mean those habits explain everything about us. Two people can act the same way but have completely different reasons for doing it, and I think those reasons matter. There’s also a difference between AI producing something that sounds emotional and a person expressing something they actually lived through. To me, AI can help us understand ourselves as long as we don’t treat its version of us as the whole picture.",
    3: "When identity is being co-constructed with AI, the authenticity is not the same as just coming from yourself. When you are being authentic you are being true to yourself, and is coming from you. When AI is used to help portray your identity, you have to give the AI direction on what to know about your identity. This is where AI takes away the authenticity, because AI will create assumptions within where you may not be as specific. You are the one who can input the information you want AI to show your identity as, which can leave gaps for the AI to make assumptions. Although that doesn't mean you should tell AI to create a version of your identity you want to be perceived as, and not your true identity.",
    4: "I think AI can be a tool or a collaborator in storytelling, depending on how someone uses it. If it helps brainstorm ideas or work through a scene, the writer is still making the creative decisions. If someone lets it write the whole story and claims it as their own, that feels less honest to me. I wouldn’t automatically call AI a plagiarist, but using someone else’s words or ideas without credit is still a problem. To me, what matters most is how much the writer contributes and whether they’re honest about using AI.",
    5: "I think AI makes authorship more complicated because the person writes the prompt, but the AI creates something based on patterns learned from other people’s work. Remix culture already builds on existing ideas, but AI makes it faster and raises questions about credit. To me, who should own AI-made art depends on how much someone contributed. Typing a quick prompt feels different from editing the result and adding your own work. I think the artists whose work helped train the AI should also have a say in how it’s used.",
    6: "When machines “read” literature, we gain scale. Computers can analyze thousands of books at once and reveal patterns no single reader could see, like shifts in language over time or how different characters are represented. This “distant reading” can also bring attention to forgotten works outside the literary canon.\n\nBut we lose depth. Machines can count words, but they can’t understand tone, irony, or emotion, the qualities that give literature its meaning. AI summaries reduce books to plot and themes and leave out the voice and experience of reading. Machine reading works best as a tool that points us toward questions, while humans do the work of interpreting what those patterns mean.",
    7: "I think AI reshapes global power because the countries and companies with the most money, data, and computing resources have more control over how it develops and who benefits. Even though AI can seem like something that just exists online, it depends on people and resources in real places. Workers label data, review harmful content, and mine the materials needed for hardware, often without getting the same rewards as the companies selling the technology. AI can make some jobs easier, but it can also replace work or put more pressure on workers. There’s an environmental side too, since data centers need electricity and water, and making the hardware requires mining and creates waste. To me, the biggest issue is that the benefits and costs aren’t shared equally. Some places gain wealth and influence while others take on more of the labor and environmental damage.",
    8: "In AI networks, the most visible actors are big tech companies, famous founders, and investors. Less visible are the people whose work makes AI possible, like data labelers, content moderators, and the artists and writers whose work trains these models, often without credit.\n\nVisualization can reveal power by showing who sits at the center and how money and influence flow. But it can also hide power, since a network map only shows the connections its creator chose to include. Missing data makes people disappear, and clean lines can hide unequal relationships. A visualization is never neutral; it reflects the choices of the person who made it.",
    9: "When AI can generate endlessly, creativity becomes less about producing content and more about making choices: deciding what to ask for, what to keep, what to reject, and what something should mean. The human is still present in generative work through intention, judgment, and editing. AI can produce a thousand options, but a person decides which one matters and why.\n\nBuilding the bot showed me that I shaped the output more than I expected, but I was never fully in control. I could set the instructions, adjust the prompts, and revise the results, yet the bot still produced unexpected responses I hadn’t planned for. It felt less like authoring and more like collaborating with, or steering, a system I didn’t completely understand. That made me see generative work as a shared process, where the human guides the direction but the machine adds unpredictability.",
    10: "AI kind of scrambles all three. With play, it turns the other side of the game into something that can improvise back. You're not just following a script or a human opponent anymore, you can poke at a system and see what it does, which feels more like collaborating than competing. With rules, games used to be a fixed set of constraints, but now the rules can bend, get negotiated, or be made up on the fly. That's fun, but it also means the rules can feel flimsy, since a game with no real limits loses some of its tension. And with narrative, stories stop being one author's finished thing and become something co-written in real time, where nobody, including the AI, quite knows how it'll end. That opens up a lot of creative room, but it raises questions about who actually authored the story, and whether a story generated on demand means as much as one someone crafted with intent.",
    11: "AI looks automatic, but it runs on a huge amount of hidden human labor. Low-paid workers around the world label data, rank outputs, and screen out disturbing content, often with little pay, security, or support. Millions of ordinary people also contributed their writing, art, and code as training material without being asked or compensated, and communities near mines and data centers carry the environmental costs. The money flows the other way, concentrating among a few powerful companies and their investors. The technology is sold as machines replacing human effort, but much of it is human effort that has been made invisible, and the people who do it get the least of the reward.",
    12: "",
    13: "",
    14: ""
  },

  makes: {
    12: `# Week 12 – Make 11: AI & Ecology

## The Artifact

**What does "the cloud" weigh?** An interactive visualization (Track A: Carbon Footprint) that turns the estimated 552 metric tons of CO2e from training GPT-3 into flights, cars, households, and trees.

[Open the visualization and Sustainability & Ethics page](sustainability-ethics.html)

## Process Notes

I chose Track A, compared the assignment's figures with published research, and built the page in HTML, CSS, and JavaScript so a viewer can switch between comparisons and test their own weekly AI use.

## Research Documentation

**Sources.** I built this around Patterson et al. (2021) for the training footprint of GPT-3, Epoch AI (2025) and Google (2025) for the cost of a single text prompt, de Vries (2023) for the older, higher estimate, and the US EPA equivalency factors to turn tons into cars and trees. Google's 2025 Environmental Report gave me a sense of water use, and Kate Crawford's *Atlas of AI* gave me the frame: "the cloud" is physical infrastructure that depends on extraction. The flight and household figures come from the assignment sheet.

**Hardest data to find.** The cost of one query was the hardest. Companies share little, and the numbers I found range from about 0.03 grams of CO2 for Google's median Gemini prompt to the 4.55 grams listed on the assignment sheet, which I could not trace to a primary source. That is more than a hundredfold gap. I also found no figure I trusted for AI video, so the value in my audit is a rough placeholder that should not be treated as a finding. I did not find a per-query number measured for Claude, the tool I use most.

**Uncertainties.** The GPT-3 number is an estimate made after training, and it describes an older model, so it says little about today's larger systems. Per-query estimates depend on the model, the length of the answer, the hardware, and the electricity grid. My conversion to CO2 assumes about 0.37 kg per kilowatt-hour, which is my own simplification. Google's low figure counts its clean energy purchases, which lowers the carbon total. My weekly use is a guess from memory, not a tracked log. For these reasons, I read every number here as a sense of scale rather than an exact measurement. Better public reporting from AI companies would let me replace these estimates with real data.

## Artist Statement

The environmental cost that concerns me most is the one that is hidden. When I ask AI to explain a concept, nothing on my screen shows a power plant, a cooling system, or a mine. My visualization tries to undo that by turning one training run, 552 metric tons of CO2, into things I can picture: about 560 passengers flying from New York to London, or about 129 gas cars driven for a year. One of my prompts looks tiny beside that. What worries me is that billions of tiny prompts are not tiny, and most of us cannot see the total.

Can AI be sustainable? I think it could become more sustainable, but I cannot honestly say it is now. It would take companies reporting energy, carbon, and water for each model and data center, new clean power to match new demand, careful choices about where data centers are built, and protection for the communities near mines, data centers, and e-waste sites.

My responsibility is smaller than a company's, but it is real. I use AI to understand ideas, summarize articles, and organize my plans. I want to organize more on my own and save AI for moments when I am truly confused or want to check my thinking. That will not fix the system, but it keeps the thinking mine. I also have a responsibility to ask questions, including of my school and the companies whose tools I use, about what those tools cost the planet.

## Attribution & AI Use

- Tools used: Claude (AI), HTML, CSS, JavaScript
- AI prompts (summary): I gave Claude the assignment sheet, chose Track A, and described my AI habits and what I would change.
- What AI generated: the page code and documentation.
- What I decided: the track, my habits, and what I am willing to change.
`,
    1: `# Week 1 – Make 1: Portfolio Website

## The Artifact

For Week 1's Critical Make (**Make 1: Portfolio Website**), I designed and built this **DH 101: Critical Making & Digital Humanities** digital portfolio to document my weekly critical makes, process notes, AI interaction logs, theoretical reflections, and Curriculum Vitae across the semester.

<div style="background: var(--bg-surface-subtle); padding: 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle); box-shadow: var(--shadow-sm); margin: 1.75rem 0;">
  <h3 style="margin-top: 0; color: var(--text-primary);">🌐 Live DH101 Portfolio Architecture</h3>
  <p style="color: var(--text-secondary); margin-bottom: 1rem;">
    A zero-dependency static web application built with semantic HTML5, custom CSS variables for pastel light/dark themes, and modular JavaScript rendering Markdown artifacts directly in the browser.
  </p>
  <ul style="margin-bottom: 1.25rem; color: var(--text-primary);">
    <li><strong>Weekly Makes &amp; Reflections:</strong> Dedicated tabs organizing Weeks 1–14 chronologically, linking process documentation with 200–300 word critical reflections.</li>
    <li><strong>Pastel Aesthetic &amp; Dark Mode:</strong> Dual-theme design system prioritizing readable contrast and visual clarity.</li>
    <li><strong>CV &amp; Course Pages:</strong> Integrated Curriculum Vitae with print/PDF export alongside foundational statements on AI usage, sustainability, and accessibility.</li>
    <li><strong>AI Use Log:</strong> Provenance tracker documenting generative prompts, model outputs, and human editorial decisions.</li>
  </ul>
  <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
    <a href="#home" class="btn-secondary" style="font-size: 0.85rem; padding: 0.4rem 0.9rem; text-decoration: none;">🏠 View Home Roadmap</a>
    <a href="#cv" class="btn-secondary" style="font-size: 0.85rem; padding: 0.4rem 0.9rem; text-decoration: none;">🎓 View CV Tab</a>
    <a href="https://github.com/adelinebohi/DH101" target="_blank" rel="noopener" class="btn-secondary" style="font-size: 0.85rem; padding: 0.4rem 0.9rem; text-decoration: none;">💻 View GitHub Repository &rarr;</a>
  </div>
</div>

## Process Notes

1. **Structure & Information Architecture**:
   - Organized the portfolio into six primary views (\`Home\`, \`Makes\`, \`Reflections\`, \`Pages\`, \`AI Log\`, and \`CV\`) backed by individual Markdown files (\`makes/\`, \`reflections/\`, \`pages/\`) and a synchronized local data store (\`js/content-data.js\`) so the site works seamlessly both on GitHub Pages and offline.
2. **Design System & Accessibility**:
   - Crafted a soft pastel color palette paired with a full dark mode toggle (\`data-theme="dark"\`), responsive grid layouts, and keyboard-accessible tab navigation.
3. **Critical Making Approach**:
   - Building the portfolio from scratch instead of relying on an opaque template made the structure, styling, and content pipeline transparent and modifiable as new makes were added throughout the semester.

## Reflection

> **Reflect 1:** *What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?*

*(Add your reflection response to this prompt here or in reflections/week01.md)*

## Attribution & AI Use

- **Tools Deployed:** HTML5, CSS3, Vanilla JavaScript, GitHub Pages, Markdown, and generative AI coding assistance.
- **What AI Generated:** Initial responsive scaffolding, pastel light/dark CSS variable tokens, and Markdown parser utilities.
- **Human Authorship & Critical Decision:** Selecting the pastel visual direction, requiring a dedicated CV tab, organizing the course weeks and make numbering, and authoring and curating all portfolio artifacts and reflections.
`,

    9: `# Week 9 – Make 8: Bots & Generators

## The Artifact

For this week's Critical Make on **Bots & Generators**, I built **DH Title Bot**, a text generator that writes fake digital humanities paper titles from a 13-symbol Tracery-style grammar. Press Generate for a new title, Generate 10 for a batch, and Keep to save the ones you like. Keeping is the curation step.

<div style="text-align: center; margin: 2rem auto; max-width: 720px; background: var(--bg-surface-subtle); padding: 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle); box-shadow: var(--shadow-sm);">
  <div style="width: 100%; overflow: hidden; border-radius: 10px; border: 1px solid var(--border-subtle); background: #ffffff;">
    <iframe style="width: 100%; min-width: 320px; height: 620px; border: none; display: block;" src="makes/bot/index.html" title="DH Title Bot - live generator" loading="lazy"></iframe>
  </div>
  <p style="margin-top: 0.85rem; font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">Figure 1: DH Title Bot (live)</p>
  <a href="makes/bot/index.html" target="_blank" rel="noopener" class="btn-secondary" style="font-size: 0.82rem; padding: 0.35rem 0.85rem; text-decoration: none; display: inline-block;">🤖 Open the bot full screen &rarr;</a>
</div>

Files: [grammar.json](makes/bot/grammar.json) · [Round 1 titles (60)](makes/bot/round-1-titles.txt) · [Round 2 titles (60)](makes/bot/round-2-titles.txt)

## Curated Outputs

I generated 120 titles in two rounds and curated 8 from Round 2.

| # | Title | Why I selected it |
|---|---|---|
| 1 | Can a corpus be haunted? | Short and believable. It sounds like a real DH conference question and came from pure randomness. |
| 2 | What do we lose when we generate shared playlists? | Reads as a real critique and carries a small emotional pull. |
| 3 | Who owns campus life in a Liberal Arts College? | Sounds like a real question students might argue about. |
| 4 | Archiving handwritten letters in the Age of Autocomplete | Puts something slow and personal next to something fast and automatic. |
| 5 | Decoding group chats with Slow Scrolling: Notes on shared playlists and cultural heritage | Funny, because "Slow Scrolling" sounds like a serious research method. |
| 6 | A melancholy corpus of cultural heritage: Curating everyday language Across Social Media | Has a sad, poetic mood but still sounds academic. |
| 7 | Corpus as map: A synthetic Case Study of Medieval Europe | A surprising mix of old history and tech language. |
| 8 | Mining group chats in the Age of Information Overload | Believable and relatable. |

**Criteria:** believability (could it be real?), surprise that still makes sense, humor or emotional pull, and conceptual fit with the assignment.

**Rejected:** titles with broken grammar ("What A footnote Can Teach Us...", "corpuss"), subject-verb disagreement ("Why does group chats keep tracing?"), repeated phrases ("Rereading... Rereading", "the college library and the college library"), and flat pairings ("Algorithmic algorithms and their timelines"). The rejects show where the grammar breaks, which is as interesting as the picks.

## Process Notes

I built a Tracery-style grammar that generates fake digital humanities paper titles. I chose the genre because it is already formulaic (a catchy phrase, a colon, a subtitle), which makes it a good fit for rules. I used Claude (Anthropic) to draft the grammar and to write a short script that expands it the way Tracery does. The grammar is a JSON file with 13 symbols: origin, title, topic, subtitle, question, adj, noun, object, method, gerund, verb, place, and era. The first five are templates and the other eight are word lists. The origin symbol picks a title shape: "Topic: Subtitle," a question, a gerund phrase with a method, or "Gerund object in the Age of Era." I also used Tracery's built-in modifiers .a and .capitalize to handle "a" versus "an" and sentence casing.

Parameters I controlled: the word lists (DH vocabulary like distant reading, metadata, and the Internet Archive, plus local touches like Granville and the college library), the title templates, and a fixed random seed so each batch can be reproduced. I did not control which words land together. That is the randomness of the grammar.

I ran the generator in two rounds. Round 1 produced 60 titles and exposed two bugs: "a accidental" instead of "an accidental," and "A Distant Reading Reading." I fixed these by adding .a modifiers and changing "Reading of" to "Approach to," then generated Round 2, another 60 unique titles. In total I generated 120 titles (60 + 60) and curated 8 from Round 2. I left some quirks in on purpose, such as plural disagreement ("Why does group chats keep tracing?") and "corpuss," because they show how the system fails.

All of the titles were generated by my DH Title Bot. I stopped at 120 titles because I felt there was enough creativity in them for me to choose topics that interested me, and I came across 8 I felt interested in. Claude helped suggest which titles to consider, and I decided which ones to keep.

## Design Statement

The generator is designed around one idea: a believable title is mostly structure. Academic titles follow a few shapes, so I built the grammar around four of them: "Topic: Subtitle" (weighted double), a question, a gerund phrase with a method and subtitle, and an "in the Age of" title. Keeping the templates few and the word lists large means the outputs feel familiar but never repeat.

I split the grammar into two layers. The template symbols (origin, title, topic, subtitle, question) control shape, and the word-list symbols (adj, noun, object, method, gerund, verb, place, era) control content. This lets me change the vocabulary without touching the structure, and the reverse.

The word lists are the main design choice. Claude drafted them to sound like digital humanities and to include local references, such as Granville, Ohio and the college library, so that the results read as a joke from inside the class. They also include words that comment on the assignment itself, like "Infinite Generation" and "Machine Creativity."

I used Tracery's .a and .capitalize modifiers, and a fixed random seed so every batch can be reproduced. After Round 1 exposed bugs, I revised the grammar rather than hand-editing outputs, so every title in the final set comes straight from the rules.

## Artist Statement

*Prompt: What is creativity when AI can generate endlessly? Where is the human in generative work?*

When a machine can generate titles forever, creativity cannot mean making things. My grammar combines 14 adjectives, 14 nouns, and a pile of objects, methods, and places into more titles than I could ever read. What it cannot do is tell me which combination is funny, believable, or true. That is where I come in.

I used Claude to build the generator, so AI helped shape the rules and suggested titles to consider, while my DH Title Bot generated the titles themselves. My decisions came at specific moments. I chose the genre (fake digital humanities paper titles) because it is already formulaic. The vocabulary Claude drafted, including Granville, group chats, and shared playlists, makes the titles feel like they belong to my campus. I decided two grammar bugs were worth fixing, and I decided that other quirks were worth keeping. Finally, I decided which 8 titles to show. I stopped at 120 titles because I felt there was enough creativity in them for me to choose topics that interested me, and I came across 8 I felt interested in.

I judged "good" with three criteria: believability (could this be a real conference paper?), surprise (does an odd pairing still make sense?), and fit with the assignment's question about infinite generation. "What do we lose when we generate shared playlists?" made the cut because it sounds like a real critique and a little sad. I rejected titles with broken grammar, repeated phrases, or flat pairings.

"Pure" AI creativity would be the whole unselected pile. "Pure" human creativity would be writing every title by hand. My work sits between them: the machine supplies volume, and I supply taste.

## Attribution & AI Use

- **Tools used:** Tracery grammar format ([tracery.io](http://tracery.io)); Claude (Anthropic).
- **AI prompts (summary):** I provided what I wanted my bot to be able to generate.
- **Who generated the titles:** my DH Title Bot.
- **What AI helped make:** the script that fully expanded it.
- **What I changed or decided:** I decided to stop at 120 titles, and I chose to keep the 8 that interested me, swapping out six from the first shortlist.
`,
    3: `# Week 3 – Make 2: Selfie & Identity\n\n## The Artifact\n\nFor this week's Critical Make on **Selfie & Identity**, I explored how generative AI interprets, modifies, and co-constructs facial identity from a personal photographic reference.\n\n<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin: 2rem 0; text-align: center;">\n  <div style="background: var(--bg-surface-subtle); padding: 1.25rem; border-radius: 14px; border: 1px solid var(--border-subtle);">\n    <img src="assets/images/week03-selfie-2.png" alt="1st AI Co-Constructed Portrait" style="width: 100%; max-width: 400px; height: auto; border-radius: 10px; box-shadow: var(--shadow-sm);">\n    <p style="margin-top: 0.75rem; font-weight: 600; font-size: 0.92rem; color: var(--text-primary);">Figure 1: 1st AI Co-Constructed Portrait</p>\n    <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0;">Generated using text prompt specifying age, sport, eye color, hair, and facial features.</p>\n  </div>\n\n  <div style="background: var(--bg-surface-subtle); padding: 1.25rem; border-radius: 14px; border: 1px solid var(--border-subtle);">\n    <img src="assets/images/week03-selfie-1.jpg" alt="Edited AI Co-Constructed Portrait" style="width: 100%; max-width: 400px; height: auto; border-radius: 10px; box-shadow: var(--shadow-sm);">\n    <p style="margin-top: 0.75rem; font-weight: 600; font-size: 0.92rem; color: var(--text-primary);">Figure 2: Edited AI Co-Constructed Portrait</p>\n    <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0;">Refined iteration adjusting freckles, face shape, lips, eye hue, eyebrows, and lashes.</p>\n  </div>\n</div>\n\n## Process Notes\n\n1. **1st AI Co-Constructed Portrait (Figure 1)**:\n   - **Generation Prompt:**\n     > *"selfie of a 19 year old girl who is 125lbs and plays soccer at a D3 school has green/hazel eyes, blonde hair, blonde highlists, not much of a shape with eyebrows, a nose that fits her face size wise and is straight. with freckles on it"*\n   - Explored how descriptive tokens (age, collegiate sport division, hair color/highlights, eye color, eyebrow shape, nose proportions, and freckles) are synthesized into a cohesive visual representation of identity.\n2. **Edited AI Co-Constructed Portrait (Figure 2)**:\n   - **Iterative Edit Prompt:**\n     > *"make the freckles less prominent, a bit more of a round/oval shaped face, thinner lips and more greenish/blueish eyes,a bit bigger eyebrows, shorter eyelashes"*\n   - Applied targeted prompt corrections to steer the representation closer to authentic self-perception: softening freckle prominence, subtly rounding facial contours into an oval silhouette, adjusting lip thickness, shifting eye pigmentation to greenish/blueish, filling out eyebrows, and moderating eyelash length.\n3. **Critical Observations**: \n   - Examining the progression between the first generation and the edited version illustrates how user direction negotiates with algorithmic defaults to shape identity representation.\n\n## Reflection\n\n> **Reflect 3:** *What does “authenticity” mean when identity is co-constructed with AI?*\n\nWhen identity is being co-constructed with AI, the authenticity is not the same as just coming from yourself. When you are being authentic you are being true to yourself, and is coming from you. When AI is used to help portray your identity, you have to give the AI direction on what to know about your identity. This is where AI takes away the authenticity, because AI will create assumptions within where you may not be as specific. You are the one who can input the information you want AI to show your identity as, which can leave gaps for the AI to make assumptions. Although that doesn't mean you should tell AI to create a version of your identity you want to be perceived as, and not your true identity.\n\n## Attribution & AI Use\n\n- **Tools Deployed:** Generative AI Image Synthesis / Image-to-Image Diffusion.\n- **AI Prompt (Figure 1 – Initial Generation):** \`selfie of a 19 year old girl who is 125lbs and plays soccer at a D3 school has green/hazel eyes, blonde hair, blonde highlists, not much of a shape with eyebrows, a nose that fits her face size wise and is straight. with freckles on it\`\n- **AI Prompt (Figure 2 – Iterative Edit):** \`make the freckles less prominent, a bit more of a round/oval shaped face, thinner lips and more greenish/blueish eyes,a bit bigger eyebrows, shorter eyelashes\`\n- **What the Model Generated:** Initial synthetic portrait followed by re-rendered facial geometry, softened freckle distribution, adjusted eye hue, and revised eyebrow/lash morphology.\n- **Human Authorship & Critical Decision:** Formulating the initial descriptive attributes, identifying discrepancies between algorithmic assumptions and personal identity, and steering iterative prompt refinements toward authentic representation.`,
    4: `# Week 4 – Make 3: Comic & Storytelling

## The Artifact

For this week's Critical Make on **Comic & Storytelling**, I created a 6-panel sequential comic titled **"Before the Whistle"**, exploring collegiate athletic camaraderie, game-day anticipation, and narrative framing.

<div style="text-align: center; margin: 2rem auto; max-width: 640px; background: var(--bg-surface-subtle); padding: 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle); box-shadow: var(--shadow-sm);">
  <img src="assets/images/Before the Whistle.png" alt="Before the Whistle - 6-Panel Soccer Comic" style="width: 100%; height: auto; border-radius: 10px; box-shadow: var(--shadow-md);">
  <p style="margin-top: 0.85rem; font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">Figure 1: "Before the Whistle" (6-Panel Sequential Comic)</p>
  <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0;">A sequential narrative capturing the emotional and tactical progression of a collegiate soccer team preparing to take the pitch.</p>
</div>

## Process Notes

1. **Concept & Narrative Structure**:
   - Drawing from my collegiate soccer experience, I designed a six-panel narrative arc tracing the journey from pre-game anxiety to team unity:
     - **Panel 1 (Game-day nerves):** Locker room solitude and self-doubt (*"What if I mess up today?"*).
     - **Panel 2 (Get ready together):** Shared preparation and gear check (*"Cleats? Water? Shin guards? Got them!"*).
     - **Panel 3 (One plan):** Coach's whiteboard tactical briefing (*"Talk. Support. Trust each other."*).
     - **Panel 4 (Find our rhythm):** Pre-match passing drills on the grass (*"Breathe. Try again. I've got you."*).
     - **Panel 5 (Ready together):** The hands-in team huddle (*"We don't have to be perfect. We have to be a team!"*).
     - **Panel 6 (Before the whistle):** Walking out into the stadium spotlight alongside the referee and teammates (*"Let's play for each other."*).
2. **Visual Pacing & Sequential Continuity**:
   - Focused on consistent character design across panels, coordinating team kits (teal jerseys with numbers 7, 10, 12, 4), lighting transitions (dim locker room to sunlit pitch), and expressive facial cues.
3. **Dialogue & Bubble Placement**:
   - Kept dialogue concise and emotionally resonant, balancing thought bubbles for internal anxiety with speech bubbles for team encouragement.

## Reflection

> **Reflect 4:** *Is AI a collaborator, tool, or plagiarist in storytelling?*

*(Add your reflection response to this prompt here or in reflections/week04.md)*

## Attribution & AI Use

- **Tools Deployed:** Generative AI sequential art synthesis & visual storytelling workflow.
- **Media Asset:** \`assets/images/Before the Whistle.png\` (1024x1536 PNG, 6-panel comic).
- **Creative Direction & Human Authorship:** Scripting panel dialogue, designing the narrative progression, establishing character roles, and curating athletic authenticity.
`,

    5: `# Week 5 – Make 4: GIF & Remix Culture\n\n## The Artifact\n\nFor this week's Critical Make on **GIF & Remix Culture**, I created and remixed an animated micro-loop exploring athletic motion, visual stylization, and repetition.\n\n<div style="text-align: center; margin: 2rem auto; max-width: 580px; background: var(--bg-surface-subtle); padding: 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle);">\n  <img src="assets/images/download.gif" alt="Animated GIF: Soccer players sprinting and dribbling across the field" style="width: 100%; height: auto; border-radius: 10px; box-shadow: var(--shadow-md);">\n  <p style="margin-top: 0.85rem; font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">Figure 1: Animated Soccer Sprint Loop</p>\n  <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0;">A dynamic micro-animation loop translating athletic momentum and soccer gameplay into stylized animation.</p>\n</div>\n\n## Process Notes\n\n1. **Concept & Visual Theme**:\n   - Building upon my personal athletic background as a collegiate soccer player (explored in Week 3's Identity Make), I chose to translate the fast-paced energy of a match into a looping animated GIF.\n2. **Animation Mechanics & Loop Design**:\n   - Focused on the rhythm of the sprint cycle, the cadence of the ball dribble, and the parallax motion of teammates tracking back in the stadium environment.\n   - Tuned the loop transition so the running cycle seamlessly cycles without jarring frame breaks.\n3. **Remix & Cultural Context**:\n   - The GIF format occupies a unique position in digital culture—straddling the boundary between cinema, meme culture, and vernacular web art.\n\n## Reflection\n\n> **Reflect 5:** *How does AI alter authorship and remix culture? Who owns AI-made art?*\n\n*(Add your reflection response to this prompt here or in reflections/week05.md)*\n\n## Attribution & AI Use\n\n- **Tools Deployed:** Animation synthesis & digital media GIF loop creation.\n- **Media Asset:** \`assets/images/download.gif\` (480x310 animated GIF).\n- **Creative Direction:** Athletic soccer sprint theme, character design, and looping tempo.`
,
    6: `# Week 6 – Make 5: Text & Distant Reading

## The Artifact

For this week's Critical Make on **Text & Distant Reading**, I conducted a computational text analysis and interactive collocation link graph visualization of Don Freeman's *Corduroy* using Voyant Tools.

<div style="text-align: center; margin: 2rem auto; max-width: 580px; background: var(--bg-surface-subtle); padding: 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle); box-shadow: var(--shadow-sm);">
  <div style="width: 100%; display: flex; justify-content: center; overflow: hidden; border-radius: 10px; border: 1px solid var(--border-subtle); background: #ffffff;">
    <iframe style="width: 487px; max-width: 100%; height: 425px; border: none; display: block;" src="https://voyant-tools.org/tool/Links/?query=corduroy&query=said&query=i%27ve&corpus=3c7c20cb35ba214cdc96433c4b4324c5" title="Voyant Tools Links Visualization for Corduroy" loading="lazy"></iframe>
  </div>
  <p style="margin-top: 0.85rem; font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">Figure 1: Voyant Tools Collocation Links Network</p>
  <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0 0 0.85rem 0;">Interactive link graph mapping collocation and keyword frequency relationships for <em>corduroy</em>, <em>said</em>, and <em>i've</em> across the text corpus.</p>
  <a href="https://voyant-tools.org/tool/Links/?query=corduroy&query=said&query=i%27ve&corpus=3c7c20cb35ba214cdc96433c4b4324c5" target="_blank" rel="noopener" class="btn-secondary" style="font-size: 0.82rem; padding: 0.35rem 0.85rem; text-decoration: none; display: inline-block;">🔗 Open Fullscreen in Voyant Tools &rarr;</a>
</div>

## Process Notes

1. **Corpus Selection & Ingestion**:
   - Ingested the text corpus into Voyant Tools (Corpus ID: \`3c7c20cb35ba214cdc96433c4b4324c5\`), processing the complete textual narrative of *Corduroy*.
2. **Interactive Collocation Link Tool**:
   - Queried key terms (\`corduroy\`, \`said\`, and \`i've\`) using the **Links** tool to map associative networks between dialogue attribution, character subject position, and first-person declarations.
3. **Distant vs. Close Reading Insights**:
   - Computational distant reading aggregates lexical frequencies and co-occurrences, surfacing narrative patterns that complement close humanistic textual analysis.

## Reflection

> **Reflect 6:** *What do we gain/lose when machines “read” literature for us?*

*(Add your reflection response to this prompt here or in reflections/week06.md)*

## Attribution & AI Use

- **Tools Deployed:** [Voyant Tools](https://voyant-tools.org/) (Corpus ID: \`3c7c20cb35ba214cdc96433c4b4324c5\`, Links tool).
- **Queries:** \`corduroy\`, \`said\`, \`i've\`.
- **Methodological Approach:** Algorithmic distant reading, corpus linguistics, and semantic network graphing.
`,

    7: `# Week 7 – Make 6: Mapping AI Worlds

## The Artifact

For this week's Critical Make on **Mapping AI Worlds**, I created an interactive spatial counter-map exploring the global supply chains, resource extraction zones, server infrastructures, and physical realities of artificial intelligence.

<div style="text-align: center; margin: 2rem auto; max-width: 680px; background: var(--bg-surface-subtle); padding: 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle); box-shadow: var(--shadow-sm);">
  <div style="width: 100%; display: flex; justify-content: center; overflow: hidden; border-radius: 10px; border: 1px solid var(--border-subtle); background: #ffffff;">
    <iframe style="width: 100%; min-width: 320px; height: 480px; border: none; display: block;" src="https://www.google.com/maps/d/embed?mid=10VlqxGq8tjQGY3zdKD02TIQY0DA6EFM&ehbc=2E312F" title="Mapping AI Worlds - Interactive Google My Map" loading="lazy"></iframe>
  </div>
  <p style="margin-top: 0.85rem; font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">Figure 1: Critical Counter-Map of AI Infrastructure & Supply Chains</p>
  <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0 0 0.85rem 0;">Interactive Google My Map documenting the global spatial footprint of computational infrastructure, mineral extraction, data centers, and network cables.</p>
  <a href="https://www.google.com/maps/d/u/0/edit?mid=10VlqxGq8tjQGY3zdKD02TIQY0DA6EFM&ll=5.585036842030675%2C-0.7199999999999989&z=2" target="_blank" rel="noopener" class="btn-secondary" style="font-size: 0.82rem; padding: 0.35rem 0.85rem; text-decoration: none; display: inline-block;">🗺️ Open in Google My Maps &rarr;</a>
</div>

## Process Notes

1. **Spatial Data Collection & Counter-Mapping**:
   - Geocoded physical nodes of algorithmic infrastructure using Google My Maps, demystifying the corporate narrative of "the cloud" as immaterial and weightless.
   - Identified critical supply chain touchpoints, including raw mineral extraction (lithium, cobalt, rare earths), semiconductor fabrication corridors, and massive data center server farms.
2. **Global Geographies of Computation**:
   - Mapped the geographical distribution of planetary compute to expose unequal resource burdens—tracing how water cooling and megawatt consumption impact local ecosystems while benefits concentrate in global financial capitals.
3. **Interactive Cartography as Humanistic Inquiry**:
   - Deployed spatial visualization to bridge theoretical critiques of AI extraction with empirical, geographic evidence.

## Reflection

> **Reflect 7:** *How does AI reshape global geographies of power, labor, and environment?*

*(Add your reflection response to this prompt here or in reflections/week07.md)*

## Attribution & AI Use

- **Tools Deployed:** [Google My Maps](https://www.google.com/maps/d/) (Interactive Cartography & Counter-Mapping).
- **Map Link:** [Google My Maps – Mapping AI Worlds](https://www.google.com/maps/d/u/0/edit?mid=10VlqxGq8tjQGY3zdKD02TIQY0DA6EFM&ll=5.585036842030675%2C-0.7199999999999989&z=2)
- **Methodological Approach:** Critical counter-mapping, supply chain transparency, spatial political economy.
`,

    8: `# Week 8 – Make 7: Networks of Knowledge & Power

## The Artifact

For this week's Critical Make on **Networks of Knowledge & Power**, I created an interactive network visualization titled **"Networks of Knowledge & Power: Who Shapes the AI Ethics Debate?"**, mapping **28 entities** and **42 relationships** across competing camps in contemporary AI governance and ethics.

<div style="text-align: center; margin: 2rem auto; max-width: 780px; background: var(--bg-surface-subtle); padding: 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle); box-shadow: var(--shadow-sm);">
  <div style="width: 100%; overflow: hidden; border-radius: 10px; border: 1px solid var(--border-subtle); background: #ffffff;">
    <iframe style="width: 100%; min-width: 320px; height: 680px; border: none; display: block;" src="makes/network/index.html" title="Networks of Knowledge & Power: AI Ethics Debate" loading="lazy"></iframe>
  </div>
  <p style="margin-top: 0.85rem; font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">Figure 1: Networks of Knowledge &amp; Power — Who Shapes the AI Ethics Debate?</p>
  <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0 0 0.85rem 0;">Interactive network diagram contrasting the camp around Timnit Gebru and the <em>Stochastic Parrots</em> co-authors with signatories of the FLI Pause Letter and CAIS Extinction-Risk Statement.</p>
  <a href="makes/network/index.html" target="_blank" rel="noopener" class="btn-primary" style="font-size: 0.88rem; padding: 0.5rem 1.05rem; text-decoration: none; display: inline-block;">🌐 Open Full Network Page &rarr;</a>
</div>

Direct page link: [Open Networks of Knowledge & Power](makes/network/index.html)

## Process Notes

1. **Entity & Relationship Mapping**:
   - Cataloged 28 entities spanning researchers (\`Timnit Gebru\`, \`Emily M. Bender\`, \`Margaret Mitchell\`, \`Joy Buolamwini\`, \`Kate Crawford\`, \`Meredith Whittaker\`, \`Yoshua Bengio\`, \`Geoffrey Hinton\`, \`Nick Bostrom\`), lab executives (\`Sam Altman\`, \`Demis Hassabis\`, \`Dario Amodei\`, \`Elon Musk\`), publications/statements (\`On the Dangers of Stochastic Parrots\`, \`Gender Shades\`, \`FLI Pause Letter (2023)\`, \`CAIS Extinction-Risk Statement (2023)\`), organizations, and companies.
2. **Visual & Accessibility Encoding**:
   - Distinguished node roles using shapes (circles for people, squares for publications/statements, diamonds for organizations/venues/institutions, triangles for companies) and differentiated relationship types via line style and thickness (disagreement, authorship/citation/signing, collaboration, and institutional ties).
   - Included full accessible SVG titles/descriptions plus complete collapsible HTML tables of all 42 relationships and 28 entities so all information is readable without relying solely on visual inspection.

## Reflection

> **Reflect 8:** *Who is visible/invisible in AI networks? How does visualization reveal or obscure power?*

*(Add your reflection response to this prompt here or in reflections/week08.md)*

## Attribution & AI Use

- **Tools Deployed:** Semantic HTML5, accessible inline SVG graph visualization, and tabular data encoding.
- **Interactive Page:** [makes/network/index.html](makes/network/index.html)
- **Methodological Approach:** Critical network analysis, institutional tie mapping, and accessible data representation.
`,

    11: `# Week 11 – Make 10: AI & Labor

## The Artifact

**Who Taught the Robot?** is an eight-page digital zine about data labeling, the hidden human work of tagging, rating, sorting and reading that trains AI systems. It covers who does this work, what they are paid, who profits, and what readers can do.

[Read the zine](https://adelinebohi.github.io/who-taught-the-robot/) · [Download the PDF](https://adelinebohi.github.io/who-taught-the-robot/assets/who-taught-the-robot.pdf) · [Research notes and design statement (PDF)](https://adelinebohi.github.io/who-taught-the-robot/assets/research-notes-and-design-statement.pdf)

<iframe style="width: 100%; height: 640px; border: 1px solid var(--border-subtle); border-radius: 10px; background: #ffffff;" src="https://adelinebohi.github.io/who-taught-the-robot/" title="Who Taught the Robot? - AI and labor zine" loading="lazy"></iframe>

## Process Notes

I used three kinds of sources: investigative journalism (TIME on OpenAI's Sama contracts in Kenya and the Washington Post on Scale AI's Remotasks in the Philippines), a peer-reviewed study of 3.8 million Mechanical Turk tasks for wage figures, and Gray and Suri's *Ghost Work*, which I used through reviews and summaries. Where accounts disagree, such as Sama disputing TIME's numbers, the zine says so.

I chose a zine because it is easy to share, print and fold, and it belongs to a tradition of cheap political print. The yellow, black and red palette and thick outlines give it a photocopied look. It is written for students and everyday AI users.

## Reflection

> **Reflect 11:** *Who does the invisible work of AI, and who profits from it?*

*(Add your reflection response to this prompt here or in reflections/week11.md)*

## Attribution & AI Use

- **Tools used:** Claude (Anthropic), HTML/CSS, Google Chrome (PDF export), DejaVu fonts.
- **What AI generated:** research assistance, drafting and layout code.
- **Images:** original vector art and CSS. No AI image generator was used.
`,
    10: `# Week 10 – Make 9: Games & Play

## The Artifact

For this week's Critical Make on **Games & Play**, I created an interactive branching narrative game in **Twine**, exploring procedural storytelling, player agency, and choice-driven rules.

<div style="text-align: center; margin: 2rem auto; max-width: 680px; background: var(--bg-surface-subtle); padding: 1.75rem 1.5rem; border-radius: 14px; border: 1px solid var(--border-subtle); box-shadow: var(--shadow-sm);">
  <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">🎮</div>
  <h3 style="margin: 0 0 0.5rem 0; color: var(--text-primary);">Interactive Twine Story</h3>
  <p style="font-size: 0.92rem; color: var(--text-secondary); margin: 0 auto 1.25rem; max-width: 520px;">
    Launch the playable Twine interactive fiction project in a new tab to explore its passages, branching paths, and narrative choices.
  </p>
  <a href="makes/game/index.html" target="_blank" rel="noopener" class="btn-primary" style="font-size: 0.92rem; padding: 0.6rem 1.25rem; text-decoration: none; display: inline-block;">🎮 Play Twine Story &rarr;</a>
</div>

Direct link: [Play Penalty vs the Machine](makes/game/index.html)

## Process Notes

1. **Interactive Fiction & Branching Design**:
   - Built a choice-based interactive narrative in Twine, structuring connected passages where player selections alter the trajectory and tone of the story.
2. **Rules, Agency & Procedural Play**:
   - Designed decision nodes to examine how rule systems frame player freedom versus constrained algorithmic paths.

## Reflection

> **Reflect 10:** *How does AI change our relationship to play, rules, and narrative?*

*(Add your reflection response to this prompt here or in reflections/week10.md)*

## Attribution & AI Use

- **Tools Deployed:** [Twine](https://twinery.org/) (Interactive Fiction & Hypertext Storytelling).
- **Playable Link:** [Twine Story](makes/game/index.html)
- **Methodological Approach:** Hypertext narrative design, branching choice architecture, and critical play.
`
  },

  pages: [
    {
      id: "about",
      title: "About Me",
      subtitle: "Scholar, Student, and Critical Maker in Digital Humanities",
      category: "Personal & Academic Bio",
      icon: "👤",
      file: "pages/about.md",
      content: `# About Me\n\nWelcome to my critical making portfolio for **DH 101: Critical Making & Digital Humanities**.\n\n### Who I Am\nI am **Adeline Bohi**, an undergraduate scholar passionate about exploring how digital technologies reshape culture, identity, and power relations. My work resides at the intersection of media theory, critical making, and digital humanities methods.\n\n### Scholarly Interests\n- **Critical AI Studies**: Scrutinizing the material supply chains, labor dynamics, and epistemic biases embedded in generative algorithms.\n- **Data Feminism & Ethics**: Interrogating who counts, who is seen, and whose labor is erased in computational datasets.\n- **Tactile & Critical Making**: Believing that we best understand technological systems when we take them apart, build them from scratch, or create intentional disruptions.\n- **Open Knowledge**: Building accessible, open-web digital resources that prioritize transparency and sustainability.`
    },
    {
      id: "how-i-use-ai",
      title: "How I Use AI",
      subtitle: "My Personal & Academic Framework for Algorithmic Collaboration",
      category: "Methodology & Provenance",
      icon: "🤖",
      file: "pages/how-i-use-ai.md",
      content: `# How I Use AI\n\n### Guiding Philosophy\nIn DH 101, I approach artificial intelligence not as an oracle or a substitute for critical thought, but as an **interlocutor, aesthetic catalyst, and object of inquiry**.\n\n### My Principles for AI Engagement\n\n1. **Radical Transparency & Provenance**\n   - Whenever generative AI is deployed in drafting code, conceptual brainstorming, or media creation, every prompt, response, and alteration is recorded in my **AI Use Log**.\n\n2. **Active Revision & Human Authorship**\n   - I never accept raw generative outputs uncritically. Every synthesized paragraph or asset is subjected to rigorous interrogation, structural revision, and aesthetic intent.\n\n3. **Labor & Environmental Consciousness**\n   - I remain conscious of the energy and water costs of intensive model prompting, selecting lightweight models and minimizing redundant generation cycles.\n\n4. **Critical Skepticism**\n   - I actively look for hallucinations, cultural biases, and homogenizing tropes produced by large models, treating these defects as revealing cultural data points rather than simple glitches.`
    },
    {
      id: "sustainability",
      title: "Sustainability & Ethics",
      subtitle: "Reflections on the Environmental & Human Cost of Computation",
      category: "Ethics & Ecology",
      icon: "🌱",
      file: "pages/sustainability.md",
      content: `# Sustainability & Ethics

[Open the full page with the interactive visualization](sustainability-ethics.html)

## My Research
Training GPT-3 produced an estimated 552 metric tons of CO2e (Patterson et al., 2021), about 560 single-passenger flights from New York to London. A single text prompt is far smaller and much harder to pin down, and billions of prompts add up. Carbon is only one cost, alongside water, mining, and e-waste.

## Data Sources
- Patterson et al. (2021), [Carbon Emissions and Large Neural Network Training](https://arxiv.org/abs/2104.10350)
- Epoch AI (2025), [How much energy does ChatGPT use?](https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use)
- Google Cloud (2025), [Measuring the environmental impact of AI inference](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)
- de Vries (2023), *Joule*
- US EPA, Greenhouse Gas Equivalencies Calculator
- Google, [2025 Environmental Report](https://www.sustainability.google/google-2025-environmental-report/)
- Crawford, K. (2021), *Atlas of AI*, Yale University Press
- Flight, household, and 4.55 g per query figures: course assignment sheet

## Personal Reflection

### My AI use habits
I use AI to help me organize my plans, explain things, summarize articles, and solve or understand concepts. I use Claude the most. I make about 4 graphs a week with AI, and I have made 1 AI video ever.

### Estimated impact
Assuming about 50 text chats a week (a rough guess, not a tracked count) plus 4 graphs, my use is about 27 Wh, or roughly 10 g of CO2 a week and about half a kilogram a year. My one video adds a one-time amount of very roughly 37 g. These are estimates with large uncertainty.

### What I'm willing to change
I want to do my own organizing and thinking instead of continuously asking AI to organize for me. When I do use it, I want to check whether my question or answer is correct, or say exactly where I am confused and ask for more explanation, so that I actually learn.

### What I won't change, and why
I will keep using AI to explain concepts I don't understand, because that is where it helps me learn. I also can't see which data center answers me or what powers it, so I can't control that part by myself.

## Systemic vs. Individual
**What individuals can do:** use AI on purpose, ask for energy and water disclosure, speak up about local data centers, and keep devices longer.

**What requires systemic change:** required reporting of energy, carbon, and water; siting rules that protect local water and power; new clean energy; and mining and e-waste standards.

**Who is responsible?** Mostly the companies that build these systems and the governments that regulate them. Users have a smaller but real share.
`
    },
    {
      id: "accessibility",
      title: "Accessibility",
      subtitle: "Commitment to Inclusive & Accessible Digital Scholarship",
      category: "Design & Inclusion",
      icon: "♿",
      file: "pages/accessibility.md",
      content: `# Accessibility Statement\n\n### Core Commitment\nDigital humanities projects should be accessible to everyone regardless of physical ability, device constraints, or assistive technology needs.\n\n### Accessibility Features of this Portfolio\n- **High Contrast Pastel Modes**: Both Light and Dark color schemes are engineered to fulfill WCAG 2.1 AA contrast requirements for readable text.\n- **Semantic HTML5**: Native semantic milestones (\`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, \`<footer>\`) provide clear navigation paths for screen readers.\n- **Keyboard Navigable**: All tabs, week switchers, and dark mode toggles are accessible via keyboard focus and \`Tab\` / \`Enter\` / \`Space\` strokes.\n- **Descriptive Image Alt Text**: Images and embedded artifacts include comprehensive alternative text capturing their analytical relevance.\n- **Reduced Motion**: Respects the user's operating system setting for \`prefers-reduced-motion\` to disable non-essential animations.`
    },
    {
      id: "markdown-guide",
      title: "Markdown Guide",
      subtitle: "Reference and Best Practices for Digital Humanities Writing",
      category: "Course Toolkit",
      icon: "📝",
      file: "pages/markdown-guide.md",
      content: `# Markdown Guide & Reflection Template\n\n### Formatting Reference\nMarkdown is the lingua franca of accessible, portable digital publishing. It separates clean structural markup from presentation.\n\n| Markdown Syntax | Output Purpose |\n|---|---|\n| \`# Heading 1\` | Document Title |\n| \`## Heading 2\` | Section Headers |\n| \`**bold**\` / \`*italic*\` | Emphasis & Cadence |\n| \`[Text](url)\` | Hyperlinks |\n| \`![Alt text](path)\` | Accessible Media Embedding |\n| \`\`\`code\`\`\` | Code & Command Fences |\n| \`> Blockquote\` | Scholarly Citations & Prompts |\n\n### Reflection Structure\nEach week's reflection should clearly address:\n1. **Key Insight**: What surprised you or shifted your perspective?\n2. **Evidence & Artifact**: Contextualize a making experiment or reading.\n3. **Future Trajectory**: What critical inquiries will you pursue next?`
    }
  ],

  aiLogs: [
    {
      date: "2026-09-18",
      tool: "Claude 3.5 Sonnet / Anthropic",
      task: "Brainstorming conceptual metaphors for Reverse Engineering week 1 artifact",
      suggested: "Suggested dissecting a mechanical watch vs. a neural network token prediction pipeline.",
      decided: "Selected the neural network token prediction comparison because it exposes how probabilistic text creates an illusion of agency.",
      why: "Provides a sharper critique of the myth of artificial consciousness for the DH101 critical reflection."
    },
    {
      date: "2026-09-21",
      tool: "Midjourney v6",
      task: "Generating contrasting imagery for 'Selfie & Identity' week 3 exploration",
      suggested: "Generated glossy, hyper-idealized digital avatar portraits with synthetic lighting.",
      decided: "Used the images alongside intentionally degraded, pixelated glitched versions to demonstrate the algorithmic smoothing of human imperfections.",
      why: "Illustrates the tension between computational homogenization and raw human identity."
    },
    {
      date: "2026-09-23",
      tool: "Google Gemini",
      task: "Refining responsive pastel CSS custom properties and dark mode color contrast ratios",
      suggested: "Recommended using HSL pastel tints with dark slate charcoal bases and WCAG AA compliant text colors.",
      decided: "Adopted the color tokens with custom soft lavender and sage mint highlights.",
      why: "Ensured the website achieved both a lovely aesthetic and verified accessibility compliance."
    }
  ],

  cv: {
    name: "Adeline Bohi",
    title: "Digital Humanities Scholar & Critical Maker",
    location: "United States",
    email: "adelinebohi@example.edu",
    github: "https://github.com/adelinebohi",
    portfolio: "https://adelinebohi.github.io/DH101/",
    summary: "Undergraduate researcher in Digital Humanities with a dedicated focus on critical making, AI ethics, cultural analytics, and accessible web experiences. Proven background combining digital media fabrication with rigorous theoretical analysis.",
    education: [
      {
        degree: "Bachelor of Arts in Digital Humanities & Media Studies",
        institution: "University Program",
        dates: "2023 – Expected May 2027",
        details: [
          "Core Studies: Critical Making & Digital Humanities (DH101), Cultural Analytics, Web Technologies, Data Feminism, History of Computation.",
          "Honors: Dean's Honor Roll; Undergraduate Research Grant Nominee."
        ]
      }
    ],
    interests: [
      {
        topic: "Critical AI & Algorithmic Studies",
        desc: "Investigating the political economy, training dataset bias, and resource extraction underlying large generative models."
      },
      {
        topic: "Critical Making & Physical Computing",
        desc: "Engaging in hands-on deconstruction, reverse engineering, and tactile interventions to demystify black-boxed digital systems."
      },
      {
        topic: "Distant Reading & Cultural Analytics",
        desc: "Applying computational text analysis, corpus linguistics, and network graphs to examine historical and literary discourse."
      },
      {
        topic: "Accessible & Sustainable Web Craft",
        desc: "Designing lightweight, open-access, carbon-conscious web architectures that adhere strictly to WCAG 2.1 AA standards."
      }
    ],
    skills: {
      "Scholarly Methods": ["Critical Making", "Distant Reading", "AI Provenance Tracking", "Counter-Mapping", "Discourse Analysis", "Speculative Design"],
      "Web & Development": ["HTML5 Semantic Markup", "CSS3 / Modern CSS (Variables, Grid, Flexbox)", "Vanilla JavaScript (ES6+)", "Git & GitHub Pages", "Markdown / Static Sites"],
      "Tools & Software": ["Visual Studio Code", "Voyant Tools", "Twine", "Figma", "Gephi", "Command Line / Shell"],
      "Design & Aesthetics": ["Accessible Color Theory", "Pastel Design Systems", "Typography & Layout", "Data Visualization", "Print & PDF Design"]
    },
    projects: [
      {
        title: "DH101 Critical Making Portfolio",
        role: "Lead Creator & Developer",
        date: "Fall 2026",
        highlights: [
          "Developed an interactive digital humanities portfolio housing 13 critical making projects and 14 weekly scholarly reflections.",
          "Engineered a dual-theme pastel design system featuring an accessible dark mode and offline zero-dependency architecture.",
          "Implemented an interactive AI Use Log tracking generative prompts, machine suggestions, and human scholarly agency."
        ]
      },
      {
        title: "Distant Reading & Corpus Analysis of Literary Archives",
        role: "Researcher",
        date: "2026",
        highlights: [
          "Performed n-gram frequency distribution and collocational analysis across a digital corpus to detect evolving gendered vocabularies.",
          "Contrasted computational algorithmic findings against close-reading humanistic critiques."
        ]
      },
      {
        title: "Supply Chain Counter-Mapping of Generative AI",
        role: "Researcher & Visualizer",
        date: "2026",
        highlights: [
          "Researched and mapped global data center water footprints and mineral extraction corridors supporting contemporary transformer models.",
          "Produced a visual essay advocating for sustainable compute policies in university research labs."
        ]
      }
    ],
    affiliations: [
      "Digital Humanities Undergraduate Collective — Active Member",
      "Critical AI Reading Group — Discussion Facilitator",
      "Sustainable Computing & Open Web Initiative — Student Participant"
    ]
  }
};
