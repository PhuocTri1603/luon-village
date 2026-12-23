export type Choice={id:string;label:string};
export type Round=Readonly<{player:string;opponent:string;points:readonly [number,number]}>;
export type Rules={title:string;opponent:string;rounds:number;choices:readonly Choice[];plan:(history:readonly Round[])=>string;resolve:(player:string,opponent:string)=>readonly [number,number];outcome:(history:readonly Round[])=>string};
export class Encounter{
 private records:Round[]=[];private pending:string;private phase:'choose'|'reveal'|'finished'='choose';
 constructor(private readonly rules:Rules){if(!Number.isInteger(rules.rounds)||rules.rounds<1||!rules.choices.length)throw Error('Invalid rules');this.pending=this.plan();}
 private plan(){const action=this.rules.plan(this.history());if(!this.rules.choices.some(c=>c.id===action))throw Error('Invalid opponent action');return action;}
 private history():readonly Round[]{return this.records.map(r=>({...r,points:[...r.points] as [number,number]}));}
 view(){const history=this.history();return {title:this.rules.title,opponent:this.rules.opponent,round:Math.min(this.records.length+(this.phase==='choose'?1:0),this.rules.rounds),rounds:this.rules.rounds,phase:this.phase,choices:this.rules.choices.map(c=>({...c})),history,scores:history.reduce<[number,number]>((s,r)=>[s[0]+r.points[0],s[1]+r.points[1]],[0,0]),outcome:this.phase==='finished'?this.rules.outcome(history):null};}
 submit(action:string){if(this.phase!=='choose'||!this.rules.choices.some(c=>c.id===action))throw Error('Invalid action or phase');const points=this.rules.resolve(action,this.pending);if(points.some(p=>!Number.isFinite(p)))throw Error('Invalid payoff');this.records.push({player:action,opponent:this.pending,points:[...points]});this.phase='reveal';}
 next(){if(this.phase!=='reveal')throw Error('Reveal required');if(this.records.length===this.rules.rounds){this.phase='finished';return;}this.pending=this.plan();this.phase='choose';}
}
export const practice:Rules={title:'Bài tập phối hợp',opponent:'Thầy Ếch',rounds:3,choices:[{id:'A',label:'Cùng kéo xe'},{id:'B',label:'Đi đường riêng'}],plan:h=>h.at(-1)?.player??'A',resolve:(a,b)=>a==='A'&&b==='A'?[4,4]:a==='B'&&b==='B'?[2,2]:a==='A'?[0,2]:[2,0],outcome:h=>h.reduce((s,r)=>s+r.points[0],0)>=9?'Hoàn thành thử thách':'Thử lại để phối hợp tốt hơn'};
