"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';

export default function RegisterPage() {


    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [phone, setPhone] = useState('');
    const [dni, setDni] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();


    async function onSubmit(e: React.FormEvent) {

        e.preventDefault();
        setError(null);

        if (!firstName || !lastName || !birthDate || !phone || !dni || !email || !password || !confirm) {
            return setError('Todos los campos son obligatorios');
        }

        if (password !== confirm) return setError('Las contraseñas no coinciden');
        setLoading(true);
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ firstName, lastName, birthDate, phone, dni, email, password }),
            });
            if (!res.ok) {
                const data = await res.json();
                if (data?.error?.includes('Email')) {
                    setError('El correo ya está en uso');
                } else if (data?.error?.includes('DNI')) {
                    setError('El DNI ya está en uso');
                } else if (data?.error?.includes('Phone')) {
                    setError('El número de teléfono ya está en uso');
                } else {
                    setError(data?.error || 'Error');
                }
                setLoading(false);
                return;
            }
            router.push('/login');
        } 
        catch (err: any) {
            setError(err?.message || 'Error');
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black px-6">
            <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-teal-400 opacity-50" />
                <div className="relative grid grid-cols-1 lg:grid-cols-2">
                    {/* Left: Presentation */}
                    <div className="hidden lg:flex flex-col items-start justify-center p-12 gap-6 text-white">
                        <div className="flex items-center gap-4">
                            <Image src="/logo-transparent.png" width={220} height={44} alt="HistorialPet logo" />
                        </div>
                        <h2 className="text-4xl font-extrabold leading-tight">
                            Regístrate como profesional
                        </h2>
                        <p className="max-w-sm text-gray-100">
                            Crea tu cuenta para empezar a registrar historiales, gestionar citas y mejorar la atención veterinaria.
                        </p>
                    </div>

                    {/* Right: Register form */}
                    <div className="p-10 flex items-center justify-center">
                        <div className="w-full max-w-md">
                            <div className="flex items-center justify-center mb-6">
                                <Image src="/isologo.png" width={72} height={72} alt="isologo" />
                            </div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">Crear cuenta</h1>
                            <p className="text-sm text-gray-600 mb-6">Regístrate con tu información profesional.</p>

                            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                                <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Nombre" required />
                                <Input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Apellido" required />
                                <Input value={birthDate} onChange={(e) => setBirthDate(e.target.value)} placeholder="Fecha de nacimiento" type="date" required />
                                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Teléfono" required />
                                <Input value={dni} onChange={(e) => setDni(e.target.value)} placeholder="DNI" required />
                                <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email profesional" required />
                                <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" type="password" required />
                                <Input value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirmar contraseña" type="password" required />
                                {error && <p className="text-sm text-red-600">{error}</p>}
                                <Button className='cursor-pointer' type="submit" disabled={loading}>{loading ? 'Creando...' : 'Crear cuenta'}</Button>
                            </form>

                            <div className="flex justify-center mt-4 items-center text-sm w-full">
                                <Link href="/login" className="text-teal-600 font-medium text-center">¿Ya tienes cuenta? Inicia sesión</Link>
                            </div>

                            <div className="mt-6 text-center text-sm text-gray-800">
                                Al registrarte aceptas los términos y la política de privacidad.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
