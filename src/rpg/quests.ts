import {TILE,type Point} from './world';
export type NpcId='rabbit'|'frog'|'host';
export const npcs=[{id:'rabbit',name:'Cô Thỏ',seat:1,x:7*TILE+16,y:17*TILE+16},{id:'frog',name:'Thầy Ếch',seat:2,x:33*TILE+16,y:17*TILE+16},{id:'host',name:'Bá Hộ Lộc',seat:6,x:20*TILE+16,y:12*TILE+16}] as const;
export type Quest={rabbit:boolean;frog:boolean;invited:boolean};
export const initialQuest=():Quest=>({rabbit:false,frog:false,invited:false});
export function nearby(p:Point){return npcs.filter(n=>Math.hypot(n.x-p.x,n.y-p.y)<=60).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];}
export function objective(q:Quest){return q.invited?'Đã nhận thiệp mời — chờ chương mở đầu.':!q.rabbit&&!q.frog?'Hỏi Cô Thỏ và Thầy Ếch về bữa tiệc.':!q.rabbit?'Tìm Cô Thỏ tại tiệm vải.':!q.frog?'Tìm Thầy Ếch ở phía đông.':'Gặp Bá Hộ Lộc trước nhà lớn.';}
export function conversation(q:Quest,id:NpcId):{line:string;choice:string;next:Quest}{
 if(id==='rabbit')return {line:'Đêm nay Bá Hộ mở tiệc. Người giữ lời chưa chắc giàu nhất, nhưng dân làng nhớ rất lâu.',choice:'Cảm ơn cô, tôi sẽ ghi nhớ.',next:{...q,rabbit:true}};
 if(id==='frog')return {line:'Mỗi quyết định của con còn phụ thuộc vào người đối diện. Hãy xem kỹ lợi ích của cả hai bên.',choice:'Con hiểu rồi, thưa thầy.',next:{...q,frog:true}};
 if(q.invited)return {line:'Thiệp đã trao. Hẹn gặp tại mâm cỗ!',choice:'Xin cáo từ.',next:q};
 if(!q.rabbit||!q.frog)return {line:'Trước khi dự tiệc, hãy hỏi Cô Thỏ và Thầy Ếch về chuyện làm ăn trong làng.',choice:'Tôi sẽ quay lại.',next:q};
 return {line:'Khá lắm, Mèo Mun! Đây là thiệp mời. Mười lượt làm ăn sẽ quyết định ai xứng đáng thừa hưởng cơ nghiệp.',choice:'Nhận thiệp mời.',next:{...q,invited:true}};
}
