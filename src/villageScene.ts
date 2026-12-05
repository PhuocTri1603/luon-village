import Phaser from 'phaser';
import { characters } from './party';
import type { Turn } from './economy';
import { pixels, GRID, type Mood } from './pixelArt';

const SEATS: Array<[number,number]> = [[300,445],[220,320],[300,205],[660,205],[740,320],[660,445]];

export class VillageScene extends Phaser.Scene {
  private selected=5;
  private reactions: Phaser.GameObjects.GameObject[]=[];
  private revealed?:Turn;
  private frames:number[]=Array(6).fill(0);
  private guests: Phaser.GameObjects.Graphics[]=[];
  private moods: Mood[]=Array(6).fill('idle');
  private focus?:Phaser.GameObjects.Graphics;
  private marker?:Phaser.GameObjects.Text;
  constructor(){super({key:'VillageScene'});}
  create():void{
    const g=this.add.graphics();
    const r=(x:number,y:number,w:number,h:number,c:number)=>g.fillStyle(c).fillRect(x,y,w,h);
    const oval=(x:number,y:number,w:number,h:number,c:number)=>{for(let j=0;j<h;j+=2){const t=(j+1-h/2)/(h/2);const a=Math.floor(w/2*Math.sqrt(Math.max(0,1-t*t))/2)*2;r(x-a,y+j,2*a,2,c);}};
    for(let y=0;y<180;y+=4)r(0,y,960,4,Phaser.Display.Color.GetColor(19+Math.floor(y/15),32+Math.floor(y/10),53+Math.floor(y/12)));
    for(let i=0;i<60;i++)r((i*137+19)%956,(i*47+11)%100,2+(i%3===0?2:0),2,0xd5c59a);
    oval(808,24,48,48,0xf2d894);oval(820,16,44,44,0x17273b);
    for(let i=0;i<22;i++){const x=i*48;const y=82+(i*19)%28;r(x,y,52,65,0x263e46);r(x+8,y-8,36,8,0x263e46);}
    // Manor: roof slopes, tile rows, timber and glowing lattice windows.
    r(180,110,600,100,0x503c32);r(190,120,580,90,0x74543c);
    for(let row=0;row<7;row++){const x=235-row*12,y=65+row*7,w=490+row*24;r(x,y,w,9,0x69382e);for(let j=0;j<w-12;j+=14){r(x+j,y+1,12,5,0xa7593e);r(x+j+2,y+1,8,2,0xd18a54);}}
    r(151,114,658,6,0x432e29);r(228,61,504,5,0xc17a48);
    for(const x of [204,344,584,724]){r(x,121,32,42,0x362e29);r(x+4,125,24,34,0xd69a51);r(x+15,125,3,34,0x684630);r(x+4,140,24,3,0x684630);}
    r(434,120,92,90,0x362d2a);r(441,126,78,84,0x79543a);r(477,126,5,84,0x3d3028);
    for(const x of [175,385,560,770]){r(x,120,13,92,0x4b3027);r(x+3,120,3,92,0xb07c4c);}
    // Courtyard with staggered stone tiles and warm pools of light.
    r(0,210,960,330,0x35463d);
    for(let y=210;y<540;y+=16)for(let x=-16;x<960;x+=32){const xx=x+(Math.floor(y/16)%2)*16;const v=(x*7+y*11)&15;r(xx,y,30,14,Phaser.Display.Color.GetColor(78+v,83+v,69+v));r(xx,y,30,2,0x747b62);}
    for(const x of [145,815]){g.fillStyle(0xf2b35d,.07).fillCircle(x,190,90);g.fillStyle(0xf2b35d,.10).fillCircle(x,190,60);r(x-1,112,2,35,0xcaa66a);oval(x,146,30,34,0x87392c);oval(x,149,24,28,0xe49b49);r(x-4,152,8,21,0xf9d181);r(x-9,178,18,4,0x8f422d);r(x-2,182,4,13,0xd2a052);}
    // Banyan canopies and roots frame the courtyard, not the seats.
    for(const x of [40,920]){r(x-12,75,24,190,0x493c2b);r(x-6,85,7,175,0x79563a);for(let j=0;j<20;j++){const xx=x+((j*37)%100)-50,yy=35+(j*19)%75;oval(xx,yy,48,32,[0x233e30,0x35563a,0x4a6940,0x627a45][j%4]);}for(let j=0;j<6;j++)r(x-24+j*9,90+j*3,2,75,0x66543a);}
    for(const x of [15,65,865,915])for(let j=0;j<12;j++){const xx=x+(j*13)%42,yy=450+(j*17)%75;oval(xx,yy,22,12,0x36583a);r(xx,yy+2,4,4,j%2?0xe3b967:0xb96572);}
    // Symmetric six-seat layout. Table is a perspective trapezoid.
    for(const [x,y] of SEATS){oval(x,y+28,86,22,0x28352e);r(x-35,y-25,70,65,0x493329);r(x-31,y-22,62,57,0x91633f);r(x-27,y-18,54,4,0xc18b53);r(x-29,y+34,8,13,0x50382a);r(x+21,y+34,8,13,0x50382a);}
    for(let j=0;j<120;j+=2){const x=365-Math.floor(j/8),w=230+2*Math.floor(j/8);r(x,257+j,w,2,0x54382b);if(j<105)r(x+5,257+j,w-10,2,j%12===0?0xb3834d:0x9e7042);}
    r(350,377,260,13,0x68432e);r(360,390,12,21,0x51372b);r(588,390,12,21,0x51372b);
    for(let x=374;x<586;x+=12)r(x,263,6,3,0xe1b66e);
    for(const [x,y] of [[404,279],[555,279],[396,338],[564,338],[480,350]]){oval(x,y,42,22,0x72503a);oval(x,y-2,40,20,0xe9d9b2);oval(x,y+1,32,14,0x64877b);for(let j=0;j<6;j++)r(x-12+j*4,y+4+(j%2)*3,4,4,j%2?0xc77740:0x779448);}
    oval(480,293,76,42,0xe6c995);oval(480,298,58,29,0x99512f);oval(480,296,44,23,0xd68c42);r(466,301,20,4,0xf0b85e);
    for(const [x,y] of [[380,302],[580,302],[420,363],[540,363]]){oval(x,y,18,12,0xe5d5ad);oval(x,y+2,12,7,0x8d5636);}
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      for(let i=0;i<12;i++){const x=25+(i*83)%910,y=230+(i*47)%280;const fly=this.add.rectangle(x,y,3,3,0xffdb85,.7);this.tweens.add({targets:fly,x:x+12,y:y-15,alpha:.12,duration:1200+i*137,yoyo:true,repeat:-1});}
    }
    // Distinct silhouettes for the six animal guests.
    for(let i=0;i<6;i++)this.makeCharacter(i,SEATS[i][0],SEATS[i][1]);
    this.focus=this.add.graphics();
    this.marker=this.add.text(0,0,'▼',{fontFamily:'monospace',fontSize:'21px',color:'#f7df89',stroke:'#1d261e',strokeThickness:4}).setOrigin(.5);
    this.setOpponent(this.selected);
    this.add.text(480,32,'TIỆC NHÀ PHÚ HỘ',{fontFamily:'monospace',fontSize:'22px',color:'#f2ce7f',fontStyle:'bold'}).setOrigin(.5);
  }
  private makeCharacter(i:number,x:number,y:number):void{
    const g=this.add.graphics({x,y});
    this.guests[i]=g;
    this.drawGuest(i);
    this.add.text(x,y+47,['MÈO MUN','CÔ THỎ','THẦY ẾCH','CÁO CHÍN','ÔNG GẤU','CHÚ TRÚC'][i],
      {fontFamily:'monospace',fontSize:'15px',color:'#f8e8bf',backgroundColor:'#223226',padding:{x:8,y:5}}).setOrigin(.5);
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      this.tweens.add({targets:g,y:y-2,duration:850+i*97,yoyo:true,repeat:-1});
      this.time.addEvent({delay:180+i*17,loop:true,callback:()=>{this.frames[i]=(this.frames[i]+1)%8;this.drawGuest(i);}});
    }
  }
  private drawGuest(seat:number):void{
    const g=this.guests[seat];
    if(!g)return;
    g.clear();
    // Render the same pixel rectangles as the HTML portrait synchronously.
    // No SVG image decoding, asynchronous texture events or placeholder texture.
    const scale=82/GRID;
    for(const {x,y,w,h,color} of pixels(seat,this.moods[seat],this.frames[seat])){
      g.fillStyle(parseInt(color.slice(1),16),1).fillRect((x-GRID/2)*scale,(y-GRID/2)*scale,w*scale,h*scale);
    }
  }
  clearReactions():void{
    for(const t of this.reactions){this.tweens.killTweensOf(t);t.destroy();}
    this.reactions=[];this.revealed=undefined;
    for(let i=0;i<6;i++)this.setMood(i,'idle');
  }
  revealTurn(turn:Turn):void{
    if(this.revealed===turn||!this.guests[5])return;
    this.clearReactions();this.revealed=turn;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    for(const m of turn.matches)for(let i=0;i<2;i++){
      const seat=m.seats[i],opp=m.seats[1-i],a=m.actions[i],b=m.actions[1-i];
      const [x,y]=SEATS[seat];
      const line=a==='C'?(b==='C'?'Hợp tác vui vẻ!':'Đồ lừa đảo!'):(b==='C'?'Bị lừa rồi nhá!':'Hừ, cũng cáo già!');
      this.setMood(seat,a==='C'&&b==='D'?'angry':a==='D'&&b==='D'?'surprised':'happy');
      const points=m.points[i];
      const score=this.add.text(x-46,y-12,(points>=0?'+':'')+points,{fontFamily:'monospace',fontSize:'23px',fontStyle:'bold',color:points>=0?'#ffe18a':'#ff9a8a',stroke:'#30241c',strokeThickness:5}).setOrigin(1,.5).setDepth(20);
      const speech=this.add.text(x+45,y-26,characters[opp].name+':\n'+line,{fontFamily:'Arial',fontSize:'14px',color:'#30251c',backgroundColor:'#f3dfaf',padding:{x:7,y:5},wordWrap:{width:126}}).setDepth(21);
      const tail=this.add.graphics().setDepth(20);
      tail.fillStyle(0xf3dfaf).fillTriangle(x+45,y-12,x+35,y-5,x+45,y+1);
      this.reactions.push(score,speech,tail);
      const card=this.add.graphics().setPosition(x,y-52).setDepth(19);
      card.fillStyle(0x30251c).fillRect(-13,-16,26,32);
      card.fillStyle(a==='C'?0x78995b:0xa9503e).fillRect(-11,-14,22,28);
      card.lineStyle(2,0xe8c87e).strokeRect(-9,-12,18,24);
      const mark=this.add.text(x,y-52,a==='C'?'✓':'×',{fontFamily:'Arial',fontSize:'20px',color:'#fff0bf'}).setOrigin(.5).setDepth(20);
      this.reactions.push(card,mark);
      if(!reduced){
        card.setScale(.08,1);mark.setAlpha(0);
        this.tweens.add({targets:card,scaleX:1,duration:260,ease:'Cubic.Out'});
        this.tweens.add({targets:mark,alpha:1,delay:180,duration:120});
        for(let j=0;j<5;j++){
          const coin=this.add.graphics().setPosition(x-38,y+10).setDepth(22);
          coin.fillStyle(points>0?0xc28a37:0xa9503e).fillRect(-4,-5,8,10);
          coin.fillStyle(points>0?0xffdc81:0xffb3a0).fillRect(-2,-4,4,8);
          this.reactions.push(coin);
          this.tweens.add({targets:coin,x:x-65-j*5,y:y-22-(j%3)*12,alpha:0,delay:240+j*70,duration:650,ease:'Cubic.Out'});
        }
      }
      if(!reduced)this.tweens.add({targets:score,y:y-32,duration:550,ease:'Cubic.Out',onComplete:()=>{if(score.active)this.tweens.add({targets:score,alpha:.7,delay:2000,duration:700});}});
    }
  }
  setMood(seat:number,mood:Mood):void{
    this.moods[seat]=mood;
    this.drawGuest(seat);
  }
  setOpponent(seat:number):void{
    this.selected=seat;
    if(!this.focus||!this.marker)return;
    const [x,y]=SEATS[seat];
    this.focus.clear().lineStyle(5,0xf7d482,1).strokeRoundedRect(x-44,y-44,88,98,8);
    this.marker.setPosition(x,y-53);
  }
}
