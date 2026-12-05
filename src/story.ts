import type { Action, PromiseAction, Turn } from './economy';
export const intro=[
 {seat:0,title:'Lá thư mời',line:'Ta là Mèo Mun. Túi chẳng có một đồng, nhưng đêm nay có lẽ vận may sẽ đổi.'},
 {seat:6,title:'Mâm cỗ thử lòng',line:'Mười lượt làm ăn. Ai nhiều tiền nhất khi gà gáy sẽ được thừa hưởng cơ nghiệp!'},
 {seat:3,title:'Lời chào bên mâm cỗ',line:'Mời ngồi! Ở làng này, lời hứa thì miễn phí, còn lòng tin mới đáng tiền.'}
] as const;
const voices=[
 ['Tay trắng cũng phải có ngày đổi đời!','Làm ăn sòng phẳng nhé!','Ta nhớ món nợ này!','Chuyện làm ăn thôi mà!','Hai ta đều tinh ranh!'],
 ['Vải đẹp phải bền, lời hứa cũng vậy.','Lần trước làm ăn đẹp lòng lắm.','Lần trước anh làm tôi mất lòng tin.','Chuyện cũ xin bỏ qua, nhé?','Hai bên đều phải dè chừng.'],
 ['Một lời hứa chưa phải một phép chứng minh.','Lần trước hai ta cùng có lợi.','Ta đã ghi nhớ sai số lần trước.','Tính toán đôi khi khó tránh mất lòng.','Lần trước cả hai đều phòng thủ.'],
 ['Anh em cứ bắt tay, chuyện tiền tính sau.','Mối làm ăn cũ đây rồi!','Ồ, lần trước anh nhanh tay hơn ta!','Lần trước chỉ là chút hiểu lầm thôi!','Gặp đúng người cùng nghề rồi!'],
 ['Tình nghĩa không trả nổi tiền thuê kho.','Lần trước sổ sách đều đẹp.','Món lỗ lần trước ta chưa quên.','Thương trường mà, đừng để bụng.','Lần trước chẳng ai chịu nhường ai.'],
 ['Một lần thất tín, ta ghi vào sổ.','Sổ ghi rõ: lần trước giữ tín.','Món thất tín lần trước còn nguyên trong sổ.','Ta cũng có món nợ lời hứa với ngươi.','Sổ ghi: cả hai đều lật kèo.']
];
export function dialogue(seat:number,history:readonly Turn[],round:number,promise:PromiseAction|null):string{
 const v=voices[seat];let line=v[0];
 const previous=[...history].reverse().find(t=>t.round<round&&t.matches.some(m=>m.seats.includes(0)&&m.seats.includes(seat)));
 const m=previous?.matches.find(m=>m.seats.includes(0)&&m.seats.includes(seat));
 if(m){const a=m.actions[m.seats.indexOf(seat)],b=m.actions[m.seats.indexOf(0)];line=v[a==='C'?(b==='C'?1:2):(b==='C'?3:4)];}
 if(promise!==null)line+=' '+(promise==='C'?'Ta nghe lời hứa rồi.':promise==='D'?'Thẳng thắn đấy!':'Không hứa cũng là một lựa chọn.');
 return line;
}
export function hostReaction(a:Action,b:Action):string{
 return a===b?(a==='C'?'Hai bên cùng giữ tín, mâm cỗ thêm vui!':'Hai tay cáo già gặp nhau rồi!'):a==='D'?'Mèo Mun nhanh tay thật! Nhưng chuyện này làng sẽ nhớ.':'Một bài học đắt giá! Chữ tín không nằm trên đầu môi.';
}
