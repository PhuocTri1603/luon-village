import { matrix, type Turn } from './economy';
import { portrait } from './pixelArt';
type State={type:string;code:string;seat:number;h:number;names:(string|null)[];connected:number[];submitted:number[];bots:number[];started:boolean;ready:boolean;human_count:number;round:number;pairs:number[][];scores:number[];history:Turn[];finished:boolean;match_id:number;rematch_votes:number[];chat:{seat:number;text:string}[];negotiation:{mine:string|null;theirs:string|null;locked:boolean}|null};
type Session={code:string;seat:number;token:string};
const esc=(v:unknown)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function initOnline(){
 const root=document.getElementById('online')!;
 const status=document.getElementById('online-status')!;
 const board=document.getElementById('online-board')!;
 const input=(id:string)=>document.getElementById(id) as HTMLInputElement;
 let ws:WebSocket|undefined,session:Session|undefined,s:State|undefined,base='';
 const send=(type:string,extra:object={})=>{if(ws?.readyState===WebSocket.OPEN)ws.send(JSON.stringify({type,round_number:s?.round,match_id:s?.match_id,...extra}));};
 function render(){
 if(!s)return;const v=s,opp=v.pairs.find(p=>p.includes(v.seat))?.find(i=>i!==v.seat);
 const m=matrix(v.h),last=v.history.at(-1);
 board.innerHTML='<h2>PHÒNG '+esc(v.code)+'</h2><p>'+v.connected.length+'/'+v.human_count+' người kết nối · H = '+v.h+'</p><div class="online-seats">'+v.names.map((n,i)=>'<div>'+portrait(i)+'<b>'+esc(n??'Ghế trống')+'</b><small>'+ (v.bots.includes(i)?'Bot':v.connected.includes(i)?'Online':'Offline')+' · '+v.scores[i]+' đ</small></div>').join('')+'</div>'+
 (!v.started?(v.seat===0?'<button data-online="start">BẮT ĐẦU · BOT LẤP GHẾ</button>':'<p>Chờ chủ phòng bắt đầu.</p>'):v.finished?'<h2>HẠ MÀN</h2><p>Thắng: '+v.names.filter((_,i)=>v.scores[i]===Math.max(...v.scores)).map(esc).join(', ')+'</p><button data-online="rematch">TÁI ĐẤU ('+v.rematch_votes.length+'/'+v.human_count+')</button>':'<h3>Lượt '+v.round+'/10 · Đối thủ: '+esc(v.names[opp??0])+'</h3><p>Họ hứa: '+esc(v.negotiation?.theirs??'Chưa hứa')+'</p><p>CC '+m.CC.join('/')+' · CD '+m.CD.join('/')+' · DC '+m.DC.join('/')+' · DD '+m.DD.join('/')+'</p>'+(!v.ready?'Chờ kết nối lại':v.submitted.includes(v.seat)?'Đã chốt, chờ mọi người':!v.negotiation?.locked?'<button data-online="promiseC">Hứa giữ tín</button><button data-online="promiseD">Hứa lật kèo</button><button data-online="promiseNone">Không hứa</button>':'<button data-online="playC">GIỮ CHỮ TÍN</button><button data-online="playD">LẬT KÈO</button>'))+
 (last?'<h3>Kết quả lượt '+last.round+'</h3>'+last.matches.map(m=>'<p>'+m.seats.map((i,j)=>esc(v.names[i])+': '+m.actions[j]+' ('+m.points[j]+' đ)').join(' / ')+'</p>').join(''):'')+
 '<h3>Chuyện trong làng</h3>'+v.chat.map(c=>'<p>'+esc(v.names[c.seat])+': '+esc(c.text)+'</p>').join('');
 }
 function connect(){if(!session)return;ws?.close();const socket=new WebSocket(base.replace(/^http/,'ws')+'/party/ws/'+session.code+'?token='+encodeURIComponent(session.token));ws=socket;socket.onmessage=e=>{if(ws!==socket)return;const msg=JSON.parse(e.data);if(msg.type==='party.state'){s=msg;status.textContent='Đã kết nối';render();}else status.textContent=msg.message??'Lỗi';};socket.onclose=()=>{if(ws===socket)status.textContent='Mất kết nối. Bấm kết nối lại.';};socket.onerror=()=>{status.textContent='Không kết nối được server.';};}
 async function enter(join:boolean){try{base=input('online-api').value.trim().replace(/\/$/,'');if(!/^https?:\/\//.test(base))throw Error('Nhập địa chỉ API');const res=await fetch(base+'/party/rooms'+(join?'/join':''),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:input('online-name').value,code:input('online-code').value,h:Number((document.getElementById('h-select') as HTMLSelectElement).value)})});if(!res.ok)throw Error('Không vào được phòng: '+res.status);session=await res.json();connect();}catch(e){status.textContent=String(e);}}
 root.addEventListener('click',e=>{const cmd=(e.target as HTMLElement).closest<HTMLElement>('[data-online]')?.dataset.online;if(!cmd)return;if(cmd==='create'||cmd==='join'){void enter(cmd==='join');return;}if(cmd==='reconnect'){connect();return;}if(cmd==='leave'){const old=ws;ws=undefined;old?.close();session=undefined;s=undefined;board.innerHTML='';root.hidden=true;document.getElementById('story')!.hidden=false;return;}if(cmd==='start')send('party.start');if(cmd==='rematch')send('party.rematch');if(cmd.startsWith('promise'))send('party.promise',{promise:cmd==='promiseNone'?'none':cmd.slice(-1)});if(cmd.startsWith('play'))send('action.submit',{action:cmd.slice(-1)});if(cmd==='chat'){send('party.chat',{text:input('online-chat').value});input('online-chat').value='';}});
 document.getElementById('open-online')!.addEventListener('click',()=>{document.getElementById('story')!.hidden=true;root.hidden=false;});
}
