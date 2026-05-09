import { NextRequest, NextResponse } from 'next/server';

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function bad(error: string, status = 400) {
    return NextResponse.json({ error }, { status });
}

export async function POST(request: NextRequest) {
    // Rejeitar Content-Type diferente de JSON
    const ct = request.headers.get('content-type') ?? '';
    if (!ct.includes('application/json')) {
        return bad('Formato inválido.', 415);
    }

    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return bad('JSON inválido.', 400);
    }

    const { name, email, message, honeypot } = body as Record<string, unknown>;

    // Anti-spam: honeypot preenchido = bot
    if (honeypot) return NextResponse.json({ ok: true });

    // Validações — presença, tipo e limites de tamanho
    if (!name || typeof name !== 'string' || name.trim().length < 2)
        return bad('Nome inválido.');
    if (name.trim().length > 120)
        return bad('Nome muito longo.');

    if (!email || typeof email !== 'string' || !EMAIL_RE.test(email))
        return bad('E-mail inválido.');
    if (email.length > 254)
        return bad('E-mail muito longo.');

    if (!message || typeof message !== 'string' || message.trim().length < 10)
        return bad('Mensagem muito curta (mínimo 10 caracteres).');
    if (message.trim().length > 4000)
        return bad('Mensagem muito longa (máximo 4000 caracteres).');

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
        console.error('[contact] WEB3FORMS_ACCESS_KEY não configurada.');
        return bad('Serviço de e-mail não configurado. Entre em contato pelo WhatsApp.', 503);
    }

    try {
        const res = await fetch(WEB3FORMS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                access_key: accessKey,
                subject: `Novo contato via site — ${name.trim()}`,
                from_name: 'Maker Up Studio — Site',
                name: name.trim(),
                email: email.trim().toLowerCase(),
                message: message.trim(),
            }),
        });

        const data = await res.json();
        if (!data.success) {
            console.error('[contact] Web3Forms error:', data);
            return bad('Falha ao enviar. Tente novamente.', 500);
        }

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error('[contact] Unexpected error:', err);
        return bad('Erro inesperado. Tente novamente.', 500);
    }
}
