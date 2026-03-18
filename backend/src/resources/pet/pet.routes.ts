import { Router } from 'express';
import { Pet } from './Pet.models.js';
import { protect } from '../../middleware/authMiddleware.js';


const router = Router();

router.post('/register', protect, async (req, res) => {
    try {
        const { name, species, breed, sex, birthDate, color, observations, ownerId } = req.body;
        const pet = await Pet.create({ name, species, breed, sex, birthDate: birthDate ? new Date(birthDate) : new Date(), color, observations, ownerId });
        res.status(201).json({ id: pet._id, name: pet.name });
    } catch (err) {
        res.status(500).json({ error: 'Error al registrar mascota' });
    }
});


export default {
    path: 'pet',
    router
};
