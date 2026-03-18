import Image from "next/image";

export default function Home() {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="relative flex min-h-screen w-full max-w-8xl flex-col items-center justify-between bg-white dark:bg-black sm:items-start">
            <div className='absolute w-full h-full bg-gradient-to-tr from-teal-400 to-blue-500 rounded-3xl blur opacity-100 animate-fade-in-slow' > {/* Fondo degradado animado */}
                <Image className='w-full h-full object-cover' fill src='/bg-principal.jpg' alt='page-bg-pricipal' />
            </div>
            <div className="relative min-h-screen w-full flex items-center justify-center font-sans overflow-hidden p-[1rem]">
      
           
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/30 z-10" /> {/* Overlay para legibilidad */}
                <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: "url('/bg-veterinaria.jpg')" }}
                />
            </div>

            {/* 2. Contenido Principal */}
            <main className="relative z-20 container mx-auto px-6 flex flex-col lg:flex-row items-center justify-around gap-12">
                
                {/* Bloque Izquierdo: Texto y CTA */}
                <div className="max-w-xl text-white">
                    <div className="flex items-center gap-3 mb-8">
                        <Image src="/logo-transparent.png" width={300} height={48} alt="Logo de HistorialPet" />
                        {/*
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl transform -rotate-6">
                                <span className="text-teal-600 font-extrabold text-2xl">HP</span>
                            </div>
                            <h2 className="text-2xl font-bold tracking-tight drop-shadow-md">HistorialPet</h2>
                        */}

                    </div>
                
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 drop-shadow-lg">
                        Gestión Veterinaria <br />
                        <span className="text-teal-400">Inteligente</span>
                    </h1>
                    
                    <p className="text-lg md:text-xl text-gray-100 mb-10 leading-relaxed max-w-lg drop-shadow">
                        La plataforma definitiva para médicos veterinarios. Centraliza historiales, 
                        automatiza citas y mejora el cuidado de tus pacientes en segundos.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="/login" className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-4 rounded-full font-bold transition-all shadow-2xl hover:shadow-teal-500/40 transform hover:-translate-y-1 cursor-pointer text-center">
                            Iniciar sesión 🐾
                        </a>
                        <a href="/register" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold transition-all shadow-xl cursor-pointer text-center">
                            Crear usuario
                        </a>
                    </div>
                    </div>

                    {/* Bloque Derecho: Card con Glassmorphism (UI Preview) */}
                    <div className="relative group hidden lg:block">
                    {/* Decoración brillante detrás del card */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-blue-500 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                    
                    <div className="relative bg-white/70 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl w-[400px] border border-white/40 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                        
                        {/* Header del Paciente */}
                        <div className="flex items-center gap-4 mb-8 border-b border-gray-200/50 pb-6">
                        <div className="relative w-16 h-16 bg-gray-200 rounded-full overflow-hidden border-2 border-teal-500 shadow-inner">
                            {/* Aquí iría la imagen del perro Buster */}
                            <div className="w-full h-full bg-teal-100 flex items-center justify-center text-2xl">🐶</div>
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-xl text-black">Buster</h3>
                            <p className="text-sm text-gray-600 font-medium text-black">Golden Retriever • 2 años</p>
                        </div>
                        <div className="ml-auto bg-red-500/10 text-red-600 text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-wider animate-pulse">
                            Alergia
                        </div>
                        </div>
                        
                        {/* Timeline simulada */}
                        <div className="space-y-5">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Actividad Reciente</p>
                        
                        <div className="flex items-center gap-4 bg-white/50 p-3 rounded-2xl border border-white/50">
                            <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white text-lg">💉</div>
                            <div>
                            <p className="text-sm font-bold text-gray-800">Vacuna Anual</p>
                            <p className="text-[10px] text-gray-500">20 Mayo, 2024</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 bg-white/50 p-3 rounded-2xl border border-white/50">
                            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white text-lg">🩹</div>
                            <div>
                            <p className="text-sm font-bold text-gray-800">Cirugía Menor</p>
                            <p className="text-[10px] text-gray-500">10 Abril, 2024</p>
                            </div>
                        </div>
                        </div>
                        
                        <button className="w-full mt-8 bg-gradient-to-r from-teal-500 to-teal-600 text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 transition-all">
                        Nueva Consulta
                        </button>
                    </div>
                </div>
            </main>

            {/* Footer minimalista */}
            <footer className="absolute bottom-6 left-0 w-full text-center text-white/50 text-xs">
                &copy; 2026 HistorialPet AI Systems. Todos los derechos reservados.
            </footer>
            </div>
        </main>
      </div>
    );
}
