/** Approved Trust Garden Sprint 5.1 policies, ported without retuning. */
import { payoff, type Action, type Turn } from './economy';

export type BotName = 'Luna' | 'Pip' | 'Nori' | 'Rex' | 'Kiko';
export type BotPlan = { action: Action; promise: Action };

export function decide(name: BotName, seat: number, opponent: number,
                       history: readonly Turn[], h: number, draw: () => number): BotPlan {
  let c=0, d=0, kept=0, broken=0;
  let last: Action | undefined;
  for (const turn of history) {
    for (const m of turn.matches) {
      const j = m.seats.indexOf(opponent);
      if (j < 0) continue;
      const a = m.actions[j];
      c += Number(a === 'C');
      d += Number(a === 'D');
      const p = turn.promises[String(opponent)];
      if (p === 'C' || p === 'D') {
        kept += Number(p === a);
        broken += Number(p !== a);
      }
      if (m.seats.includes(seat)) last = a;
    }
  }
  const q = (c+1)/(c+d+2);
  const trust = (kept+1)/(kept+broken+2);
  const r = history.length + 1;
  const cc=payoff('C','C',h)[0], cd=payoff('C','D',h)[0];
  const dc=payoff('D','C',h)[0], dd=payoff('D','D',h)[0];
  const gain = q*(dc-cc)+(1-q)*(dd-cd);
  const future = (10-r)/9*Math.max(0,cc-dd);
  let p: number;
  if (name==='Luna') p=Math.max(.05,Math.min(.95,.15+.85*q-(last==='D'?.25:0)));
  else if (name==='Kiko') p=last==='D'||(d>=2&&d>c)?.08:.9;
  else if (name==='Pip') p=gain<future*(.5+trust)*q?.9:.1;
  else if (name==='Rex') p=gain<future*q*.65?.85:.05;
  else {
    p=gain<future*q?.8:.2;
    p=.5+(p-.5)*Math.min(1,(c+d+1)/4);
  }
  const action: Action = draw()<p?'C':'D';
  const bluff: Record<BotName,number> = { Rex:.9, Nori:.65, Pip:.35, Luna:.15, Kiko:.1 };
  const promise: Action = action==='C'||draw()<bluff[name]?'C':'D';
  return { action, promise };
}
