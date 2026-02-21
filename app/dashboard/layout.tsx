import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Sidebar } from "@/components/ui/sidebar";




export default function DashboardLayout({
    children,
}: {            
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
          
          <SidebarProvider>
                <Sidebar>
                <h1>Soy un sidebar</h1>
                </Sidebar>
                <SidebarTrigger />
                 <main className="flex h-full w-full flex-col items-center justify-center">
                    {children}
                </main>
            </SidebarProvider>

            
        </div>
    );
}