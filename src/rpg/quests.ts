import {TILE,type Point} from './world';
export type NpcId='rabbit'|'frog'|'host';
export const npcs=[{id:'rabbit',name:'Bà chủ tiệm vải',seat:1,x:7*TILE+16,y:17*TILE+16},{id:'frog',name:'Thầy đồ',seat:2,x:33*TILE+16,y:17*TILE+16},{id:'host',name:'Trưởng làng',seat:6,x:20*TILE+16,y:12*TILE+16}] as const;
export type Quest={rabbit:boolean;frog:boolean;invited:boolean};
export const initialQuest=():Quest=>({rabbit:false,frog:false,invited:false});
export function nearby(p:Point){return npcs.filter(n=>Math.hypot(n.x-p.x,n.y-p.y)<=60).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];}
export function objective(q:Quest){return q.invited?'Đã tìm được đường đến Rừng Hòa Âm — hết phần mở đầu.':!q.rabbit&&!q.frog?'Hỏi bà chủ tiệm vải và thầy đồ về Nguyệt.':!q.rabbit?'Tìm Bà chủ tiệm vải tại tiệm vải.':!q.frog?'Tìm Thầy đồ ở phía đông.':'Gặp Trưởng làng trước nhà lớn.';}
export function conversation(q:Quest,id:NpcId):{line:string;choice:string;next:Quest}{
 if(id==='rabbit')return {line:'Nguyệt đã mang thuốc cho dân làng đến tận tối qua. Ta thấy nàng đi về phía cây đa, tay cầm một mảnh vảy sáng.',choice:'Cảm ơn cô, tôi sẽ ghi nhớ.',next:{...q,rabbit:true}};
 if(id==='frog')return {line:'Vảy ấy thuộc Long tộc. Đường đến Long Cung qua Rừng Hòa Âm, nơi Tù Ngưu trấn giữ.',choice:'Con hiểu rồi, thưa thầy.',next:{...q,frog:true}};
 if(q.invited)return {line:'Hãy nhớ lời Nguyệt. Tìm nàng, nhưng đừng vội phán xét Long tộc.',choice:'Xin cáo từ.',next:q};
 if(!q.rabbit||!q.frog)return {line:'Hãy hỏi bà chủ tiệm vải và thầy đồ trước. Ta cần biết con đã hiểu những dấu vết nào.',choice:'Tôi sẽ quay lại.',next:q};
 return {line:'Minh, Nguyệt đã tự nguyện ra đi. Ta không biết nàng đã hứa điều gì với Long tộc. Hãy theo đường rừng phía bắc để tìm Tù Ngưu.',choice:'Lên đường tìm Nguyệt.',next:{...q,invited:true}};
}
