import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        if (!body.ownerId || !body.amount || !body.description) {
            return NextResponse.json({ error: 'Faltan datos obligatorios' }, { status: 400 });
        }
        // Aquí podrías guardar la venta en la base de datos
        // Simulación de respuesta
        return NextResponse.json({ ok: true, sale: { ...body, id: Math.floor(Math.random() * 10000) } }, { status: 201 });
    } catch (err: any) {
        return NextResponse.json({ error: err?.message || 'Error al registrar venta' }, { status: 400 });
    }
}
