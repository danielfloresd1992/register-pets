import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // Validación básica, puedes agregar un esquema con Yup/Zod
        if (!body.name || !body.dni || !body.phone || !body.address || !body.email) {
            return NextResponse.json({ error: 'Faltan datos obligatorios' }, { status: 400 });
        }
        // Verificar duplicados
        const existingOwner = await prisma.owner.findUnique({ where: { dni: String(body.dni) } });
        if (existingOwner) return NextResponse.json({ error: 'DNI ya registrado' }, { status: 409 });
        const owner = await prisma.owner.create({
            data: {
                name: body.name,
                dni: body.dni,
                phone: body.phone,
                address: body.address,
                email: body.email,
                registeredById: body.registeredById || null,
            },
        });
        return NextResponse.json({ id: owner.id, name: owner.name, dni: owner.dni }, { status: 201 });
    } catch (err: any) {
        const message = err?.errors || err?.message || 'invalid request';
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
