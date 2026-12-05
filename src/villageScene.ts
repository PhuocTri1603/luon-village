import Phaser from 'phaser';
import { sprite, type Mood } from './pixelArt';

const SEATS: Array<[number,number]> = [[480,422],[165,287],[300,159],[650,159],[796,287],[690,422]];

export class VillageScene extends Phaser.Scene {
  private selected=5;
  private guests: Phaser.GameObjects.Graphics[]=[];
  private moods: Mood[]=Array(6).fill('idle');
  private focus?:Phaser.GameObjects.Graphics;
  private marker?:Phaser.GameObjects.Text;
  constructor(){super({key:'VillageScene'});}
  create():void{
    const g=this.add.graphics();
    // Every drawable element is deliberately built from large rectangular pixels.
    g.fillStyle(0x15263a).fillRect(0,0,960,540);
    for(let i=0;i<48;i++){
      const x=(i*173+31)%955,y=(i*59+17)%165;
      g.fillStyle(i%3?0xc8b980:0xf9e7aa).fillRect(x,y,3,3);
    }
    g.fillStyle(0xf0d58b).fillRect(768,33,56,56);
    g.fillStyle(0x15263a).fillRect(782,20,56,56);
    g.fillStyle(0x273c43).fillRect(0,158,960,136);
    g.fillStyle(0x395047).fillRect(0,190,960,135);
    // A tiled village roof and four wooden pillars.
    g.fillStyle(0x61392d).fillRect(78,125,805,38);
    g.fillStyle(0xb45d3d).fillRect(56,118,851,13);
    g.fillStyle(0xd08b52).fillRect(89,105,782,15);
    for(let i=0;i<32;i++)g.fillStyle(i%2?0x8d462f:0xab5838).fillRect(85+i*25,131,21,20);
    for(const x of [113,826]){
      g.fillStyle(0x654327).fillRect(x,159,26,324);
      g.fillStyle(0xb9894c).fillRect(x+5,159,5,324);
    }
    g.fillStyle(0x4b6144).fillRect(0,305,960,235);
    for(let i=0;i<160;i++){
      const x=(i*127)%955,y=324+(i*47)%205;
      g.fillStyle(i%2?0x526d46:0x3b5438).fillRect(x,y,10,6);
    }
    // Handmade mat + banquet table.
    g.fillStyle(0x302f22).fillRect(265,213,430,222);
    g.fillStyle(0xc19852).fillRect(277,225,406,198);
    g.fillStyle(0x71512f).fillRect(290,238,380,172);
    g.fillStyle(0x915f34).fillRect(298,246,364,156);
    g.fillStyle(0xb18448).fillRect(305,253,350,142);
    for(const [x,y] of [[350,275],[580,275],[348,358],[582,358],[470,322]]){
      g.fillStyle(0xe0c99d).fillRect(x,y,42,26);
      g.fillStyle(0x61834a).fillRect(x+7,y+4,27,18);
      g.fillStyle(0x92ad57).fillRect(x+13,y+7,14,10);
    }
    for(const [x,y] of [[424,271],[520,355],[425,361]]){
      g.fillStyle(0x72402f).fillRect(x,y,26,23);
      g.fillStyle(0xf2d1a1).fillRect(x+4,y+3,18,13);
    }
    g.fillStyle(0x5f3926).fillRect(414,308,112,18);
    g.fillStyle(0xf0d078).fillRect(427,311,86,11);
    // Lanterns, glowing without external assets.
    for(const x of [197,748]){
      g.fillStyle(0xd6a65f).fillRect(x+13,143,4,30);
      g.fillStyle(0x9d392d).fillRect(x,173,30,40);
      g.fillStyle(0xeab55d).fillRect(x+5,179,20,26);
      g.fillStyle(0xf7e3a6).fillRect(x+11,187,8,15);
      g.fillStyle(0x9d392d).fillRect(x+10,213,10,18);
    }
    // Distinct silhouettes for the six animal guests.
    for(let i=0;i<6;i++)this.makeCharacter(i,SEATS[i][0],SEATS[i][1]);
    this.focus=this.add.graphics();
    this.marker=this.add.text(0,0,'▼',{fontFamily:'monospace',fontSize:'21px',color:'#f7df89',stroke:'#1d261e',strokeThickness:4}).setOrigin(.5);
    this.setOpponent(this.selected);
    this.add.text(480,40,'TIỆC NHÀ PHÚ HỘ',{fontFamily:'monospace',fontSize:'22px',color:'#f2ce7f',fontStyle:'bold'}).setOrigin(.5);
  }
  private makeCharacter(i:number,x:number,y:number):void{
    const g=this.add.graphics({x,y});
    this.guests[i]=g;
    this.drawGuest(i);
    this.add.text(x,y+58,['MÈO MUN','CÔ THỎ','THẦY ẾCH','CÁO CHÍN','ÔNG GẤU','CHÚ TRÚC'][i],
      {fontFamily:'monospace',fontSize:'15px',color:'#f8e8bf',backgroundColor:'#223226',padding:{x:8,y:5}}).setOrigin(.5);
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      this.tweens.add({targets:g,y:y-3,duration:850+i*97,yoyo:true,repeat:-1});
  }
  private drawGuest(seat:number):void{
    const g=this.guests[seat];
    if(!g)return;
    g.clear();
    // Render the same pixel rectangles as the HTML portrait synchronously.
    // No SVG image decoding, asynchronous texture events or placeholder texture.
    const svg=sprite(seat,this.moods[seat]);
    const scale=3.25;
    for(const m of svg.matchAll(/<rect x="(-?\d+)" y="(-?\d+)" width="(\d+)" height="(\d+)" fill="#([0-9a-fA-F]{6})"\/>/g)){
      const [,x,y,w,h,color]=m;
      g.fillStyle(parseInt(color,16),1).fillRect((Number(x)-16)*scale,(Number(y)-16)*scale,Number(w)*scale,Number(h)*scale);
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
    this.focus.clear().lineStyle(5,0xf7d482,1).strokeRect(x-57,y-57,114,135);
    this.marker.setPosition(x,y-70);
  }
}
