import {createProjector} from './projection.mjs';
import {drawRoom} from './scene.mjs';
import {activities} from './activities.mjs';

const svg = document.querySelector('#space');
const project = createProjector({scale:4});
const room = drawRoom(svg,project);
const lifts = room.specs.map((spec,i)=>room.mount(i,spec,34));
const platforms = [...svg.querySelectorAll('[data-platform]')];
const {x,y,width,height} = svg.getBBox();
svg.setAttribute('viewBox',[x-22,y-16,width+44,height+34].join(' '));

const showActivity=activities(svg,project,platforms);
const scale=document.querySelector('#scale');
const dragging=new Set();
let showPeople=true;
function refreshScene(){
  const moving=dragging.size>0 || lifts.some(l=>l.getState().playing);
  const key=sliders.map(s=>s.value).join(',');

  if(share)share.disabled=moving;
  if(enlarge && !moving)enlarge.href='/room/?h='+key;
  presets.forEach(b=>b.setAttribute('aria-pressed',String(!moving&&b.dataset.heights===key)));
  const empty=!presets.some(b=>b.dataset.heights===key)||key==='0,0,0';
  scale.disabled=moving||empty;
  const visible=showPeople&&!scale.disabled;
  scale.setAttribute('aria-pressed',String(visible));
  showActivity(key,visible);
  const scene = key==='18,30,18'?'Two people share a meal.':key==='27,18,27'?'Two people sit back to back on the middle bench, one eating and one using a laptop.':'';
  svg.setAttribute('aria-label','Robot Room with three adjustable platforms. '+(moving?'Adjusting heights.':key==='0,0,0'?'All three surfaces are flush with the floor.':visible?scene:''));
}
scale.onclick=()=>{
  showPeople=!showPeople;
  refreshScene();
};

const sliders = [...document.querySelectorAll('.workspace input')];
const presets = [...document.querySelectorAll('[data-heights]')];
const initial = new URLSearchParams(location.search).get('h') || '';
const heights = initial.split(',').map(Number);
const start = /^\d{1,2},\d{1,2},\d{1,2}$/.test(initial) && heights.every((h,i)=>h<=room.specs[i].maxHeight) ? heights : [18,30,18];
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const status = document.querySelector('.workspace .status');
const share = document.querySelector('#share');
const enlarge = document.querySelector('.workspace .enlarge');
function apply(values,animate=false){
  lifts.forEach((lift,i)=>{
    if(animate && !reduced.matches) lift.moveToHeight(values[i],3);
    else lift.setHeight(values[i]);
  });
  // Opening the larger view during motion should use the selected destination.
  if(enlarge) enlarge.href='/room/?h='+values.join(',');
}
lifts.forEach((lift,i)=>{
  const slider=sliders[i];
  lift.subscribe(({height})=>{
    const h=Math.round(height);
    slider.value=String(h);
    slider.nextElementSibling.value=h+' in';
    slider.setAttribute('aria-valuetext',h+' inches');
    refreshScene();
    status.textContent='';
  });
  slider.onpointerdown=e=>{
    dragging.add(slider);
    // Keep native range dragging and release even when the pointer leaves the thumb.
    const finish=event=>{
      if(event.pointerId!==e.pointerId)return;
      window.removeEventListener('pointerup',finish);
      window.removeEventListener('pointercancel',finish);
      dragging.delete(slider);
      refreshScene();
    };
    window.addEventListener('pointerup',finish);
    window.addEventListener('pointercancel',finish);
    refreshScene();
  };
  slider.oninput=()=>lift.setHeight(slider.valueAsNumber);
  slider.onfocus=()=>platforms[i].classList.add('selected');
  slider.onblur=()=>platforms[i].classList.remove('selected');
  const platform=platforms[i];
  platform.onpointerdown=e=>{
    if(e.button!==0 || !e.isPrimary)return;
    dragging.add(platform);
    lift.pause();
    const origin=lift.getState().height;
    const dy=svg.getScreenCTM().d*4;
    platform.setPointerCapture(e.pointerId);
    platform.classList.add('selected');
    platform.onpointermove=event=>{
      if(event.pointerId===e.pointerId)lift.setHeight(Math.round(origin+(e.clientY-event.clientY)/dy));
    };
    platform.onlostpointercapture=()=>{
      dragging.delete(platform);
      refreshScene();
      platform.onpointermove=null;
      platform.classList.remove('selected');
    };
  };
});
apply(start);
presets.forEach(b=>b.onclick=()=>apply(b.dataset.heights.split(',').map(Number),true));
document.querySelector('#reset').onclick=()=>apply(start,true);
if(share) share.onclick=async()=>{
  const url=new URL(location.pathname,location.origin);
  url.search='h='+sliders.map(s=>s.value).join(',');
  try{
    await navigator.clipboard.writeText(url.href);
    status.textContent='Layout link copied.';
  }catch{
    status.textContent=url.href;
  }
};
