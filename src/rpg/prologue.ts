export const opening=[
{speaker:'Người kể chuyện',line:'Đông Phúc, dưới chân Long Sơn. Nguồn nước cạn dần, mùa màng thất bát. Nguyệt vẫn ngày ngày mang thuốc đến những nhà có người bệnh.'},
{speaker:'Nguyệt',line:'Nếu một ngày em phải đi đến một nơi rất xa, chàng có đến tìm em không?'},
{speaker:'Minh',line:'Dù ở đâu, ta cũng sẽ tìm được nàng.'},
{speaker:'Nguyệt',line:'Khi tìm được em, chàng hãy lắng nghe em trước khi quyết định đưa em trở về.'},
{speaker:'Người kể chuyện',line:'Sáng hôm sau, Nguyệt biến mất. Trên bàn còn chiếc trâm bạc, một mảnh vảy rồng và một bức thư.'},
{speaker:'Thư của Nguyệt',line:'Em ra đi không phải vì không còn yêu chàng. Có những món nợ không thể để người khác trả thay. Xin chàng đừng đến Long Cung.'}
] as const;
export const humanGrid=32;
export function humanPixels(frame=0,nguyet=false){
 const p:{x:number;y:number;w:number;h:number;color:string}[]=[];
 const r=(x:number,y:number,w:number,h:number,color:string)=>p.push({x,y,w,h,color});
 const step=frame%2?2:0;
 r(8,2,16,12,'#242936');r(10,6,12,10,'#e4b88d');r(8,4,5,5,'#242936');r(13,3,11,4,'#242936');
 r(12,10,2,2,'#302b2b');r(19,10,2,2,'#302b2b');r(13,14,6,1,'#a66d59');
 if(nguyet){r(7,8,3,13,'#242936');r(22,8,3,13,'#242936');r(20,4,6,1,'#d5dce1');}
 r(9,16,14,11,nguyet?'#b9d9ce':'#354f78');r(7,17,3,8,'#e4b88d');r(23,17,3,8,'#e4b88d');r(10,22,12,2,'#b59a61');
 r(10,27,5,4-step,'#303039');r(17,27,5,2+step,'#303039');return p;
}
export function humanPortrait(nguyet=false){return '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">'+humanPixels(0,nguyet).map(p=>'<rect x="'+p.x+'" y="'+p.y+'" width="'+p.w+'" height="'+p.h+'" fill="'+p.color+'"/>').join('')+'</svg>';}
