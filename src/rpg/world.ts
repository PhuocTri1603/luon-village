export const TILE=32, WIDTH=40, HEIGHT=30;
export type Point={x:number;y:number};
export type Obstacle={x:number;y:number;w:number;h:number;kind:'house'|'tree'|'pond'|'gate'};
export const spawn:Point={x:20*TILE+16,y:26*TILE+16};
export const obstacles:Obstacle[]=[
 {x:13,y:3,w:14,h:7,kind:'house'},{x:3,y:10,w:7,h:5,kind:'house'},{x:30,y:10,w:7,h:5,kind:'house'},
 {x:4,y:20,w:8,h:6,kind:'pond'},{x:29,y:20,w:5,h:5,kind:'tree'},
 {x:4,y:3,w:4,h:4,kind:'tree'},{x:32,y:3,w:4,h:4,kind:'tree'},
 {x:15,y:28,w:3,h:1,kind:'gate'},{x:23,y:28,w:3,h:1,kind:'gate'}
];
export const landmarks=[{x:20,y:11,name:'Nhà Bá Hộ Lộc'},{x:7,y:16,name:'Tiệm vải'},{x:33,y:16,name:'Nhà thầy đồ'},{x:8,y:27,name:'Giếng làng'},{x:31,y:26,name:'Cây đa'}];
export function blocked(x:number,y:number):boolean{
 const radius=9;
 if(!Number.isFinite(x)||!Number.isFinite(y)||x-radius<TILE||y-radius<TILE||x+radius>= (WIDTH-1)*TILE||y+radius>= (HEIGHT-1)*TILE)return true;
 return obstacles.some(o=>x+radius>o.x*TILE&&x-radius<(o.x+o.w)*TILE&&y+radius>o.y*TILE&&y-radius<(o.y+o.h)*TILE);
}
export function move(p:Point,dx:number,dy:number,dt:number):Point{
 const length=Math.hypot(dx,dy);if(!length||!Number.isFinite(length)||!Number.isFinite(dt)||dt<=0)return {...p};
 const distance=140*Math.min(dt,.1),sx=dx/length*distance,sy=dy/length*distance;
 let x=p.x,y=p.y;const steps=Math.max(1,Math.ceil(distance/4));
 for(let i=0;i<steps;i++){if(!blocked(x+sx/steps,y))x+=sx/steps;if(!blocked(x,y+sy/steps))y+=sy/steps;}
 return {x,y};
}
