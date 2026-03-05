"use client"
import { useEffect, useState } from 'react';
import { Users, Calendar, Activity, ClipboardList } from 'lucide-react';



export default function DashboardStats() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/dashboard/stats')
            .then(res => res.json())
            .then(data => {
                setStats(data);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center">Cargando estadísticas...</div>;
    if (!stats) return <div className="text-center text-red-500">Error al cargar estadísticas</div>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
            <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/50 rounded-2xl flex items-center justify-center text-teal-600">
                        <Users className="h-6 w-6" />
                    </div>
                    <h3 className="font-bold text-gray-700 dark:text-gray-300">Dueños Totales</h3>
                </div>
                <p className="text-4xl font-black text-gray-900 dark:text-white">{stats.totalOwners}</p>
            </div>
            <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center text-blue-600">
                        <Calendar className="h-6 w-6" />
                    </div>
                    <h3 className="font-bold text-gray-700 dark:text-gray-300">Citas Hoy</h3>
                </div>
                <p className="text-4xl font-black text-gray-900 dark:text-white">{stats.appointmentsToday}</p>
            </div>
            <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-2xl flex items-center justify-center text-purple-600">
                        <Activity className="h-6 w-6" />
                    </div>
                    <h3 className="font-bold text-gray-700 dark:text-gray-300">Tratamientos Activos</h3>
                </div>
                <p className="text-4xl font-black text-gray-900 dark:text-white">{stats.treatmentsActive}</p>
            </div>
            <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-2xl flex items-center justify-center text-green-600">
                        <ClipboardList className="h-6 w-6" />
                    </div>
                    <h3 className="font-bold text-gray-700 dark:text-gray-300">Historiales Médicos</h3>
                </div>
                <p className="text-4xl font-black text-gray-900 dark:text-white">{stats.totalRecords}</p>
            </div>
        </div>
    );
}
