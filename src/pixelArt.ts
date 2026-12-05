export type Mood='idle'|'walk'|'happy'|'angry'|'surprised';
export const GRID=96;
const palettes=[
 ['#252c39','#465064','#798496','#b9a16a','#803d39','#b75c48'],
 ['#9d7f87','#e4cfc4','#fff0db','#c18b95','#85465c','#d88a9d'],
 ['#304a36','#70984a','#b9cf73','#e1d79a','#304c69','#587d91'],
 ['#843b2d','#d77838','#f5ac59','#ffe0ad','#673b66','#a46a91'],
 ['#56382c','#a46a3c','#d8a36b','#f4c786','#813b2c','#c56a36'],
 ['#73717b','#d9d2c5','#fff1da','#c1a78e','#283b51','#52657b'],
 ['#843d28','#c67a3c','#efb16a','#f9db9c','#8e302d','#d35b3e']
];
export type Pixel={x:number;y:number;w:number;h:number;color:string};
export function pixels(seat:number,mood:Mood='idle',frame=0):Pixel[]{
 const [dark,mid,light,cream,coat,trim]=palettes[seat];const ink='#20232a',gold='#e7bc70';const p:Pixel[]=[];
 const r=(x:number,y:number,w:number,h:number,color:string)=>p.push({x,y,w,h,color});
 const oval=(x:number,y:number,w:number,h:number,color:string)=>{for(let j=0;j<h;j++){const t=(j+.5-h/2)/(h/2);const a=Math.floor(w/2*Math.sqrt(1-t*t));r(x+Math.floor(w/2)-a,y+j,Math.max(1,2*a),1,color);}};
 const bob=mood==='walk'?frame%2:0;
 oval(8,58,48,5,'#29382f');
 r(15,51,13,8-bob,ink);r(36,51,13,7+bob,ink);r(16,52,11,4,dark);r(37,52,11,4,dark);
 oval(7,31,50,27,ink);oval(9,32,46,24,coat);oval(11,33,39,17,trim);
 r(14,43,5,11,coat);r(45,42,5,12,coat);r(27,38,3,17,gold);r(30,39,3,16,dark);r(34,45,3,2,gold);r(34,51,3,2,gold);
 // Individual ears, then shaded head.
 if(seat===0||seat===3){for(let j=0;j<13;j++){r(9,3+j,4+j,1,ink);r(51-j,3+j,4+j,1,ink);if(j>3){r(11,3+j,Math.max(1,j-2),1,mid);r(53-j,3+j,Math.max(1,j-2),1,mid);}}}
 else if(seat===1){oval(12,0,13,24,ink);oval(38,0,13,24,ink);oval(14,1,9,21,light);oval(40,1,9,21,light);oval(17,4,4,15,'#c9808c');oval(43,4,4,15,'#c9808c');}
 else{oval(6,7,17,17,ink);oval(41,7,17,17,ink);oval(9,9,11,11,mid);oval(44,9,11,11,mid);}
 oval(7,12,50,31,ink);oval(9,13,46,29,dark);oval(10,13,43,25,mid);oval(13,14,32,13,light);
 if(seat===3||seat===4||seat===6){oval(17,29,30,12,cream);oval(12,25,16,11,cream);oval(36,25,16,11,cream);}
 if(seat===5){oval(12,22,18,14,ink);oval(34,22,18,14,ink);}
 if(seat===2){oval(9,10,22,21,dark);oval(33,10,22,21,dark);oval(12,12,16,16,light);oval(36,12,16,16,light);r(29,20,6,2,ink);}
 const eyeY=seat===2?19:25;
 for(const x of [18,39]){
  if(mood==='happy'||(mood==='idle'&&frame===7)){r(x,eyeY+2,8,2,ink);r(x+1,eyeY,6,2,ink);}
  else{r(x,eyeY,8,mood==='surprised'?9:6,ink);r(x+1,eyeY+1,6,mood==='surprised'?7:4,seat===0?gold:'#f5e6c8');r(x+3,eyeY+1,3,mood==='surprised'?6:4,ink);r(x+3,eyeY+1,1,1,'#ffffff');}
 }
 if(mood==='angry'||seat===5){r(16,eyeY-3,6,2,ink);r(22,eyeY-1,5,2,ink);r(38,eyeY-1,5,2,ink);r(43,eyeY-3,6,2,ink);}
 else if(seat===0||seat===3){r(16,eyeY-2,10,2,dark);r(39,eyeY-3,9,2,dark);}
 r(29,32,6,3,ink);r(31,35,2,2,ink);
 if(mood==='surprised'){oval(27,36,10,7,ink);r(30,39,4,2,'#c77b73');}
 else if(mood==='happy'){r(23,36,18,2,ink);r(26,38,12,3,ink);r(27,37,10,1,'#fff0da');}
 else if(mood==='angry'){r(25,38,14,2,ink);r(28,36,8,2,ink);}
 else{r(25,37,12,2,ink);r(37,35,4,2,ink);}
 if(seat===0||seat===3){for(const x of [12,45]){r(x,32,7,1,light);r(x,35,6,1,light);}}
 if(seat===1){oval(10,31,8,4,'#d99b9e');oval(46,31,8,4,'#d99b9e');oval(10,10,9,8,'#ad526d');r(13,12,3,3,gold);}
 if([2,4,5,6].includes(seat)){r(15,6,34,6,ink);r(20,1,24,7,dark);r(21,2,22,2,mid);r(16,9,32,2,gold);}
 if(seat===6){for(let i=0;i<3;i++){r(12,19+i*4,5,2,dark);r(47,19+i*4,5,2,dark);}r(28,14,8,3,dark);}
 // Props: fan, book, cup, ledger and scarf.
 if(seat===1||seat===3){for(let j=0;j<12;j++)r(37+Math.floor(j/2),43+j,19-j,1,j%3===0?gold:seat===1?'#edc4ae':'#b783ad');r(43,53,2,5,dark);}
 if(seat===2||seat===5){r(34,43,22,14,ink);r(35,44,10,11,'#b58b57');r(46,44,9,11,'#e0c18a');for(let j=0;j<3;j++)r(47,46+j*3,6,1,'#96764e');}
 if(seat===4){r(45,42,10,10,ink);r(46,43,8,7,'#e4d3aa');r(47,44,6,2,'#9a6742');}
 if(seat===0){r(17,40,29,4,'#a3483c');r(35,44,5,8,'#803d39');}
 if(mood==='happy'||mood==='angry'){const lift=[0,2,4,5,4,2,0,0][frame%8];oval(8,43-lift,9,11,ink);oval(9,44-lift,7,8,mid);}
 return p.map(({x,y,w,h,color})=>({x:Math.round(x*1.5),y:Math.round(y*1.5),w:Math.round((x+w)*1.5)-Math.round(x*1.5),h:Math.round((y+h)*1.5)-Math.round(y*1.5),color}));
}
export function sprite(seat:number,mood:Mood='idle',frame=0):string{
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" shape-rendering="crispEdges">'+pixels(seat,mood,frame).map(({x,y,w,h,color})=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'"/>').join('')+'</svg>';
}
export function portrait(seat:number,mood:Mood='idle'):string{return '<span class="pixel-portrait" aria-hidden="true">'+sprite(seat,mood)+'</span>';}
export function symbol(kind:'C'|'D'|'none'|'coin'|'scroll'):string{
 const shapes={C:'<path fill="#e7c98b" d="M1 6h4V4h3v2h2V4h3v2h2v5h-3v2H5v-2H1z"/><path fill="#6e8c54" d="M0 5h4v7H0zM12 5h4v7h-4z"/>',D:'<path fill="#d99b59" d="M3 2h3v3h3v3h3v3h3v3h-4v-3H8V8H5V5H3z"/><path fill="#e8d4a5" d="M1 1h3v3H1z"/><path fill="#9c4a35" d="M9 12h3v3H9z"/>',none:'<path fill="#d7c6a2" d="M2 3h12v9H8l-4 3v-3H2z"/><path fill="#554534" d="M4 7h2v2H4zM7 7h2v2H7zM10 7h2v2h-2z"/>',coin:'<path fill="#a77532" d="M4 1h8v2h3v10h-3v2H4v-2H1V3h3z"/><path fill="#edc46c" d="M4 3h8v10H4z"/><path fill="#8d6533" d="M6 6h4v4H6z"/>',scroll:'<path fill="#d9c18e" d="M2 2h12v3h-2v10H3V5H2z"/><path fill="#785c3b" d="M5 6h5v1H5zM5 9h5v1H5zM5 12h4v1H5z"/>'};
 return '<svg class="pixel-icon" aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges">'+shapes[kind]+'</svg>';
}
