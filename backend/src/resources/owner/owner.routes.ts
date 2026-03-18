import { Router } from 'express';
import { Owner } from './owner.model';
import { protect } from '../../middleware/authMiddleware.js';

const router = Router();

// Registrar dueño
router.post('/register', protect, async (req, res) => {
    try {
        const {
            documentNumber, phone, email, name, address, municipality,
            state, emergencyContactName, emergencyContactPhone, emergencyContactPhone2,
            howFound, termsAccepted
        } = req.body;
        if (!documentNumber || !phone || !name || !address || !municipality || !emergencyContactName || !emergencyContactPhone || !howFound || termsAccepted !== true) {
            return res.status(400).json({ error: 'Faltan datos obligatorios' });
        }
        const existing = await Owner.findOne({ documentNumber });
        if (existing) return res.status(409).json({ error: 'Documento ya registrado' });

        const owner = await Owner.create({
            documentNumber, phone, email, name, address, municipality, state,
            emergencyContactName, emergencyContactPhone, emergencyContactPhone2,
            howFound, termsAccepted: true, termsAcceptedAt: new Date(),
            registeredById: (req as any).session?.user?.id ?? null
        });
        res.status(201).json({ id: owner._id, documentNumber: owner.documentNumber, name: owner.name });
    } catch (err) {
        res.status(500).json({ error: 'Error al registrar propietario' });
    }
});



export default {
    path: 'owner',
    router
};
