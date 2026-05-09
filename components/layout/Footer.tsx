'use client';

function InstagramIcon({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
        </svg>
    );
}

function LinkedInIcon({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
            <circle cx="4" cy="4" r="2" />
        </svg>
    );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

const socials = [
    {
        label: 'Instagram',
        icon: <InstagramIcon size={18} />,
        href: 'https://instagram.com/makerupstudio', // TODO: atualizar com o @ real
    },
    {
        label: 'LinkedIn',
        icon: <LinkedInIcon size={18} />,
        href: 'https://linkedin.com/company/makerupstudio', // TODO: atualizar com URL real
    },
    {
        label: 'WhatsApp',
        icon: <WhatsAppIcon size={18} />,
        href: 'https://wa.me/5511993528526',
    },
];

export default function Footer() {
    return (
        <footer
            style={{
                borderTop: '1px solid rgba(168, 85, 247, 0.12)',
                padding: '48px 24px',
                background: 'var(--bg-primary)',
            }}
        >
            <div
                style={{
                    maxWidth: 1200,
                    margin: '0 auto',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 28,
                    textAlign: 'center',
                }}
            >
                {/* Logo */}
                <span
                    style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 800,
                        fontSize: '1.5rem',
                        letterSpacing: '-0.03em',
                    }}
                >
                    <span className="gradient-text">Maker</span>
                    <span style={{ color: '#fff' }}> Up</span>
                </span>

                {/* Nav links */}
                <nav style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
                    {[
                        { label: 'Serviços', href: '#servicos' },
                        { label: 'Processo', href: '#processo' },
                        { label: 'Portfólio', href: '#portfolio' },
                        { label: 'Planos', href: '#pricing' },
                        { label: 'FAQ', href: '#faq' },
                        { label: 'Contato', href: '#contact' },
                    ].map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            style={{
                                color: 'var(--text-muted)',
                                textDecoration: 'none',
                                fontSize: '0.875rem',
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Social */}
                <div style={{ display: 'flex', gap: 16 }}>
                    {socials.map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            aria-label={social.label}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 10,
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(168,85,247,0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--text-muted)',
                                textDecoration: 'none',
                                transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget as HTMLElement;
                                el.style.background = 'rgba(168,85,247,0.15)';
                                el.style.borderColor = 'rgba(168,85,247,0.5)';
                                el.style.color = '#fff';
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLElement;
                                el.style.background = 'rgba(255,255,255,0.04)';
                                el.style.borderColor = 'rgba(168,85,247,0.2)';
                                el.style.color = 'var(--text-muted)';
                            }}
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>

                {/* Divider */}
                <div style={{ width: '100%', height: 1, background: 'rgba(255,255,255,0.05)' }} />

                <p style={{ color: 'var(--text-faint)', fontSize: '0.8rem' }}>
                    © {new Date().getFullYear()} Maker Up Studio. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
}
