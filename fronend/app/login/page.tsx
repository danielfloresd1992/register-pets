"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
// Autenticación manejada por API del backend (sesiones)
import { useRouter } from 'next/navigation';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';



export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    // Removed NextAuth google error handling; backend handles sessions

    // Removed Google redirect logic


    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            const loginUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/auth/login`;
            const res = await fetch(loginUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              credentials: 'include',
              body: JSON.stringify({ email, password }),
            });
            if (!res.ok) {
              const data = await res.json();
              setError(data?.error ?? 'Error al iniciar sesión');
              setLoading(false);
              return;
            }
            router.push('/dashboard');
        } catch (err) {
            console.error('Login exception:', err);
            setError('Error al iniciar sesión');
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black px-6">
            <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-teal-400 opacity-50" />
                <div className="relative grid grid-cols-1 lg:grid-cols-2">
                    {/* Left: Presentation similar to home */}
                    <div className="hidden lg:flex flex-col items-start justify-center p-12 gap-6 text-white">
                        <div className="flex items-center gap-4">
                            <Image src="/logo-transparent.png" width={220} height={44} alt="HistorialPet logo" />
                        </div>
                        <h2 className="text-4xl font-extrabold leading-tight">
                            HistorialPet
                        </h2>
                        <p className="max-w-sm text-gray-100">
                            Plataforma de registros médicos para veterinarios. Gestiona historiales, citas y reportes desde una sola interfaz.
                        </p>
                        <ul className="space-y-2 text-sm">
                            <li>• Historias clínicas seguras</li>
                            <li>• Agendas y recordatorios</li>
                            <li>• Reportes de tratamientos</li>
                        </ul>
                    </div>

                    {/* Right: Login form */}
                    <div className="p-10 flex items-center justify-center">
                        <div className="w-full max-w-md">
                            <div className="flex items-center justify-center mb-6">
                                <Image src="/isologo.png" width={100} height={100} alt="isologo" />
                            </div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">Iniciar sesión</h1>
                            <p className="text-sm text-gray-600 mb-6">Accede con tu cuenta profesional para administrar pacientes.</p>

                            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                                <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo electrónico" required />
                                <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" type="password" required />
                                {error && <p className="text-sm text-red-600 text-center text-2xl">{error}</p>}
                                <Button className='cursor-pointer' type="submit" disabled={loading}>{loading ? 'Iniciando...' : 'Entrar'}</Button>
                            </form>

                            <div className="mt-4 flex items-center justify-between text-sm">
                                <Link href="/register" className="text-teal-600 font-medium">Crear cuenta</Link>
                                <a href="#" className="text-gray-600">¿Olvidaste tu contraseña?</a>
                            </div>

                            <div className="mt-6 text-center text-sm text-gray-700">
                                Al continuar aceptas nuestros términos y condiciones.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
