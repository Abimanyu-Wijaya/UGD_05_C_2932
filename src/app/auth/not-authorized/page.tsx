'use client';

import { useRouter } from 'next/navigation';

export default function NotAuthorized() {
    const router = useRouter();

    return (
        <div className="flex items-center justify-center h-screen bg-blue-400">
            <div className="bg-white p-6 rounded-xl text-center">
                <h2 className="text-xl font-bold text-red-500">
                    ❌ Anda belum login
                </h2>

                <p className="text-gray-600 mt-2">
                    Silakan login terlebih dahulu
                </p>

                <button
                    onClick={() => router.push('/auth/login')}
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Kembali ke Login
                </button>
            </div>
        </div>
    );
}