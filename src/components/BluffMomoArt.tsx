import React from 'react';

/** Bluff Momo logo and characters on a faint pattern. Fills its parent, which needs a position and the yellow background. */
const BluffMomoArt = () => (
  <div className="absolute inset-0 flex flex-col items-center justify-center gap-[8%] px-[3%]">
    <div className="absolute inset-0 bg-[url('/pattern.webp')] bg-center opacity-40 mix-blend-multiply [mask-image:linear-gradient(to_bottom,black_70%,transparent)] xl:[mask-image:linear-gradient(to_right,black_70%,transparent)]" />
    <img className="relative w-[48%] h-auto" src="/bluff-momo-logo.png" alt="Bluff Momo" width={1795} height={863} />
    <img className="relative w-full h-auto" src="/char-combined.webp" alt="Bluff Momo characters" width={1200} height={382} />
  </div>
);

export default BluffMomoArt;
