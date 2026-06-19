'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Sparkles, User, Mail, Lock, Image as ImageIcon } from 'lucide-react';
import axiosInstance from '@/libs/api';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export default function RegisterClient() {
  const [form, setForm] = useState({ name: '', email: '', photoURL: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }
    setLoading(true);
    try {
      await axiosInstance.post('/auth/register', form);
      const result = await signIn('credentials', {
        redirect: false,
        email: form.email,
        password: form.password,
      });
      if (result?.error) throw new Error(result.error);
      toast.success('Account created! Welcome to PromptGrid AI 🎉');
      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    await signIn('google', { callbackUrl: '/dashboard' });
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5 py-16">
      <div className="hard-card w-full max-w-md rounded-[2.5rem] p-9">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink bg-[var(--lime)]">
            <Sparkles size={26} color="#0c1020" strokeWidth={2.5} />
          </div>
          <h1 className="font-display text-3xl font-black">Create account</h1>
          <p className="mt-2 text-sm muted">Join PromptGrid AI for free</p>
        </div>

        <button
          onClick={handleGoogle}
          className="btn-outline mb-5 flex w-full items-center justify-center gap-3 rounded-2xl py-3 font-black"
        >
          <GoogleIcon /> Continue with Google
        </button>

        <div className="relative mb-5 flex items-center gap-3">
          <div className="flex-1 border-t border-ink opacity-30" />
          <span className="text-xs muted font-bold">or email</span>
          <div className="flex-1 border-t border-ink opacity-30" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: 'name', label: 'Name', type: 'text', Icon: User, placeholder: 'Your full name' },
            { name: 'email', label: 'Email', type: 'email', Icon: Mail, placeholder: 'you@example.com' },
            { name: 'photoURL', label: 'Photo URL (optional)', type: 'url', Icon: ImageIcon, placeholder: 'https://…' },
          ].map(({ name, label, type, Icon, placeholder }) => (
            <div key={name}>
              <label className="mb-1.5 block text-sm font-black">{label}</label>
              <div className="relative">
                <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 muted" />
                <input
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required={name !== 'photoURL'}
                  placeholder={placeholder}
                  className="input-box w-full rounded-2xl py-3 pl-11 pr-4 text-sm focus:border-[var(--purple)]"
                />
              </div>
            </div>
          ))}

          <div>
            <label className="mb-1.5 block text-sm font-black">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 muted" />
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                placeholder="At least 6 characters"
                className="input-box w-full rounded-2xl py-3 pl-11 pr-12 text-sm focus:border-[var(--purple)]"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 muted"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-lime mt-2 w-full rounded-2xl py-3.5 font-black disabled:opacity-60"
          >
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm muted">
          Already have an account?{' '}
          <Link href="/login" className="font-black text-[var(--purple)] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
