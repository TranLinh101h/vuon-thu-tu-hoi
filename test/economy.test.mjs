import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { accounts, fundRound, settleRound, diceRound, diceView, rollDice, wager, wear } from '../economy.mjs';
import { ticketBook, startGame, gameAction, gameView } from '../rules.mjs';
import { walkRoute } from '../public/route.mjs';
import { sellChild, createGarden } from '../garden.mjs';
import { market, nearMarket } from '../public/market.mjs';

test('five 90-ball tickets have ordered decade columns, five entries on every row and no repeats', () => {
  for (let sample = 0; sample < 80; sample++) {
    const tickets = ticketBook();
    assert.equal(tickets.length, 5);
    assert.equal(new Set(tickets.flat(2)).size, 75);
    for (const rows of tickets) {
      assert.equal(rows.length, 3);
      const columns = Array.from({length:9}, () => []);
      for (const row of rows) {
        assert.equal(row.length, 5);
        const col = n => Math.min(8, Math.floor(n/10));
        assert.equal(new Set(row.map(col)).size,5);
        for (const n of row) { assert.ok(n>=1 && n<=90); columns[col(n)].push(n); }
      }
      for (const column of columns) {
        assert.ok(column.length>0);
        assert.deepEqual(column,[...column].sort((a,b)=>a-b));
      }
    }
  }
  const g = startGame('loto',['a','b'],1,0,1000,'a',{b:5});
  const lastRow = gameView(g,'b').tickets[4][2];
  g.called = [...lastRow];
  for (const number of lastRow) assert.equal(gameAction(g,'b',{mode:'mark',number,round:1,actionId:'m'+number},100),null);
  assert.equal(gameAction(g,'b',{mode:'claim',round:1,actionId:'kinh'},200),null);
  assert.equal(gameView(g,'visitor').tickets,undefined);
});

test('a guest keeps the draw until stand, bust or the third extra card', () => {
  const game = startGame('blackjack',['dealer','guest','next'],1,0,1000,'dealer');
  Object.assign(game,{turn:0,status:'playing',hands:{guest:[48,49],next:[24,28],dealer:[20,28]},cards:[0,1,2]});
  const act = (mode,id='guest') => gameAction(game,id,{round:1,revision:game.revision,mode,actionId:String(game.revision)},200);
  assert.match(act('stand'),/16 điểm/);
  for (let i=0;i<3;i++) {
    assert.equal(gameView(game,'guest').turn,'guest');
    assert.equal(act('draw'),null);
  }
  assert.equal(game.hands.guest.length,5);
  assert.equal(gameView(game,'next').turn,'next');
  assert.match(act('draw'),/Chưa đến lượt/);
});

test('dice stakes close at the deadline and including a duplicate charges only the stakes once', () => {
  const bank=accounts(), a=bank.get(), b=bank.get();
  const game=diceRound(5,0);
  assert.equal(wager(game,a.key,a.wallet,'cua',2,'1',0),undefined);
  wager(game,a.key,a.wallet,'cua',2,'1',0);
  wager(game,a.key,a.wallet,'cua',1,'2',10);
  wager(game,a.key,a.wallet,'nai',2,'3',8999);
  wager(game,b.key,b.wallet,'ga',1,'1',0);
  assert.equal(a.wallet.coins,10);
  assert.equal(b.wallet.coins,14);
  assert.equal(wager(game,a.key,a.wallet,'ca',11,'4',0).includes('không đủ'),true);
  assert.match(wager(game,a.key,a.wallet,'ca',1,'5',9000),/khóa/);
  assert.deepEqual(diceView(game,b.key).mine,{ga:1});
  assert.deepEqual(diceView(game,b.key).totals,{cua:3,nai:2,ga:1});
  assert.equal(rollDice(game,9000),true);
  assert.equal(game.phase,'shake');
  assert.equal(rollDice(game,10000),false);
  const faces=['cua','cua','ga'];
  assert.equal(rollDice(game,10500,()=>faces.shift()),true);
  assert.equal(a.wallet.coins,19);
  assert.equal(b.wallet.coins,16);
  assert.equal(a.wallet.escrow,0);
  assert.equal(rollDice(game,13000),false);
});

