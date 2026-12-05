import Phaser from 'phaser';
import { Party, characters } from './party';
import { type Action, type PromiseAction } from './economy';
import { VillageScene } from './villageScene';
import { portrait, symbol } from './pixelArt';
import { villageMap } from './villageMap';
import { intro, dialogue, hostReaction } from './story';
import { storyStats, chooseEnding, relationLabel, chapter, endings, loadCollection, saveCollection } from './storyMode';
import { audio, initAudio } from './audio';
import './style.css';

const el=(id:string):HTMLElement=>{
  const result=document.getElementById(id);
  if(!result)throw new Error('Missing UI element: '+id);
  return result;
};
const LABEL: Record<Action,string>={C:'GIỮ CHỮ TÍN',D:'LẬT KÈO'};
const compact=(action:Action)=>symbol(action);
const pair=(a:number,b:number):string=>'<strong>'+a+'</strong><span class="slash"> / </span>'+b;
let party:Party|null=null;
let scene:VillageScene|null=null;
let phaser:Phaser.Game|null=null;
let introIndex=0;
function renderIntro():void{const beat=intro[introIndex];el('intro-beat').innerHTML=portrait(beat.seat)+'<div><b>'+beat.title+'</b><p>“'+beat.line+'”</p><small>'+(introIndex+1)+' / '+intro.length+'</small></div>';el('intro-next').hidden=introIndex===intro.length-1;}


