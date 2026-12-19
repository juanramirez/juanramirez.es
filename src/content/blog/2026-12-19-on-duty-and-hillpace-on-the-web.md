---
title: "on-duty and HillPace are now on the web"
lang: en
translationKey: on-duty-hillpace-web
date: 2026-12-19
author: "Juan Ramírez"
excerpt: "Two of my open-source projects, on-duty and HillPace, started as command-line tools. Now you can try both in your browser, with no installation."
tags: [coding, on-duty, hillpace]
featured_image: "/images/posts/on-duty-hillpace-web-en.jpg"
---

Two of my open-source projects started life as command-line tools, and that was a barrier for almost everyone who could have used them. So I've put both on the web.

## on-duty

<img class="jr-zoomable" src="/images/posts/on-duty-web-en.jpg" alt="Screenshot of on-duty: hospital duty schedule generator" />

[on-duty](/portfolio/coding/on-duty-organizer/) plans hospital duty schedules. It treats the monthly planning as an optimization problem: hard constraints (mandatory consultations, service coverage...) on one side, professional preferences on the other, and an evolutionary algorithm that looks for the best possible schedule.

You can try it at **[on-duty.juan-ramirez.es](https://on-duty.juan-ramirez.es/)**. Sign in with Google, or with a link sent to your email.

## HillPace

<img class="jr-zoomable" src="/images/posts/hillpace-web.jpg" alt="Screenshot of HillPace: pace planner per segment with a map of the route" />

[HillPace](/portfolio/coding/hillpace/) is a race planner for routes that aren't flat. You upload a route (GPX or TCX), tell it your pace on a flat course, and it gives you a target pace for each segment, taking elevation and gradient into account.

You can try it at **[hillpace.juan-ramirez.es](https://hillpace.juan-ramirez.es/)**. It's in beta and, for now, in Spanish. Sign in with Google and you get some free credits to try it.

<p style="text-align: center; color: #5B5F65; letter-spacing: 0.4em; margin: 2em 0;">— ✦ —</p>

Both are still open source, and the code is on GitHub: [on-duty](https://github.com/juanramirez/on-duty) and [hillpace](https://github.com/juanramirez/hillpace). If you try either of them and something doesn't work, or you'd like it to do something else, I'd like to hear about it in the comments.
