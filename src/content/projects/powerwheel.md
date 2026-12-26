---
title: PowerWheel Electric Bicycle Conversion
summary: An e-bike conversion prototype that presses a motorized roller against the rear tire. Our team explored whether it could add assistance with fewer changes to the bicycle.
card:
  src: /media/powerwheel/bicycle.webp
  alt: CAD view of the drive module above the rear tire of a bicycle.
cover: /media/powerwheel/stand.webp
gallery:
  - src: /media/powerwheel/stand.webp
    alt: "On the test stand, the white drive module sits above the rear tire. The chain and pedals stay in place."
  - src: /media/powerwheel/assembly.webp
    alt: "Our team’s exploded CAD view shows the motor and roller inside the two halves of the housing."
  - src: /media/powerwheel/hinge.webp
    alt: "A close look under the saddle at the pivot connecting the drive to the bike."
status: Completed
startDate: 2024-01
endDate: 2024-05
role: Project lead in a five-person team; contributed to system architecture, drive selection, force calculations, roller tests, mounting analysis, and iterative prototyping.
team: UC Davis Mechanical Engineering Senior Design, five-person team; faculty advisor Prof. Iman Soltani.
challenge: Balance installation access, cost, drive traction, mounting stability, and bicycle handling.
testing: Compared friction-drive roller materials and surface textures and evaluated mounting options. An impact test exposed a weak point in the printed mount.
interests: [Human-centered engineering, Assistive mobility, Mechanical design]
facets:
  type: [Senior design, Engineering prototype]
  area: [Assistive mobility, Mechanical design]
  method: [System architecture, Design tradeoffs, Prototyping]
tags: [Arduino, C++, FDM 3D printing]
tools: [Arduino, C++, 3D printing]
---

## Where the roller meets the tire

I led our five-person team at UC Davis. We chose a friction roller so riders could keep their existing chain drive. Putting the motor over the rear wheel also kept its weight off the steering assembly.

A roller can spin without moving the bike if it slips against the rubber. I calculated how hard the roller needed to press against the tire and tested different materials and surface textures. We compared grip under wet and dry conditions.

## What gave way on impact?

In our impact test, the end of the printed dovetail joint deformed. Once it bent, the module no longer sat as securely on the bike.

We added grooves inside the part. The printer’s slicing software traced extra walls around each groove, putting more material near the weak point without increasing the density of the entire mount.
