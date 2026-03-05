'use client';
import { useState } from 'react';

export default function OwnerRegisterForm({ onSuccess }: { onSuccess?: () => void }) {
  const [form, setForm] = useState({
    name: '',
    dni: '',
    phone: '',
    address: '',
    email: '',
  });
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
      const res = await fetch('/api/owner/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al registrar');
      setSuccess(true);
      setForm({ name: '', dni: '', phone: '', address: '', email: '' });
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4 p-4 bg-white rounded-xl shadow" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold">Registrar Dueño</h2>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" className="w-full p-2 border rounded" required />
      <input name="dni" value={form.dni} onChange={handleChange} placeholder="DNI" className="w-full p-2 border rounded" required />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Teléfono" className="w-full p-2 border rounded" required />
      <input name="address" value={form.address} onChange={handleChange} placeholder="Dirección" className="w-full p-2 border rounded" required />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded" required />
      <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Registrando...' : 'Registrar'}</button>
      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-600">Dueño registrado correctamente</p>}
    </form>
  );
}
