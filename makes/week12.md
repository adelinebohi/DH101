# Week 12 – Make 11: AI & Ecology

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
- What AI generated: the page code, the research summary, and drafts of the reflection, documentation, and artist statement.
- What I decided: the track, my habits, and what I am willing to change.
