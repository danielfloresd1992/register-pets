'use client';
import { useState } from 'react';



export default function PetRegisterForm({ ownerId, onSuccess }: { ownerId: number, onSuccess?: () => void }) {

    
    const [form, setForm] = useState({
        name: '',
        species: '',
        breed: '',
        sex: '',
        birthDate: '',
        color: '',
        observations: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);



    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };



    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);
        try {
            const res = await fetch('/api/pet/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, ownerId }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Error al registrar');
            setSuccess(true);
            setForm({ name: '', species: '', breed: '', sex: '', birthDate: '', color: '', observations: '' });
            if (onSuccess) onSuccess();
        } 
        catch (err: any) {
            setError(err.message);
        } 
        finally {
            setLoading(false);
        }
    };

    return (
        <form className="space-y-4 p-4 bg-white rounded-xl shadow" onSubmit={handleSubmit}>
            <h2 className="text-xl font-bold">Registrar Mascota</h2>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" className="w-full p-2 border rounded" required />
            <input name="species" value={form.species} onChange={handleChange} placeholder="Especie" className="w-full p-2 border rounded" required />
            <input name="breed" value={form.breed} onChange={handleChange} placeholder="Raza" className="w-full p-2 border rounded" required />
            <select name="sex" value={form.sex} onChange={handleChange} className="w-full p-2 border rounded" required>
                <option value="">Sexo</option>
                <option value="Macho">Macho</option>
                <option value="Hembra">Hembra</option>
            </select>
            <input name="birthDate" type="date" value={form.birthDate} onChange={handleChange} className="w-full p-2 border rounded" required />
            <input name="color" value={form.color} onChange={handleChange} placeholder="Color" className="w-full p-2 border rounded" />
            <input name="observations" value={form.observations} onChange={handleChange} placeholder="Observaciones" className="w-full p-2 border rounded" />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Registrando...' : 'Registrar'}</button>
            {error && <p className="text-red-500">{error}</p>}
            {success && <p className="text-green-600">Mascota registrada correctamente</p>}
        </form>
    );
}
