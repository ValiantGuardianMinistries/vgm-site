import type {Metadata} from 'next';
import SiteHeader from '../site-header';
import SiteFooter from '../site-footer';
import {isAdmin} from '@/lib/admin';

export const metadata:Metadata={title:'Games | Valiant Guardian Kids',description:'Play games, practice strategy, and explore Scripture.'};
export const dynamic='force-dynamic';

const games=[
  {name:'Cube Chess',category:'Strategy',description:'Play chess on all six sides of a cube. Challenge the computer or play with friends on the same device.',href:'/games/cube-chess.html',icon:'♞',theme:'chess'},
  {name:'Bible Trivia',category:'Bible knowledge',description:'Choose a topic, answer multiple-choice questions, and see how much you know about Scripture.',href:'/games/bible-trivia/',icon:'📖',theme:'trivia'},
  {name:'Code Breaker & Cipher Lab',category:'Cryptography',description:'Decode Bible verses, solve symbol puzzles, and create secret messages with 24 cipher methods.',href:'/games/code-breaker/',icon:'🔐',theme:'chess'},
  {name:'Guardian Armory',category:'Preparedness · Older kids · Parent nearby',description:'Build a loadout, manage supply weight and space, and practice resource decisions in realistic and fictional scenarios.',href:'/games/guardian-armory/',icon:'🎒',theme:'trivia'},
] as const;

export default async function GamesPage(){
 const admin=await isAdmin();
 return <div className="vgk-world-site games-site">
  <a className="skip" href="#game-list">Skip to games</a>
  <SiteHeader/>
  <main id="game-list" className="games-main">
    <div className="games-heading">
      <h1>Games</h1>
      <p>Choose your adventure. Play, learn, and challenge yourself!</p>
    </div>
    <div className="games-grid">{games.map(game=><article className="games-card" key={game.name}>
      <div className={`games-art games-art-${game.theme}`} aria-hidden="true"><span>{game.icon}</span></div>
      <div className="games-card-body"><span className="games-category">{game.category}</span><h2>{game.name}</h2><p>{game.description}</p><a className="primary" href={game.href} aria-label={`Play ${game.name}`}>Play game</a></div>
    </article>)}</div>
  </main>
  <SiteFooter admin={admin}/>
 </div>;
}
