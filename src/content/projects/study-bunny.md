---
title: Study Bunny
summary: Bun is a seven-joint plush robot that pairs with an iPad. A raised ear signals listening, and a sequence of leg movements lets Bun hop forward on a tabletop.
status: Tested prototype
startDate: "2026"
endDate: "2026"
season: autumn
timeLabel: Fall 2026 · Cornell DEA 6400
interests: [Social robotics, Human-robot interaction, Embedded systems]
role: I designed and built the mechanisms, wrote the firmware, calibrated the servos, built the keyframe editor and tested motion on the physical robot.
team: Two-person course project at Cornell. My teammate developed the iPad learning interface and integrated the AI software.
challenge: Fit seven moving joints inside an existing plush shell while keeping the ears close together and the body soft.
testing: We demonstrated the prototype and tested gestures and forward movement on a tabletop. We did not run a study with children or evaluate learning outcomes.
cover: /media/study-bunny/bun.webp
gallery:
  - src: /media/study-bunny/bun.webp
    alt: "Bun assembled, with the ears upright and the servo leads trailing behind the plush shell."
  - src: /media/study-bunny/frame.webp
    alt: "Inside the shell, six mirrored joints move the ears and legs. The seventh moves the neck."
  - src: /media/study-bunny/joint.webp
    alt: "Exploded view of the printed brackets, bevel gears and servo in one joint."
  - src: /media/study-bunny/printing.webp
    alt: "Printing the brackets and other small parts together on one build plate."
  - src: /media/study-bunny/fit.webp
    alt: "The first test fit, before I added the fabric ears and nose."
  - src: /media/study-bunny/editor.webp
    alt: "The one-second hop in my motion editor. Each row controls one of Bun’s seven joints."
facets:
  type: [Robotics prototype]
  area: [Social robotics, Human-robot interaction]
  method: [Mechanical design, Digital fabrication, Embedded systems, Motion control]
tags: [Bevel gears, Keyframe animation, Servo control]
tools: [Fusion 360, Python, 3D printing]
---

## A study companion inside a toy rabbit

My teammate developed the iPad learning interface while I built a seven-joint mechanism inside a plush rabbit. One ear could lift to suggest listening. To make Bun hop forward on a tabletop, I built an editor that let me adjust when each pair of legs moved.

## The rabbit I almost left intact

I bought a toy rabbit expecting it to respond to me. It could hop and wiggle its ears. When I finally brought myself to open the seams, I found a motor, a switch and a battery. I wanted to keep the shape and feel of the toy. That decision set the size of everything I could fit inside.

My teammate and I imagined Bun as a classmate who had fallen from the moon. In our story, helping Bun learn would give it the energy to get home. A child could ask for help or be the one doing the helping.

## Six joints from one design

Two servos side by side pushed the ears too far apart. I used a pair of bevel gears to turn the output through a corner. I could then mirror the same module for the other ear and reuse it for both front legs and both hind legs. The neck has its own joint.

I modeled the parts in Fusion 360, printed them and assembled the first version with five active joints. The hind legs were passive while I worked on expressions. I added the last two servos to experiment with shifting Bun’s weight.

## From listening to hopping

One raised ear suggested listening. Alternating the ears and moving the neck suggested thinking. On the iPad, the learner chose when to submit handwritten work for feedback. That gave Bun a cue to respond without a camera watching the desk.

I wrote firmware that translates angles relative to a resting pose into commands for each servo. It accounts for mirrored installations and individual offsets. If one angle exceeds its joint’s range, the firmware rejects the entire pose.

For the hop, I built a keyframe editor so I could change the timing, preview a sequence and try it on the rabbit. Early attempts tipped Bun forward, backward or sideways. I shortened the sequence from about three seconds to one and got Bun to move forward on the table. I didn’t measure distance or repeatability.
