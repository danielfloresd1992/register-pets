import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function GET() {
    // Simulación de eventos de agenda
    const events = [
        { id: 1, title: 'Vacuna Buster', date: '2026-03-04', time: '10:00', pet: 'Buster', owner: 'Juan Pérez' },
        { id: 2, title: 'Revisión Luna', date: '2026-03-04', time: '12:00', pet: 'Luna', owner: 'Ana Gómez' },
        { id: 3, title: 'Cirugía Max', date: '2026-03-05', time: '09:00', pet: 'Max', owner: 'Carlos Ruiz' },
    ];
    return NextResponse.json({ events });
}

export async function POST(request: Request) {
    // Aquí podrías guardar el evento en la base de datos
    return NextResponse.json({ ok: true });
}
