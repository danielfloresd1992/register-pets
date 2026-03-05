import { SidebarProvider, SidebarTrigger, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/src/lib/auth";
import { LogoutButton } from "@/components/logout-button";
import Image from "next/image";
import Link from "next/link";
import { Home, Users, Calendar, Settings } from "lucide-react";



export default async function DashboardLayout({
    children,
}: {            
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions as any);
    const userName = session?.user?.name || "Profesional";
    const userEmail = session?.user?.email || "";

    return (
        <div className="flex min-h-screen bg-zinc-50 font-sans dark:bg-black">
            <SidebarProvider>
                <Sidebar className="border-r border-gray-200 bg-white dark:bg-zinc-950 dark:border-zinc-800">
                    <SidebarHeader className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <Image src="/isologo.png" width={40} height={40} alt="Logo" />
                            <span className="text-xl font-extrabold text-teal-600">HistorialPet</span>
                        </div>
                        <div className="bg-teal-50 dark:bg-teal-950/30 p-4 rounded-2xl border border-teal-100 dark:border-teal-900">
                            <p className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate">{userName}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{userEmail}</p>
                        </div>
                    </SidebarHeader>
                    
                    <SidebarContent className="px-4">
                        <SidebarGroup>
                            <SidebarGroupContent>
                                <SidebarMenu className="space-y-2">
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild className="hover:bg-teal-50 hover:text-teal-600 rounded-xl transition-colors">
                                            <Link href="/dashboard" className="flex items-center gap-3 px-2 py-2">
                                                <Home className="h-5 w-5" />
                                                <span className="font-medium">Inicio</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild className="hover:bg-teal-50 hover:text-teal-600 rounded-xl transition-colors">
                                            <Link href="/dashboard/patients" className="flex items-center gap-3 px-2 py-2">
                                                <Users className="h-5 w-5" />
                                                <span className="font-medium">Pacientes</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild className="hover:bg-teal-50 hover:text-teal-600 rounded-xl transition-colors">
                                            <Link href="/dashboard/appointments" className="flex items-center gap-3 px-2 py-2">
                                                <Calendar className="h-5 w-5" />
                                                <span className="font-medium">Citas</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild className="hover:bg-teal-50 hover:text-teal-600 rounded-xl transition-colors">
                                            <Link href="/dashboard/settings" className="flex items-center gap-3 px-2 py-2">
                                                <Settings className="h-5 w-5" />
                                                <span className="font-medium">Ajustes</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>

                    <SidebarFooter className="p-6">
                        <LogoutButton />
                    </SidebarFooter>
                </Sidebar>
                
                <main className="flex-1 flex flex-col min-h-screen relative overflow-hidden">
                    {/* Fondo decorativo sutil para el dashboard */}
                    <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-teal-50 to-transparent dark:from-teal-950/20 -z-10" />
                    
                    <div className="p-4 flex items-center">
                        <SidebarTrigger className="text-teal-600 hover:bg-teal-50" />
                    </div>
                    
                    <div className="flex-1 p-6 lg:p-10 z-0">
                        {children}
                    </div>
                </main>
            </SidebarProvider>
        </div>
    );
}