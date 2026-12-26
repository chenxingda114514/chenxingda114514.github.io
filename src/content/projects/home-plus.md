---
title: Home+
summary: A mobile side table with a robotic arm and an articulated lamp. I added an angle sensor at the arm joint so the controller could correct its position after the gearbox.
status: Ongoing
interests: [Human-robot interaction, Domestic robotics, Feedback control]
role: Hardware integration, output-side angle sensing, Arduino control, power and wiring improvements, and a removable printed cable cover.
team: Architectural Robotics Lab, Cornell; collaborative prototype project.
challenge: Improve reliable arm motion despite gearbox backlash, limited output feedback, and interactions among multiple servos.
testing: Prototype reaches commanded angles and responds to disturbances. Position accuracy, payload, and grasp success have not been measured.
featuredOrder: 2
startDate: 2026-03
facets:
  type:
    - Research prototype
  area:
    - Domestic robotics
    - Human-robot interaction
  method:
    - Hardware integration
    - Feedback control
    - Digital fabrication
tags:
  - Arduino
  - Servo systems
  - 3D printing
tools:
  - Arduino
  - PID control
  - Bambu Lab A1
  - Fusion 360
milestones:
  - date: 2026-03
    title: Hardware rebuild and control feedback
    detail: Added output-side sensing and reworked the arm’s power and wiring.
---

## When the motor reaches its target but the arm misses

A geared motor can reach its commanded position while play in the gearbox leaves the arm at a different angle. On this robotic side table, I measured the angle after the gearbox so the controller could correct the joint itself.

The table also has an articulated lamp. The arm was already partly assembled when I joined, but it lacked reliable position feedback.

## My contribution

I work mainly on the hardware. I added an AS5600 magnetic encoder at the final output of a geared GoBILDA 2000 Series 5-Turn servo, then used an Arduino PID loop to measure and correct the output angle. This lets the arm move toward a commanded angle and correct its position after a disturbance. The team’s vision system can use the arm for object grasping; I did not develop the vision algorithm.

I also reworked power distribution and filtering to reduce interactions between multiple servos, organized the wiring, and designed a segmented printed shell. Magnetic bases attach the shell sections to the aluminum frame; C-shaped clips hold the covers on so wiring remains accessible during prototyping.

## Current status

The prototype can reach commanded angles and respond to disturbances. Position accuracy, payload, and grasp success have not been measured as project metrics.
