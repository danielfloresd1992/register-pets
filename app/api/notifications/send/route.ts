import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        if (!body.email || !body.message) {
            return NextResponse.json({ error: 'Faltan datos obligatorios' }, { status: 400 });
        }
        // Simulación de envío de notificación
        // Aquí podrías integrar un servicio real de email o SMS
        return NextResponse.json({ ok: true, sent: true });
    } catch (err: any) {
        return NextResponse.json({ error: err?.message || 'Error al enviar notificación' }, { status: 400 });
    }
}
