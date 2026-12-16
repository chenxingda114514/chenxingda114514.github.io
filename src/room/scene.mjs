// Adapted from the lab's virtual room drawing. Use one camera scale for wells and lifts.
import {svgElement} from './render.mjs';
import {createRoomRow} from './room.mjs';

export function drawRoom(svg, project) {
  const face=(pts,fill)=>svgElement(svg,'polygon',{points:pts.map(p=>project(...p).join(',')).join(' '),fill,stroke:'var(--rr-mechanical-outline, #505459)','stroke-width':1.5});
  face([[0,0,0],[0,96,0],[0,96,96],[0,0,96]],'var(--rr-wall-shadow, #ECE7E3)');face([[0,0,0],[120,0,0],[120,0,96],[0,0,96]],'#DFEAF0');
  // Window framing follows the annotated reference; dimensions are illustrative.
  const windowFrame = svgElement(svg, 'g', {'aria-label': 'Window frame with two shallow shelves'});
  const windowFace = (points, fill) => svgElement(windowFrame, 'polygon', {
    points: points.map(point => project(...point).join(',')).join(' '),
    fill, stroke: 'var(--rr-metal-dark, #73777A)', 'stroke-width': .8
  });
  // Quiet reflections lie in the wall plane, sharing the room's projection.
  for (const [x, z, length] of [[16,65,14],[21,62,9],[96,68,11]]) {
    const start = project(x, 0, z);
    const end = project(x + length, 0, z + length * .75);
    svgElement(windowFrame, 'line', {
      x1: start[0], y1: start[1], x2: end[0], y2: end[1],
      stroke: '#FFFFFF', 'stroke-width': 4, opacity: .6, 'stroke-linecap': 'round'
    });
  }
  for (const [height, end] of [[24, 82], [44, 82]]) {
    windowFace([[0,0,height-1.2],[end,0,height-1.2],[end,0,height],[0,0,height]],
      'var(--rr-metal, #A6A7AA)');
    // The left bay has a shallow wood ledge for cups and other everyday objects.
    const shelfEnd = Math.min(end, 81);
    windowFace([[0,0,height],[shelfEnd,0,height],[shelfEnd,4,height],[0,4,height]],
      'var(--rr-wood-light, #D9BDA2)');
    windowFace([[0,4,height-.65],[shelfEnd,4,height-.65],[shelfEnd,4,height],[0,4,height]],
      'var(--rr-wood, #C4A991)');
  }
  windowFace([[82.5,0,54],[120,0,54],[120,0,55.2],[82.5,0,55.2]],
    'var(--rr-metal, #A6A7AA)');
  windowFace([[81,0,0],[82.5,0,0],[82.5,0,96],[81,0,96]],
    'var(--rr-metal, #A6A7AA)');
  windowFace([[82.5,0,0],[82.5,1,0],[82.5,1,96],[82.5,0,96]],
    'var(--rr-metal-dark, #73777A)');
  face([[0,96,-6],[120,96,-6],[120,96,0],[0,96,0]],'var(--rr-wood-dark, #907257)');face([[120,0,-6],[120,96,-6],[120,96,0],[120,0,0]],'var(--rr-wood, #C4A991)');
  const rowLength=96,rowStart=(120-rowLength)/2,rowY=18;
  const rectangle=(x,y,w,d)=>'M'+[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([u,v])=>project(u,v,0).join(',')).join(' L')+' Z';
  const openings=[];let openingX=rowStart;for(const length of [24,36,24]){openings.push(rectangle(openingX,0,length,36));openingX+=length+6;}
  svgElement(svg,'path',{d:[rectangle(0,0,120,96),...openings].join(' '),fill:'var(--rr-wood, #C4A991)','fill-rule':'evenodd',stroke:'var(--rr-wood-dark, #907257)','stroke-width':1.5});
  const row=svgElement(svg,'g'), room=createRoomRow(row);const offset=project(rowStart,rowY,0);row.setAttribute('transform',`translate(${offset[0]},${offset[1]})`);
  const dimensions = svgElement(svg, 'g', {
    'aria-label': 'Room dimensions: 10 feet wide, 8 feet deep, 8 feet high',
    fill: 'var(--rr-text-secondary, #5B5651)'
  });
  const dimensionLine = (a, b) => svgElement(dimensions, 'line', {
    x1: a[0], y1: a[1], x2: b[0], y2: b[1],
    stroke: 'var(--rr-text-secondary, #5B5651)', 'stroke-width': 1.2
  });
  function dimension(from, to, offset, label, angle, labelOffset, extensionOffset = offset) {
    const a = project(...from), b = project(...to);
    const start = a.map((value, i) => value + offset[i]);
    const end = b.map((value, i) => value + offset[i]);
    const extensionStart = a.map((value, i) => value + extensionOffset[i]);
    const extensionEnd = b.map((value, i) => value + extensionOffset[i]);
    dimensionLine(a, extensionStart);
    dimensionLine(b, extensionEnd);
    dimensionLine(start, end);
    for (const point of [start, end]) {
      dimensionLine([point[0] - 4, point[1] + 6], [point[0] + 4, point[1] - 6]);
    }
    const x = (start[0] + end[0]) / 2 + labelOffset[0];
    const y = (start[1] + end[1]) / 2 + labelOffset[1];
    const text = svgElement(dimensions, 'text', {
      x, y, 'text-anchor': 'middle', 'dominant-baseline': 'middle',
      'font-size': 22, 'font-weight': 500, transform: `rotate(${angle} ${x} ${y})`
    });
    text.textContent = label;
  }
  dimension([0,96,96], [0,0,96], [0,-30], '8 ft', -30, [-9,-16], [0,-30]);
  dimension([0,96,0], [0,96,96], [-36,36 / Math.sqrt(3)], '8 ft', -90, [-17,0], [-36,36 / Math.sqrt(3)]);
  dimension([0,96,0], [120,96,0], [-48,48 / Math.sqrt(3)], '10 ft', 30, [-9,17]);
  return room;
}

