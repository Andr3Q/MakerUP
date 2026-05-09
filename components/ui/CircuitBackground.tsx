'use client';

import { useEffect, useRef } from 'react';

export default function CircuitBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let rafId: number;
        let t = 0;
        let lastTime = 0;

        // ── Star field ───────────────────────────────────
        type Star = { x: number; y: number; r: number; a: number; phase: number; speed: number };
        let stars: Star[] = [];

        const buildStars = (W: number, H: number) => {
            stars = [];
            const count = Math.floor((W * H) / 6000);
            for (let i = 0; i < count; i++) {
                stars.push({
                    x: Math.random() * W,
                    y: Math.random() * H,
                    r: Math.random() < 0.12 ? 1.0 + Math.random() * 0.7 : 0.3 + Math.random() * 0.5,
                    a: 0.15 + Math.random() * 0.65,
                    phase: Math.random() * Math.PI * 2,
                    speed: 0.3 + Math.random() * 0.7,
                });
            }
        };

        // ── Particle grid — menos partículas, sem gradientes por partícula ──
        const COLS = 80;
        const ROWS = 20;

        type Particle = {
            baseX: number; baseZ: number;
            phase: number; phaseY: number;
            brightness: number; size: number;
        };

        const particles: Particle[] = [];
        for (let col = 0; col < COLS; col++) {
            for (let row = 0; row < ROWS; row++) {
                particles.push({
                    baseX: col / (COLS - 1),
                    baseZ: row / (ROWS - 1),
                    phase: (col / COLS) * Math.PI * 6 + (row / ROWS) * Math.PI * 2,
                    phaseY: (row / ROWS) * Math.PI * 4,
                    brightness: 0.3 + Math.random() * 0.7,
                    size: 1.0 + Math.random() * 1.4,
                });
            }
        }

        // Ordenar uma vez (baseZ não muda)
        const sorted = [...particles].sort((a, b) => a.baseZ - b.baseZ);

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            buildStars(canvas.width, canvas.height);
        };
        resize();
        window.addEventListener('resize', resize);

        const draw = (timestamp: number) => {
            const delta = lastTime === 0 ? 0.016 : Math.min((timestamp - lastTime) / 1000, 0.05);
            lastTime = timestamp;

            // velocidade moderada — mais rápida que antes mas com delta-time estável
            t += delta * 0.22;

            const W = canvas.width;
            const H = canvas.height;
            ctx.clearRect(0, 0, W, H);

            // 1. Stars
            for (const s of stars) {
                const twinkle = s.a * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(210, 220, 255, ${twinkle.toFixed(3)})`;
                ctx.fill();
            }

            // 2. Purple glow topo
            const glowGrad = ctx.createRadialGradient(W * 0.5, 0, 0, W * 0.5, 0, W * 0.55);
            glowGrad.addColorStop(0, 'rgba(160, 80, 255, 0.22)');
            glowGrad.addColorStop(0.4, 'rgba(100, 40, 200, 0.07)');
            glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = glowGrad;
            ctx.fillRect(0, 0, W, H);

            // 3. Partículas da onda — sem gradiente por partícula
            const bandCY = H * 0.58;
            const bandH = H * 0.38;

            // Partículas de fundo (z baixo) — sem glow, batch simples
            ctx.shadowBlur = 0;
            for (const p of sorted) {
                if (p.baseZ > 0.55) break; // processa só as de trás primeiro

                const waveAmp = bandH * 0.22;
                const waveY =
                    Math.sin(p.phase + t * 2.0) * waveAmp +
                    Math.sin(p.phase * 1.7 + t * 1.3) * waveAmp * 0.4 +
                    Math.sin(p.phaseY + t * 0.9) * waveAmp * 0.25;

                const z = p.baseZ;
                const scale = 0.35 + z * 0.65;
                const x = W * 0.5 + (p.baseX - 0.5) * W * (0.6 + z * 0.55);
                const y = bandCY + waveY - (1 - z) * bandH * 0.18;

                if (x < -10 || x > W + 10 || y < 0 || y > H) continue;

                const a = (0.08 + z * 0.6) * p.brightness;
                const sz = Math.max(0.4, p.size * scale);
                const r = Math.round(140 + z * 100);
                const g = Math.round(100 + z * 130);

                ctx.beginPath();
                ctx.arc(x, y, sz, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r},${g},255,${Math.min(1, a * 2.2).toFixed(3)})`;
                ctx.fill();
            }

            // Partículas da frente (z alto) — shadowBlur compartilhado, sem gradiente individual
            ctx.shadowColor = 'rgba(180, 120, 255, 0.7)';
            ctx.shadowBlur = 6;
            for (const p of sorted) {
                if (p.baseZ <= 0.55) continue;

                const waveAmp = bandH * 0.22;
                const waveY =
                    Math.sin(p.phase + t * 2.0) * waveAmp +
                    Math.sin(p.phase * 1.7 + t * 1.3) * waveAmp * 0.4 +
                    Math.sin(p.phaseY + t * 0.9) * waveAmp * 0.25;

                const z = p.baseZ;
                const scale = 0.35 + z * 0.65;
                const x = W * 0.5 + (p.baseX - 0.5) * W * (0.6 + z * 0.55);
                const y = bandCY + waveY - (1 - z) * bandH * 0.18;

                if (x < -10 || x > W + 10 || y < 0 || y > H) continue;

                const a = (0.08 + z * 0.6) * p.brightness;
                const sz = Math.max(0.4, p.size * scale);
                const r = Math.round(140 + z * 100);
                const g = Math.round(100 + z * 130);

                ctx.beginPath();
                ctx.arc(x, y, sz, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r},${g},255,${Math.min(1, a * 2.2).toFixed(3)})`;
                ctx.fill();
            }
            ctx.shadowBlur = 0;

            rafId = requestAnimationFrame(draw);
        };

        rafId = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 0,
            }}
        />
    );
}
