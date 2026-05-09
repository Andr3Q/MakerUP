'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Carla Mendes',
        role: 'Dona — Açaí do Carioca',
        text: 'A Rafa transformou completamente a identidade da minha açaiteria. As peças ficaram lindas, profissionais e minhas clientes sempre perguntam quem fez. Valeu muito cada centavo!',
        stars: 5,
        accent: '#e040fb',
        initials: 'CM',
    },
    {
        name: 'Lucas Ferreira',
        role: 'Criador de Conteúdo — IsPoiler',
        text: 'Precisava de uma identidade visual forte pro meu canal e a Maker Up entregou além do esperado. O processo foi rápido, sem dor de cabeça, e o resultado foi incrível.',
        stars: 5,
        accent: '#5c9bd6',
        initials: 'LF',
    },
    {
        name: 'Ana Paula Costa',
        role: 'Sócia — Prosper Consultoria',
        text: 'Nossa empresa transmitia uma imagem muito amadora. Depois do branding com a Rafa, fechamos contratos maiores. Os clientes passaram a nos enxergar de outro jeito.',
        stars: 5,
        accent: '#c9a227',
        initials: 'AP',
    },
    {
        name: 'Fernanda Lima',
        role: 'Empreendedora Digital',
        text: 'Contratei o plano Growth pra meu negócio de skincare e em 3 dias tinha tudo pronto. Entrega super rápida, revisões sem estresse e um resultado que parece de agência grande.',
        stars: 5,
        accent: '#a855f7',
        initials: 'FL',
    },
    {
        name: 'Rodrigo Alves',
        role: 'Fotógrafo',
        text: 'Precisava de peças de social media que combinassem com meu estilo. A Rafa captou exatamente a vibe que eu queria. Recomendo demais pra quem quer resultado de verdade.',
        stars: 5,
        accent: '#34d399',
        initials: 'RA',
    },
    {
        name: 'Juliana Rocha',
        role: 'Confeiteira',
        text: 'Minha confeitaria ficou com uma identidade visual de dar inveja. As peças chamam muito atenção no Instagram e meu número de seguidores cresceu bastante depois do rebranding.',
        stars: 5,
        accent: '#f472b6',
        initials: 'JR',
    },
];

function Stars({ count }: { count: number }) {
    return (
        <div style={{ display: 'flex', gap: 3 }}>
            {Array.from({ length: count }).map((_, i) => (
                <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />
            ))}
        </div>
    );
}

export default function TestimonialsSection() {
    return (
        <section id="depoimentos" className="section" aria-label="Depoimentos de clientes">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 64 }}
                >
                    <span className="section-tag">Depoimentos</span>
                    <h2 className="section-title">
                        Clientes que{' '}
                        <span className="gradient-text">confiam na gente</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Resultados reais de quem apostou no design como investimento, não como gasto.
                    </p>
                </motion.div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: 24,
                    }}
                >
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            style={{
                                padding: '28px 28px 24px',
                                borderRadius: 20,
                                background: 'var(--bg-card)',
                                border: `1px solid ${t.accent}22`,
                                backdropFilter: 'blur(16px)',
                                boxShadow: `0 4px 32px ${t.accent}0d`,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 16,
                                transition: 'border-color 0.3s, box-shadow 0.3s',
                            }}
                            whileHover={{
                                y: -4,
                                transition: { duration: 0.2 },
                            }}
                        >
                            {/* Quote icon */}
                            <div
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 10,
                                    background: `${t.accent}1a`,
                                    border: `1px solid ${t.accent}33`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: t.accent,
                                    flexShrink: 0,
                                }}
                            >
                                <Quote size={16} />
                            </div>

                            {/* Stars */}
                            <Stars count={t.stars} />

                            {/* Text */}
                            <p
                                style={{
                                    fontSize: '0.9rem',
                                    color: '#cbd5e1',
                                    lineHeight: 1.75,
                                    flex: 1,
                                }}
                            >
                                "{t.text}"
                            </p>

                            {/* Divider */}
                            <div style={{ height: 1, background: 'rgba(255,255,255,0.05)' }} />

                            {/* Author */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div
                                    style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: '50%',
                                        background: `linear-gradient(135deg, ${t.accent}44, ${t.accent}22)`,
                                        border: `1px solid ${t.accent}44`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        color: t.accent,
                                        flexShrink: 0,
                                    }}
                                >
                                    {t.initials}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#fff' }}>
                                        {t.name}
                                    </div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        {t.role}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
