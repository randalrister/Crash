// A straight roll-in, easing to level over the last six metres.
export function bank(x){
 const t=Math.max(0,-8-x)
 return {height:t<6?.025*t*t:.30*(t-3),grade:-Math.min(.30,t*.05),half:11-.30*t}
}
export const obstacles=[]
function block(x,z,w,h,d,bottom=0){
 obstacles.push({x,z,w,h,d,bottom,y:bank(x).height+bottom+h/2})
}
for(const [x,z] of [[-21,-3.25],[-14,5.65],[13,0]]){
 block(x,z,2.7,.87,.52)
}
for(const [x,z] of [[-18,3],[-11,-5.8],[9,-4],[9,4]]){
 block(x,z,2.6,.14,.14,1.02)
 for(const k of [-1,1])block(x,z+k*1.2,.115,1.02,.115)
}
for(const z of [-8.4,8.4])block(-9,z,1.15,1.6,1.15)
export function contact(p,skate){
 const reach=skate?.46:.72
 return obstacles.find(o=>Math.abs(p.x-o.x)<o.d/2+reach&&Math.abs(p.z-o.z)<o.w/2+.22&&p.y<o.y+o.h/2&&p.y+1.8>o.y-o.h/2)
}
