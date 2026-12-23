import Phaser from 'phaser';
import {humanPixels,humanGrid,opening,humanPortrait} from './prologue';
import { TILE,WIDTH,HEIGHT,spawn,obstacles,landmarks,move,type Point } from './world';
import {npcs,nearby,initialQuest,objective,conversation} from './quests';
import {mountPractice} from './battleUI';
const held=new Set<string>();
const journal=document.getElementById('quest')!;
const talk=document.getElementById('talk') as HTMLButtonElement;
const dialog=document.getElementById('dialog')!;
const speaker=document.getElementById('speaker')!;
const line=document.getElementById('line')!;
const accept=document.getElementById('accept') as HTMLButtonElement;
const cancel=document.getElementById('cancel') as HTMLButtonElement;
const clear=()=>held.clear();
window.addEventListener('blur',clear);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
for(const button of Array.from(document.querySelectorAll<HTMLButtonElement>('[data-dir]'))){
 const dir=button.dataset.dir!;
 button.addEventListener('pointerdown',e=>{e.preventDefault();button.setPointerCapture(e.pointerId);held.add(dir);});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,()=>held.delete(dir));
}
class World extends Phaser.Scene{
 private pos:Point={...spawn};private avatar!:Phaser.GameObjects.Graphics;private target!:Phaser.GameObjects.Zone;
 private keys!:Record<string,Phaser.Input.Keyboard.Key>;private frame=-1;private facing=1;private quest=initialQuest();private talking=false;private battling=false;
 constructor(){super('world');}
 create(){
 const g=this.add.graphics();const rect=(x:number,y:number,w:number,h:number,c:number)=>g.fillStyle(c).fillRect(x,y,w,h);
 rect(0,0,WIDTH*TILE,HEIGHT*TILE,0x56764a);
 for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){
 const px=x*TILE,py=y*TILE;rect(px,py,TILE,TILE,(x+y)%2?0x56764a:0x5a794c);
 if(x>=18&&x<=22||y>=16&&y<=18){rect(px,py,TILE,TILE,0xb69a68);rect(px+4,py+9,9,3,0xa88a59);}
 else if((x*17+y*31)%7===0){rect(px+8,py+17,3,6,0x345b39);rect(px+11,py+14,3,6,0x78944f);}
 if(x===0||y===0||x===WIDTH-1||y===HEIGHT-1)rect(px,py,TILE,TILE,0x304c35);
 }
 for(const o of obstacles){const x=o.x*TILE,y=o.y*TILE,w=o.w*TILE,h=o.h*TILE;
 if(o.kind==='house'){rect(x,y,w,h,0x443b2b);rect(x+5,y+h*.4,w-10,h*.6-5,0xd2ad72);rect(x,y,w,h*.5,0x743e32);for(let i=0;i<w;i+=16)rect(x+i,y+8,4,h*.43,0xa65a40);rect(x+w/2-18,y+h*.65,36,h*.35,0x49382b);rect(x+18,y+h*.65,24,22,0x47616a);rect(x+w-42,y+h*.65,24,22,0x47616a);}
 else if(o.kind==='pond'){rect(x,y,w,h,0x9b9870);rect(x+8,y+8,w-16,h-16,0x426e78);for(let i=16;i<w-20;i+=32)rect(x+i,y+h/2,18,3,0x80a6a0);}
 else if(o.kind==='tree'){rect(x+w*.43,y+h*.4,w*.14,h*.6,0x755237);rect(x+8,y+12,w-16,h*.62,0x294f35);rect(x+20,y,w-40,h*.5,0x426d3d);rect(x+28,y+14,w-56,12,0x658b4c);}
 else rect(x,y,w,h,0x80543a);
 }
 for(const l of landmarks)this.add.text(l.x*TILE,l.y*TILE,l.name.replace('Nhà Bá Hộ Lộc','Nhà trưởng làng'),{fontFamily:'monospace',fontSize:'14px',color:'#fff0c7',backgroundColor:'#26382b',padding:{x:5,y:3}}).setOrigin(.5);
 this.target=this.add.zone(this.pos.x,this.pos.y,1,1);this.avatar=this.add.graphics().setDepth(10);
 this.cameras.main.setBounds(0,0,WIDTH*TILE,HEIGHT*TILE);this.cameras.main.startFollow(this.target,true,.15,.15);
 this.keys=this.input.keyboard!.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT') as Record<string,Phaser.Input.Keyboard.Key>;
 for(const n of npcs){const sprite=this.add.graphics().setDepth(9);for(const p of humanPixels(0,n.id==='rabbit'))sprite.fillStyle(parseInt(p.color.slice(1),16)).fillRect(n.x+(p.x-humanGrid/2)*1.5,n.y+8+(p.y-humanGrid)*1.5,p.w*1.5,p.h*1.5);this.add.text(n.x,n.y+13,n.name,{fontSize:'12px',color:'#fff0c7',backgroundColor:'#26382b'}).setOrigin(.5,0).setDepth(11);}
 journal.textContent=objective(this.quest);
 talk.onclick=()=>this.interact();
 const practiceButton=document.getElementById('practice') as HTMLButtonElement;
 practiceButton.onclick=()=>{if(this.talking||this.battling||nearby(this.pos)?.id!=='frog')return;this.battling=true;held.clear();talk.disabled=true;practiceButton.disabled=true;mountPractice(document.getElementById('battle')!,()=>{this.battling=false;held.clear();});};
 this.input.keyboard!.on('keydown-E',(event:KeyboardEvent)=>{if(!event.repeat)this.interact();});
 this.draw(0);
 }
 private interact(){if(this.talking||this.battling)return;const n=nearby(this.pos);if(!n)return;const c=conversation(this.quest,n.id);this.talking=true;held.clear();speaker.textContent=n.name;line.textContent=c.line;accept.textContent=c.choice;dialog.hidden=false;talk.disabled=true;accept.focus();
 const close=()=>{this.talking=false;dialog.hidden=true;talk.disabled=false;held.clear();journal.textContent=objective(this.quest);document.getElementById('chapter-end')!.hidden=!this.quest.invited;talk.focus();};
 accept.onclick=()=>{this.quest=c.next;close();};cancel.onclick=close;
 }
 private draw(frame:number){this.avatar.clear();for(const p of humanPixels(frame)){const x=(p.x-humanGrid/2)*1.5;this.avatar.fillStyle(parseInt(p.color.slice(1),16)).fillRect(this.facing===1?x:-x-p.w*1.5,(p.y-humanGrid)*1.5,p.w*1.5,p.h*1.5);}this.avatar.setPosition(this.pos.x,this.pos.y+8);}
 update(time:number,delta:number){if(this.talking||this.battling)return;const n=nearby(this.pos);(document.getElementById('practice') as HTMLButtonElement).disabled=n?.id!=='frog';talk.disabled=!n;talk.textContent=n?'Nói chuyện: '+n.name+' (E)':'Đến gần NPC để nói chuyện';const down=(a:string,b:string,d:string)=>this.keys[a].isDown||this.keys[b].isDown||held.has(d);
 const dx=Number(down('D','RIGHT','right'))-Number(down('A','LEFT','left')),dy=Number(down('S','DOWN','down'))-Number(down('W','UP','up'));
 const next=move(this.pos,dx,dy,delta/1000),moving=next.x!==this.pos.x||next.y!==this.pos.y;this.pos=next;this.target.setPosition(next.x,next.y);
 const frame=moving?1+Math.floor(time/130)%6:0;const facing=dx<0?-1:dx>0?1:this.facing;
 if(frame!==this.frame||facing!==this.facing){this.frame=frame;this.facing=facing;this.draw(frame);}else this.avatar.setPosition(next.x,next.y+8);
 }
}
function startWorld(){document.getElementById('intro')!.hidden=true;document.getElementById('adventure')!.hidden=false;new Phaser.Game({type:Phaser.AUTO,parent:'world',width:800,height:480,pixelArt:true,antialias:false,backgroundColor:'#304c35',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[World]});}
let beat=0;const showBeat=()=>{const b=opening[beat];document.getElementById('intro-speaker')!.textContent=b.speaker;document.getElementById('intro-line')!.textContent=b.line;document.getElementById('intro-art')!.innerHTML=humanPortrait(b.speaker==='Nguyệt'||b.speaker==='Thư của Nguyệt');document.getElementById('intro-next')!.textContent=beat===opening.length-1?'Lên đường':'Tiếp tục';};document.getElementById('intro-next')!.onclick=()=>{if(++beat===opening.length)startWorld();else showBeat();};showBeat();
