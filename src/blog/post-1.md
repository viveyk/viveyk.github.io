---
title: 'I Made a Website!'
pubDate: 2026-12-17
description: 'This is the first post on my new Astro website.'
author: 'Vivek Dixit'
image:
    url: 'https://docs.astro.build/assets/rose.webp'
    alt: 'The Astro logo on a dark background with a pink glow.'
tags: ["astro"]
---
I made a website in like 2 days using the Astro web framework. The first day I just followed the [Astro docs blog tutorial](https://docs.astro.build/en/tutorial/0-introduction/) to make the site (very good tutorial by the way). The second day I styled it to my liking. I've kind of been working on the site nonstop since it's winter break.

## Why I made an Astro Website

I've had my eyes on Astro for a while. I first heard about it  from [this](https://mohkohn.co.uk/writing/html-first/) blog post that I found from the OSU ACM discord. Then I learned that the App Development club [website](https://www.osuappdev.club/) was made with Astro, which interested me enough to look up the framework. 

What I found was amazing. A framework that actually allows me to write normal HTML, break up code into components, is extremely performant, and lets me use other frameworks at the same time. I learned some React over the summer using [fullstackopen](https://fullstackopen.com/en/) (you could say I've made a website before, but nothing I actually intend to deploy). I think I made it to part 6 or 7. But going through that course, I felt that I did not know how to write normal HTML, CSS, and Javascript since React is so different from it. 

I've also been wanting to make a personal website for a while. I learned about them in freshman year, and they sounded cool. In sophomore year, I went to a Computer Hardware Club show and tell, and like 3 people showed off their personal websites. Then I went to an ACM meeting about projects, and one of them was shown using a personal website. I realized that a personal website is probably somewhat impressive to employers, and it gives me a way to talk about projects so I actually know what to say when I'm asked about them. Oh, there's also a [DAM web ring](https://github.com/lukasmwerner/dam-web-ring) that I may try to join; parts of my website are pretty similar to stuff on there.

When I saw that the Astro documentation had a blog tutorial, and that I could easily understand it after reading a few pages, I knew I had to learn Astro. React felt a little bulky and overkill for a simple personal website. I decided to just make my website the one from the blog tutorial since it felt so applicable. Probably one of the reasons I actually did the tutorial. I decided to do this early fall term, but I delayed it to winter break because my classes were kind of hard.

## Challenges I Ran Into

I decided to complete the entire tutorial. No AI was directly used, but it's kind of unavoidable when it's embedded in search engines. My first problem was using Github Pages instead of Netlify. After some searching, I used the recommended [Github Action](https://docs.astro.build/en/guides/deploy/github/) to deploy the site. However, the action didn't work because my default branch was 'master' instead of 'main'. I could've just edited the action to work in this case, but 'main' makes way more sense to me than 'master', so I decided to change my default branch. Some quick searches let me do that with terminal commands. Then the deployment failed because the github-pages Environments setting only allowed deployment from 'master'. So, I changed that to 'main' for my website to actually deploy. I recommend using 'git config --global init.defaultBranch main' in the terminal so that creating local repos doesn't use 'master'.

Besides some difficulty understanding import.meta.glob(), getStaticPaths(), and content collections, most of my challenges came when I tried extending the tutorial after completing it. The tutorial is detailed enough that you will always be able to get through it.

The first difficulty I had was making styles for dark mode. First, I had to understand that my dark mode works by putting the 'dark' class on html, and then having a different CSS style apply when that's the case. The main difficulty was figuring out how to detect that with \<style\> tags in components. I looked in the ThemeIcon component and realized that I just need to use :global(.dark) instead of .dark when checking inside a component.

Then there was the issue of styling the Preact component. I started by just putting \<style\> tags in the return statement, with the CSS style in single quotes and a className on the button. Then I realized it didn't work with dark mode at all because I'm pretty sure :global is only an Astro thing. So, I just kept the className and styled it in global.css, which worked fine and I probably should've done that originally.

The last difficulty was dealing with styling from the tutorial I did not like. The first issue was the dark mode toggle being weirdly placed above navigation. I fixed this using absolute position and putting it to the right. I probably could've done it with justify-content: space-between, but this works for now. The most annoying issue was actually placing my footer at the bottom of the page. First, I added display: flex, flex-direction: column, and min-height: 100vh to the body CSS. Then I had to wrap my BaseLayout title and \<slot/\> in \<main\> tags, and set the main CSS to flex: 1. I also had some difficulty changing my site favicon from the default, but I found out that you just need to replace the svg in public/. 

Sorry if some of this stuff only makes sense if you've done the tutorial. There's probably some other issues that I fixed in my commit history that I forgot about.

## What now?

I'm probably going to take a step back from editing my website to work on other stuff. I plan to add in searching and filtering by tags on the blog list eventually, but it looks like it's especially difficult on Astro compared to React. I guess the worst case scenario is that I just make the whole page a Preact island. I could also try using [this](https://github.com/ocavue/astro-theme-toggle) really cool dark mode toggle. Maybe I'll add in page transitions with [Astro's method](https://docs.astro.build/en/guides/view-transitions/) or default [CSS](https://developer.mozilla.org/en-US/blog/view-transitions-beginner-guide/).

Anyways, for my website, I could've just used AI, or an Astro template like [this one](https://github.com/JustGoodUI/dante-astro-theme). But I had enough time to do this by myself, and it was pretty fun. This way I actually have some understanding of what I made. I have a post in mind immediately after this one that's not project related, but it's pretty important to me. Maybe give it a read. 