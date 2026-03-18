"use client";
import React from 'react';
import { signIn } from 'next-auth/react';
import Link from 'next/link';

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow p-6">
        <h2 className="text-2xl font-semibold text-center mb-4">Iniciar sesión</h2>
        <div className="flex items-center justify-center mb-4">
          <button
            onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[#4285F4] hover:bg-[#357ae8] text-white font-medium"
            aria-label="Iniciar sesión con Google"
          >
            <span className="inline-block w-4 h-4">
              <img src="/google-icon.svg" alt="Google" width={18} height={18} />
            </span>
            <span>Iniciar sesión con Google</span>
          </button>
        </div>
        <div className="mt-4 text-center text-sm text-gray-700">
          <Link href="/login" className="text-teal-600">Usar credenciales</Link>
        </div>
      </div>
    </div>
  );
}
