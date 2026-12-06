import React, { useState } from 'react';
import type { Video } from './data';
import { Player } from './ui';
import { Nav, Hero, Clients, Pitch, Productions, Services, Studio, Process, BehindTheScenes, Gear, Contact, Footer } from './sections';

export default function App() {
  const [video, setVideo] = useState<Video | null>(null);
  return (
    <div className="grain relative min-h-screen bg-ink text-ivory font-sans overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <Clients />
        <Pitch />
        <Productions onPlay={setVideo} />
        <Services />
        <Studio />
        <Process />
        <BehindTheScenes />
        <Gear />
        <Contact />
      </main>
      <Footer />
      <Player video={video} onClose={() => setVideo(null)} />
    </div>
  );
}
