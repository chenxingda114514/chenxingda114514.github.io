import {createScissorLift} from './lift.mjs';
import {createProjector} from './projection.mjs';
import {svgElement} from './render.mjs';

export function createRoomRow(svg) {
  const specs=[24,36,24].map((panelLength,i)=>({
    panelLength,panelWidth:36,minHeight:0,maxHeight:i===1 ? 37 : 27,rodLength:i===1 ? 24 : 20
  }));
  const camera={origin:[0,0],scale:4,view:'isometric'};
  const project=createProjector(camera);
  const gap=6, floorRise=6, thickness=1, folded=floorRise-2*thickness;
  const defs=svgElement(svg,'defs');
  const floor=svgElement(svg,'g');
  const slots=specs.map((_,i)=>{
    const group=svgElement(svg,'g',{'data-platform':i+1});
    const clip=svgElement(defs,'clipPath',{id:'well-'+i,clipPathUnits:'userSpaceOnUse'});
    const strip=svgElement(floor,'g'),well=svgElement(group,'g');
    const sleeve=svgElement(group,'g',{'clip-path':'url(#well-'+i+')'});
    return {strip,well,clip,lift:svgElement(sleeve,'g'),label:svgElement(group,'text',{
      fill:'var(--rr-text-primary, #1B1B1B)','font-size':20,'font-weight':700})};
  });
  const lifts=[];
  function layout() {
    const corners=[];
    let start=0;
    specs.forEach((d,i)=>{
      const {strip,well,clip,lift,label}=slots[i];
      const end=start+d.panelLength, far=-d.panelWidth/2, near=d.panelWidth/2;
      const opening=[[start,far],[end,far],[end,near],[start,near]];
      const at=(corner,z)=>project(...corner,z).join(',');
      clip.replaceChildren();
      // Project the volume above the aperture. Its front rim hides the buried structure.
      const [a,b,c,e]=opening;
      const high=d.maxHeight+2;
      svgElement(clip,'polygon',{points:[at(a,high),at(b,high),at(b,0),at(c,0),at(e,0),at(e,high)].join(' ')});
      well.replaceChildren();
      const wellClip=well;
      const wellShape=svgElement(wellClip,'clipPath',{id:'aperture-'+i});
      svgElement(wellShape,'polygon',{points:opening.map(v=>at(v,0)).join(' ')});
      const inside=svgElement(wellClip,'g',{'clip-path':'url(#aperture-'+i+')'});
      svgElement(inside,'polygon',{points:opening.map(v=>at(v,0)).join(' '),fill:'var(--rr-mechanical-outline, #505459)'});
      for(const [u,v,color] of [[a,b,'var(--rr-wood-dark, #907257)'],[a,e,'var(--rr-metal-dark, #73777A)']])
        svgElement(inside,'polygon',{points:[at(u,0),at(v,0),at(v,-floorRise),at(u,-floorRise)].join(' '),fill:color});
      const depth=.8*d.panelWidth;
      const foldedSpan=Math.sqrt(d.rodLength**2-(folded/2)**2);
      const center=start+d.panelLength/2;
      const [tx,ty]=project(center-foldedSpan/2,-depth/2,-floorRise+thickness);
      lift.setAttribute('transform','translate('+tx+' '+ty+')');
      const [lx,ly]=project(center,d.panelWidth/2+13,0);
      label.setAttribute('x',lx);label.setAttribute('y',ly);label.textContent='P'+(i+1);
      corners.push([lx+24,ly+10]);
      for(const x of [start,start+d.panelLength]) for(const edge of [-d.panelWidth/2,d.panelWidth/2])
        for(const z of [-floorRise,d.maxHeight]) corners.push(project(x,edge,z));
      strip.replaceChildren();
      if(i>0) {
        const half=Math.max(specs[i-1].panelWidth,d.panelWidth)/2;
        const points=[[start-gap,-half],[start,-half],[start,half],[start-gap,half]].map(([x,y])=>project(x,y,0));
        svgElement(strip,'polygon',{points:points.map(p=>p.join(',')).join(' '),fill:'var(--rr-wood, #C4A991)',stroke:'var(--rr-wood-dark, #907257)','stroke-width':1});
        corners.push(...points);
      }
      start+=d.panelLength+gap;
    });
    const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1]);
    const x=Math.min(...xs)-14,y0=Math.min(...ys)-14;
    svg.setAttribute('viewBox',[x,y0,Math.max(...xs)-x+14,Math.max(...ys)-y0+14].join(' '));
  }
  function mount(i,d,angle) {
    if(d.minHeight!==0 || d.maxHeight+folded>2*d.rodLength)
      throw new RangeError('收起时地面高度为 0；杆长须能覆盖最高高度加上折叠机构高度。');
    const lift=createScissorLift(slots[i].lift,{...d,...camera,initialAngle:angle,unit:'in',mirrorLinkage:i===0,
      minHeight:folded,maxHeight:d.maxHeight+folded,plateThickness:thickness,depth:.8*d.panelWidth});
    specs[i]={...d}; layout();
    function aboveFloor(s) {
      return {...s,minHeight:0,maxHeight:d.maxHeight,height:Math.max(0,s.height-folded)};
    }
    const api={...lift,setHeight:h=>lift.setHeight(h+folded),getState:()=>aboveFloor(lift.getState()),
      moveToHeight:(h,speed)=>lift.moveToHeight(h+folded,speed),
      subscribe:fn=>lift.subscribe(s=>fn(aboveFloor(s)))};
    lifts[i]=api;
    return api;
  }
  return {specs,mount,setHeights(heights){heights.forEach((h,i)=>lifts[i].setHeight(h));}};
}
