'use client';

import { useEffect, useRef } from 'react';

interface Spark {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    size: number;
    hue: number;
    alpha: number;
}

export default function CursorGlow() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let mouseX = -999;
        let mouseY = -999;
        let prevX = -999;
        let prevY = -999;
        const sparks: Spark[] = [];
        let rafId: number;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const onMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };
        window.addEventListener('mousemove', onMove);

        const spawn = () => {
            const dx = mouseX - prevX;
            const dy = mouseY - prevY;
            const speed = Math.sqrt(dx * dx + dy * dy);
            if (speed < 1.5 || mouseX < 0) return;

            const count = Math.min(Math.floor(speed * 0.18) + 1, 4);
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;
                const vel = Math.random() * 0.9 + 0.2;
                sparks.push({
                    x: mouseX + (Math.random() - 0.5) * 12,
                    y: mouseY + (Math.random() - 0.5) * 12,
                    vx: Math.cos(angle) * vel,
                    vy: Math.sin(angle) * vel - 0.35,
                    life: 0,
                    maxLife: 80 + Math.random() * 60,   // rastro bom sem exagero
                    size: Math.random() * 1.4 + 0.5,    // tamanho moderado
                    hue: 255 + Math.random() * 55,
                    alpha: 0,
                });
            }
            prevX = mouseX;
            prevY = mouseY;
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            spawn();

            // Linhas conectando partículas próximas
            for (let i = 0; i < sparks.length; i++) {
                for (let j = i + 1; j < sparks.length; j++) {
                    const a = sparks[i];
                    const b = sparks[j];
                    const dist = Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
                    if (dist < 55) {
                        const lineA = Math.min(a.alpha, b.alpha) * (1 - dist / 55) * 0.28;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = `hsla(270, 90%, 75%, ${lineA})`;
                        ctx.lineWidth = 0.4;
                        ctx.stroke();
                    }
                }
            }

            for (let i = sparks.length - 1; i >= 0; i--) {
                const s = sparks[i];
                s.life++;
                if (s.life >= s.maxLife) { sparks.splice(i, 1); continue; }

                const t = s.life / s.maxLife;
                s.alpha = t < 0.12 ? t / 0.12 : 1 - ((t - 0.12) / 0.88);

                s.x += s.vx;
                s.y += s.vy;
                s.vy += 0.009;
                s.vx *= 0.98;
                s.vy *= 0.98;

                const sz = s.size * (1 - t * 0.28);

                // Halo moderado
                const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, sz * 7);
                g.addColorStop(0, `hsla(${s.hue}, 100%, 80%, ${s.alpha * 0.22})`);
                g.addColorStop(1, `hsla(${s.hue}, 100%, 70%, 0)`);
                ctx.beginPath();
                ctx.arc(s.x, s.y, sz * 7, 0, Math.PI * 2);
                ctx.fillStyle = g;
                ctx.fill();

                // Núcleo
                ctx.beginPath();
                ctx.arc(s.x, s.y, sz, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${s.hue}, 100%, 90%, ${s.alpha * 0.9})`;
                ctx.shadowColor = `hsla(${s.hue}, 100%, 75%, ${s.alpha})`;
                ctx.shadowBlur = 8;
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            // Anel sutil ao redor do cursor
            if (mouseX > 0) {
                ctx.beginPath();
                ctx.arc(mouseX, mouseY, 16, 0, Math.PI * 2);
                ctx.strokeStyle = 'hsla(270, 80%, 70%, 0.12)';
                ctx.lineWidth = 0.6;
                ctx.stroke();
            }

            rafId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMove);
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
                zIndex: 9999,
                opacity: 0.85,
            }}
        />
    );
}
