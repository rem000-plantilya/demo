'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      router.push('/dashboard');   // middleware will now allow it
    } else {
      alert('Wrong credentials (use test@example.com / password123)');
    }
  };

  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto mt-20">
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="border p-3 w-full mb-4" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="border p-3 w-full mb-4" />
      <button type="submit" className="bg-blue-600 text-white px-6 py-3 w-full">Login</button>
    </form>
  );
}