'use client'
import { useState } from 'react';

export default function MedicalRecordForm({ petId, onSuccess }: { petId: number, onSuccess?: () => void }) {
  const [form, setForm] = useState({
    diagnosis: '',
    treatment: '',
    evolution: '',
    veterinarian: '',
    notes: '',
  });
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
      const res = await fetch('/api/medical-record/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, petId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al registrar');
      setSuccess(true);
      setForm({ diagnosis: '', treatment: '', evolution: '', veterinarian: '', notes: '' });
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4 p-4 bg-white rounded-xl shadow" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold">Registrar Historial Médico</h2>
      <input name="diagnosis" value={form.diagnosis} onChange={handleChange} placeholder="Diagnóstico" className="w-full p-2 border rounded" required />
      <input name="treatment" value={form.treatment} onChange={handleChange} placeholder="Tratamiento" className="w-full p-2 border rounded" required />
      <input name="evolution" value={form.evolution} onChange={handleChange} placeholder="Evolución" className="w-full p-2 border rounded" />
      <input name="veterinarian" value={form.veterinarian} onChange={handleChange} placeholder="Veterinario" className="w-full p-2 border rounded" required />
      <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notas adicionales" className="w-full p-2 border rounded" />
      <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Registrando...' : 'Registrar'}</button>
      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-600">Historial registrado correctamente</p>}
    </form>
  );
}
