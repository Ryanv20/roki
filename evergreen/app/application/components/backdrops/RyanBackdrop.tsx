"use client";

import React, { useRef, useEffect } from "react";

const canvasWidth = 500;
const canvasHeight = 700;

const TRUNK_WIDTH = 40;
const TREE_HEIGHT = 350;
const BLOCKS = 60;
const BRANCH_COUNT = 10;
const MAX_BRANCH_LENGTH = 120;

// Splash settings
const SPLASH_BLOCK_SIZE = 8;
const SPLASH_COUNT = 25;

// Snow settings
const SNOW_COUNT = 100;
const SNOW_SIZE = 4;
const SNOW_SPEED = 1;

type SplashBlock = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

type LeafBlock = {
  branchIndex: number; // attached branch
  positionFraction: number; // 0–1 along branch
  direction: number; // -1 or 1 for sway
  size: number;
  offset: number; // phase offset for motion
};

type SnowBlock = {
  x: number;
  y: number;
};

export default function NeonTreeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let dropY = 0;
    const dropX = canvasWidth / 2;
    let dropHit = false;

    const splashBlocks: SplashBlock[] = [];
    let treeProgress = 0;
    const growSpeed = 0.015;

    // Branches
    const branches: { y: number; length: number; direction: number; width: number }[] = [];
    for (let i = 0; i < BRANCH_COUNT; i++) {
      const y = Math.floor((i + 1) * (TREE_HEIGHT / (BRANCH_COUNT + 1)));
      const length = Math.random() * MAX_BRANCH_LENGTH * 0.6 + MAX_BRANCH_LENGTH * 0.4;
      const direction = Math.random() > 0.5 ? 1 : -1;
      const width = Math.random() * 25 + 20;
      branches.push({ y, length, direction, width });
    }

    // Leaf blocks
    const leafBlocks: LeafBlock[] = [];
    branches.forEach((b, bi) => {
      const leafCount = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < leafCount; i++) {
        leafBlocks.push({
          branchIndex: bi,
          positionFraction: Math.random() * 0.8 + 0.1,
          direction: Math.random() > 0.5 ? 1 : -1,
          size: 8 + Math.random() * 6,
          offset: Math.random() * Math.PI * 2,
        });
      }
    });

    // Snow blocks
    const snowBlocks: SnowBlock[] = [];
    for (let i = 0; i < SNOW_COUNT; i++) {
      snowBlocks.push({ x: Math.random() * canvasWidth, y: Math.random() * canvasHeight });
    }

    function draw() {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      // Snow first
      snowBlocks.forEach((s) => {
        s.y += SNOW_SPEED;
        if (s.y > canvasHeight) s.y = 0; // reset to top
        ctx.fillStyle = "white";
        ctx.fillRect(s.x, s.y, SNOW_SIZE, SNOW_SIZE);
      });

      // Ground
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, canvasHeight - 50);
      ctx.lineTo(canvasWidth, canvasHeight - 50);
      ctx.stroke();

      // Drop
      if (!dropHit) {
        ctx.fillStyle = "#00ffff";
        ctx.shadowColor = "#00ffff";
        ctx.shadowBlur = 20;
        ctx.fillRect(dropX - 5, dropY - 5, 10, 10);

        dropY += 4;

        if (dropY >= canvasHeight - 50) {
          dropHit = true;

          for (let i = 0; i < SPLASH_COUNT; i++) {
            const angle = Math.random() * Math.PI - Math.PI / 2;
            const speed = Math.random() * 4 + 2;
            splashBlocks.push({
              x: dropX,
              y: canvasHeight - 50,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
            });
          }
        }
      } else {
        splashBlocks.forEach((b) => {
          b.vy += 0.2;
          b.x += b.vx;
          b.y += b.vy;

          ctx.fillStyle = "rgba(0,255,255,0.8)";
          ctx.shadowColor = "#00ffff";
          ctx.shadowBlur = 15;
          ctx.fillRect(b.x - SPLASH_BLOCK_SIZE / 2, b.y - SPLASH_BLOCK_SIZE / 2, SPLASH_BLOCK_SIZE, SPLASH_BLOCK_SIZE);
        });

        // Tree growth
        if (treeProgress < 1) treeProgress += growSpeed;
        const blocksToDraw = Math.floor(BLOCKS * treeProgress);

        for (let i = 0; i < blocksToDraw; i++) {
          const y = canvasHeight - 50 - (TREE_HEIGHT / BLOCKS) * i;

          // Straight trunk
          ctx.fillStyle = "rgba(255,138,0,0.9)";
          ctx.shadowColor = "#ff8a00";
          ctx.shadowBlur = 25;
          const trunkWidth = TRUNK_WIDTH * 0.6;
          ctx.fillRect(dropX - trunkWidth / 2, y, trunkWidth, TREE_HEIGHT / BLOCKS - 1);

          // Branches
          branches.forEach((b) => {
            const branchStartBlock = Math.floor((BLOCKS * b.y) / TREE_HEIGHT);
            if (i === branchStartBlock) {
              const branchBlocks = Math.floor(b.length / (TREE_HEIGHT / BLOCKS)) + 1;
              const bw = 2 * (TREE_HEIGHT / BLOCKS);
              for (let j = 1; j <= branchBlocks; j++) {
                const bx = dropX + b.direction * (j * (b.length / branchBlocks)) - bw / 2;
                const by = y - j * (TREE_HEIGHT / BLOCKS / 2);

                ctx.fillStyle = "rgba(255,138,0,0.8)";
                ctx.shadowColor = "#ff8a00";
                ctx.shadowBlur = 25;
                ctx.fillRect(bx, by, bw, TREE_HEIGHT / BLOCKS - 1);
              }
            }
          });
        }

        // Top "Christmas hat" triangle
        const topY = canvasHeight - 50 - TREE_HEIGHT;
        const hatHeight = 40;
        const hatWidth = TRUNK_WIDTH * 2;
        ctx.fillStyle = "red";
        ctx.shadowColor = "red";
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.moveTo(dropX - hatWidth / 2, topY);
        ctx.lineTo(dropX + hatWidth / 2, topY);
        ctx.lineTo(dropX, topY - hatHeight);
        ctx.closePath();
        ctx.fill();

        // Hat white tip
        ctx.fillStyle = "white";
        ctx.shadowColor = "white";
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(dropX, topY - hatHeight, 5, 0, Math.PI * 2);
        ctx.fill();

        // Animate leaves
        leafBlocks.forEach((leaf) => {
          const b = branches[leaf.branchIndex];
          const branchStartBlock = Math.floor((BLOCKS * b.y) / TREE_HEIGHT);
          const branchY = canvasHeight - 50 - (TREE_HEIGHT / BLOCKS) * branchStartBlock;
          const branchLength = b.length;
          const leafBlockSize = TREE_HEIGHT / BLOCKS;

          const swayAmplitude = leafBlockSize;
          const swaySpeed = 0.002;
          const sway = Math.sin(Date.now() * swaySpeed + leaf.offset) * swayAmplitude * leaf.direction;

          const leafX = dropX + b.direction * (leaf.positionFraction * branchLength) + sway;
          const leafY = branchY - leafBlockSize * (leaf.positionFraction * BLOCKS / BRANCH_COUNT);

          ctx.fillStyle = "rgba(0,255,0,0.95)";
          ctx.shadowColor = "#00ff00";
          ctx.shadowBlur = 20;
          ctx.fillRect(leafX - leaf.size / 2, leafY - leaf.size / 2, leaf.size, leaf.size);
        });
      }

      requestAnimationFrame(draw);
    }

    draw();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={canvasWidth}
      height={canvasHeight}
      style={{ display: "block", margin: "0 auto", background: "#000000" }}
    />
  );
}
