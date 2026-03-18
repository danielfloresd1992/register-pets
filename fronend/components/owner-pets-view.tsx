"use client";
import { useState } from 'react';
import MedicalRecordForm from './medical-record-form';

export default function OwnerPetsView() {


    const [dni, setDni] = useState('');
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [selectedPet, setSelectedPet] = useState<any>(null);
    const [medicalRecords, setMedicalRecords] = useState<any[]>([]);
    const [showMedicalForm, setShowMedicalForm] = useState(false);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);
        try {
            const res = await fetch(`/api/owner/pets?dni=${dni}`);
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Error al consultar');
            setResult(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const fetchMedicalRecords = async (petId: number) => {
        const res = await fetch(`/api/medical-record/pet?petId=${petId}`);
        const data = await res.json();
        setMedicalRecords(data.records || []);
    };

    return (
        <div className="space-y-4 p-4 bg-white rounded-xl shadow max-w-lg mx-auto mt-8">
            <h2 className="text-xl font-bold">Consultar Dueño y Mascotas por DNI</h2>
            <form onSubmit={handleSubmit} className="space-y-2">
                <input value={dni} onChange={e => setDni(e.target.value)} placeholder="DNI del dueño" className="w-full p-2 border rounded" required />
                <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Buscando...' : 'Buscar'}</button>
            </form>
            {error && <p className="text-red-500">{error}</p>}
            {result && (
                <div>
                    <h3 className="font-bold">Dueño: {result.owner.name}</h3>
                    <p>DNI: {result.owner.dni}</p>
                    <p>Teléfono: {result.owner.phone}</p>
                    <p>Email: {result.owner.email}</p>
                    <h4 className="mt-4 font-bold">Mascotas:</h4>
                    <ul className="list-disc ml-6">
                        {result.pets.length === 0 ? <li>No tiene mascotas registradas</li> : result.pets.map((pet: any) => (
                            <li key={pet.id}>
                                <span>{pet.name} ({pet.species}, {pet.breed})</span>
                                <button className="ml-2 text-blue-600 underline" onClick={async () => {
                                    setSelectedPet(pet);
                                    setShowMedicalForm(false);
                                    await fetchMedicalRecords(pet.id);
                                }}>Ver historial</button>
                                <button className="ml-2 text-purple-600 underline" onClick={() => {
                                    setSelectedPet(pet);
                                    setShowMedicalForm(true);
                                }}>Agregar historial</button>
                            </li>
                        ))}
                    </ul>
                    {selectedPet && !showMedicalForm && (
                        <div className="mt-4">
                            <h5 className="font-bold">Historial médico de {selectedPet.name}</h5>
                            {medicalRecords.length === 0 ? (
                                <p>No hay registros médicos.</p>
                            ) : (
                                <ul className="list-disc ml-6">
                                    {medicalRecords.map((rec: any) => (
                                        <li key={rec.id}>
                                            <span className="font-semibold">{new Date(rec.date).toLocaleDateString()}:</span> {rec.diagnosis} - {rec.treatment} <br />
                                            <span className="text-xs text-gray-500">Veterinario: {rec.veterinarian}</span>
                                            {rec.evolution && <div>Evolución: {rec.evolution}</div>}
                                            {rec.notes && <div>Notas: {rec.notes}</div>}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                    {selectedPet && showMedicalForm && (
                        <div className="mt-4">
                            <MedicalRecordForm petId={selectedPet.id} onSuccess={async () => {
                                setShowMedicalForm(false);
                                await fetchMedicalRecords(selectedPet.id);
                            }} />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
