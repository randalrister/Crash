// A straight roll-in, easing to level over the last ten metres.
export function bank(x){
 const t=Math.max(0,-8-x)
 return {height:t<10?.024*t*t:.48*(t-5),grade:-Math.min(.48,t*.048),half:12-t/6}
}
export const crest=-68
export const ranges=[36,64,94]
const layout=[
 ['crate','table','car','bin','crate'],
 ['car','cart','bin','table','crate'],
 ['crate','car','table','cart','bin']
]
// Compound collision boxes in local coordinates, ordered x,y,z,depth,height,width.
const models={
 crate:[38,.85,[[0,.85,0,1.62,1.7,2.8]]],
 car:[1450,.60,[[0,.61,0,1.83,.65,4.44],[0,1.19,-.12,1.52,.59,2.44]]],
 bin:[105,.73,[[0,.82,0,1.45,1.33,2.42]]],
 table:[56,.48,[[0,.82,0,.98,.12,2.75]]],
 cart:[22,.53,[[0,.76,0,.73,.64,1.14],[0,.29,0,.67,.1,1.25]]]
}
for(const k of [-1,1]){
 models.table[2].push([k*.81,.46,0,.36,.1,2.75])
 for(const j of [-1,1]){
 models.table[2].push([k*.52,.38,j*.96,.17,.76,.13])
 for(const [type,x,z,r] of [['car',.82,1.43,.33],['bin',.55,.93,.12],['cart',.29,.5,.094]])
 models[type][2].push([k*x,r,j*z,.135,2*r,2*r])
 }
}
export const obstacles=layout.flatMap((row,i)=>row.map((type,j)=>{
 const [mass,y,boxes]=models[type]
 return {type,x:ranges[i],z:i===1&&j===1?-5.3:(j-2)*(type==='cart'&&i===2&&j===3?3.6:4.45),y,mass,boxes}
}))
export function contact(p,skate){
 const reach=skate?.46:.72
 return obstacles.find(o=>o.boxes.some(([x,y,z,d,h,w])=>Math.abs(p.x-o.x-x)<d/2+reach&&Math.abs(p.z-o.z-z)<w/2+.19&&p.y<y+h/2&&p.y+1.8>y-h/2))
}
