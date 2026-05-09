'use client';

import { motion, useMotionValue, animate } from 'framer-motion';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* Ordem: capa → social media → design gráfico → identidade visual */
const slides = [
    { src: '/images/services/servicos-capa.jpg',           label: 'Nossos Serviços'   },
    { src: '/images/services/servicos-social-media.jpg',   label: 'Social Media'      },
    { src: '/images/services/servicos-design-grafico.jpg', label: 'Design Gráfico'    },
    { src: '/images/services/servicos-identidade.jpg',     label: 'Identidade Visual' },
];

export default function ServicesSection() {
    const [current, setCurrent] = useState(0);
    const total = slides.length;

    /* ── drag state ── */
    const x = useMotionValue(0);
    const dragStartX = useRef(0);
    const isDragging = useRef(false);

    const goTo = (idx: number) => setCurrent(Math.max(0, Math.min(idx, total - 1)));
    const prev = () => goTo(current - 1);
    const next = () => goTo(current + 1);

    const handleDragStart = () => {
        dragStartX.current = x.get();
        isDragging.current = true;
    };

    const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
        isDragging.current = false;
        if (info.offset.x < -60) next();
        else if (info.offset.x > 60) prev();
        animate(x, 0, { duration: 0.15 });
    };

    return (
        <section id="services" className="section" aria-label="Serviços oferecidos">
            {/* bg accent */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    top: '50%', left: '50%',
                    transform: 'translate(-50%,-50%)',
                    width: 600, height: 600,
                    background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }}
            />

            <div className="container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 56 }}
                >
                    <span className="section-tag">O que fazemos</span>
                    <h2 className="section-title">
                        Serviços que{' '}
                        <span className="gradient-text">transformam</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Do conceito à execução — design que comunica, impressiona e gera resultados.
                    </p>
                </motion.div>

                {/* Carousel wrapper */}
                <div style={{ position: 'relative', maxWidth: 360, margin: '0 auto' }}>
                    {/* Card */}
                    <motion.div
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.12}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        style={{
                            x,
                            borderRadius: 24,
                            overflow: 'hidden',
                            cursor: 'grab',
                            userSelect: 'none',
                            border: '1px solid rgba(168,85,247,0.18)',
                            boxShadow: '0 8px 60px rgba(124,58,237,0.18)',
                            background: '#0a0010',
                            touchAction: 'pan-y',
                        }}
                        whileTap={{ cursor: 'grabbing' }}
                    >
                        <div style={{ position: 'relative', width: '100%', paddingBottom: '177.78%' }}>
                            {slides.map((slide, i) => (
                                <motion.div
                                    key={slide.src}
                                    initial={false}
                                    animate={{
                                        opacity: i === current ? 1 : 0,
                                        scale: i === current ? 1 : 0.97,
                                    }}
                                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        pointerEvents: i === current ? 'auto' : 'none',
                                    }}
                                >
                                    <Image
                                        src={slide.src}
                                        alt={slide.label}
                                        fill
                                        sizes="360px"
                                        style={{ objectFit: 'cover', objectPosition: 'top' }}
                                        draggable={false}
                                        priority={i === 0}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Arrow prev */}
                    {current > 0 && (
                        <button
                            onClick={prev}
                            aria-label="Serviço anterior"
                            style={{
                                position: 'absolute',
                                left: -20,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                width: 40, height: 40,
                                borderRadius: '50%',
                                background: 'rgba(13,0,32,0.85)',
                                border: '1px solid rgba(168,85,247,0.4)',
                                color: '#fff',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(8px)',
                                zIndex: 10,
                                transition: 'all 0.2s',
                            }}
                        >
                            <ChevronLeft size={18} />
                        </button>
                    )}

                    {/* Arrow next */}
                    {current < total - 1 && (
                        <button
                            onClick={next}
                            aria-label="Próximo serviço"
                            style={{
                                position: 'absolute',
                                right: -20,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                width: 40, height: 40,
                                borderRadius: '50%',
                                background: 'rgba(13,0,32,0.85)',
                                border: '1px solid rgba(168,85,247,0.4)',
                                color: '#fff',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backdropFilter: 'blur(8px)',
                                zIndex: 10,
                                transition: 'all 0.2s',
                            }}
                        >
                            <ChevronRight size={18} />
                        </button>
                    )}

                    {/* Dots + label */}
                    <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {slides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goTo(i)}
                                    aria-label={`Ir para ${slides[i].label}`}
                                    style={{
                                        width: i === current ? 24 : 8,
                                        height: 8,
                                        borderRadius: 100,
                                        background: i === current
                                            ? 'linear-gradient(90deg, #7c3aed, #a855f7)'
                                            : 'rgba(168,85,247,0.25)',
                                        border: 'none',
                                        cursor: 'pointer',
                                        padding: 0,
                                        transition: 'all 0.3s ease',
                                    }}
                                />
                            ))}
                        </div>
                        <span style={{
                            fontSize: '0.8rem',
                            color: 'var(--text-muted)',
                            letterSpacing: '0.05em',
                        }}>
                            {slides[current].label}
                        </span>
                    </div>
                </div>

                {/* Hint de arrastar — some depois do primeiro slide */}
                {current === 0 && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: 0.8 }}
                        style={{
                            textAlign: 'center',
                            marginTop: 16,
                            fontSize: '0.78rem',
                            color: 'rgba(168,85,247,0.5)',
                            letterSpacing: '0.04em',
                        }}
                    >
                        ← arraste ou clique nas setas para navegar →
                    </motion.p>
                )}
            </div>
        </section>
    );
}
