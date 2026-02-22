import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '../../../../lib/mongoose';
import User from '../../../../models/User';
import { registerSchema } from '../../../../lib/validators';



export async function POST(request: Request) {
    try {
        const body = await request.json();

        console.log('Received registration data:', body); // Debug log

        await registerSchema.validate(body);
        await connectToDatabase();
        const existing = await User.findOne({ email: String(body.email) }).lean();
        if (existing) return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
        const hashed = await bcrypt.hash(String(body.password), 10);
        const user = new User({ name: body.name || '', email: body.email, password: hashed });
        await user.save();
        return NextResponse.json({ id: user._id, email: user.email, name: user.name }, { status: 201 });
    }
    catch (err: any) {
        const message = err?.errors || err?.message || 'invalid request';
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
