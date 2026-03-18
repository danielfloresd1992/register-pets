import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // Validación básica
        if (!body.name || !body.species || !body.breed || !body.sex || !body.birthDate || !body.ownerId) {
            return NextResponse.json({ error: 'Faltan datos obligatorios' }, { status: 400 });
        }
        // Verificar que el dueño exista
        const owner = await prisma.owner.findUnique({ where: { id: Number(body.ownerId) } });
        if (!owner) return NextResponse.json({ error: 'Dueño no encontrado' }, { status: 404 });
        const pet = await prisma.pet.create({
            data: {
                name: body.name,
                species: body.species,
                breed: body.breed,
                sex: body.sex,
                birthDate: new Date(body.birthDate),
                color: body.color || null,
                observations: body.observations || null,
                ownerId: Number(body.ownerId),
            },
        });
        return NextResponse.json({ id: pet.id, name: pet.name }, { status: 201 });
    } catch (err: any) {
        const message = err?.errors || err?.message || 'invalid request';
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
