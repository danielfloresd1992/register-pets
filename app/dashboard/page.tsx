import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../lib/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
    const session = await getServerSession(authOptions as any);
    if (!session) redirect('/login');

    return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 rounded-lg bg-white p-8 shadow-lg">
            <h1 className="text-2xl font-bold text-gray-800">Welcome to the Dashboard</h1>
            <p className="text-gray-600">This is your dashboard where you can manage your settings and view your data.</p>
            {session?.user && <p className="text-gray-700">Signed in as {session.user.email}</p>}
        </div>
    );
}