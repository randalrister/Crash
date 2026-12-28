// A straight roll-in, easing to level over the last ten metres.
export function bank(x){
 const t=Math.max(0,-8-x)
 return {height:t<10?.024*t*t:.48*(t-5),grade:-Math.min(.48,t*.048),half:12-t/6}
}
export const crest=-68
export const obstacles=[]
function block(x,z,w,h,d,bottom=0){
 obstacles.push({x,z,w,h,d,bottom,y:bank(x).height+bottom+h/2})
}
export const ranges=[36,64,94]
for(const x of ranges){
 for(const z of [-10,0,10])block(x,z,3.8,1.7,1.1)
 for(const z of [-5,5]){
 block(x,z,3.9,.18,.18,1.34)
 for(const k of [-1,1])block(x,z+k*1.8,.15,1.34,.15)
 }
}
export function contact(p,skate){
 const reach=skate?.46:.72
 return obstacles.find(o=>Math.abs(p.x-o.x)<o.d/2+reach&&Math.abs(p.z-o.z)<o.w/2+.22&&p.y<o.y+o.h/2&&p.y+1.8>o.y-o.h/2)
}
