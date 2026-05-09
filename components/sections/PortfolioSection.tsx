'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';

const projects = [
    {
        title: 'Açaí do Carioca',
        category: 'Branding & Identidade Visual',
        description: 'Açaiteria',
        imageSrc: '/images/portfolio/acai-do-carioca.png',
        accentColor: '#e040fb',
    },
    {
        title: 'IsPoiler',
        category: 'Branding & Design Digital',
        description: 'Canal no Youtube',
        imageSrc: '/images/portfolio/ispoiler.png',
        accentColor: '#5c9bd6',
    },
    {
        title: 'Prosper Consultoria',
        category: 'Branding & Identidade Visual',
        description: 'Empresa de Contabilidade',
        imageSrc: '/images/portfolio/prosper-consultoria.png',
        accentColor: '#c9a227',
    },
    {
        title: 'Casamento Marina e Gabriel',
        category: 'Design para Eventos',
        description: 'Convite & Material Gráfico',
        imageSrc: '/images/portfolio/casamento-marina-gabriel.png',
        accentColor: '#d4a5a5',
    },
];

type Project = typeof projects[0];

/* ── Modal ── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 1000,
                background: 'rgba(4, 0, 12, 0.92)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
            }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.93, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.93, y: 20 }}
                transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: 'rgba(13, 0, 32, 0.97)',
                    border: `1px solid ${project.accentColor}44`,
                    borderRadius: 24,
                    overflow: 'hidden',
                    maxWidth: 460,
                    width: '100%',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    scrollbarWidth: 'none',
                    boxShadow: `0 0 80px ${project.accentColor}22, 0 40px 80px rgba(0,0,0,0.7)`,
                    position: 'relative',
                }}
            >
                {/* Close */}
                <button
                    onClick={onClose}
                    aria-label="Fechar"
                    style={{
                        position: 'absolute',
                        top: 14, right: 14,
                        zIndex: 10,
                        width: 34, height: 34,
                        borderRadius: '50%',
                        background: 'rgba(0,0,0,0.65)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        color: '#fff',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(8px)',
                    }}
                >
                    <X size={15} />
                </button>

                {/* Image */}
                <div style={{ position: 'relative', width: '100%', paddingBottom: '125%', background: '#0a0010' }}>
                    <Image
                        src={project.imageSrc}
                        alt={project.title}
                        fill
                        sizes="460px"
                        style={{ objectFit: 'cover', objectPosition: 'top' }}
                    />
                    <div
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            bottom: 0, left: 0, right: 0,
                            height: '28%',
                            background: 'linear-gradient(to top, rgba(13,0,32,1), transparent)',
                            pointerEvents: 'none',
                        }}
                    />
                </div>

                {/* Info + CTA */}
                <div style={{ padding: '20px 24px 28px' }}>
                    <span style={{
                        fontSize: '0.65rem', fontWeight: 700,
                        letterSpacing: '0.12em', textTransform: 'uppercase',
                        color: project.accentColor,
                    }}>
                        {project.category}
                    </span>
                    <h3 style={{
                        fontFamily: 'var(--font-inter), Inter, sans-serif',
                        fontWeight: 700, fontSize: '1.2rem',
                        marginTop: 6, marginBottom: 4, color: '#fff',
                    }}>
                        {project.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginBottom: 22 }}>
                        {project.description}
                    </p>
                    <a
                        href="#contact"
                        onClick={onClose}
                        className="btn-primary"
                        style={{ width: '100%', justifyContent: 'center', padding: '12px 20px', fontSize: '0.9rem' }}
                    >
                        <MessageCircle size={15} /> Quero algo assim
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
}

/* ── Section ── */
export default function PortfolioSection() {
    const [selected, setSelected] = useState<Project | null>(null);

    return (
        <section id="portfolio" className="section" aria-label="Portfólio de projetos">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 64 }}
                >
                    <span className="section-tag">Nosso Trabalho</span>
                    <h2 className="section-title">
                        Cases que{' '}
                        <span className="gradient-text">falam por si</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Projetos reais, resultados reais. Cada entrega é uma obsessão por qualidade e impacto.
                    </p>
                </motion.div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: 20,
                        maxWidth: 720,
                        margin: '0 auto',
                    }}
                    className="portfolio-grid"
                >
                    {projects.map((project, i) => (
                        <motion.article
                            key={project.imageSrc}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ y: -6, scale: 1.01 }}
                            onClick={() => setSelected(project)}
                            role="button"
                            tabIndex={0}
                            aria-label={`Ver projeto: ${project.title}`}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelected(project); }}
                            style={{
                                borderRadius: 20,
                                overflow: 'hidden',
                                cursor: 'pointer',
                                position: 'relative',
                                background: 'rgba(255,255,255,0.03)',
                                border: `1px solid ${project.accentColor}33`,
                                boxShadow: `0 4px 32px ${project.accentColor}11`,
                            }}
                        >
                            {/* Imagem */}
                            <div style={{
                                position: 'relative', width: '100%',
                                paddingBottom: '125%', overflow: 'hidden', background: '#0a0010',
                            }}>
                                <Image
                                    src={project.imageSrc}
                                    alt={`Projeto ${project.title} — ${project.description}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 360px"
                                    style={{ objectFit: 'cover', objectPosition: 'top' }}
                                />
                                <div aria-hidden="true" style={{
                                    position: 'absolute', bottom: 0, left: 0, right: 0,
                                    height: '35%',
                                    background: 'linear-gradient(to top, rgba(6,0,15,0.95), transparent)',
                                    pointerEvents: 'none',
                                }} />

                                {/* Hover overlay */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileHover={{ opacity: 1 }}
                                    aria-hidden="true"
                                    style={{
                                        position: 'absolute', inset: 0,
                                        background: `${project.accentColor}22`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        backdropFilter: 'blur(2px)',
                                    }}
                                >
                                    <span style={{
                                        color: '#fff', fontWeight: 600, fontSize: '0.875rem',
                                        padding: '10px 24px',
                                        border: '1px solid rgba(255,255,255,0.5)',
                                        borderRadius: 100,
                                        background: 'rgba(0,0,0,0.4)',
                                    }}>
                                        Ver Projeto
                                    </span>
                                </motion.div>
                            </div>

                            {/* Info */}
                            <div style={{ padding: '14px 18px 18px' }}>
                                <span style={{
                                    fontSize: '0.65rem', fontWeight: 700,
                                    letterSpacing: '0.12em', textTransform: 'uppercase',
                                    color: project.accentColor, opacity: 0.9,
                                }}>
                                    {project.category}
                                </span>
                                <h3 style={{
                                    fontFamily: 'var(--font-inter), Inter, sans-serif',
                                    fontWeight: 700, fontSize: '1.05rem',
                                    marginTop: 6, marginBottom: 4, color: '#fff',
                                }}>
                                    {project.title}
                                </h3>
                                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', margin: 0 }}>
                                    {project.description}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selected && (
                    <ProjectModal project={selected} onClose={() => setSelected(null)} />
                )}
            </AnimatePresence>
        </section>
    );
}
