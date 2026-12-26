---
title: Robot Room
summary: Three motorized platforms rise from the floor to form tables or seats. We built a full-scale room to study when people choose to rearrange it.
status: Completed
interests: [Human-robot interaction, Adaptive environments, Participatory design]
role: Mechanical design and fabrication; sensing and control integration; co-designed and conducted the user study; video, interview, and interaction-log analysis.
team: Architectural Robotics Lab, Cornell; interdisciplinary research team.
challenge: Fit three independently controlled platforms into a compact room while preserving stability, safe movement, legroom, and usable configurations.
testing: Full-scale prototype and study with 40 participants (20 individual, 20 paired). Mechanical load capacity and control accuracy were not quantified.
endDate: "2026"
timeLabel: Long-term project · completed Fall 2026
season: autumn
featuredOrder: 1
startDate: "2025"
facets:
  type:
    - Research system
  area:
    - Domestic robotics
    - Human-robot interaction
  method:
    - Mechanical design
    - Feedback control
    - Digital fabrication
    - User research
tags:
  - Scissor lifts
  - Arduino
  - Human factors
tools:
  - Arduino
  - PID control
  - Draw-wire sensors
  - Digital fabrication
cover: /media/robot-room/room.jpg
gallery:
  - src: /media/robot-room/room.jpg
    alt: "All three platforms raised in Robot Room. The two smaller surfaces are labeled 1 and 2, and the larger surface is labeled 3."
  - src: /media/robot-room/mechanism-detail.png
    alt: "Two annotated lift photos identify the actuators in red and height sensors in green. The control interface appears at right."
---

## When a table is part of the floor

Three sections of the floor rise independently to become seats or tables. I built the mechanisms beneath them. In a study with 40 people, we could compare the heights people chose with their explanations of why they moved a surface or left it in place.

## My contribution

I designed and fabricated the mechanical system, including the scissor mechanisms and load-bearing brackets, and assembled the sensing and control hardware. Because the linear actuators did not provide height feedback, I added draw-wire sensors on both sides of each lift. Arduino control uses separate PID loops for target height and side-to-side synchronization, with an automatic stop when the measured sides drift too far apart.

I also considered human access around the moving platforms. The team adjusted the spacing and sensor placement around seated legroom; I added printed floor cable covers along the walking area.

## Designing for the available tools

The lab did not have the equipment needed to repeatedly make the original welded or machined bracket design. I redesigned the load-bearing bracket as three PETG-CF printed plates. Their flat print orientation and assembled direction were chosen to align the main load with the print paths. The bracket uses a fitted frame slot and a screw-clamped cap; a nylon part separates the steel pivot from the printed bracket.

This describes the design rationale. The bracket has not been characterized with a quantified load test.

## Research context

Earlier work explored user needs for reconfigurable living spaces, manual room-scale co-design, and the technical feasibility of actuated platforms. This project builds on that work with a full-scale prototype and a study of how people configure it for everyday routines.
