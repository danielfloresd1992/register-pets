import { Request, Response } from 'express';
import { User } from './User.models.js';
import bcrypt from 'bcryptjs';




export const register = async (req: Request, res: Response) => {
    try {
        const { firstName, lastName, email, password, phone, dni } = req.body;
        const existing = await User.findOne({ $or: [{ email }, { dni }, { phone }] });
        if (existing) return res.status(409).json({ error: 'Email/DNI/Phone already in use' });
        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ firstName, lastName, email, password: hash, phone, dni });
        // create session
        // @ts-ignore
        req.session.user = { id: user._id, email: user.email, name: `${user.firstName} ${user.lastName}`.trim() };
        res.status(201).json({ user: req.session.user });
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
};



export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });
        const ok = await user.comparePassword(password);
        if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
        // set session
        // @ts-ignore
        req.session.user = { id: user._id, email: user.email, name: `${user.firstName} ${user.lastName}`.trim() };
        res.json({ user: req.session.user });
    } catch {
        res.status(500).json({ error: 'Internal server error' });
    }
};



export const logout = (req: Request, res: Response) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ error: 'Could not logout' });
        res.clearCookie('regpet.sid');
        res.json({ message: 'Logged out' });
    });
};

