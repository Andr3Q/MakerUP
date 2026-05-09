'use client';

import { motion } from 'framer-motion';
import { MessageCircle, FileText, Paintbrush, Rocket } from 'lucide-react';

const steps = [
    {
        number: '01',
        icon: MessageCircle,
        title: 'Briefing',
        description: 'Você nos conta tudo sobre seu negócio, referências e objetivos. Quanto mais detalhe, melhor o resultado.',
        color: '#a855f7',
    },
    {
        number: '02',
        icon: FileText,
        title: 'Proposta',
        description: 'Analisamos o briefing e enviamos uma proposta personalizada com prazo, escopo e investimento.',
        color: '#7c3aed',
    },
    {
        number: '03',
        icon: Paintbrush,
        title: 'Criação',
        description: 'Colocamos a mão na massa. Você acompanha o progresso e pode pedir ajustes a qualquer momento.',
        color: '#c084fc',
    },
    {
        number: '04',
        icon: Rocket,
        title: 'Entrega',
        description: 'Arquivos finais organizados, prontos para usar. Suporte pós-entrega incluso em todos os planos.',
        color: '#a855f7',
    },
];

export default function ProcessSection() {
    return (
        <section id="processo" className="section" style={{ background: 'var(--bg-secondary)' }} aria-label="Como funciona">
            {/* top line */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0,
                    height: 1,
                    background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)',
                }}
            />
            {/* bottom line */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    bottom: 0, left: 0, right: 0,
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
                    style={{ textAlign: 'center', marginBottom: 72 }}
                >
                    <span className="section-tag">Processo</span>
                    <h2 className="section-title">
                        Como{' '}
                        <span className="gradient-text">funciona</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Do primeiro contato à entrega final em 4 passos simples. Sem complicação, sem surpresas.
                    </p>
                </motion.div>

                {/* Steps */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: 24,
                        position: 'relative',
                    }}
                >
                    {/* Connecting line (desktop only) */}
                    <div
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            top: 36,
                            left: '12.5%',
                            right: '12.5%',
                            height: 1,
                            background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.3) 20%, rgba(168,85,247,0.3) 80%, transparent)',
                            pointerEvents: 'none',
                            zIndex: 0,
                        }}
                    />

                    {steps.map((step, i) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    padding: '32px 24px',
                                    borderRadius: 20,
                                    background: 'var(--bg-card)',
                                    border: '1px solid rgba(168,85,247,0.12)',
                                    backdropFilter: 'blur(16px)',
                                    position: 'relative',
                                    zIndex: 1,
                                    transition: 'border-color 0.3s, box-shadow 0.3s',
                                }}
                            >
                                {/* Step number badge */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: -14,
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        padding: '3px 14px',
                                        background: `linear-gradient(135deg, ${step.color}33, ${step.color}1a)`,
                                        border: `1px solid ${step.color}55`,
                                        borderRadius: 100,
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        color: step.color,
                                        letterSpacing: '0.1em',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    {step.number}
                                </div>

                                {/* Icon */}
                                <div
                                    style={{
                                        width: 56,
                                        height: 56,
                                        borderRadius: 16,
                                        background: `${step.color}1a`,
                                        border: `1px solid ${step.color}33`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: step.color,
                                        marginBottom: 20,
                                        marginTop: 8,
                                    }}
                                >
                                    <Icon size={24} />
                                </div>

                                <h3
                                    style={{
                                        fontFamily: 'var(--font-inter), Inter, sans-serif',
                                        fontWeight: 700,
                                        fontSize: '1.1rem',
                                        color: '#fff',
                                        marginBottom: 12,
                                    }}
                                >
                                    {step.title}
                                </h3>
                                <p
                                    style={{
                                        fontSize: '0.875rem',
                                        color: 'var(--text-muted)',
                                        lineHeight: 1.7,
                                    }}
                                >
                                    {step.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    style={{ textAlign: 'center', marginTop: 56 }}
                >
                    <a href="#contact" className="btn-primary">
                        Começar agora
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
