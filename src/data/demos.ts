// Shared entry points for the home page, project archive and skills index.
export const demos: Record<string, { href: string; action: string; topic: string; prompt: string }> = {
  "sede": {href:"/projects/sede/#kestrel", action:"Compare the K-27", topic:"Engineering software / SEDE", prompt:"Compare a concept sheet with 713 blocks"},
  "robot-room": {href:"/room/", action:"Try the room", topic:"Room scale / Robot Room", prompt:"Raise a floor into a table"},
  "study-bunny": {href:"/projects/study-bunny/#bun-demo", action:"Play the hop", topic:"Motion design / Bun-E", prompt:"Scrub through a one-second hop"},
  "home-plus": {href:"/projects/home-plus/#joint-demo", action:"Try the joint", topic:"Joint control / Home+", prompt:"Find the slack in a gearbox"},
  "powerwheel": {href:"/projects/powerwheel/#powerwheel-drive", action:"Run the drive", topic:"Friction drive / PowerWheel", prompt:"Lift a roller off a moving tire"},
  "tremor-simulator": {href:"/projects/tremor-simulator/#cable-demo", action:"Pull the cable", topic:"Hand scale / ParkinSims", prompt:"Trace a cable from wrist to finger"},
  "steel-bead-loader": {href:"/projects/steel-bead-loader/#array-demo", action:"Align the grid", topic:"Fabrication / Steel-bead loader", prompt:"Line up 96 openings"},
};
