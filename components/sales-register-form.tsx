"use client"
import { useState } from 'react';



export default function SalesRegisterForm() {

    
    const [form, setForm] = useState({ ownerId: '', amount: '', description: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);
        try {
            const res = await fetch('/api/sales/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Error al registrar venta');
            setSuccess(true);
            setForm({ ownerId: '', amount: '', description: '' });
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="space-y-4 p-4 bg-white rounded-xl shadow max-w-lg mx-auto my-8" onSubmit={handleSubmit}>
            <h2 className="text-xl font-bold">Registrar Venta / Facturación</h2>
            <input name="ownerId" value={form.ownerId} onChange={handleChange} placeholder="ID del dueño" className="w-full p-2 border rounded" required />
            <input name="amount" value={form.amount} onChange={handleChange} placeholder="Monto" className="w-full p-2 border rounded" required />
            <input name="description" value={form.description} onChange={handleChange} placeholder="Descripción" className="w-full p-2 border rounded" required />
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Registrando...' : 'Registrar'}</button>
            {error && <p className="text-red-500">{error}</p>}
            {success && <p className="text-green-600">Venta registrada correctamente</p>}
        </form>
    );
}
