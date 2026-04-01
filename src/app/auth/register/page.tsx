'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthFormWrapper from '@/components/AuthFormWrapper';
import SocialAuth from '@/components/SocialAuth';
import { toast } from 'react-toastify';

type RegisterFormData = {
    username: string;
    email: string;
    nomorTelp: string;
    password: string;
    confirmPassword: string;
    captcha: string;
};

const generateCaptcha = () => {
    return Math.random().toString(36).substring(2, 8);
};

export default function RegisterPage() {
    const router = useRouter();

    const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormData>();

    const password = watch('password');

    const [strength, setStrength] = useState(0);
    const [captcha, setCaptcha] = useState('');

    useEffect(() => {
        const strengthValue = Math.min(
            ((password || '').length > 7 ? 25 : 0) +
            (/[A-Z]/.test(password || '') ? 25 : 0) +
            (/[0-9]/.test(password || '') ? 25 : 0) +
            (/[^A-Za-z0-9]/.test(password || '') ? 25 : 0)
        );
        setStrength(strengthValue);
    }, [password]);

    useEffect(() => {
        setCaptcha(generateCaptcha());
    }, []);

    const onSubmit = (data: RegisterFormData) => {
        if (data.password !== data.confirmPassword) {
            toast.error('Password tidak cocok');
            return;
        }

        if (data.captcha !== captcha) {
            toast.error('Captcha salah');
            return;
        }

        toast.success('Register berhasil!');
        router.push('/auth/login');
    };

    return (
        <AuthFormWrapper title="Register">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">

                <div>
                    <label className="text-sm text-gray-600">
                        Username (max 8 karakter)
                    </label>
                    <input
                        {...register('username')}
                        placeholder="Masukkan username"
                        className="w-full mt-1 px-4 py-2 rounded-lg border border-gray-300"
                    />
                </div>

                <div>
                    <label className="text-sm text-gray-600">Email</label>
                    <input
                        type="email"
                        {...register('email')}
                        placeholder="Masukkan email"
                        className="w-full mt-1 px-4 py-2 rounded-lg border border-gray-300"
                    />
                </div>

                <div>
                    <label className="text-sm text-gray-600">Nomor Telepon</label>
                    <input
                        {...register('nomorTelp')}
                        placeholder="Masukkan nomor telepon"
                        className="w-full mt-1 px-4 py-2 rounded-lg border border-gray-300"
                    />
                </div>

                <div>
                    <label className="text-sm text-gray-600">Password</label>
                    <input
                        type="password"
                        {...register('password')}
                        placeholder="Masukkan password"
                        className="w-full mt-1 px-4 py-2 rounded-lg border border-gray-300"
                    />

                    <div className="w-full h-2 bg-gray-200 rounded mt-2">
                        <div
                            className="h-2 rounded"
                            style={{
                                width: `${strength}%`,
                                backgroundColor:
                                    strength < 50 ? 'red' :
                                        strength < 75 ? 'orange' : 'green'
                            }}
                        />
                    </div>
                    <p className="text-xs text-gray-500">Strength: {strength}%</p>
                </div>

                <div>
                    <label className="text-sm text-gray-600">Konfirmasi Password</label>
                    <input
                        type="password"
                        {...register('confirmPassword')}
                        placeholder="Masukkan ulang password"
                        className="w-full mt-1 px-4 py-2 rounded-lg border border-gray-300"
                    />
                </div>

                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-gray-600">Captcha:</span>
                        <span className="font-bold bg-gray-100 px-3 py-1 rounded">
                            {captcha}
                        </span>

                        <button
                            type="button"
                            onClick={() => setCaptcha(generateCaptcha())}
                            className="text-blue-500 text-sm"
                        >
                            🔄
                        </button>
                    </div>

                    <input
                        {...register('captcha')}
                        placeholder="Masukkan captcha"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300"
                    />
                </div>

                <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700">
                    Register
                </button>

                <SocialAuth />
            </form>

            <p className="text-center mt-4">
                <Link href="/auth/login">Login</Link>
            </p>
        </AuthFormWrapper>
    );
}