test('wallet survives restart, keeps outfits and restores unfinished dice stakes once', t => {
  const dir=mkdtempSync(join(tmpdir(),'meomeo-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const file=join(dir,'accounts.json');
  const bank=accounts(file), {key,wallet}=bank.get();
  assert.equal(wear(wallet,'beret'),undefined);
  wear(wallet,'beret');
  assert.equal(wallet.coins,9);
  wager(diceRound(1,0),key,wallet,'nai',2,'n',10);
  bank.save();
  assert.equal(wallet.coins,7);
  const reboot=accounts(file), restored=reboot.get(key).wallet;
  assert.equal(restored.coins,9);
  assert.deepEqual(restored.outfit,{hat:'beret'});
  reboot.save();
  assert.equal(accounts(file).get(key).wallet.coins,9);
});

test('the fishing pier has a walkable route to the market', () => {
  for (const p of [{x:380,y:323},{x:227,y:232},{x:225,y:416}]) {
    const route=walkRoute(p,market,78);
    assert.ok(route);
    assert.ok(nearMarket(route.at(-1) ?? p));
  }
});

test('only a parent at the counter can trade a child and the family is paid exactly once', () => {
  const garden=createGarden();
  garden.children.set('baby',{parents:[{id:'a'},{id:'b'}]});
  const wallet={coins:15};
  assert.ok(sellChild(garden,{x:0,y:0,id:'a',wallet},'baby'));
  assert.ok(sellChild(garden,{...market,id:'visitor',wallet},'baby'));
  assert.equal(sellChild(garden,{...market,id:'b',wallet},'baby'),undefined);
  assert.ok(sellChild(garden,{...market,id:'a',wallet},'baby'));
  assert.equal(wallet.coins,20);
  assert.equal(garden.children.size,0);
});

test('lô tô pays for every purchased ticket including bots, splits ties and refunds a cancelled round', () => {
  for (const cancelled of [false, true]) {
    const a = accounts().get().wallet, b = accounts().get().wallet;
    const game = startGame('loto',['a','b','bot'],1,0,1000,'a',{a:2,b:1});
    fundRound(game,new Map([['a',a],['b',b]]));
    assert.equal(game.prize,20);
    assert.deepEqual([a.coins,b.coins],[5,10]);
    Object.assign(game,{status:'finished',cancelled,winners:cancelled ? [] : ['a','b']});
    settleRound(game);
    assert.deepEqual([a.coins,b.coins],cancelled ? [15,15] : [15,20]);
    assert.equal(settleRound(game),undefined);
    assert.equal(a.ticketEscrow,0);
  }
});

test('xì dách transfers 5 or 10 per opponent based on the winning hand in either direction', () => {
  const ordinary = [20,28], xiDach = [44,28], xiBan = [44,45], nguLinh = [48,49,0,4,8];
  for (const [dealerHand, guestHand, result, change] of [
    [ordinary,xiBan,'guest',10],[xiBan,ordinary,'dealer',-10],
    [ordinary,nguLinh,'guest',10],[nguLinh,ordinary,'dealer',-10],
    [xiDach,nguLinh,'dealer',-5],[ordinary,xiDach,'guest',5],
  ]) {
    const dealer = accounts().get().wallet, guest = accounts().get().wallet;
    const game = startGame('blackjack',['d','g'],1,0,1000,'d');
    fundRound(game,new Map([['d',dealer],['g',guest]]));
    assert.deepEqual([dealer.coins,guest.coins],[15,15]);
    Object.assign(game,{status:'finished',hands:{d:dealerHand,g:guestHand},matchups:{g:result}});
    settleRound(game);
    assert.deepEqual([dealer.coins,guest.coins],[15-change,15+change]);
    assert.equal(dealer.locked,0);
  }
});

test('Tiến lên pays the winner the full seat count and charges losers only after play', () => {
  for (const seats of [2,4,5,6]) {
    const ids = Array.from({length:seats},(_,i)=>String(i));
    const a = accounts().get().wallet, b = accounts().get().wallet;
    const game = startGame('tienlen',ids,1,0,1000,'0');
    const count = Math.min(13,Math.floor(52/seats));
    assert.ok(Object.values(game.hands).every(hand=>hand.length===count));
    assert.equal(new Set([...Object.values(game.hands).flat(),...game.cards]).size,52);
    fundRound(game,new Map([['0',a],['1',b]]));
    assert.deepEqual([a.coins,b.coins],[15,15]);
    Object.assign(game,{status:'finished',winners:['0']});
    settleRound(game);
    assert.deepEqual([a.coins,b.coins],[15+seats*5,10]);
    assert.equal(settleRound(game),undefined);
  }
});
