import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const petId = searchParams.get('petId');
    if (!petId) return NextResponse.json({ error: 'ID de mascota requerido' }, { status: 400 });
    const records = await prisma.medicalRecord.findMany({
        where: { petId: Number(petId) },
        orderBy: { date: 'desc' },
    });
    return NextResponse.json({ records });
}
