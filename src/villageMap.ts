import { sprite } from './pixelArt';
export function villageMap():string{
 let p='';const r=(x:number,y:number,w:number,h:number,c:string)=>{p+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';};
 r(0,0,240,112,'#263d4c');r(0,43,240,69,'#435d3d');
 for(let i=0;i<55;i++)r((i*37)%240,(i*17)%40,1,1,'#e3ce8c');
 r(190,8,12,12,'#e9ce88');r(194,5,12,12,'#263d4c');
 for(let i=0;i<12;i++){r(i*22,38,18,9,'#324b43');r(i*22+4,34,10,5,'#324b43');}
 r(104,52,32,60,'#b39a66');r(96,76,48,36,'#b39a66');
 for(let i=0;i<8;i++){r(5+i*12,81,9,3,'#b8a34e');r(145+i*12,94,9,3,'#b8a34e');}
 // Village gate, banyan tree, well, and tiled manor.
 r(94,48,52,5,'#6e432e');r(90,43,60,5,'#a95135');r(97,38,46,5,'#c27745');r(98,53,5,22,'#84613b');r(137,53,5,22,'#84613b');
 r(23,58,7,27,'#785435');r(10,48,35,17,'#263e30');r(15,42,25,10,'#355b3a');r(5,54,44,7,'#355b3a');
 r(57,67,18,12,'#7b8173');r(60,69,12,6,'#263d4c');
 r(165,44,65,29,'#8b6844');r(160,39,75,8,'#9c4b35');r(166,32,63,7,'#bf6a40');r(188,51,19,22,'#49392b');r(174,51,6,9,'#e8bd66');r(216,51,6,9,'#e8bd66');
 for(let i=0;i<5;i++)r(163+i*15,40,2,6,'#6e3e2c');
 return '<svg viewBox="0 0 240 112" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">'+p+'<svg class="map-walker" x="108" y="80" width="20" height="20" viewBox="0 0 32 32">'+sprite(0,'walk').replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg></svg>';
}
