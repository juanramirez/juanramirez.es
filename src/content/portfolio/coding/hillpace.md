---
name: "HillPace"
description: "An open-source Ruby tool for planning pacing strategy in hilly races from GPX/TCX route data."
status: "published"
category: "technical"
image: "/images/projects/hillpace/logo.svg"
stack:
  - Ruby
  - RubyGems
  - GPX/TCX processing
  - CLI
url: "https://github.com/juanramirez/hillpace"
---

**[Try HillPace on the web →](https://hillpace.juan-ramirez.es/)** Beta, in Spanish. Free during the beta: just sign in with Google.

HillPace is a running race planner focused on non-flat routes. I started it before the 2015 Granada Half Marathon, when I wanted a better strategy for races with significant elevation changes.

You provide route data (GPX or TCX) and a flat-course reference pace. HillPace then estimates segment-by-segment pacing targets by taking elevation and gradient factors into account.

The project is distributed as an open-source Ruby gem. It started as a command-line application and now also has a web version: upload a route and get your target pace for each segment.
