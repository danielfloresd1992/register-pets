import { Router } from 'express';
import { register, login, logout } from './auth.controller.js';
import { protect } from '../../middleware/authMiddleware.js';
const router = Router();


router.post('/register', register);

router.post('/login', login);

router.get('/logout', logout);


router.get('/me', protect, (req, res) => {

    res.json({ user: req.session?.user ?? null });


});


export default {
    path: '/auth',
    router
};
