import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function GET() {
    const records = await prisma.medicalRecord.findMany({
        orderBy: { date: 'desc' },
        take: 10,
        include: {
            pet: { include: { owner: true } }
        }
    });
    return NextResponse.json({ records });
}
