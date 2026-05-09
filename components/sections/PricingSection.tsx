'use client';

import { motion } from 'framer-motion';
import { Check, Zap, Star } from 'lucide-react';

const plans = [
    {
        name: 'Starter',
        price: 'R$ 300',
        tag: null,
        description: 'Perfeito para quem está começando e precisa de uma base sólida.',
        color: '#6d28d9',
        features: [
            '1 peça de design',
            'Até 2 revisões',
            'Entrega em 5 dias úteis',
            'Arquivo editável',
            'Suporte por e-mail',
        ],
    },
    {
        name: 'Growth',
        price: 'R$ 500',
        tag: 'Mais Popular',
        description: 'O melhor custo-benefício para marcas que querem crescer.',
        color: '#7c3aed',
        features: [
            'Até 4 peças de design',
            'Revisões ilimitadas',
            'Entrega em 3 dias úteis',
            'Todos os arquivos editáveis',
            'Suporte prioritário',
            'Kit para redes sociais',
        ],
    },
    {
        name: 'Pro',
        price: 'R$ 1.500',
        tag: null,
        description: 'Solução completa para marcas que buscam excelência e escala.',
        color: '#5b21b6',
        features: [
            'Projeto completo de branding',
            'Revisões ilimitadas',
            'Entrega expressa',
            'Manual de marca completo',
            'Suporte dedicado',
            'Motion design incluso',
            'Gerente de projeto exclusivo',
        ],
    },
];

export default function PricingSection() {
    return (
        <section id="pricing" className="section" style={{ background: 'var(--bg-secondary)' }} aria-label="Planos e preços">
            {/* gradient accent */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)',
                }}
            />
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)',
                }}
            />

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 64 }}
                >
                    <span className="section-tag">Investimento</span>
                    <h2 className="section-title">
                        Planos para cada{' '}
                        <span className="gradient-text">momento</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Escolha o plano ideal para o seu negócio. Sem surpresas, sem taxas ocultas.
                    </p>
                </motion.div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: 24,
                        alignItems: 'stretch',
                    }}
                >
                    {plans.map((plan, i) => {
                        const isPopular = plan.tag === 'Mais Popular';
                        return (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                style={{
                                    position: 'relative',
                                    padding: 36,
                                    borderRadius: 20,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    background: isPopular
                                        ? 'linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(109,40,217,0.1) 100%)'
                                        : 'var(--bg-card)',
                                    border: isPopular
                                        ? '1px solid rgba(168,85,247,0.5)'
                                        : '1px solid rgba(168,85,247,0.12)',
                                    backdropFilter: 'blur(16px)',
                                    boxShadow: isPopular
                                        ? '0 0 60px rgba(124,58,237,0.25), 0 20px 60px rgba(0,0,0,0.4)'
                                        : '0 8px 32px rgba(0,0,0,0.3)',
                                    transform: isPopular ? 'scale(1.03)' : 'scale(1)',
                                }}
                            >
                                {/* Popular badge */}
                                {isPopular && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: -14,
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            padding: '4px 20px',
                                            background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                                            borderRadius: 100,
                                            fontSize: '0.75rem',
                                            fontWeight: 700,
                                            color: '#fff',
                                            letterSpacing: '0.05em',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 6,
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        <Star size={11} fill="#fff" /> {plan.tag}
                                    </div>
                                )}

                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                                        <div
                                            style={{
                                                width: 36,
                                                height: 36,
                                                borderRadius: 10,
                                                background: `${plan.color}33`,
                                                border: `1px solid ${plan.color}66`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#c084fc',
                                            }}
                                        >
                                            <Zap size={16} />
                                        </div>
                                        <h3
                                            style={{
                                                fontFamily: 'var(--font-inter), Inter, sans-serif',
                                                fontWeight: 700,
                                                fontSize: '1rem',
                                                color: '#fff',
                                            }}
                                        >
                                            {plan.name}
                                        </h3>
                                    </div>

                                    <div style={{ marginBottom: 12 }}>
                                        <span
                                            className={isPopular ? 'gradient-text' : ''}
                                            style={{
                                                fontFamily: 'Inter, sans-serif',
                                                fontWeight: 900,
                                                fontSize: '2.8rem',
                                                color: isPopular ? undefined : '#fff',
                                                letterSpacing: '-0.03em',
                                            }}
                                        >
                                            {plan.price}
                                        </span>
                                    </div>

                                    <p
                                        style={{
                                            color: 'var(--text-muted)',
                                            fontSize: '0.875rem',
                                            lineHeight: 1.6,
                                            marginBottom: 28,
                                        }}
                                    >
                                        {plan.description}
                                    </p>

                                    <div
                                        style={{
                                            height: 1,
                                            background: 'rgba(255,255,255,0.06)',
                                            marginBottom: 24,
                                        }}
                                    />

                                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
                                        {plan.features.map((f, j) => (
                                            <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                                <div
                                                    style={{
                                                        width: 20,
                                                        height: 20,
                                                        borderRadius: 6,
                                                        background: 'rgba(168,85,247,0.15)',
                                                        border: '1px solid rgba(168,85,247,0.3)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <Check size={11} color="#a855f7" strokeWidth={3} />
                                                </div>
                                                <span style={{ fontSize: '0.875rem', color: '#cbd5e1' }}>{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div style={{ marginTop: 'auto' }}>
                                    <a
                                        href="#contact"
                                        className={isPopular ? 'btn-primary' : 'btn-outline'}
                                        style={{ width: '100%', justifyContent: 'center' }}
                                    >
                                        Escolher Plano
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
