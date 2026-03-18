'use client';
import { useState } from 'react';
import OwnerRegisterForm from './owner-register-form';
import PetRegisterForm from './pet-register-form';


export default function OwnerPetRegister() {
  const [ownerId, setOwnerId] = useState<number | null>(null);
  const [ownerSuccess, setOwnerSuccess] = useState(false);

  // Callback para capturar el ID del dueño registrado
  const handleOwnerSuccess = async () => {
    setOwnerSuccess(true);
    // Obtener el último dueño registrado (puedes mejorar esto con una consulta más robusta)
    const res = await fetch('/api/owner/last');
    const data = await res.json();
    if (data.id) setOwnerId(data.id);
  };

  return (
    <div className="space-y-8">
      <OwnerRegisterForm onSuccess={handleOwnerSuccess} />
      {ownerSuccess && ownerId && (
        <PetRegisterForm ownerId={ownerId} onSuccess={() => {}} />
      )}
    </div>
  );
}
