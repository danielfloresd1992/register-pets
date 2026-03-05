import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function GET() {
    try {
        const lastOwner = await prisma.owner.findFirst({
            orderBy: { id: 'desc' },
        });
        if (!lastOwner) return NextResponse.json({ error: 'No hay dueños registrados' }, { status: 404 });
        return NextResponse.json({ id: lastOwner.id, name: lastOwner.name });
    } catch (err: any) {
        return NextResponse.json({ error: err?.message || 'Error al consultar' }, { status: 400 });
    }
}
