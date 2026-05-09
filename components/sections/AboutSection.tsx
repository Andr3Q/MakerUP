'use client';

import { motion, useMotionValue, animate } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
    { src: '/images/about/sobre-intro.jpg',   label: 'Quem somos'   },
    { src: '/images/about/sobre-jornada.jpg', label: 'Nossa Jornada' },
    { src: '/images/about/sobre-missao.jpg',  label: 'Nossa Missão'  },
];

/* ── Mini carrossel reutilizável ── */
function AboutCarousel() {
    const [current, setCurrent] = useState(0);
    const total = slides.length;
    const x = useMotionValue(0);

    const goTo = (i: number) => setCurrent(Math.max(0, Math.min(i, total - 1)));
    const prev = () => goTo(current - 1);
    const next = () => goTo(current + 1);

    const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
        if (info.offset.x < -60) next();
        else if (info.offset.x > 60) prev();
        animate(x, 0, { duration: 0.15 });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            {/* Card */}
            <div style={{ position: 'relative', width: '100%', maxWidth: 460 }}>
                <motion.div
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.12}
                    onDragEnd={handleDragEnd}
                    style={{
                        x,
                        borderRadius: 20,
                        overflow: 'hidden',
                        cursor: 'grab',
                        userSelect: 'none',
                        border: '1px solid rgba(168,85,247,0.2)',
                        boxShadow: '0 8px 48px rgba(124,58,237,0.2)',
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
                                animate={{ opacity: i === current ? 1 : 0, scale: i === current ? 1 : 0.97 }}
                                transition={{ duration: 0.32, ease: 'easeInOut' }}
                                style={{
                                    position: 'absolute', inset: 0,
                                    pointerEvents: i === current ? 'auto' : 'none',
                                }}
                            >
                                <Image
                                    src={slide.src}
                                    alt={slide.label}
                                    fill
                                    sizes="460px"
                                    style={{ objectFit: 'cover', objectPosition: 'top' }}
                                    draggable={false}
                                    priority={i === 0}
                                />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Seta esquerda */}
                {current > 0 && (
                    <button onClick={prev} aria-label="Anterior"
                        style={{
                            position: 'absolute', left: -16, top: '50%', transform: 'translateY(-50%)',
                            width: 36, height: 36, borderRadius: '50%',
                            background: 'rgba(13,0,32,0.85)', border: '1px solid rgba(168,85,247,0.4)',
                            color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            backdropFilter: 'blur(8px)', zIndex: 10,
                        }}
                    >
                        <ChevronLeft size={16} />
                    </button>
                )}

                {/* Seta direita */}
                {current < total - 1 && (
                    <button onClick={next} aria-label="Próximo"
                        style={{
                            position: 'absolute', right: -16, top: '50%', transform: 'translateY(-50%)',
                            width: 36, height: 36, borderRadius: '50%',
                            background: 'rgba(13,0,32,0.85)', border: '1px solid rgba(168,85,247,0.4)',
                            color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            backdropFilter: 'blur(8px)', zIndex: 10,
                        }}
                    >
                        <ChevronRight size={16} />
                    </button>
                )}
            </div>

            {/* Dots */}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => goTo(i)}
                        aria-label={`Ir para ${slides[i].label}`}
                        style={{
                            width: i === current ? 22 : 8, height: 8,
                            borderRadius: 100, border: 'none', padding: 0, cursor: 'pointer',
                            background: i === current
                                ? 'linear-gradient(90deg, #7c3aed, #a855f7)'
                                : 'rgba(168,85,247,0.25)',
                            transition: 'all 0.3s ease',
                        }}
                    />
                ))}
            </div>

            <span style={{ marginTop: 10, fontSize: '0.78rem', color: 'rgba(168,85,247,0.55)', letterSpacing: '0.04em' }}>
                {slides[current].label}
            </span>
        </div>
    );
}

/* ── Seção Sobre ── */
export default function AboutSection() {
    return (
        <section id="about" className="section">
            <div className="container">
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: 60,
                        alignItems: 'center',
                    }}
                >
                    {/* Esquerda: Texto */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="section-tag">Sobre nós</span>
                        <h2 className="section-title" style={{ marginTop: 16 }}>
                            Somos a Maker Up —{' '}
                            <span className="gradient-text">seu studio de design</span>
                        </h2>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 16, marginTop: 16 }}>
                            Por trás da agência está a <strong style={{ color: '#fff' }}>Rafa</strong> — apaixonada por marketing e design, pronta para dar vida às suas ideias.
                        </p>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 16 }}>
                            A jornada começou em <strong style={{ color: '#fff' }}>2019</strong>, mergulhando de cabeça nos estudos de marketing e design. A <strong style={{ color: '#fff' }}>Maker Up</strong> nasceu da paixão por transformar ideias em realidade e impulsionar negócios para o sucesso.
                        </p>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 32 }}>
                            A missão vai além do design: criar uma <strong style={{ color: '#fff' }}>presença única</strong> para o seu negócio nas redes sociais, fazendo sua marca se destacar e ser lembrada.
                        </p>
                        <a href="#contact" className="btn-primary">
                            Fale com a equipe
                        </a>
                    </motion.div>

                    {/* Direita: Carrossel */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        style={{ display: 'flex', justifyContent: 'center', width: '100%' }}
                    >
                        <AboutCarousel />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
