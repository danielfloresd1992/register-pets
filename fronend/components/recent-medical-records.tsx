'use client';
import { useEffect, useState } from 'react';

export default function RecentMedicalRecords() {



    
    const [records, setRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');



    useEffect(() => {
        fetch('/api/medical-record/recent')
            .then(res => res.json())
            .then(data => {
                setRecords(data.records || []);
                setLoading(false);
            });
    }, []);

    const filtered = records.filter(rec => {
        const pet = rec.pet?.name?.toLowerCase() || '';
        const owner = rec.pet?.owner?.name?.toLowerCase() || '';
        return (
            pet.includes(search.toLowerCase()) ||
            owner.includes(search.toLowerCase())
        );
    });

    if (loading) return <div className="text-center">Cargando consultas recientes...</div>;

    return (
        <div className="my-8 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
            <h2 className="text-2xl font-bold mb-4 text-purple-700 dark:text-purple-300">Consultas Médicas Recientes</h2>
            <input
                type="text"
                placeholder="Buscar por mascota o dueño..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="mb-4 w-full p-2 border rounded"
            />
            <ul className="space-y-4">
                {filtered.length === 0 ? <li>No hay consultas recientes.</li> : filtered.map(rec => (
                    <li key={rec.id} className="p-4 bg-purple-50 dark:bg-zinc-800 rounded-xl border border-purple-200 dark:border-zinc-700">
                        <div className="font-bold text-lg">{rec.diagnosis}</div>
                        <div>Mascota: <span className="font-semibold">{rec.pet?.name}</span> ({rec.pet?.species})</div>
                        <div>Dueño: <span className="font-semibold">{rec.pet?.owner?.name}</span></div>
                        <div>Fecha: {new Date(rec.date).toLocaleDateString()}</div>
                        <div className="text-xs text-gray-500">Veterinario: {rec.veterinarian}</div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
