"use client";

import { useEffect, useState } from "react";

type Droplet = { id: number; x: number; y: number; vy: number; scale: number; life: number };
type Rose = { id: number; x: number; y: number; vx: number; vy: number; scale: number; life: number };

export default function NeonHeartWithRosesAndBlood() {
  const [scale, setScale] = useState(1);
  const [wave, setWave] = useState(false);
  const [droplets, setDroplets] = useState<Droplet[]>([]);
  const [roses, setRoses] = useState<Rose[]>([]);
  const [beatCount, setBeatCount] = useState(0);

  const maxDropletsPerBeat = 6;
  const maxDropletLife = 300;
  const maxRosesPerBeat = 5;
  const maxRoseLife = 300;

  // Heart pulse
  useEffect(() => {
    let growing = true;

    const interval = setInterval(() => {
      setScale(prev => {
        let next = growing ? prev + 0.01 : prev - 0.01;
        if (next >= 1.8) {
          next = 1.8;
          growing = false;
          triggerBeat();
        } else if (next <= 1) {
          next = 1;
          growing = true;
        }
        return next;
      });
    }, 50);

    const triggerBeat = () => {
      setWave(true);

      // spawn blood droplets every beat
      const newDroplets: Droplet[] = Array.from({ length: maxDropletsPerBeat }, (_, i) => ({
        id: Date.now() + i,
        x: (Math.random() - 0.5) * 40,
        y: 0,
        vy: Math.random() * 2 + 1,
        scale: Math.random() * 0.3 + 0.3,
        life: 0,
      }));
      setDroplets(prev => [...prev, ...newDroplets]);

      // increment beat counter
      setBeatCount(prev => {
        const newCount = prev + 1;

        // spawn roses every 3rd beat
        if (newCount % 3 === 0) {
          const newRoses: Rose[] = Array.from({ length: maxRosesPerBeat }, (_, i) => {
            const angle = Math.random() * 2 * Math.PI;
            const speed = Math.random() * 3 + 2;
            return {
              id: Date.now() + i,
              x: 0,
              y: 0,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              scale: Math.random() * 0.5 + 0.5,
              life: 0,
            };
          });
          setRoses(prev => [...prev, ...newRoses]);
        }

        return newCount;
      });
    };

    return () => clearInterval(interval);
  }, []);

  // Reset wave after beat
  useEffect(() => {
    if (!wave) return;
    const timeout = setTimeout(() => setWave(false), 800);
    return () => clearTimeout(timeout);
  }, [wave]);

  // Animate blood droplets
  useEffect(() => {
    const interval = setInterval(() => {
      setDroplets(prev =>
        prev
          .map(d => ({ ...d, y: d.y + d.vy, life: d.life + 1 }))
          .filter(d => d.life < maxDropletLife && d.y < window.innerHeight)
      );
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Animate roses
  useEffect(() => {
    const interval = setInterval(() => {
      setRoses(prev =>
        prev
          .map(r => ({
            ...r,
            x: r.x + r.vx,
            y: r.y + r.vy,
            vy: r.vy + 0.05, // gravity
            life: r.life + 1,
          }))
          .filter(r => r.life < maxRoseLife && r.y < window.innerHeight)
      );
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-screen flex justify-center items-center bg-black relative overflow-hidden">
      {/* Neon pulse wave */}
      {wave && (
        <div
          className="absolute rounded-full"
          style={{
            width: 180,
            height: 180,
            border: "2px solid #ffae42",
            borderRadius: "50%",
            transform: "scale(1)",
            animation: "pulseWave 0.8s ease-out forwards",
            filter: "drop-shadow(0 0 18px #ffae42) drop-shadow(0 0 32px #ffae42)",
          }}
        />
      )}

      {/* Heart */}
      <div
        className="text-[#b80000]"
        style={{
          fontSize: 144,
          transform: `scale(${scale})`,
          transition: "transform 50ms linear",
          textShadow: "0 0 24px rgba(184,0,0,0.9), 0 0 48px rgba(184,0,0,0.8)",
          position: "relative",
        }}
      >
        ♥
      </div>

      {/* Blood droplets */}
      {droplets.map(d => (
        <div
          key={d.id}
          className="absolute text-[#ff4d4d]"
          style={{
            fontSize: 16,
            top: `calc(50% + ${d.y}px)`,
            left: `calc(50% + ${d.x}px)`,
            transform: `scale(${d.scale})`,
            opacity: 0.9,
            textShadow: "0 0 8px #ff4d4d, 0 0 16px #ff4d4d",
          }}
        >
          •
        </div>
      ))}

      {/* Roses */}
      {roses.map(r => (
        <div
          key={r.id}
          className="absolute text-[#ff4d4d]"
          style={{
            fontSize: 24,
            top: `calc(50% + ${r.y}px)`,
            left: `calc(50% + ${r.x}px)`,
            transform: `scale(${r.scale})`,
            opacity: 0.9,
            textShadow: "0 0 12px #ff4d4d, 0 0 20px #ff4d4d",
          }}
        >
          🌹
        </div>
      ))}

      <style>{`
        @keyframes pulseWave {
          0% { transform: scale(0.8); opacity: 0.6; }
          50% { transform: scale(2); opacity: 0.3; }
          100% { transform: scale(2.8); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
