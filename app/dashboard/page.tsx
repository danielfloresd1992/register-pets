'use client';
import { useRef } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { PlusCircle } from 'lucide-react';
import FullRegisterFlow from '../../components/full-register-flow';
import DashboardStats from '../../components/dashboard-stats';
import AgendaEvents from '../../components/agenda-events';
import OwnerPetRegister from '../../components/owner-pet-register';
import OwnerPetsView from '../../components/owner-pets-view';
import SalesRegisterForm from '../../components/sales-register-form';
import SendNotificationForm from '../../components/send-notification-form';
import RecentMedicalRecords from '../../components/recent-medical-records';

export default function DashboardPage() {
    const { data: session, status } = useSession();
    const registerRef = useRef<HTMLDivElement>(null);

    if (status === 'loading') {
        return <div className="text-center p-8">Cargando sesión...</div>;
    }
    if (!session) {
        if (typeof window !== 'undefined') {
            redirect('/login');
        }
        return null;
    }
    const userName = session?.user?.name || "Profesional";

    return (
        <div className="flex flex-col gap-8 w-full max-w-6xl mx-auto bg-linear-to-br from-teal-100 via-blue-50 to-purple-100 min-h-screen p-4">
            {/* Header del Dashboard */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                        Hola, <span className="text-teal-600">{userName}</span> 👋
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Aquí tienes un resumen de tu clínica veterinaria hoy.
                    </p>
                </div>
                <button
                    className="flex items-center gap-2 bg-linear-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-teal-500/30 transition-all transform hover:-translate-y-1"
                    onClick={() => {
                        if (registerRef.current) {
                            registerRef.current.scrollIntoView({ behavior: 'smooth' });
                        }
                    }}
                >
                    <PlusCircle className="h-5 w-5" />
                    Nuevo Paciente
                </button>
            </div>
            {/* Estadísticas visuales tipo Okvet */}
            <div className="animate-fade-in-up">
                <DashboardStats />
            </div>
            {/* Agenda y recordatorios */}
            <div className="animate-fade-in-up">
                <AgendaEvents />
            </div>
            {/* Registro unificado de propietario, mascota e historial */}
            <div ref={registerRef} className="mt-8 animate-fade-in-up">
                <FullRegisterFlow />
            </div>
            {/* Flujo combinado de registro de dueño y mascota (opcional) */}
            <div className="mt-4 animate-fade-in-up">
                <OwnerPetRegister />
            </div>
            {/* Consulta de dueño y mascotas por DNI */}
            <div className="mt-8 animate-fade-in-up">
                <OwnerPetsView />
            </div>
            {/* Sección de facturación y ventas */}
            <div className="animate-fade-in-up">
                <SalesRegisterForm />
            </div>
            {/* Notificaciones para clientes */}
            <div className="animate-fade-in-up">
                <SendNotificationForm />
            </div>
            {/* Consultas médicas recientes */}
            <div className="animate-fade-in-up">
                <RecentMedicalRecords />
            </div>
            {/* Actividad Reciente */}
            <div className="bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800 mt-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Actividad Reciente</h2>
                {/* ...actividad reciente... */}
            </div>
        </div>
    );
}