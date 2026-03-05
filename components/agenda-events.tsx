'use client'
import { useEffect, useState } from 'react';

export default function AgendaEvents() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/agenda/events')
      .then(res => res.json())
      .then(data => {
        setEvents(data.events || []);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center">Cargando agenda...</div>;

  return (
    <div className="my-8 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/40 dark:border-zinc-800">
      <h2 className="text-2xl font-bold mb-4 text-teal-700 dark:text-teal-300">Agenda y Recordatorios</h2>
      <ul className="space-y-4">
        {events.length === 0 ? <li>No hay eventos próximos.</li> : events.map(ev => (
          <li key={ev.id} className="p-4 bg-teal-50 dark:bg-zinc-800 rounded-xl border border-teal-200 dark:border-zinc-700">
            <div className="font-bold text-lg">{ev.title}</div>
            <div>Mascota: <span className="font-semibold">{ev.pet}</span></div>
            <div>Dueño: <span className="font-semibold">{ev.owner}</span></div>
            <div>Fecha: {ev.date} - Hora: {ev.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
