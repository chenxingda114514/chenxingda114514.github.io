import {solveScissorGeometry} from './kinematics.mjs';
import {mountView} from './render.mjs';

export function createScissorLift(svg, options = {}) {
  const {rodLength=128, stages=2, initialAngle=34} = options;
  const shape={rodLength, stages};
  const capacity=stages*rodLength;
  function limitAngle(height, fallback) {
    if (height === undefined) return fallback;
    if (!Number.isFinite(height) || height < 0 || height > capacity)
      throw new RangeError('高度须介于 0 和 '+capacity+' 之间。');
    return Math.asin(height/capacity)*180/Math.PI;
  }
  const minAngle=limitAngle(options.minHeight,options.minAngle ?? 16);
  const maxAngle=limitAngle(options.maxHeight,options.maxAngle ?? 70);
  if (!(minAngle >= 0 && maxAngle <= 90 && maxAngle > minAngle)) throw new RangeError('Invalid angle limits');
  function bounded(value) {
    if (!Number.isFinite(value)) throw new RangeError('Expected a finite number');
    return Math.max(minAngle,Math.min(maxAngle,value));
  }
  let model=solveScissorGeometry(bounded(initialAngle),shape);
  const detail=rodLength/128;
  const layout={detail,view:'isometric',origin:[120,260],width:rodLength+40*detail,depth:52*detail,plateThickness:10*detail,...options};
  if (layout.width < solveScissorGeometry(minAngle,shape).span+20*detail || !(layout.depth>0 && layout.plateThickness>0))
    throw new RangeError('Plate dimensions must accommodate rail travel');
  layout.panelLength ??= layout.width;
  layout.panelWidth ??= layout.depth;
  const travel=solveScissorGeometry(minAngle,shape).span;
  layout.panelStart=options.panelLength === undefined ? -10*detail : (travel-layout.panelLength)/2;
  if (!(layout.panelLength >= travel+12*detail && layout.panelWidth >= layout.depth))
    throw new RangeError('面板须覆盖上导轨滑块的行程和前后两排剪叉。');
  const views=new Set(), listeners=new Set();
  let frame=null, previous=null, direction=1, disposed=false;
  const normalSpeed=options.degreesPerSecond ?? 20;
  let destination=null, speed=normalSpeed;
  const state=()=>({rodLength,stages,minAngle,maxAngle,
    minHeight:capacity*Math.sin(minAngle*Math.PI/180),maxHeight:capacity*Math.sin(maxAngle*Math.PI/180),angle:model.angle,height:model.height,span:model.span,playing:frame!==null});
  function notify() { for (const listener of listeners) listener(state()); }
  function update(angle) {
    model=solveScissorGeometry(bounded(angle),shape);
    for (const view of views) view.draw(model);
    notify();
  }
  function pause() {
    if (frame!==null) cancelAnimationFrame(frame);
    frame=null; previous=null; destination=null; notify();
  }
  function tick(time) {
    const dt=previous===null ? 0 : Math.min(0.1,(time-previous)/1000);
    previous=time;
    if(destination!==null) {
      const remaining=destination-model.angle;
      if(Math.abs(remaining)<=dt*speed) {
        const end=destination;
        frame=null; previous=null; destination=null;
        update(end);
      } else {
        frame=requestAnimationFrame(tick);
        update(model.angle+Math.sign(remaining)*dt*speed);
      }
      return;
    }
    const range=maxAngle-minAngle;
    let phase=direction>0 ? model.angle-minAngle : 2*range-(model.angle-minAngle);
    phase=(phase+dt*normalSpeed)%(2*range);
    direction=phase<range ? 1 : -1;
    frame=requestAnimationFrame(tick);
    update(minAngle+(direction>0 ? phase : 2*range-phase));
  }
  function addView(target, camera={}) {
    if (disposed) throw new Error('Destroyed lift');
    const view=mountView(target,{...layout,...camera});
    views.add(view); view.draw(model);
    return ()=>{views.delete(view);view.remove();};
  }
  addView(svg);
  return {
    addView, getState:state,
    moveToHeight(height,multiplier=1) {
      if(!Number.isFinite(multiplier) || multiplier<=0) throw new RangeError('Invalid speed');
      const end=bounded(Math.asin(Math.max(0,Math.min(1,height/capacity)))*180/Math.PI);
      if(disposed) return;
      pause();
      if(end===model.angle) return;
      speed=normalSpeed*multiplier;
      destination=end;
      frame=requestAnimationFrame(tick);
      notify();
    },
    setAngle(angle) { if (!disposed) { const a=bounded(angle); pause(); update(a); } },
    setHeight(height) {
      if (!Number.isFinite(height)) throw new RangeError('Expected a finite height');
      if (!disposed) {
        const ratio=Math.max(0,Math.min(1,height/(stages*rodLength)));
        pause(); update(Math.asin(ratio)*180/Math.PI);
      }
    },
    play() { if (!disposed && frame===null) { frame=requestAnimationFrame(tick); notify(); } },
    pause,
    subscribe(fn) { if(disposed) throw new Error('Destroyed lift'); listeners.add(fn); fn(state()); return ()=>listeners.delete(fn); },
    destroy() {
      disposed=true; listeners.clear(); pause();
      for (const view of views) view.remove();
      views.clear();
    }
  };
}

