import {svgElement as el} from './render.mjs';

// Model coordinates in inches. P1, P2 and P3 occupy x = 12–36, 42–78, 84–108.
// Ankles rest on the two fixed strips between the panels.
export function activities(svg, project, panels) {
  const layers = [];
  const ink='#111411', paper='#fffbed';
  const origin=panels[0].parentElement.transform.baseVal.getItem(0).matrix;
  function layer(key,before){
    const g=el(svg,'g',{'data-activity':key,'pointer-events':'none'});
    if(before){
      g.setAttribute('transform',`translate(${-origin.e} ${-origin.f})`);
      before.before(g);
    }
    layers.push(g);
    return g;
  }
  function line(g,points,color,width){
    el(g,'polyline',{points:points.map(p=>project(...p).join(',')).join(' '),stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'});
  }
  function face(g,points,color){
    el(g,'polygon',{points:points.map(p=>project(...p).join(',')).join(' '),stroke:ink,'stroke-width':2,'stroke-linejoin':'round',fill:color});
  }
  function ellipse(g,p,rx,ry,fill,stroke='none'){
    const [cx,cy]=project(...p);
    el(g,'ellipse',{cx,cy,rx,ry,fill,stroke,'stroke-width':2});
  }
  function lunch(g,x,y,z){
    ellipse(g,[x,y,z+.6],22,12,paper,ink);
    ellipse(g,[x,y,z+.7],13,7,'#ec7548');
    line(g,[[x,y-10,z+1],[x,y-10,z+5]],ink,14);
    ellipse(g,[x,y-10,z+5],6,3,paper);
  }
  function laptop(g){
    face(g,[[88,13,27.4],[99,13,27.4],[99,28,27.4],[88,28,27.4]],'#faf8ed');
    face(g,[[90,15,27.6],[97,15,27.6],[97,26,27.6],[90,26,27.6]],'#687577');
    face(g,[[99,13,27.5],[101,13,38],[101,28,38],[99,28,27.5]],'#394c54');
    ellipse(g,[100,20,33],5,6,'#dbec61');
  }
  function sit(g,hip,knee,y,desk){
    const d=Math.sign(knee-hip);
    const at=(forward,side,z)=>[hip+forward*d,y+side,z];
    // Rounded silhouette. Thigh radius is 2.5 in, with the seat at 18 in.
    const fy=y+8;
    const ankle=[knee,fy,2];
    ellipse(g,[knee,fy,0],16,7,'#412a1755');
    line(g,[at(0,0,20.5),[knee,y+(d<0?3:0),20.5],ankle],ink,20);
    line(g,[at(0,0,21),at(1,0,40)],ink,24);
    ellipse(g,at(2,0,49),17,20,ink);
    const elbow=at(5,0,desk+2);
    const wrist=at(21,0,desk+2);
    line(g,[at(1,0,39),elbow,wrist],ink,15);
    // Only the distal forearm may overlap the tabletop in the foreground.
    return front=>line(front,[at(14,0,desk+2),wrist],ink,15);
  }

  const meal='18,30,18', split='27,18,27';
  const far=layer(meal,panels[1]);
  const reach=sit(far,24,39,23,30);
  const close=layer(meal);
  lunch(close,50,21,30);
  lunch(close,70,26,30);
  reach(close);
  sit(close,95,81,27,30);

  const left=layer(split,panels[2]);
  lunch(left,28,25,27);
  sit(left,53,39,26,27);
  const type=sit(left,68,81,24,27);
  const desk=layer(split);
  laptop(desk);
  type(desk);

  return (key,visible)=>{
    for(const g of layers)g.style.display=visible&&g.dataset.activity===key?'':'none';
  };
}
