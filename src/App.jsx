import { useState } from "react";
import { CONFIG } from "./config";
import { confetti } from "./utils/confetti";
import { playTune } from "./utils/audio";
import Screen from "./components/Screen";
import Cake from "./components/Cake";
import Balloons from "./components/Balloons";
import Story from "./components/Story";
import FitPage from "./components/FitPage";
import UsAlbum from "./components/UsAlbum";
import PhotoWall from "./components/PhotoWall";
import CakeGame from "./components/CakeGame";
import Wheel from "./components/Wheel";
import Hug from "./components/Hug";
import Letter from "./components/Letter";
import Coupons from "./components/Coupons";
import Sky from "./components/Sky";
import Floaties from "./components/Floaties";

function App() {
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  if (!opened) return (
    <Screen>
      <h1 className="text-4xl sm:text-6xl font-bold">{CONFIG.name}, something arrived for you</h1>
      <button onClick={() => { setOpened(true); confetti(); playTune(); window.scrollTo(0,0); }} className="text-9xl bob" aria-label="Open your gift">🎁</button>
      <p className="hand text-2xl">Turn your sound on, then tap the gift</p>
    </Screen>
  );
  const pages = [
    (
      <header className="w-full flex flex-col items-center justify-center px-3 pt-10 pb-2 text-center">
        <div className="text-4xl sm:text-6xl mb-2 mt-10">🎈🎂🎈</div>
        <h1 className="text-5xl sm:text-8xl font-bold leading-tight break-words max-w-full">Happy birthday, {CONFIG.name}</h1>
        <p className="hand text-2xl sm:text-3xl mt-2" style={{color:"var(--gold)"}}>Different city, same celebration</p>
        <PhotoWall />
        <button className="btn mt-4 sm:mt-8" onClick={playTune}>Play the tune again</button>
      </header>
    ),
    <Cake />,
    <Balloons />,
    <Story />,
    <UsAlbum />,
    <CakeGame />,
    <Wheel />,
    <Hug />,
    <Letter />,
    <Coupons />,
    <Sky />,
  ];
  const last = pages.length - 1;
  const go = n => setPage(n);
  return (
    <div className="fixed inset-0 flex flex-col" style={{paddingTop:"env(safe-area-inset-top, 0px)"}}>
      <Floaties />
      {page === 0 && <div className="bunting" aria-hidden="true">{Array.from({length:12}, (_, i) => <i key={i} style={{background:["#ee86ab","#f9b8cf","#e8b85c","#c73a6d"][i%4]}} />)}</div>}
      <FitPage key={page}>{pages[page]}</FitPage>
      <nav className="relative z-30 flex items-center justify-center gap-4 px-4 pt-2" style={{paddingBottom:"calc(12px + env(safe-area-inset-bottom, 0px))"}}>
        <button className={`btn ${page === 0 ? "invisible" : ""}`} onClick={() => go(page - 1)}>← Back</button>
        <span className="text-sm font-bold tabular-nums w-14 text-center">{page + 1} / {pages.length}</span>
        <button className="btn" onClick={() => go(page === last ? 0 : page + 1)}>{page === last ? "Start again" : "Next →"}</button>
      </nav>
    </div>
  );
}

export default App;