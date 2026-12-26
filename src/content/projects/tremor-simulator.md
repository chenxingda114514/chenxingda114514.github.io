---
title: "ParkinSims — Parkinson’s Tremor Simulator"
summary: Five wrist-mounted servos tug on individual fingers while leaving the palm and fingertips free to grasp objects. We built this wearable so designers could experience how periodic pulls affect everyday tasks.
status: Tested prototype
cover: /media/tremor-simulator/wrist.jpg
gallery:
  - src: /media/tremor-simulator/wrist.jpg
    alt: "The wearable from fingertips to forearm, showing five finger loops, wrist modules and the electronics on the forearm plate."
  - src: /media/tremor-simulator/loops.jpg
    alt: "Two finger loops with black straps, transparent tabs and metal hooks. The fingertips remain uncovered."
  - src: /media/tremor-simulator/strap.jpg
    alt: "Side view of the support plate strapped to the forearm, with connecting straps extending toward the wrist."
  - src: /media/tremor-simulator/wearable-side.webp
    alt: "The wearable from the side, showing the wrist modules, their wiring and the forearm-mounted power bank."
  - src: /media/tremor-simulator/forearm-electronics.webp
    alt: "Close-up of the breadboard, ESP32 and wiring on the forearm plate."
interests: [Haptics, Wearable devices, Human-centered engineering]
role: I designed and built the mechanical system, including the cable tensioners, actuator housings, mounts and wearable supports. I wrote most of the report from the introduction through system design.
team: We were a three-person team at Cornell. One teammate led the experiments. The other developed the web controls and integrated the sensors.
challenge: Apply a noticeable, low-frequency pull without dictating finger position or requiring a custom glove for each hand.
testing: Our team evaluated the device with 12 healthy adults. I tested the mechanism separately and did not design or conduct the participant study.
facets:
  type: [Research prototype]
  area: [Haptics, Wearable interfaces, Mechanical design]
  method: [Mechanical design, Prototyping, Digital fabrication, Actuation]
tags: [ParkinSims, Parkinsonian tremor, Cable tensioning, Wearable haptics]
tools: [Servo motors, Spring-loaded reels, 3D printing]
---

## What changes when a spoon is harder to hold?

We built ParkinSims so designers could experience repeated tugs on their fingers while using everyday objects. I moved the actuators to the wrist and designed the cable mechanism to leave the palm and fingertips free. The team tested the wearable with 12 healthy adults.

## Why I moved the motors to the wrist

Our first sketch put five servos on a glove. That left little room on the hand and tied the layout to glove size. I proposed mounting the modules at the wrist and running a separate cable to each finger. A retractable reel on each line accommodates differences in hand length as well as changes in distance during a grasp.

We tried an electromagnet early on and considered a voice coil, which exceeded our budget. The servo let me change the cable path with a small moving arm.

## How the cable moves

I routed each cable between two fixed guides. A servo swings a third rod against the cable between them. As the rod deflects the cable, the path gets longer and the tension changes. Repeating that motion produces a pulsing pull.

The spring-loaded reel lets the wearer draw out cable and takes up slack as the finger moves. This leaves the wearer free to choose a grip. I tested a single tensioner before building the housing and cover around it.

## Keeping the modules in place

With just a wrist strap, the modules shifted when the cables tightened. We added a forearm strap and adjustable straps connecting it to the wrist. The team’s controller also used a forearm motion sensor to reduce the commanded pull during voluntary movement.

## How the team controlled the pull

The team built a wireless browser interface to adjust the frequency and amplitude of the servo commands and the threshold for detecting voluntary movement. The ESP32 coordinated the five channels. When the forearm IMU detected motion above the threshold, the controller reduced the commanded pull.

## What the team measured

In the team’s study, 12 healthy adults used a spoon to transfer water with the device switched off and on. With actuation on, the transfer rate fell for all 12 participants, **by 42.1% on average**. The mean amount of water transferred fell from **68.3% to 49.2%** of the target.

In a separate grip task, four participants could not keep a wooden spoon upright for 15 seconds with a two-finger pinch while the device was active.

These results show how the device affected performance on the two tasks. The study did not compare movement or task performance with data from people with Parkinson’s disease, so it cannot establish how closely the device reproduces clinical tremor.
