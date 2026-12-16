import {createProjector} from './projection.mjs';

export function svgElement(parent, tag, attrs = {}) {
  const node = parent.ownerDocument.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  parent.appendChild(node);
  return node;
}

export function mountView(svg, options) {
  const group = svgElement(svg, 'g', {class:'mechanism'});
  const project = createProjector(options);
  const {depth,plateThickness:t,view,detail:k,panelStart,panelLength,panelWidth} = options;
  const palette = {link:'var(--rr-metal, #A6A7AA)',pin:'var(--rr-mechanical-outline, #505459)',cross:'var(--rr-metal-dark, #73777A)',slider:'var(--rr-mechanical-outline, #505459)',
    rail:'var(--rr-metal-dark, #73777A)',top:'var(--rr-wood-light, #D9BDA2)',front:'var(--rr-wood, #C4A991)',end:'var(--rr-wood-dark, #907257)', ...options.colors};
  const surface = (points,fill) => svgElement(group,'polygon',{
    points:points.map(p=>project(...p).join(',')).join(' '),fill,stroke:'var(--rr-mechanical-outline, #505459)','stroke-width':1});
  function plate(z) {
    const a=panelStart, b=a+panelLength;
    const y=(depth-panelWidth)/2, far=depth-y;
    surface([[a,y,z+t],[b,y,z+t],[b,far,z+t],[a,far,z+t]],palette.top);
    surface([[b,y,z],[b,far,z],[b,far,z+t],[b,y,z+t]],palette.end);
    surface([[a,far,z],[b,far,z],[b,far,z+t],[a,far,z+t]],palette.front);
  }
  let plane = depth;
  const face = ([x,z]) => project(x,plane,z);
  function line(a,b,color,weight) {
    const [x1,y1]=face(a),[x2,y2]=face(b);
    svgElement(group,'line',{x1,y1,x2,y2,stroke:color,'stroke-width':weight,'stroke-linecap':'round'});
  }
  function pin(point,color,r) {
    const [cx,cy]=face(point);
    svgElement(group,'circle',{cx,cy,r,fill:color,stroke:'var(--rr-bg-card, #FFFFFF)','stroke-width':1.4});
  }
  function linkage(m, y, colors) {
      plane = y;
      const orient=([x,z])=>[options.mirrorLinkage ? 2*panelStart+panelLength-x : x,z];
      for (const z of [0,m.height])
        line([panelStart+2*k,z],[panelStart+panelLength-2*k,z],colors.rail,3);
      for (const [a,b] of m.links) {
        line(orient(a),orient(b),'var(--rr-mechanical-outline, #505459)',7);
        line(orient(a),orient(b),colors.link,5);
      }
      for (const p of m.centers) pin(orient(p),colors.cross,4.4);
      for (const level of m.levels) {
        pin(orient(level.left),colors.pin,5);
        if (!m.sliders.includes(level.right)) pin(orient(level.right),colors.pin,5);
      }
      for (const [x,z] of m.sliders.map(orient))
        surface([[x-6*k,y,z-3*k],[x+6*k,y,z-3*k],[x+6*k,y,z+3*k],[x-6*k,y,z+3*k]],colors.slider);
  }
  const rear = {...palette, link:'var(--rr-metal-dark, #73777A)', pin:'var(--rr-metal, #A6A7AA)', cross:'var(--rr-mechanical-outline, #505459)',
    rail:'var(--rr-metal, #A6A7AA)', slider:'var(--rr-metal, #A6A7AA)', ...options.rearColors};
  return {
    draw(m) {
      group.replaceChildren();
      plate(-t);
      if (view !== 'side') linkage(m, 0, rear);
      linkage(m, depth, palette);
      plate(m.height);
      if (view === 'side') {
        const x=(panelStart+panelLength)+19*k;
        line([x,0],[x,m.height],palette.rail,1);
        for (const z of [0,m.height]) line([x-3*k,z],[x+3*k,z],palette.rail,1);
        const [tx,ty]=face([x+6*k,m.height/2]);
        svgElement(group,'text',{x:tx,y:ty,fill:palette.rail,'font-size':12}).textContent='H '+m.height.toFixed(1)+(options.unit ? ' '+options.unit : '');
      }
    },
    remove() { group.remove(); }
  };
}
