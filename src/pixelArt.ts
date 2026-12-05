// Original pixel sprites, rendered from a shared 32x32 coordinate grid.
export type Mood='idle'|'walk'|'happy'|'angry'|'surprised';
const fur=['#45515a','#e9dbc5','#78a65a','#dc8846','#9b704b','#e5dfcb','#a88a64'];
const cloth=['#466c83','#a94b54','#4e7770','#9b5938','#6b3c32','#344d51','#a13e32'];
export function sprite(seat:number,mood:Mood='idle',frame=0):string{
 const p:string[]=[];const rect=(x:number,y:number,w:number,h:number,c:string)=>p.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>');
 const f=fur[seat],c=cloth[seat],o='#252b27';const bob=mood==='walk'?frame%2:0;
 rect(7,29,18,2,'#26352b');rect(9,24,5,5-bob,o);rect(18,24,5,4+bob,o);
 rect(7,17,18,9,o);rect(8,18,16,7,c);rect(14,18,2,7,'#e3c18a');rect(17,20,2,2,'#d9ad60');
 rect(5,19,4,5,f);rect(23,19,4,5,f);
 rect(6,7,20,12,o);rect(7,8,18,10,f);rect(9,5,14,4,f);
 if(seat===1){rect(8,0,5,9,o);rect(9,1,3,7,f);rect(19,0,5,9,o);rect(20,1,3,7,f);rect(10,2,1,5,'#ca8790');rect(21,2,1,5,'#ca8790');}
 else if(seat===0||seat===3){rect(6,3,6,7,o);rect(20,3,6,7,o);rect(7,4,4,5,f);rect(21,4,4,5,f);}
 else if(seat===2){rect(6,5,7,6,f);rect(19,5,7,6,f);}
 else{rect(5,5,7,6,o);rect(20,5,7,6,o);rect(6,6,5,4,f);rect(21,6,5,4,f);}
 if(seat===3){rect(11,13,10,5,'#f4d4a4');}
 if(seat===5){rect(8,10,6,5,o);rect(18,10,6,5,o);}
 if(seat===4||seat===6){rect(6,3,20,4,'#302d27');rect(10,1,12,3,'#302d27');rect(13,4,6,1,'#e1b65e');}
 if(seat===2){rect(7,10,8,5,o);rect(17,10,8,5,o);rect(9,11,4,3,'#d7e2b4');rect(19,11,4,3,'#d7e2b4');rect(15,11,2,1,o);}
 else {rect(10,11,2, mood==='happy'?1:3,o);rect(20,11,2,mood==='happy'?1:3,o);}
 if(mood==='angry'){rect(9,10,5,1,o);rect(18,10,5,1,o);rect(13,16,6,1,o);}
 else if(mood==='surprised'){rect(14,14,4,4,o);rect(15,15,2,2,'#c57e65');}
 else if(mood==='happy'){rect(12,15,8,1,o);rect(14,16,4,1,o);}
 else{rect(14,15,4,1,o);}
 if(seat===6){rect(11,17,10,2,'#e9dfc4');rect(14,19,4,3,'#e9dfc4');}
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">'+p.join('')+'</svg>';
}
export function portrait(seat:number,mood:Mood='idle'):string{return '<span class="pixel-portrait" aria-hidden="true">'+sprite(seat,mood)+'</span>';}
export function symbol(kind:'C'|'D'|'none'|'coin'|'scroll'):string{
 const shapes={C:'<path fill="#e7c98b" d="M1 6h4V4h3v2h2V4h3v2h2v5h-3v2H5v-2H1z"/><path fill="#6e8c54" d="M0 5h4v7H0zM12 5h4v7h-4z"/>',D:'<path fill="#d99b59" d="M3 2h3v3h3v3h3v3h3v3h-4v-3H8V8H5V5H3z"/><path fill="#e8d4a5" d="M1 1h3v3H1z"/><path fill="#9c4a35" d="M9 12h3v3H9z"/>',none:'<path fill="#d7c6a2" d="M2 3h12v9H8l-4 3v-3H2z"/><path fill="#554534" d="M4 7h2v2H4zM7 7h2v2H7zM10 7h2v2h-2z"/>',coin:'<path fill="#a77532" d="M4 1h8v2h3v10h-3v2H4v-2H1V3h3z"/><path fill="#edc46c" d="M4 3h8v10H4z"/><path fill="#8d6533" d="M6 6h4v4H6z"/>',scroll:'<path fill="#d9c18e" d="M2 2h12v3h-2v10H3V5H2z"/><path fill="#785c3b" d="M5 6h5v1H5zM5 9h5v1H5zM5 12h4v1H5z"/>'};
 return '<svg class="pixel-icon" aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges">'+shapes[kind]+'</svg>';
}
