import { useState } from "react";
import { CONFIG } from "./config";
import { confetti } from "./utils/confetti";
import { playTune } from "./utils/audio";
import Screen from "./components/Screen";
import Section from "./components/Section";
import Cake from "./components/Cake";
import Balloons from "./components/Balloons";
import Story from "./components/Story";
import Photo from "./components/Photo";
import CakeGame from "./components/CakeGame";
import Wheel from "./components/Wheel";
import Hug from "./components/Hug";
import Letter from "./components/Letter";
import Coupons from "./components/Coupons";
import Sky from "./components/Sky";
import Floaties from "./components/Floaties";

function App() {
  const [opened, setOpened] = useState(false);
  if (!opened) return (
    <Screen>
      <h1 className="text-4xl sm:text-6xl font-bold">{CONFIG.name}, something arrived for you</h1>
      <button onClick={() => { setOpened(true); confetti(); playTune(); window.scrollTo(0,0); }} className="text-9xl bob" aria-label="Open your gift">🎁</button>
      <p className="hand text-2xl">Turn your sound on, then tap the gift</p>
    </Screen>
  );
  return (
    <div>
      <Floaties />
      <header className="relative min-h-[85vh] flex flex-col items-center justify-center px-5 text-center">
        <div className="bunting" aria-hidden="true">{Array.from({length:12}, (_, i) => <i key={i} style={{background:["#ee86ab","#f9b8cf","#e8b85c","#c73a6d"][i%4]}} />)}</div>
        <div className="text-5xl sm:text-7xl mb-6">🎈🎂🎈</div>
        <h1 className="text-5xl sm:text-8xl font-bold leading-tight break-words max-w-full">Happy birthday, {CONFIG.name}</h1>
        <p className="hand text-2xl sm:text-3xl mt-4" style={{color:"var(--gold)"}}>Different city, same celebration</p>
        <button className="btn mt-10" onClick={playTune}>Play the tune again</button>
        <p className="mt-8 bob">Scroll down ↓</p>
      </header>
      <Cake />
      <Balloons />
      <Story />
      <Section title="Us" sub="Tap a photo to flip it">
        <div className="grid grid-cols-2 gap-4 sm:gap-8">
          {CONFIG.photos.map((p, i) => <Photo key={i} p={p} tilt={i % 2 ? 2 : -2} />)}
        </div>
      </Section>
      <CakeGame />
      <Wheel />
      <Hug />
      <Letter />
      <Coupons />
      <Sky />
    </div>
  );
}

export default App;