'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: 'Quanto tempo leva para receber meu design?',
        answer: 'Depende do plano. No Starter, entregamos em até 5 dias úteis. No Growth, em até 3 dias úteis. No Pro, temos entrega expressa com prazo acordado no briefing.',
    },
    {
        question: 'Como faço para enviar o briefing?',
        answer: 'Após o contato inicial pelo formulário ou WhatsApp, enviamos um formulário de briefing completo. Você preenche no seu tempo e, a partir daí, já começamos a trabalhar.',
    },
    {
        question: 'Quantas revisões estão incluídas?',
        answer: 'O plano Starter inclui até 2 revisões. Os planos Growth e Pro têm revisões ilimitadas — trabalhamos até você ficar 100% satisfeito.',
    },
    {
        question: 'Que formatos de arquivo vou receber?',
        answer: 'Entregamos os arquivos finais em PNG, JPG e PDF de alta resolução. Todos os planos incluem também os arquivos editáveis (AI ou PSD), para você ter autonomia total.',
    },
    {
        question: 'Trabalham com negócios de qualquer segmento?',
        answer: 'Sim! Já atendemos desde açaiterias e confeitarias até consultorias e criadores de conteúdo. O design é adaptado ao tom e identidade de cada negócio.',
    },
    {
        question: 'Como funciona o pagamento?',
        answer: 'Aceitamos Pix, transferência bancária e cartão de crédito. Projetos menores são pagos integralmente na aprovação. Projetos maiores (plano Pro) podem ser divididos em 50% na aprovação e 50% na entrega.',
    },
    {
        question: 'Posso contratar apenas uma peça avulsa?',
        answer: 'Sim, o plano Starter é justamente para isso. Se precisar de algo mais específico ou fora dos planos, é só entrar em contato que montamos uma proposta personalizada.',
    },
];

function FAQItem({ question, answer, isOpen, onToggle }: {
    question: string;
    answer: string;
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <div
            style={{
                borderRadius: 14,
                background: isOpen ? 'rgba(124,58,237,0.08)' : 'var(--bg-card)',
                border: isOpen ? '1px solid rgba(168,85,247,0.35)' : '1px solid rgba(168,85,247,0.1)',
                overflow: 'hidden',
                transition: 'background 0.3s, border-color 0.3s',
            }}
        >
            <button
                onClick={onToggle}
                aria-expanded={isOpen}
                style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    padding: '20px 24px',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                }}
            >
                <span
                    style={{
                        fontFamily: 'var(--font-inter), Inter, sans-serif',
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        color: isOpen ? '#fff' : '#e2e8f0',
                        lineHeight: 1.4,
                    }}
                >
                    {question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ flexShrink: 0, color: isOpen ? '#a855f7' : '#64748b' }}
                >
                    <ChevronDown size={18} />
                </motion.div>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                    >
                        <p
                            style={{
                                padding: '0 24px 20px',
                                fontSize: '0.875rem',
                                color: 'var(--text-muted)',
                                lineHeight: 1.75,
                            }}
                        >
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

    return (
        <section id="faq" className="section" aria-label="Perguntas frequentes">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 64 }}
                >
                    <span className="section-tag">FAQ</span>
                    <h2 className="section-title">
                        Perguntas{' '}
                        <span className="gradient-text">frequentes</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Ficou com dúvida? Aqui estão as respostas para o que mais nos perguntam.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    style={{
                        maxWidth: 760,
                        margin: '0 auto',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                    }}
                >
                    {faqs.map((faq, i) => (
                        <FAQItem
                            key={i}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === i}
                            onToggle={() => toggle(i)}
                        />
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{ textAlign: 'center', marginTop: 48 }}
                >
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16 }}>
                        Não encontrou sua dúvida?
                    </p>
                    <a href="#contact" className="btn-outline">Falar com a equipe</a>
                </motion.div>
            </div>
        </section>
    );
}
