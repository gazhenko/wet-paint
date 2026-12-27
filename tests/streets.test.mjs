import test from 'node:test';
import assert from 'node:assert/strict';
import {STREETS,streetDistance} from '../src/world.js';

function reference(x,z){
  let best=Math.max(Math.abs(x)-28,48-z,z-94);
  for(const {pts,w} of STREETS)for(let i=1;i<pts.length;i++){
    const [ax,az]=pts[i-1],[bx,bz]=pts[i],dx=bx-ax,dz=bz-az;
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));
    best=Math.min(best,Math.hypot(x-(ax+t*dx),z-(az+t*dz))-w/2);
  }
  return best;
}

test('street distance and capped terrain checks agree with every segment',()=>{
  function check(x,z){
    const expected=reference(x,z);
    assert.equal(streetDistance(x,z),expected);
    for(const cap of [.5,2.2,2.5])assert.equal(streetDistance(x,z,cap),Math.min(cap,expected));
  }
  for(const {pts,w} of STREETS)for(const [x,z] of pts){
    for(const edge of [0,.5,2.2,2.5]){
      check(x+w/2+edge,z);
      check(x,z-w/2-edge);
    }
  }
  for(let z=-140;z<340;z+=4.5)for(let x=-260;x<260;x+=4.5)check(x,z);
});
