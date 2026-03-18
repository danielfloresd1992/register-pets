import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '../../../../src/lib/prisma';
import { registerSchema } from '../../../../src/lib/validators';



export async function POST(request: Request) {
    try {
        const body = await request.json();

        console.log('Received registration data:', body); // Debug log

        await registerSchema.validate(body);
        const existingEmail = await prisma.user.findUnique({ where: { email: String(body.email) } });
        if (existingEmail) return NextResponse.json({ error: 'Email already in use' }, { status: 409 });

        const existingDni = await prisma.user.findUnique({ where: { dni: String(body.dni) } });
        if (existingDni) return NextResponse.json({ error: 'DNI already in use' }, { status: 409 });

        const existingPhone = await prisma.user.findUnique({ where: { phone: String(body.phone) } });
        if (existingPhone) return NextResponse.json({ error: 'Phone number already in use' }, { status: 409 });

        const hashed = await bcrypt.hash(String(body.password), 10);
        const user = await prisma.user.create({
            data: {
                firstName: body.firstName || '',
                lastName: body.lastName || '',
                birthDate: new Date(body.birthDate),
                phone: body.phone || '',
                dni: body.dni || '',
                email: String(body.email),
                password: hashed,
            },
        });
        return NextResponse.json({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName }, { status: 201 });
    }
    catch (err: any) {
        const message = err?.errors || err?.message || 'invalid request';
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
