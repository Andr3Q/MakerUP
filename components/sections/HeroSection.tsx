'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

/* ── Stat counter ── */
function StatItem({ value, label }: { value: string; label: string }) {
    return (
        <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                <span className="gradient-text">{value}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>
        </div>
    );
}

/* ── Main Hero ── */
export default function HeroSection() {
    return (
        <section
            id="hero"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                paddingTop: 80,
            }}
        >
            <div className="container" style={{ position: 'relative', zIndex: 3 }}>
                <div style={{ maxWidth: 680 }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                        <span className="section-tag">✦ Studio de Design Premium</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        style={{
                            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
                            fontWeight: 900,
                            lineHeight: 1.05,
                            marginTop: 16,
                            marginBottom: 24,
                            letterSpacing: '-0.03em',
                        }}
                    >
                        Design que{' '}
                        <span className="gradient-text glow-text">converte</span>
                        <br />e impressiona.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{
                            fontSize: '1.15rem',
                            color: 'var(--text-muted)',
                            maxWidth: 520,
                            lineHeight: 1.75,
                            marginBottom: 40,
                        }}
                    >
                        Transformamos marcas em experiências visuais que geram resultados.
                        Do branding ao digital — criamos com propósito e obsessão por qualidade.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
                    >
                        <a href="#pricing" className="btn-primary">Ver Planos <ArrowRight size={16} /></a>
                        <a href="#portfolio" className="btn-outline"><Play size={14} /> Nosso Trabalho</a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        style={{
                            display: 'flex',
                            gap: 40,
                            marginTop: 56,
                            paddingTop: 40,
                            borderTop: '1px solid rgba(255,255,255,0.06)',
                            flexWrap: 'wrap',
                        }}
                    >
                        <StatItem value="120+" label="Projetos entregues" />
                        <StatItem value="98%" label="Clientes satisfeitos" />
                        <StatItem value="5★" label="Avaliação média" />
                    </motion.div>
                </div>
            </div>

            {/* Bottom fade */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0, left: 0, right: 0,
                    height: 200,
                    background: 'linear-gradient(to top, var(--bg-primary), transparent)',
                    zIndex: 4,
                    pointerEvents: 'none',
                }}
            />
        </section>
    );
}
