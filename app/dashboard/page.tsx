import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../src/lib/auth';
import { redirect } from 'next/navigation';
import { Activity, Users, Calendar, PlusCircle } from 'lucide-react';

export default async function DashboardPage() {
    const session = await getServerSession(authOptions as any);
    if (!session) redirect('/login');

    const userName = session?.user?.name || "Profesional";

    return (
        <div className="flex flex-col gap-8 w-full max-w-6xl mx-auto">
            {/* Header del Dashboard */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                        Hola, <span className="text-teal-600">{userName}</span> 👋
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Aquí tienes un resumen de tu clínica veterinaria hoy.
                    </p>
                </div>
                <button className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-teal-500/30 transition-all transform hover:-translate-y-1">
                    <PlusCircle className="h-5 w-5" />
                    Nuevo Paciente
                </button>
            </div>

            {/* Tarjetas de Resumen (Glassmorphism) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/50 rounded-2xl flex items-center justify-center text-teal-600">
                            <Users className="h-6 w-6" />
                        </div>
                        <h3 className="font-bold text-gray-700 dark:text-gray-300">Pacientes Totales</h3>
                    </div>
                    <p className="text-4xl font-black text-gray-900 dark:text-white">124</p>
                    <p className="text-sm text-teal-600 font-medium mt-2">+12 este mes</p>
                </div>

                <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center text-blue-600">
                            <Calendar className="h-6 w-6" />
                        </div>
                        <h3 className="font-bold text-gray-700 dark:text-gray-300">Citas Hoy</h3>
                    </div>
                    <p className="text-4xl font-black text-gray-900 dark:text-white">8</p>
                    <p className="text-sm text-blue-600 font-medium mt-2">3 pendientes</p>
                </div>

                <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center text-purple-600">
                            <Activity className="h-6 w-6" />
                        </div>
                        <h3 className="font-bold text-gray-700 dark:text-gray-300">Tratamientos</h3>
                    </div>
                    <p className="text-4xl font-black text-gray-900 dark:text-white">45</p>
                    <p className="text-sm text-purple-600 font-medium mt-2">Activos esta semana</p>
                </div>
            </div>

            {/* Actividad Reciente */}
            <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800 mt-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Actividad Reciente</h2>
                
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-2xl border border-gray-100 dark:border-zinc-700/50">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white text-lg">
                                    {i === 1 ? '🐶' : i === 2 ? '🐱' : '🐰'}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                                        {i === 1 ? 'Buster (Vacuna)' : i === 2 ? 'Luna (Revisión)' : 'Max (Cirugía)'}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Hace {i * 2} horas</p>
                                </div>
                            </div>
                            <button className="text-sm font-bold text-teal-600 hover:text-teal-700 bg-teal-50 dark:bg-teal-900/30 px-4 py-2 rounded-lg transition-colors">
                                Ver detalle
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}