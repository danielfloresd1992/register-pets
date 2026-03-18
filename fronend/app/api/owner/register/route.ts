import { NextResponse } from 'next/server';
import prisma from '../../../../src/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // Validación de campos obligatorios según el nuevo modelo
        const requiredFields = [
            'documentNumber', 'phone', 'name', 'address', 
            'municipality', 'state', 'emergencyContactName', 
            'emergencyContactPhone', 'howFound', 'termsAccepted'
        ];
        for (const field of requiredFields) {
            if (!body[field]) {
                return NextResponse.json({ error: `El campo ${field} es obligatorio` }, { status: 400 });
            }
        }
        // Validar que termsAccepted sea true
        if (body.termsAccepted !== true) {
            return NextResponse.json({ error: 'Debe aceptar los términos y condiciones' }, { status: 400 });
        }
        // Validar howFound contra valores permitidos
        const validHowFound = ['REFERRED', 'SOCIAL_MEDIA', 'GOOGLE_SEARCH', 'WALK_IN', 'OTHER'];
        if (!validHowFound.includes(body.howFound)) {
            return NextResponse.json({ error: 'Valor no válido para cómo nos encontró' }, { status: 400 });
        }
        // Verificar duplicados por documentNumber
        const existingOwner = await prisma.owner.findUnique({ where: { documentNumber: String(body.documentNumber) } });
        if (existingOwner) return NextResponse.json({ error: 'Número de documento ya registrado' }, { status: 409 });
        // Preparar datos para crear el propietario
        const ownerData = {
            documentNumber: String(body.documentNumber),
            phone: String(body.phone),
            email: body.email ?? null,
            name: String(body.name),
            address: String(body.address),
            municipality: String(body.municipality),
            state: body.state ?? null,
            emergencyContactName: String(body.emergencyContactName),
            emergencyContactPhone: String(body.emergencyContactPhone),
            emergencyContactPhone2: body.emergencyContactPhone2 ?? null,
            howFound: body.howFound,
            termsAccepted: true,
            termsAcceptedAt: new Date(),
            registeredById: body.registeredById ? parseInt(body.registeredById, 10) : null,
        };
        const owner = await prisma.owner.create({
            data: ownerData,
        });
        // Devolver datos relevantes (excluir información sensible si se desea)
        return NextResponse.json({ 
            id: owner.id, 
            documentNumber: owner.documentNumber,
            name: owner.name,
            address: owner.address,
            municipality: owner.municipality,
            state: owner.state,
            phone: owner.phone,
            email: owner.email,
            howFound: owner.howFound,
            termsAccepted: owner.termsAccepted,
            termsAcceptedAt: owner.termsAcceptedAt,
            createdAt: owner.createdAt,
        }, { status: 201 });
    } catch (err: any) {
        const message = err?.errors || err?.message || 'invalid request';
        return NextResponse.json({ error: message }, { status: 400 });
    }
}
