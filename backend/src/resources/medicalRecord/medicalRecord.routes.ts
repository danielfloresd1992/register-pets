import { Router } from 'express';
// import { MedicalRecord } from '../models/MedicalRecord';
// Minimal route: create medical record

const router = Router();


router.post('/register', async (req, res) => {
    try {
        // Implement with actual model once imported
        // const { petId, date, diagnosis, treatment, evolution, veterinarian, notes } = req.body;
        // const rec = await MedicalRecord.create({ petId, date, diagnosis, treatment, evolution, veterinarian, notes });
        res.status(201).json({ ok: true });
    } 
    catch (err) {
        res.status(500).json({ error: 'Error al registrar historial' });
    }
});



export default {
    path: 'medicalRecord',
    router
};
