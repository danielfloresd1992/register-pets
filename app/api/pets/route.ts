import { NextResponse } from 'next/server';
import { getPets, addPet } from '../../../lib/pets';

export async function GET() {
  const pets = await getPets();
  return NextResponse.json(pets);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        if (!body?.name) {
        return NextResponse.json({ error: 'name is required' }, { status: 400 });
        }
        const pet = await addPet(String(body.name));
        return NextResponse.json(pet, { status: 201 });
    } 
    catch (err: any) {
        return NextResponse.json({ error: 'invalid request body' }, { status: 400 });
    }
}
