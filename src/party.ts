import { decide, type BotName, type BotPlan } from './bots';
import { ROUNDS, SEATS, matrix, opponentOf, resolve, totals, type Action, type PromiseAction, type Turn } from './economy';

export const characters = [
  {name:'Mèo Mun', role:'Khách không mời', old:null, line:'Tay trắng cũng phải có ngày đổi đời!'},
  {name:'Cô Thỏ', role:'Chủ tiệm vải', old:'Luna', line:'Buôn bán phải giữ lấy chữ tín, nghe chưa?'},
  {name:'Thầy Ếch', role:'Thầy đồ', old:'Pip', line:'Cứ tính toán cho thật kỹ, chớ nóng vội.'},
  {name:'Cáo Chín', role:'Thương lái', old:'Nori', line:'Anh em ta cứ bắt tay, có gì tính sau.'},
  {name:'Ông Gấu', role:'Chủ vựa lúa', old:'Rex', line:'Tình nghĩa không trả nổi tiền thuê kho.'},
  {name:'Chú Trúc', role:'Người đòi nợ', old:'Kiko', line:'Một lần thất tín, ta ghi vào sổ.'}
] as const;

export class Party {
  readonly h: number;
  readonly history: Turn[] = [];
  readonly names = characters.map(c => c.name);
  private plans: Record<number, BotPlan> = {};
  private promise: PromiseAction | null = null;
  private lastTurn: Turn | null = null;
  private readonly draw: () => number;

  constructor(h: number, draw: () => number = Math.random) {
    matrix(h); // Validate public fixed payoff environment.
    this.h=h;
    this.draw=draw;
    this.prepare();
  }

  get round(): number { return this.lastTurn ? this.history.length : this.history.length + 1; }
  get finished(): boolean { return this.history.length === ROUNDS; }
  get opponent(): number { return opponentOf(0,Math.min(this.round,ROUNDS)); }
  get promised(): PromiseAction | null { return this.promise; }
  get botPromise(): Action { return this.plans[this.opponent].promise; }
  get scores(): number[] { return totals(this.history); }
  get outcome(): Turn | null { return this.lastTurn; }
  get payoffMatrix(): ReturnType<typeof matrix> { return matrix(this.h); }

  private prepare(): void {
    if (this.finished) return;
    this.lastTurn=null; // Advance display round only after the reveal was acknowledged.
    const plans: Record<number,BotPlan> = {};
    for (let i=1;i<SEATS;i++) {
      const opponent=opponentOf(i,this.round);
      plans[i]=decide(characters[i].old as BotName,i,opponent,this.history,this.h,this.draw);
    }
    // Bot action & promise are committed before the human promise or action.
    this.plans=plans;
    this.promise=null;
    this.lastTurn=null;
  }

  setPromise(p: PromiseAction): void {
    if (this.finished || this.lastTurn || this.promise!==null || !['C','D','none'].includes(p)) {
      throw new Error('Promise already locked or match closed');
    }
    this.promise=p;
  }

  play(action: Action): Turn {
    if (this.finished || this.lastTurn || this.promise===null || (action!=='C' && action!=='D')) {
      throw new Error('Promise must be locked before a valid action');
    }
    const actions: Record<number,Action> = {0:action};
    const promises: Record<string,PromiseAction> = {0:this.promise};
    for (let i=1;i<SEATS;i++) {
      actions[i]=this.plans[i].action;
      promises[i]=this.plans[i].promise;
    }
    const turn: Turn = { round:this.round, matches:resolve(this.round,actions,this.h), promises };
    this.history.push(turn);
    this.lastTurn=turn;
    return turn;
  }

  next(): void {
    if (!this.lastTurn || this.finished) throw new Error('No next round');
    this.prepare();
  }

  standings(): Array<{seat:number;name:string;score:number;rank:number}> {
    const scores=this.scores;
    return scores.map((score,seat)=>({
      seat,name:this.names[seat],score,rank:1+scores.filter(v=>v>score).length
    })).sort((a,b)=>b.score-a.score||a.seat-b.seat);
  }
}
