'use client';
import { useState } from 'react';

export default function OwnerRegisterForm({ onSuccess }: { onSuccess?: () => void }) {
    const [form, setForm] = useState({
        documentNumber: '',
        phone: '',
        email: '',
        name: '',
        surName: '',
        address: '',
        municipality: '',
        state: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactPhone2: '',
        howFound: 'REFERRED',
        termsAccepted: false,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
        const { name, value, type } = target;
        let checked = false;
        if (type === 'checkbox' && target.type === 'checkbox') {
            checked = (target as HTMLInputElement).checked;
        }
        setForm(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);
        try {
            const res = await fetch('/api/owner/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Error al registrar');
            setSuccess(true);
            // Reset form
            setForm({
                documentNumber: '',
                phone: '',
                email: '',
                name: '',
                surName: '',
                address: '',
                municipality: '',
                state: '',
                emergencyContactName: '',
                emergencyContactPhone: '',
                emergencyContactPhone2: '',
                howFound: 'REFERRED',
                termsAccepted: false,
            });
            if (onSuccess) onSuccess();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="h-[90%] overflow-y-auto space-y-6 p-6 bg-white rounded-xl shadow" onSubmit={handleSubmit}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Registrar Dueño</h2>

            {/* Document Number */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Número de documento *</label>
                <input
                    name="documentNumber"
                    value={form.documentNumber}
                    onChange={handleChange}
                    placeholder="Ej: V-12345678"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    required
                />
            </div>

            {/* Name and Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Nombre *</label>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Nombre completo o razón social"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Apellido</label>
                    <input
                        name="surName"
                        value={form.surName}
                        onChange={handleChange}
                        placeholder="Apellido (opcional)"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Teléfono *</label>
                    <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Ej: 0412-1234567"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="correo@ejemplo.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Dirección *</label>
                <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Calle, número, piso, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    required
                />
            </div>

            {/* Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Municipio *</label>
                    <input
                        name="municipality"
                        value={form.municipality}
                        onChange={handleChange}
                        placeholder="Ej: Los Salias"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Estado</label>
                    <input
                        name="state"
                        value={form.state}
                        onChange={handleChange}
                        placeholder="Ej: Miranda"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>
            </div>

            {/* Emergency Contact */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Contacto de Emergencia</h3>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Nombre *</label>
                    <input
                        name="emergencyContactName"
                        value={form.emergencyContactName}
                        onChange={handleChange}
                        placeholder="Nombre del contacto"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                        required
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Teléfono *</label>
                        <input
                            name="emergencyContactPhone"
                            value={form.emergencyContactPhone}
                            onChange={handleChange}
                            placeholder="Ej: 0424-5556677"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Teléfono Alternativo (Opcional)</label>
                        <input
                            name="emergencyContactPhone2"
                            value={form.emergencyContactPhone2}
                            onChange={handleChange}
                            placeholder="Ej: 0212-5556677"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>
                </div>
            </div>

            {/* How Found */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">¿Cómo nos encontró? *</label>
                <select
                    name="howFound"
                    value={form.howFound}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <option value="REFERRED">Referido</option>
                    <option value="SOCIAL_MEDIA">Redes Sociales</option>
                    <option value="GOOGLE_SEARCH">Búsqueda en Google</option>
                    <option value="WALK_IN">Cliente que entró directamente</option>
                    <option value="OTHER">Otro</option>
                </select>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start space-y-3">
                <div className="flex items-start h-5">
                    <input
                        id="termsAccepted"
                        name="termsAccepted"
                        type="checkbox"
                        checked={form.termsAccepted}
                        onChange={handleChange}
                        className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                    />
                </div>
                <div className="ml-3 text-start">
                    <label htmlFor="termsAccepted" className="block text-sm font-medium text-gray-700">
                        Acepto los términos y condiciones y la política de tratamiento de datos *
                    </label>
                    <p className="mt-1 text-xs text-gray-500">
                        Al aceptar, autoriza el uso de sus datos para la gestión de su historial veterinario.
                    </p>
                </div>
            </div>

            <div className="mt-6">
                <button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-md transition-colors disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? 'Registrando...' : 'Registrar Dueño'}
                </button>
            </div>

            {error && (
                <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700">
                    <p className="font-medium">{error}</p>
                </div>
            )}
            {success && (
                <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700">
                    <p className="font-medium">Dueño registrado correctamente</p>
                </div>
            )}
        </form>
    );
}
