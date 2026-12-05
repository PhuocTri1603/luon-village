import test from 'node:test';
import assert from 'node:assert/strict';
import { matrix, payoff, pairs, resolve, totals } from '../src/economy';
import { decide } from '../src/bots';
import { Party } from '../src/party';

test('H=3 official payoff matrix', () => {
  assert.deepEqual(matrix(3),{ CC:[21,21], CD:[16,23], DC:[23,16], DD:[17,17] });
});
test('H=4 payoff matrix', () => {
  assert.deepEqual(matrix(4),{ CC:[28,28], CD:[22,34], DC:[34,22], DD:[26,26] });
});
test('every one of fifteen unordered pairs meets exactly twice',()=>{
  const counts=new Map<string,number>();
  for(let r=1;r<=10;r++) {
    const seats=pairs(r).flat();
    assert.equal(new Set(seats).size,6);
    for(const [a,b] of pairs(r)){
      const key=[a,b].sort((x,y)=>x-y).join(':');
      counts.set(key,(counts.get(key)||0)+1);
    }
  }
  assert.equal(counts.size,15);
  assert.ok([...counts.values()].every(x=>x===2));
});
test('resolve has two scores for every pair and matches totals',()=>{
  const actions={0:'C',1:'D',2:'C',3:'D',4:'C',5:'D'} as const;
  const matches=resolve(1,actions,3);
  assert.equal(matches.length,3);
  assert.deepEqual(matches[0].points,payoff('C','D',3));
  assert.equal(totals([{round:1,matches,promises:{}}]).length,6);
});
test('candidate bot policies return valid independent commitments for all H',()=>{
  for(let h=1;h<=6;h++)for(const name of ['Luna','Pip','Nori','Rex','Kiko'] as const){
    for(const draw of [0,.5,.99]) {
      const p=decide(name,1,0,[],h,()=>draw);
      assert.ok(p.action==='C'||p.action==='D');
      assert.ok(p.promise==='C'||p.promise==='D');
    }
  }
});
test('full ten-round game has no secret pre-reveal actions in public state',()=>{
  const g=new Party(3,()=>.4);
  assert.equal(g.history.length,0);
  assert.throws(()=>g.play('C'));
  for(let r=1;r<=10;r++){
    assert.equal(g.round,r);
    const botPromise=g.botPromise;
    assert.ok(botPromise==='C'||botPromise==='D');
    g.setPromise(r%2?'C':'none');
    assert.throws(()=>g.setPromise('D'));
    const opponent=g.opponent;
    g.play(r%2?'D':'C');
    assert.equal(g.round,r,'Reveal must not advance round prematurely');
    assert.equal(g.opponent,opponent,'Reveal must stay with the same opponent');
    const turn=g.history.at(-1)!;
    assert.equal(turn.round,r);
    assert.equal(turn.matches.length,3);
    assert.equal(Object.keys(turn.promises).length,6);
    assert.throws(()=>g.play('C'));
    if(r<10)g.next();
  }
  assert.equal(g.finished,true);
  assert.equal(g.standings().length,6);
  assert.equal(g.standings()[0].score,Math.max(...g.scores));
});

import { storyStats, chooseEnding, relationLabel } from '../src/storyMode';
test('story endings and reputation derive only from resolved turns',()=>{
 for(const [a,p,id] of [['C','C','honor'],['D','C','trickster'],['D','D','merchant'],['C','none','wanderer']] as const){
 const g=new Party(3,()=>.4);
 for(let r=1;r<=10;r++){g.setPromise(p);g.play(a);if(r<10)g.next();}
 const before=g.scores.slice(),s=storyStats(g.history);
 assert.equal(chooseEnding(g.history).id,id);
 assert.equal(s.rounds,10);assert.equal(s.relations.reduce((n,r)=>n+r.meetings,0),10);
 assert.equal(s.reputation,p==='none'?0:p===a?10:-10);
 assert.deepEqual(g.scores,before);
 }
 assert.equal(relationLabel(0,0),'Chưa gặp');
});

test('release regression: 600 complete matches across all H and deterministic seeds',()=>{
 for(let h=1;h<=6;h++)for(let seed=1;seed<=100;seed++){
 let x=seed;const draw=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
 const g=new Party(h,draw);
 for(let r=1;r<=10;r++){
 const p=(['C','D','none'] as const)[Math.floor(draw()*3)];
 g.setPromise(p);const t=g.play(draw()<.5?'C':'D');
 assert.equal(t.round,r);assert.equal(new Set(t.matches.flatMap(m=>m.seats)).size,6);
 for(const m of t.matches)assert.deepEqual(m.points,payoff(...m.actions,h));
 if(r<10)g.next();
 }
 assert.ok(g.finished);assert.equal(g.history.length,10);assert.deepEqual(g.scores,totals(g.history));
 for(const row of g.standings())assert.equal(row.rank,1+g.scores.filter(s=>s>row.score).length);
 assert.equal(storyStats(g.history).rounds,10);assert.throws(()=>g.next());assert.throws(()=>g.play('C'));
 const fresh=new Party(h,draw);assert.deepEqual(fresh.scores,[0,0,0,0,0,0]);assert.equal(fresh.round,1);
 }
});
