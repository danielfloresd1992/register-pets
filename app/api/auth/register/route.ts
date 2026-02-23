import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '../../../../lib/prisma';
import { registerSchema } from '../../../../lib/validators';



export async function POST(request: Request) {
    try {
        const body = await request.json();

        console.log('Received registration data:', body); // Debug log

        await registerSchema.validate(body);
        const existing = await prisma.user.findUnique({ where: { email: String(body.email) } });
        if (existing) return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
        const hashed = await bcrypt.hash(String(body.password), 10);
        const user = await prisma.user.create({
            data: {
                name: body.name || '',
                email: String(body.email),
                password: hashed,
            },
        });
        return NextResponse.json({ id: user.id, email: user.email, name: user.name }, { status: 201 });
    }
    catch (err: any) {
        const message = err?.errors || err?.message || 'invalid request';
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
