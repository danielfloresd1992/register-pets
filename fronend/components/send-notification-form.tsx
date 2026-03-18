"use client"
import { useState } from 'react';

export default function SendNotificationForm() {
  const [form, setForm] = useState({ email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    try {
      const res = await fetch('/api/notifications/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al enviar notificación');
      setSuccess(true);
      setForm({ email: '', message: '' });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4 p-4 bg-white rounded-xl shadow max-w-lg mx-auto my-8" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold">Enviar Notificación a Cliente</h2>
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email del cliente" className="w-full p-2 border rounded" required />
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Mensaje" className="w-full p-2 border rounded" required />
      <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Enviando...' : 'Enviar'}</button>
      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-600">Notificación enviada correctamente</p>}
    </form>
  );
}
