'use client';

import { useEffect, useRef } from 'react';

interface Spark {
    x: number; y: number;
    vx: number; vy: number;
    life: number; maxLife: number;
    size: number; hue: number; alpha: number;
}

const MAX_SPARKS = 45;          // teto duro — performance constante
const MAX_SPAWN_PER_FRAME = 2;  // nunca mais que 2 novas partículas por frame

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
            if (sparks.length >= MAX_SPARKS) return; // teto atingido, não cria mais
            const dx = mouseX - prevX;
            const dy = mouseY - prevY;
            const speed = Math.sqrt(dx * dx + dy * dy);
            if (speed < 2 || mouseX < 0) return;

            const slots = Math.min(MAX_SPAWN_PER_FRAME, MAX_SPARKS - sparks.length);
            for (let i = 0; i < slots; i++) {
                const angle = Math.random() * Math.PI * 2;
                const vel = Math.random() * 0.8 + 0.2;
                sparks.push({
                    x: mouseX + (Math.random() - 0.5) * 10,
                    y: mouseY + (Math.random() - 0.5) * 10,
                    vx: Math.cos(angle) * vel,
                    vy: Math.sin(angle) * vel - 0.3,
                    life: 0,
                    maxLife: 70 + Math.random() * 50,
                    size: Math.random() * 1.3 + 0.5,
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

            // Linhas de conexão — só quando poucas partículas (evita O(n²) caro)
            if (sparks.length < 22) {
                for (let i = 0; i < sparks.length; i++) {
                    for (let j = i + 1; j < sparks.length; j++) {
                        const a = sparks[i], b = sparks[j];
                        const dx = a.x - b.x, dy = a.y - b.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 55) {
                            const lineA = Math.min(a.alpha, b.alpha) * (1 - dist / 55) * 0.25;
                            ctx.beginPath();
                            ctx.moveTo(a.x, a.y);
                            ctx.lineTo(b.x, b.y);
                            ctx.strokeStyle = `hsla(270,90%,75%,${lineA.toFixed(3)})`;
                            ctx.lineWidth = 0.4;
                            ctx.stroke();
                        }
                    }
                }
            }

            // Atualiza física e desenha — shadowBlur definido uma vez fora do loop
            ctx.shadowColor = 'rgba(190, 130, 255, 0.75)';
            ctx.shadowBlur = 9;

            for (let i = sparks.length - 1; i >= 0; i--) {
                const s = sparks[i];
                s.life++;
                if (s.life >= s.maxLife) { sparks.splice(i, 1); continue; }

                const t = s.life / s.maxLife;
                s.alpha = t < 0.12 ? t / 0.12 : 1 - ((t - 0.12) / 0.88);

                s.x += s.vx;
                s.y += s.vy;
                s.vy += 0.008;
                s.vx *= 0.98;
                s.vy *= 0.98;

                const sz = Math.max(0.3, s.size * (1 - t * 0.3));

                ctx.beginPath();
                ctx.arc(s.x, s.y, sz, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${s.hue},100%,88%,${(s.alpha * 0.9).toFixed(3)})`;
                ctx.fill();
            }

            ctx.shadowBlur = 0;

            // Anel sutil ao redor do cursor
            if (mouseX > 0) {
                ctx.beginPath();
                ctx.arc(mouseX, mouseY, 15, 0, Math.PI * 2);
                ctx.strokeStyle = 'hsla(270,80%,70%,0.12)';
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
