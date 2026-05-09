'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, User, MessageSquare, Loader2, AlertCircle } from 'lucide-react';

type FormState = { name: string; email: string; message: string };
type Status = 'idle' | 'loading' | 'success' | 'error';

function InputField({
    id,
    label,
    icon,
    type = 'text',
    placeholder,
    value,
    onChange,
    as,
    rows,
}: {
    id: string;
    label: string;
    icon: React.ReactNode;
    type?: string;
    placeholder: string;
    value: string;
    onChange: (v: string) => void;
    as?: 'textarea';
    rows?: number;
}) {
    const baseStyle: React.CSSProperties = {
        width: '100%',
        padding: '14px 16px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(168,85,247,0.2)',
        borderRadius: 10,
        color: '#fff',
        fontSize: '0.9rem',
        outline: 'none',
        fontFamily: 'Space Grotesk, sans-serif',
        transition: 'border-color 0.2s',
        boxSizing: 'border-box',
    };

    return (
        <div>
            <label
                htmlFor={id}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    marginBottom: 8,
                    fontWeight: 500,
                }}
            >
                {icon}
                {label}
            </label>
            {as === 'textarea' ? (
                <textarea
                    id={id}
                    name={id}
                    required
                    rows={rows ?? 5}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    style={{ ...baseStyle, resize: 'vertical' }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.6)'; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.2)'; }}
                />
            ) : (
                <input
                    id={id}
                    name={id}
                    type={type}
                    required
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    style={baseStyle}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.6)'; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(168,85,247,0.2)'; }}
                />
            )}
        </div>
    );
}

export default function ContactSection() {
    const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
    const [honeypot, setHoneypot] = useState('');
    const [status, setStatus] = useState<Status>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const set = (field: keyof FormState) => (value: string) =>
        setForm((prev) => ({ ...prev, [field]: value }));

    const handle = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (status === 'loading') return;

        // Basic client-side validation
        if (form.name.trim().length < 2) { setStatus('error'); setErrorMsg('Digite seu nome completo.'); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setStatus('error'); setErrorMsg('E-mail inválido.'); return; }
        if (form.message.trim().length < 10) { setStatus('error'); setErrorMsg('A mensagem precisa ter ao menos 10 caracteres.'); return; }

        setStatus('loading');
        setErrorMsg('');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, honeypot }),
            });
            const data = await res.json();

            if (!res.ok || !data.ok) {
                setStatus('error');
                setErrorMsg(data.error ?? 'Algo deu errado. Tente novamente.');
            } else {
                setStatus('success');
            }
        } catch {
            setStatus('error');
            setErrorMsg('Falha de conexão. Verifique sua internet e tente novamente.');
        }
    };

    return (
        <section id="contact" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
            <div
                style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0,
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
                    <span className="section-tag">Contato</span>
                    <h2 className="section-title">
                        Vamos criar algo{' '}
                        <span className="gradient-text">incrível juntos</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Conte-nos sobre seu projeto. Respondemos em até 24 horas.
                    </p>
                </motion.div>

                <div style={{ maxWidth: 640, margin: '0 auto' }}>
                    <AnimatePresence mode="wait">
                        {status === 'success' ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass-card glow-border"
                                style={{ padding: 60, textAlign: 'center' }}
                            >
                                <div style={{ fontSize: '3rem', marginBottom: 16 }}>✦</div>
                                <h3
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 700,
                                        fontSize: '1.4rem',
                                        marginBottom: 12,
                                        color: '#fff',
                                    }}
                                >
                                    Mensagem enviada!
                                </h3>
                                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                                    Obrigado pelo contato. Nossa equipe responderá em breve.
                                </p>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                onSubmit={handle}
                                className="glass-card"
                                style={{ padding: 40, display: 'flex', flexDirection: 'column', gap: 20 }}
                                noValidate
                            >
                                {/* Honeypot anti-spam (oculto de usuários) */}
                                <input
                                    type="text"
                                    name="website"
                                    value={honeypot}
                                    onChange={(e) => setHoneypot(e.target.value)}
                                    tabIndex={-1}
                                    aria-hidden="true"
                                    style={{ display: 'none' }}
                                />

                                <InputField
                                    id="contact-name"
                                    label="Nome"
                                    icon={<User size={14} color="#a855f7" aria-hidden />}
                                    placeholder="Seu nome completo"
                                    value={form.name}
                                    onChange={set('name')}
                                />

                                <InputField
                                    id="contact-email"
                                    label="E-mail"
                                    icon={<Mail size={14} color="#a855f7" aria-hidden />}
                                    type="email"
                                    placeholder="seu@email.com"
                                    value={form.email}
                                    onChange={set('email')}
                                />

                                <InputField
                                    id="contact-message"
                                    label="Mensagem"
                                    icon={<MessageSquare size={14} color="#a855f7" aria-hidden />}
                                    as="textarea"
                                    rows={5}
                                    placeholder="Fale sobre seu projeto, objetivo ou dúvida..."
                                    value={form.message}
                                    onChange={set('message')}
                                />

                                {/* Error feedback */}
                                <AnimatePresence>
                                    {status === 'error' && errorMsg && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 8,
                                                padding: '12px 16px',
                                                borderRadius: 10,
                                                background: 'rgba(239,68,68,0.1)',
                                                border: '1px solid rgba(239,68,68,0.3)',
                                                color: '#fca5a5',
                                                fontSize: '0.875rem',
                                            }}
                                            role="alert"
                                        >
                                            <AlertCircle size={15} style={{ flexShrink: 0 }} />
                                            {errorMsg}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <button
                                    type="submit"
                                    className="btn-primary"
                                    style={{ justifyContent: 'center', opacity: status === 'loading' ? 0.7 : 1 }}
                                    disabled={status === 'loading'}
                                    aria-label={status === 'loading' ? 'Enviando mensagem…' : 'Enviar mensagem'}
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} />
                                            Enviando…
                                        </>
                                    ) : (
                                        <>Enviar Mensagem <Send size={15} /></>
                                    )}
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>


        </section>
    );
}