function show(id:'story'|'play'|'ending'):void{
  for(const p of ['story','play','ending'])el(p).hidden=p!==id;
}
function begin():void{
  const selector=el('h-select') as HTMLSelectElement;
  party=new Party(Number(selector.value));
  show('play');
  if(!phaser){
    scene=new VillageScene();
    phaser=new Phaser.Game({
      type:Phaser.AUTO,backgroundColor:'#172536',
      width:960,height:540,parent:'game-canvas',
      pixelArt:true,antialias:false,
      scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:960,height:540},
      scene:[scene]
    });
  }
  render();
}
function collection(ids=loadCollection()):void{
 el('ending-collection').innerHTML='<b>SỔ KẾT CỤC · '+ids.length+'/'+endings.length+'</b><div class="collection-grid">'+endings.map(e=>'<span>'+ (ids.includes(e.id)?'✓ '+e.title:'? Chưa khám phá')+'</span>').join('')+'</div>';
}
function render():void{
  const p=party;if(!p)return;
  const round=p.round;
  const enemy=p.opponent;
  const npc=characters[enemy];
  const stats=storyStats(p.history);
  el('story-status').innerHTML='<b>'+chapter(round)+'</b><p>Danh tiếng: '+stats.reputation+' · Giữ lời: '+stats.kept+' · Thất hứa: '+stats.broken+'</p><div class="relation-grid">'+stats.relations.map(r=>'<span>'+characters[r.seat].name+': '+relationLabel(r.score,r.meetings)+'</span>').join('')+'</div>';
  el('round-tag').textContent='CANH '+(round<=5?'ĐẦU':'SAU')+' · LƯỢT '+Math.min(round,10)+'/10';
  el('time-tag').textContent='THỜI VẬN H = '+p.h;
  if(scene){scene.setOpponent(enemy);if(!p.outcome)scene.clearReactions();}
  el('scores').innerHTML=p.standings().map(r=>'<div class="score '+(r.seat===0?'self':'')+'"><span class="rank">'+r.rank+'</span><span>'+r.name+'</span><strong>'+r.score+' đ</strong></div>').join('');
  el('scene-meta').innerHTML='<div class="eyebrow">ĐỐI THỦ LƯỢT '+Math.min(round,10)+'</div>'+
    '<div class="npc-heading">'+portrait(enemy)+'<div><h2>'+npc.name+'</h2><div class="role">'+npc.role+'</div></div></div>';
  const m=p.payoffMatrix;
  el('matrix-ui').innerHTML='<div class="matrix-title">'+symbol('scroll')+' BẢNG LỢI TỨC — H = '+p.h+'</div>'+
    '<div class="matrix-hint">Mỗi ô: <b>BẠN / ĐỐI THỦ</b> · tính bằng đồng</div>'+
    '<table class="payoff"><thead><tr><th>Bạn ↓ / Họ →</th><th>GIỮ TÍN</th><th>LẬT KÈO</th></tr></thead><tbody>'+
    '<tr><th class="trust-head">GIỮ TÍN</th><td>'+pair(...m.CC)+'</td><td>'+pair(...m.CD)+'</td></tr>'+
    '<tr><th class="betray-head">LẬT KÈO</th><td>'+pair(...m.DC)+'</td><td>'+pair(...m.DD)+'</td></tr>'+
    '</tbody></table><div class="matrix-tip">Ma trận cố định cả trận. Lời hứa không ràng buộc lá bài.</div>';
  const result=p.outcome;
  if(!result){
    el('negotiation').innerHTML='<div class="dialogue"><span class="speaker">'+npc.name+':</span><p>“'+dialogue(enemy,p.history,round,p.promised)+'”</p></div>'+
      '<div class="promise-banner"><span>HỌ HỨA</span><b>'+ (p.botPromise==='C'?symbol('C')+' Giữ chữ tín':symbol('D')+' Lật kèo')+'</b></div>';
    if(p.promised===null){
      el('controls').innerHTML='<div class="step-heading">I · NÓI MỘT LỜI TRƯỚC KHI CHỌN</div>'+
        '<div class="button-stack"><button data-do="promiseC" class="green">'+symbol('C')+' Tôi sẽ giữ chữ tín</button>'+
        '<button data-do="promiseD" class="red">'+symbol('D')+' Tôi sẽ lật kèo</button>'+
        '<button data-do="promiseNone" class="neutral">'+symbol('none')+' Không hứa trước</button></div>';
    }else{
      el('controls').innerHTML='<div class="step-heading">II · CHỌN LÁ BÀI BÍ MẬT</div>'+
        '<p class="small">Lời bạn đã nói: '+(p.promised==='none'?'Không hứa':LABEL[p.promised])+'</p>'+
        '<div class="action-grid"><button data-do="playC" class="action green"><b>'+symbol('C')+'</b>GIỮ CHỮ TÍN</button>'+
        '<button data-do="playD" class="action red"><b>'+symbol('D')+'</b>LẬT KÈO</button></div>'+
        '<p class="small">Hành động đối thủ chỉ được lật mở khi tất cả đã chốt.</p>';
    }
    el('reveal').innerHTML='';
  }else{
    const own=result.matches.find(m=>m.seats.includes(0))!;
    const i=own.seats.indexOf(0);
    const ownAction=own.actions[i],theirs=own.actions[1-i];
    const myPoints=own.points[i],enemyPoints=own.points[1-i];
    const kept=p.promised!=='none'&&p.promised===ownAction;
    const theyKept=p.botPromise===theirs;
    scene?.revealTurn(result);
    el('negotiation').innerHTML='<div class="dialogue"><span class="speaker">BÁ HỘ LỘC:</span><p>“'+hostReaction(ownAction,theirs)+'”</p></div>';
    el('controls').innerHTML='';
    el('reveal').innerHTML='<div class="step-heading">✦ KẾT QUẢ LƯỢT '+result.round+'</div>'+
      '<div class="reveal-grid reveal-animated"><div class="'+(ownAction==='C'?'card-trust':'card-betray')+'"><small>BẠN</small><b>'+compact(ownAction)+' '+LABEL[ownAction]+'</b><strong>+'+myPoints+' đồng</strong>'+
      '<span>'+(p.promised==='none'?'Không hứa':kept?'Giữ lời':'Thất hứa')+'</span></div>'+
      '<div class="'+(theirs==='C'?'card-trust':'card-betray')+'"><small>'+npc.name.toUpperCase()+'</small><b>'+compact(theirs)+' '+LABEL[theirs]+'</b><strong>+'+enemyPoints+' đồng</strong>'+
      '<span>'+(theyKept?'Giữ lời':'Thất hứa')+'</span></div></div>'+
      '<button class="gold-button" data-do="'+(p.finished?'ending':'next')+'">'+(p.finished?'XEM KẾT CUỘC →':'SANG LƯỢT TIẾP →')+'</button>';
  }
  const records=p.history.slice(-5).reverse();
  el('history-list').innerHTML=records.length?records.map(t=>{
    const m=t.matches.find(m=>m.seats.includes(0))!;
    const i=m.seats.indexOf(0),opp=m.seats[1-i],a=m.actions[i],b=m.actions[1-i];
    return '<div class="history-item"><b>VÒNG '+t.round+'</b><span>'+characters[opp].name+'</span><span>'+compact(a)+' / '+compact(b)+'</span><strong>+'+m.points[i]+' đ</strong></div>';
  }).join(''):'Chưa có chuyện gì để bàn.';
}
function ending():void{
  const p=party;if(!p||!p.finished)return;
  const standings=p.standings();
  const mine=standings.find(r=>r.seat===0)!;
  const winners=standings.filter(r=>r.rank===1);
  audio.cue(mine.rank===1?'win':'lose');
  el('ending-title').textContent=winners.length>1?'ĐỒNG HẠNG NHẤT':mine.rank===1?'NGƯỜI THỪA KẾ':'MÂM TIỆC HẠ MÀN';
  el('celebration').innerHTML='<div class="festival-sparks" aria-hidden="true">'+Array.from({length:24},(_,i)=>'<i style="--x:'+((i*37)%100)+'%;--d:'+(i%8)*.13+'s;--c:'+(['#eac46e','#b75b42','#8eb26a'][i%3])+'"></i>').join('')+'</div><div class="winner-caption">✦ '+(winners.length>1?'CÁC VỊ ĐỒNG HẠNG NHẤT':'VINH DANH NGƯỜI THẮNG')+' ✦</div><div class="winner-cast">'+winners.map(w=>'<div>'+portrait(w.seat,'happy')+'<b>'+w.name+'</b><span>'+w.score+' đồng</span></div>').join('')+'</div>';
  el('ending-voice').textContent=winners.length>1?'“Các ngươi ngang tài ngang sức!” — Bá Hộ Lộc':mine.rank===1?
    '“Được! Ngươi mới chính là người biết xoay chuyển thời cuộc!” — Bá Hộ Lộc':
    '“Có thắng, có thua. Còn chữ tín hay không, tự các ngươi biết.” — Bá Hộ Lộc';
  el('final-board').innerHTML=standings.map(r=>'<div class="final-row '+(r.seat===0?'self':'')+'"><b>HẠNG '+r.rank+'</b><span>'+r.name+'</span><strong>'+r.score+' đồng</strong></div>').join('');
  const epilogue=chooseEnding(p.history),stats=storyStats(p.history);
  const ids=saveCollection(epilogue.id);
  el('story-ending').innerHTML='<div class="eyebrow">KẾT CỤC CỦA MÈO MUN</div><h2>'+epilogue.title+'</h2><p>'+epilogue.line+'</p><p>Giữ lời '+stats.kept+' · Thất hứa '+stats.broken+' · Giữ tín '+stats.cooperated+'/10</p><p>Đã khám phá '+ids.length+'/'+endings.length+' kết cục.</p>';
  collection(ids);
  scene?.clearReactions();
  show('ending');
}
document.addEventListener('click',ev=>{
  const button=(ev.target as HTMLElement).closest<HTMLButtonElement>('[data-do]');
  if(!button)return;
  const cmd=button.dataset.do;
  try {
    void audio.unlock();
    if(cmd!=='playC'&&cmd!=='playD'&&cmd!=='ending')audio.cue('click');
    if(cmd==='introNext'){introIndex=Math.min(introIndex+1,intro.length-1);renderIntro();return;}
    if(cmd==='menu'){party=null;introIndex=0;renderIntro();collection();show('story');return;}
    if(cmd==='start'||cmd==='replay'){begin();return;}
    if(!party)return;
    if(cmd==='promiseC'||cmd==='promiseD'||cmd==='promiseNone'){
      const val:PromiseAction=cmd==='promiseC'?'C':cmd==='promiseD'?'D':'none';
      party.setPromise(val);
    }else if(cmd==='playC'||cmd==='playD'){
      party.play(cmd==='playC'?'C':'D');
      audio.cue('reveal');
    }else if(cmd==='next'){
      party.next();
    }else if(cmd==='ending'){ending();return;}
    render();
  }catch(error){
    console.error('Game command rejected:',error);
  }
});
el('village-map').innerHTML=villageMap();
el('host-portrait').innerHTML=portrait(6);
renderIntro();
collection();
show('story');

initAudio();
