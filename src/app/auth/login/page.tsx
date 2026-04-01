'use client';

import { useState } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthFromWrapper from '@/components/AuthFormWrapper';
import SocialAuth from '@/components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';

interface LoginFormData {
    email: string;
    password: string;
    captchaInput: string;
    rememberMe?: boolean;
}

interface ErrorObject {
    email?: string;
    password?: string;
    captcha?: string;
}

const generateCaptcha = () => {
    return Math.random().toString(36).substring(2, 8);
};

const NPM = '241712932';

const LoginPage = () => {
    const router = useRouter();

    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        password: '',
        captchaInput: '',
    });
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [captcha, setCaptcha] = useState('');


    const [errors, setErrors] = useState<ErrorObject>({});
    const [attempts, setAttempts] = useState(3);

    useEffect(() => {
        setCaptcha(generateCaptcha());
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: undefined }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (attempts === 0) {
            toast.error('Kesempatan login habis!', { theme: 'dark', position: 'top-right' });
            return;
        }

        const newErrors: ErrorObject = {};

        if (!formData.email.trim()) {
            newErrors.email = 'Email tidak boleh kosong';
        } else if (formData.email !== `${NPM}@gmail.com`) {
            newErrors.email = `Email harus sesuai dengan npm kalian (cth. 1905@gmail.com) `;
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password tidak boleh kosong';
        } else if (formData.password !== NPM) {
            newErrors.password = `Password harus sesuai dengan npm kalian (cth. 220711905)`;
        }

        if (!formData.captchaInput.trim()) {
            newErrors.captcha = 'Captcha belum diisi';
        } else if (formData.captchaInput !== captcha) {
            newErrors.captcha = 'Harus sesuai dengan captcha yang ditampilkan';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);

            setAttempts(prev => {
                const newVal = prev > 0 ? prev - 1 : 0;

                toast.error(`Login Gagal! Sisa kesempatan: ${newVal}`, {
                    theme: 'dark',
                    position: 'top-right'
                });

                if (newVal === 0) {
                    toast.error('Kesempatan login habis!', {
                        theme: 'dark',
                        position: 'top-right'
                    });
                }

                return newVal;
            });

            return;
        }

        toast.success('Login Berhasil!', { theme: 'dark', position: 'top-right' });
        localStorage.setItem('isLogin', 'true');
        router.push('/home');
    };

    const handleReset = () => {
        setAttempts(3);
        setCaptcha(generateCaptcha()); 
        toast.success('Kesempatan direset ke 3!', { theme: 'dark', position: 'top-right' });
    };

    return (
        <AuthFromWrapper title="Login">
            <form onSubmit={handleSubmit} className="space-y-5 w-full">

                <p className="text-sm text-gray-600 text-center">
                    Sisa kesempatan: <span className="font-semibold">{attempts}</span>
                </p>

                <div className="space-y-2">
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={attempts === 0}
                        className={`w-full px-4 py-2.5 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Masukan email"
                    />
                    {errors.email && <p className="text-red-600 text-sm italic">{errors.email}</p>}
                </div>

                <div className="space-y-2 relative">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={attempts === 0}
                        className={`w-full px-4 py-2.5 rounded-lg border pr-10 ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Masukan password"
                    />
                    <span
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 cursor-pointer"
                    >
                        {showPassword ? '🙈' : '👁️'}
                    </span>
                    {errors.password && <p className="text-red-600 text-sm italic">{errors.password}</p>}
                </div>

                <div className="flex justify-between items-center text-sm mt-2">

                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={remember}
                            onChange={(e) => setRemember(e.target.checked)}
                        />
                        Ingat Saya
                    </label>

                    <button
                        type="button"
                        className="text-blue-600 hover:underline"
                    >
                        Forgot Password?
                    </button>

                </div>

                <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                        <span>Captcha:</span>
                        <span className="bg-gray-100 px-3 py-1 rounded font-bold">
                            {captcha}
                        </span>
                        <button
                            type="button"
                            onClick={() => setCaptcha(generateCaptcha())}
                            className="text-blue-600 font-bold"
                        >
                            ↻
                        </button>
                    </div>

                    <input
                        name="captchaInput"
                        value={formData.captchaInput}
                        onChange={handleChange}
                        disabled={attempts === 0}
                        className={`w-full px-4 py-2.5 rounded-lg border ${errors.captcha ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Masukan captcha"
                    />
                    {errors.captcha && <p className="text-red-600 text-sm italic">{errors.captcha}</p>}
                </div>

                <button
                    type="submit"
                    disabled={attempts === 0}
                    className={`w-full py-2.5 rounded-lg font-semibold 
                        ${attempts === 0
                            ? 'bg-gray-400 cursor-not-allowed text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                >
                    Sign In
                </button>

                <button
                    type="button"
                    onClick={handleReset}
                    disabled={attempts !== 0}
                    className={`w-full py-2.5 rounded-lg font-semibold 
                        ${attempts !== 0
                            ? 'bg-gray-300 cursor-not-allowed text-gray-500'
                            : 'bg-green-500 hover:bg-green-600 text-white'}`}
                >
                    Reset Kesempatan
                </button>

                <SocialAuth />

                <p className="text-center text-sm text-gray-600">
                    Tidak punya akun?{' '}
                    <Link href="/auth/register" className="text-blue-600 font-semibold">
                        Daftar
                    </Link>
                </p>
            </form>
        </AuthFromWrapper>
    );
};

export default LoginPage;

