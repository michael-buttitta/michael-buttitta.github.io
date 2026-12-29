---
layout: post
title: "Gone are the days of over specificity"
subtitle: "Build log #1 — two unlocks, first-principle documentation and a hub-and-spoke orchestrator"
date: 2026-12-28 19:00:00 -0500
categories: [Build Log]
tags: [build-log, ai, design]
math: false
published: true
---

*Build log #1 — two unlocks, first-principle documentation and a hub-and-spoke orchestrator*

My personal site redesign went live this week in what I will call a v0.1 state. Version 0 was vibe coded—one-shotted design, features, and AI written content—and it showed. The rebuild worked for a reason I did not expect. The largest upgrade was not a new frontier model in Astra 6.3. It was a DESIGN.md file. Two unlocks got me here: first principle documentation, and an orchestrator setup. This is build log number one.

Muse is my preferred AI assistant and front end. With Muse as my brain, I had to give it context and structure to build off of. A major component of my site would be design, so I created a "DESIGN.md" file where I stored design principles that I decided on.

The structureless, vibe coded site left me with a dark, lifeless slate that surely reached for the same design kit it was trained on. Dark background, teal accent, Inter font. Clean and professional for sure, but identical to every other AI generated site and so easy to spot for almost anyone who has vibe coded HTML pages. The DESIGN.md banned the defaults and took my preference for light mode and warmth (hot take I know). No Inter, no Georgia, no dark slate and teal. Instead, I chose warm paper, Carolina navy, and Tar Heel blue, with Fraunces for display, IBM Plex Sans body, and IBM Plex Mono labels. Now the design feels like my own, and I do not have to hope the model got it right. Future iterations will follow the guidance and if I do want to change, I can instead edit the doc and push changes off the edits.

Maybe content would have been the better place to start, but there is something about having a design nailed and feeling like my own. Honestly, it leveled up the output I have.

The second unlock was the orchestrator setup itself. This past week I chose Muse as my orchestrator and front-end UI to build out my personal site and personal projects on it. Muse models are impressive, but for development work and agentic type work, I want to tap into the power of OpenAI models and leverage Muse as the "brain" orchestrator. To improve the development work capabilities of Muse, I connected Codex through CLI for execution, and connected my personal site repo for pushing.

With Muse as the orchestrator, I chose a "hub-and-spoke" approach. Muse holds context and plans, delegates tasks out to workers, verifies results, and queues future work. I chose it partly for cost. My ChatGPT usage runs against a weekly limit, with shorter windows inside it, and I want one brain deciding what runs against it, not agents spawning agents. I can also see who decided what, and what verification was run. A swarm, agents coordinating as peers, is powerful for exploration. For standing up a personal site on a usage limit, hub-and-spoke fit what I needed better.

I did not dictate the agentic structure to fan out and left that for Muse to figure out. Instead, I more so ensured my end goal was clear. Gone are the days of over specificity, and what these models are capable of when the end goal is clear is quite amazing.

The setup is decided. The site itself is not. I redesigned the flow and order of the site, but still not fully decided here—do I put projects up first, make it more personal about myself (books I am reading, trips I have taken, takes I have, etc.) I need to decide on what audience I am optimizing for, and then I can decide on best flow and design style. For now, that audience might just be me.

Recently, I found myself in a pattern—inspired to start a new project, use AI to get a draft in a vibe coded state, then move on. Not for a lack of interest, but just how hectic life has been and an inability to lock into single tasks and pursuits. I hope to change that in 2027. I started by cutting a business owner dashboard I was building entirely from the site—I will pick it back up, but not quite yet.

One project I kept: a credit diligence lab. It sits at the intersection of my finance background and where AI infrastructure spending actually shows up, so it earned its place. As AI labs and hyperscalers invest into AI infrastructure and frontier intelligence, I was particularly interested in how that translated into their financials and disclosures. To start down this path, I wanted to build a RAG that would deterministically pull from 10-K and other financial documentation for a variety of companies.

Now, why build this system versus a monthly/quarterly prompt, especially with how good models are? The answer for me is traceability and reliability. Shit in, shit out. Not to mention the cost savings I will incur in a more production state where I could evaluate dozens of companies.

First principle documentation and orchestration through Muse enforced that structure now wins over prompting skills. I will continue to educate myself and learn on personal AI setups. My approach is only one, and while likely not a basic one, I strive to continue to optimize and do what is best to reach my goals, without nauseating myself given how fast the industry and technology moves. I will find the right balance. Next is a v1 site and hopefully an analysis of $GOOG through the credit diligence lab. Here is to holding myself to it.
