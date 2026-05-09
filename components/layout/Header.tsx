'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Serviços', href: '#services' },
    { label: 'Como funciona', href: '#processo' },
    { label: 'Portfólio', href: '#portfolio' },
    { label: 'Planos', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contact' },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on Escape key
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [menuOpen]);

    return (
        <header
            role="banner"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: '0 24px',
                transition: 'all 0.3s ease',
                background: scrolled ? 'rgba(6, 0, 15, 0.85)' : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                borderBottom: scrolled
                    ? '1px solid rgba(168, 85, 247, 0.1)'
                    : '1px solid transparent',
            }}
        >
            <div
                style={{
                    maxWidth: 1200,
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: 72,
                }}
            >
                {/* Logo */}
                <Link href="/" style={{ textDecoration: 'none' }} aria-label="Maker Up Studio — página inicial">
                    <span
                        style={{
                            fontFamily: 'var(--font-inter), Inter, sans-serif',
                            fontWeight: 800,
                            fontSize: '1.3rem',
                            letterSpacing: '-0.03em',
                        }}
                    >
                        <span className="gradient-text">Maker</span>
                        <span style={{ color: '#fff' }}>Up</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav
                    aria-label="Navegação principal"
                    style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                    className="hidden-mobile"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            style={{
                                color: 'var(--text-muted)',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: 500,
                                padding: '8px 14px',
                                borderRadius: 8,
                                transition: 'color 0.2s ease, background 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.color = '#fff';
                                (e.currentTarget as HTMLElement).style.background = 'rgba(168,85,247,0.08)';
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                                (e.currentTarget as HTMLElement).style.background = 'transparent';
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* CTA + Hamburger */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <a
                        href="#contact"
                        className="btn-primary hidden-mobile"
                        style={{ padding: '10px 22px', fontSize: '0.875rem' }}
                    >
                        Fale Conosco
                    </a>
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="show-mobile"
                        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-nav"
                        style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 8 }}
                    >
                        {menuOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <nav
                    id="mobile-nav"
                    role="navigation"
                    aria-label="Navegação mobile"
                    style={{
                        background: 'rgba(6, 0, 15, 0.98)',
                        backdropFilter: 'blur(20px)',
                        padding: '16px 24px 24px',
                        borderTop: '1px solid rgba(168, 85, 247, 0.1)',
                    }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            style={{
                                display: 'block',
                                color: 'var(--text-muted)',
                                textDecoration: 'none',
                                padding: '12px 0',
                                fontSize: '1rem',
                                fontWeight: 500,
                                borderBottom: '1px solid rgba(255,255,255,0.05)',
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="btn-primary"
                        style={{ marginTop: 16, display: 'inline-flex' }}
                        onClick={() => setMenuOpen(false)}
                    >
                        Fale Conosco
                    </a>
                </nav>
            )}
        </header>
    );
}
