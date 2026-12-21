import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { COLORS, freshGame, legalTokens, moveToken, playerName, rollDice, globalSquare, type Player, type GameState } from "./game";
import "./styles.css";

const track = Array.from({length:52}, (_,i) => {
  const a = (Math.PI * 2 * i / 52) - Math.PI/2;
  return { x: 50 + 39*Math.cos(a), y: 50 + 39*Math.sin(a) };
});
function App() {
  const [game,setGame] = useState<GameState>(freshGame);
  const [mode,setMode] = useState<"local"|"quick">("local");
  const moves = useMemo(()=>legalTokens(game),[game]);
  const active = COLORS[game.current];
  const roll = () => setGame(s=>rollDice(s));
  const move = (i:number) => setGame(s=>moveToken(s,i));
  const reset = () => setGame(freshGame());
  const homePanel = (p: Player, label: string, cls: string) => <div className={"home "+cls}><strong>{label}</strong><div>{game.positions[p].map((pos,i)=><button key={i} className={"home-token "+p+" "+(moves.includes(i)&&p===active?"can-move":"")} onClick={()=>p===active&&move(i)} disabled={!(p===active&&moves.includes(i))}>{pos===57?"✓":pos>50?"H":pos===-1?i+1:""}</button>)}</div></div>;
  return <main className="app">
    <header><div className="brand"><span className="brand-mark">✦</span><div><b>LUDO</b><small>INDEPENDENT EDITION</small></div></div><div className="coin">🪙 <b>1,000</b></div></header>
    <section className="welcome"><div><span className="eyebrow">CLASSIC BOARD GAME</span><h1>Roll. Move. <em>Win.</em></h1><p>Play together on one device.</p></div><button className="new-game" onClick={reset}>＋ New game</button></section>
    <nav className="mode-tabs"><button className={mode==="local"?"selected":""} onClick={()=>setMode("local")}>Local game</button><button className={mode==="quick"?"selected":""} onClick={()=>setMode("quick")}>Quick match <span>SOON</span></button></nav>
    <section className="game-layout">
      <div className="board-wrap"><div className="board">
        {homePanel("red","RED","red-home")}
        {homePanel("green","GREEN","green-home")}
        {homePanel("yellow","YELLOW","yellow-home")}
        {homePanel("blue","BLUE","blue-home")}
        <svg className="track" viewBox="0 0 100 100" aria-label="Ludo track">
          {track.map((pt,i)=><g key={i}><circle cx={pt.x} cy={pt.y} r="2.5" className={i%13===0?"start-square":""}/><text x={pt.x} y={pt.y+.8}>{[0,13,26,39].includes(i)?"★":""}</text></g>)}
          <path d="M50 38 L62 50 L50 62 L38 50 Z" fill="#fff" stroke="#d9dfeb" strokeWidth=".6"/>
          <path d="M50 38 L50 50 L38 50 Z" fill="#e94b54"/><path d="M50 38 L62 50 L50 50 Z" fill="#37b77a"/><path d="M62 50 L50 62 L50 50 Z" fill="#e8b83c"/><path d="M50 62 L38 50 L50 50 Z" fill="#4387e8"/>
          {COLORS.flatMap(p=>game.positions[p].map((pos,i)=>{
            if(pos<0||pos===57)return null;
            const sq=globalSquare(p,pos);
            const pt=sq===null?{x:50,y:50}:track[sq];
            const stack=COLORS.flatMap(q=>game.positions[q].map((v,j)=>({q,v,j}))).filter(t=>t.v>=0&&t.v<=50&&globalSquare(t.q,t.v)===sq);
            const offset=stack.findIndex(t=>t.q===p&&t.j===i);
            return <g key={p+i} className="token-svg" onClick={()=>p===active&&moves.includes(i)&&move(i)}><circle cx={pt.x+(offset%2-0.5)*2.1} cy={pt.y+(Math.floor(offset/2)-.5)*2.1} r="2.15" className={p}/><text x={pt.x+(offset%2-.5)*2.1} y={pt.y+(Math.floor(offset/2)-.5)*2.1+.7}>{i+1}</text></g>;
          }))}
        </svg>
        <div className="lane-hint">SAFE ZONES ★</div>
      </div></div>
      <aside className="game-panel">
        <div className="panel-top"><span className="eyebrow">GAME STATUS</span><span className="live-dot">LOCAL</span></div>
        <div className="turn-card"><div className={"player-dot "+active}/><div><small>CURRENT TURN</small><b>{playerName(active)}</b></div><span className="turn-arrow">↗</span></div>
        <div className="dice-area"><div className="dice-label">YOUR DICE</div><button className={"dice "+(game.dice===null?"ready":"")} onClick={roll} disabled={!!game.winner||game.dice!==null} aria-label="Roll dice">{game.dice===null?"⚄":["","⚀","⚁","⚂","⚃","⚄","⚅"][game.dice]}</button><button className="roll-button" onClick={roll} disabled={!!game.winner||game.dice!==null}>ROLL DICE</button></div>
        <p className="status-message">{game.message}</p>
        <div className="players">{COLORS.map(p=><div className={"player-row "+(p===active?"is-active":"")} key={p}><span className={"player-dot "+p}/><span>{playerName(p)}</span><b>{game.positions[p].filter(x=>x===57).length}/4</b></div>)}</div>
        <button className="reset-button" onClick={reset}>↻ Restart game</button>
      </aside>
    </section>
    <footer>Original independent game project · Local play prototype</footer>
  </main>;
}
createRoot(document.getElementById("root")!).render(<App/>);
