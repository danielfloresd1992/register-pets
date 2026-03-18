import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const dni = searchParams.get('dni');
    if (!dni) return NextResponse.json({ error: 'DNI requerido' }, { status: 400 });
    const owner = await prisma.owner.findUnique({ where: { dni } });
    if (!owner) return NextResponse.json({ error: 'Dueño no encontrado' }, { status: 404 });
    const pets = await prisma.pet.findMany({ where: { ownerId: owner.id } });
    return NextResponse.json({ owner, pets });
}
