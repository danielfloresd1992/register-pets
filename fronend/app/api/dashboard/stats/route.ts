import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function GET() {
    try {
        const totalOwners = await prisma.owner.count();
        const totalPets = await prisma.pet.count();
        const totalRecords = await prisma.medicalRecord.count();
        // Simulación de citas y tratamientos activos
        const today = new Date();
        // Aquí podrías agregar lógica real de citas si tienes ese modelo
        const appointmentsToday = 8; // Simulado
        const treatmentsActive = 45; // Simulado
        return NextResponse.json({
            totalOwners,
            totalPets,
            totalRecords,
            appointmentsToday,
            treatmentsActive,
        });
    } catch (err: any) {
        return NextResponse.json({ error: err?.message || 'Error al consultar' }, { status: 400 });
    }
}
