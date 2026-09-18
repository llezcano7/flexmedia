import React from "react";
import './wordscarrousel.css'

const words = [
  "Comunicación",
  "Desarrollo",
  "Diseño Web",
  "Paid Media",
  "Performance Marketing",
  "Automatización"
];

const duplicatedWords = [...words, ...words];

export default function WordsCarrousel() {
  return (
    <div className="words-carrousel">
      <div className="track">
        {duplicatedWords.map((word, index) => (
          <h2 key={index}>{word}</h2>
        ))}
      </div>
    </div>
  );
}


