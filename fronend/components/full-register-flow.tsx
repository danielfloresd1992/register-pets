'use client';
import { useState } from 'react';
import OwnerRegisterForm from './owner-register-form';
import PetRegisterForm from './pet-register-form';
import MedicalRecordForm from './medical-record-form';

export default function FullRegisterFlow() {
  const [ownerId, setOwnerId] = useState<number | null>(null);
  const [petId, setPetId] = useState<number | null>(null);
  const [step, setStep] = useState(1);

  // Registrar dueño y avanzar
  const handleOwnerSuccess = async () => {
    const res = await fetch('/api/owner/last');
    const data = await res.json();
    if (data.id) {
      setOwnerId(data.id);
      setStep(2);
    }
  };

  // Registrar mascota y avanzar
  const handlePetSuccess = async () => {
    const res = await fetch('/api/pet/last?ownerId=' + ownerId);
    const data = await res.json();
    if (data.id) {
      setPetId(data.id);
      setStep(3);
    }
  };

  // Finalizar registro
  const handleMedicalSuccess = () => {
    setStep(4);
  };

  return (
    <div className="space-y-8">
      {step === 1 && <OwnerRegisterForm onSuccess={handleOwnerSuccess} />}
      {step === 2 && ownerId && <PetRegisterForm ownerId={ownerId} onSuccess={handlePetSuccess} />}
      {step === 3 && petId && <MedicalRecordForm petId={petId} onSuccess={handleMedicalSuccess} />}
      {step === 4 && <div className="p-4 bg-green-100 rounded-xl text-green-700 font-bold">¡Registro completo!</div>}
    </div>
  );
}
