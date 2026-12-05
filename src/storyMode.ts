import type { Turn } from './economy';
export const endings=[
 {id:'honor',title:'Người giữ chữ tín',line:'Dân làng nhớ đến Mèo Mun như người nói được, làm được.'},
 {id:'trickster',title:'Lươn vương',line:'Chuyện Mèo Mun lật kèo trở thành giai thoại khắp Đông Phúc.'},
 {id:'merchant',title:'Thương nhân sòng phẳng',line:'Mèo Mun biết mặc cả mà không cần nuốt lời.'},
 {id:'wanderer',title:'Kẻ đi tìm vận may',line:'Đêm tiệc khép lại, nhưng đường làm ăn vẫn còn dài.'}
] as const;
export type EndingId=typeof endings[number]['id'];
export function storyStats(history:readonly Turn[]){
 let kept=0,broken=0,cooperated=0,rounds=0;
 const relations=Array.from({length:5},(_,i)=>({seat:i+1,score:0,meetings:0}));
 for(const t of history){const m=t.matches.find(m=>m.seats.includes(0));if(!m)continue;
 const i=m.seats.indexOf(0),a=m.actions[i],b=m.actions[1-i],p=t.promises[0],r=relations[m.seats[1-i]-1];
 rounds++;if(a==='C')cooperated++;
 if(p==='C'||p==='D'){if(p===a)kept++;else broken++;}
 r.meetings++;r.score+=(a==='C'?1:-1)+(p==='C'||p==='D'?(p===a?1:-1):0)+(a==='C'&&b==='C'?1:0);
 }
 return {kept,broken,cooperated,rounds,relations,reputation:kept-broken};
}
export function chooseEnding(history:readonly Turn[]):typeof endings[number]{
 const s=storyStats(history);
 return endings[s.broken>=4?1:s.cooperated>=7&&s.kept>=5&&s.broken<=1?0:s.kept>=5&&s.broken<=1?2:3];
}
export function relationLabel(score:number,meetings:number):string{return !meetings?'Chưa gặp':score>=3?'Thân thiện':score<0?'Dè chừng':'Xã giao';}
export function chapter(round:number):string{return round<=1?'Lá thư mời':round<=5?'Mâm cỗ thử lòng':round<=9?'Nợ cũ gặp lại':'Tiếng gà gáy sáng';}
export function loadCollection():EndingId[]{try{const raw:unknown=JSON.parse(localStorage.getItem('luon-endings-v1')??'[]');return Array.isArray(raw)?endings.filter(e=>raw.includes(e.id)).map(e=>e.id):[];}catch{return [];}}
export function saveCollection(id:EndingId):EndingId[]{const ids=[...new Set([...loadCollection(),id])];try{localStorage.setItem('luon-endings-v1',JSON.stringify(ids));}catch{}return ids;}
