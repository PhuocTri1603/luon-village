type Cue='click'|'reveal'|'win'|'lose';
class VillageAudio {
 private ctx?:AudioContext;private master?:GainNode;private timer?:number;private beat=0;
 enabled=false;volume=.35;
 constructor(){try{const s=JSON.parse(localStorage.getItem('luon-audio-v1')??'{}');this.enabled=s.enabled===true;if(typeof s.volume==='number'&&Number.isFinite(s.volume))this.volume=Math.max(0,Math.min(1,s.volume));}catch{}}
 private persist(){try{localStorage.setItem('luon-audio-v1',JSON.stringify({enabled:this.enabled,volume:this.volume}));}catch{}}
 async unlock(){if(!this.enabled)return;try{if(!this.ctx){this.ctx=new AudioContext();this.master=this.ctx.createGain();this.master.gain.value=this.volume;this.master.connect(this.ctx.destination);}await this.ctx.resume();if(this.enabled&&!document.hidden&&this.timer===undefined){this.music();this.timer=window.setInterval(()=>this.music(),440);}}catch{}}
 setEnabled(v:boolean){this.enabled=v;this.persist();if(v)void this.unlock();else this.pause();}
 setVolume(v:number){this.volume=Math.max(0,Math.min(1,v));if(this.master&&this.ctx)this.master.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.03);this.persist();}
 pause(){if(this.timer!==undefined){clearInterval(this.timer);this.timer=undefined;}if(this.ctx)void this.ctx.suspend().catch(()=>{});}
 private tone(hz:number,offset:number,duration:number,level:number,type:OscillatorType='triangle'){const c=this.ctx;if(!this.enabled||!c||!this.master||c.state!=='running')return;const t=c.currentTime+offset,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+duration+.02);o.onended=()=>{o.disconnect();g.disconnect();};}
 private music(){const melody=[261.63,329.63,392,440,392,329.63,293.66,261.63,0,293.66,329.63,392,329.63,293.66,261.63,0];const n=melody[this.beat%melody.length];if(n)this.tone(n,0,.38,.075);if(this.beat%4===0)this.tone(130.81,0,.65,.035,'sine');this.beat++;}
 cue(kind:Cue){if(kind==='click')this.tone(440,0,.07,.12);else if(kind==='reveal'){this.tone(180,0,.12,.18);[660,880,1100].forEach((n,i)=>this.tone(n,.18+i*.09,.16,.14));}else{(kind==='win'?[392,523.25,659.25,783.99]:[392,329.63,261.63]).forEach((n,i)=>this.tone(n,i*.17,.32,.15));}}
}
export const audio=new VillageAudio();
export function initAudio(){const toggle=document.getElementById('audio-toggle') as HTMLButtonElement,volume=document.getElementById('audio-volume') as HTMLInputElement;const sync=()=>{toggle.textContent=audio.enabled?'Âm thanh: Bật':'Âm thanh: Tắt';toggle.setAttribute('aria-pressed',String(audio.enabled));};volume.value=String(Math.round(audio.volume*100));sync();toggle.addEventListener('click',()=>{audio.setEnabled(!audio.enabled);sync();});volume.addEventListener('input',()=>audio.setVolume(Number(volume.value)/100));document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else void audio.unlock();});}
