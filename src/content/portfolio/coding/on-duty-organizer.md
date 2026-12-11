---
name: "DoctorPlan"
description: "An open-source scheduler for hospital on-duty planning, using evolutionary algorithms to balance constraints and preferences."
status: "published"
category: "technical"
image: "/images/projects/doctorplan/logo.svg"
stack:
  - Node.js
  - JavaScript
  - Evolutionary algorithms
  - CLI
url: "https://github.com/juanramirez/on-duty"
---

**[Try the interactive demo →](/demos/doctorplan/?lang=en)** It runs entirely in your browser, with made-up doctors.

On-duty organizer (DoctorPlan) started in 2017 when I saw how much time and friction weekly duty planning created in hospital teams.

The goal was to model that process as an optimization problem: combine hard constraints (mandatory consultations, service coverage, etc.) with professional preferences and generate the best possible duty schedule.

It is open source. It started as a command-line tool, designed with the idea of evolving toward a web product, and now it also has a web interface: the demo above.
