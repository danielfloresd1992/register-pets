import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const ownerId = searchParams.get('ownerId');
    if (!ownerId) return NextResponse.json({ error: 'ownerId requerido' }, { status: 400 });
    const lastPet = await prisma.pet.findFirst({
        where: { ownerId: Number(ownerId) },
        orderBy: { id: 'desc' },
    });
    if (!lastPet) return NextResponse.json({ error: 'No hay mascotas registradas' }, { status: 404 });
    return NextResponse.json({ id: lastPet.id, name: lastPet.name });
}
