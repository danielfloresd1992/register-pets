import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        if (!body.petId || !body.diagnosis || !body.treatment || !body.veterinarian) {
            return NextResponse.json({ error: 'Faltan datos obligatorios' }, { status: 400 });
        }
        // Verificar que la mascota exista
        const pet = await prisma.pet.findUnique({ where: { id: Number(body.petId) } });
        if (!pet) return NextResponse.json({ error: 'Mascota no encontrada' }, { status: 404 });
        const record = await prisma.medicalRecord.create({
            data: {
                petId: Number(body.petId),
                diagnosis: body.diagnosis,
                treatment: body.treatment,
                evolution: body.evolution || null,
                veterinarian: body.veterinarian,
                notes: body.notes || null,
            },
        });
        return NextResponse.json({ id: record.id }, { status: 201 });
    } catch (err: any) {
        const message = err?.errors || err?.message || 'invalid request';
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
