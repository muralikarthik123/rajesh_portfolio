import React, { useEffect, useState } from "react";
import './home.css'
import Data from "./my_data";
// GoldCoinsPortfolioComponent.jsx
// Falling gold coins animation using your coin image (with transparent background).
// Place your transparent gold coin image (e.g., gold_coin.png or gold_coin.webp)
// inside the public/ folder of your React project.
//dsdsds

export default function GoldCoinsPortfolio({ coinCount = 20, style = {} }) {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: coinCount }).map((_, i) =>
      randomCoin(i)
    );
    setCoins(generated);

    const interval = setInterval(() => {
      setCoins((prev) => {
        const next = prev.slice(1);
        next.push(randomCoin(Date.now()));
        return next;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [coinCount]);

  return (
    <div
      className="start"
      style={style}

    >
      {/* Hero content */}
      <div className="relative z-20 max-w-3xl text-center px-6">
        <Data/>
      </div>

      {/* Falling coins */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {coins.map((c) => (
          <Coin key={c.key} {...c} />
        ))}
      </div>

      {/* subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 z-0" />

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(120vh) rotate(720deg); opacity: 0.9; }
        }

        @keyframes sway {
          0% { transform: translateX(0); }
          50% { transform: translateX(20px); }
          100% { transform: translateX(0); }
        }

        .coin {
          position: absolute;
          top: -5vh;
          width: var(--size);
          height: var(--size);
          will-change: transform, opacity;
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: 1;
          display: inline-block;
          transform-origin: center;
        }

        .coin-inner {
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div>
  );
}

function Coin({ left, delay, duration, size }) {
  const style = {
    left: `${left}%`,
    ["--size"]: `${size}px`,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
  };

  const swayStyle = {
    animation: `sway ${2 + (duration % 2)}s ease-in-out infinite`,
  };

  return (
    <div className="coin" style={style}>
      <div className="coin-inner" style={swayStyle}>
        <img
          src="/gold_coin.png" // <- transparent coin image (PNG/WebP) in public folder
          alt="Gold Coin"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </div>
  );
}

function randomCoin(seed) {
  const r = pseudoRand(seed);
  const left = Math.round(r() * 100);
  const delay = +(r() * 2).toFixed(2);
  const duration = +(3 + r() * 5).toFixed(2);
  const size = Math.round(40 + r() * 60); // 40 - 100px size
  return {
    key: `${seed}-${Math.floor(r() * 10000)}`,
    left,
    delay,
    duration,
    size,
  };
}

function pseudoRand(seed) {
  let s = typeof seed === "number" ? seed : hashCode(String(seed));
  return function () {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return (s % 1000) / 1000;
  };
}

function hashCode(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
  }
  return Math.abs(h);
}
