import { cookies } from 'next/headers';
import { verifyToken } from '@/app/lib/auth';
import { redirect } from 'next/navigation';
import { JWTPayload } from '@/app/lib/auth';

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get('geniuz-token')?.value;
console.log(token,"FASHBOARD")
  if (!token) redirect('/login');

  try {
    const user = await verifyToken(token) as JWTPayload;   // ← checks if still active
    return (
      <div className="p-8">
        <h1>Welcome, {user.email}!</h1>
        <p>Your token is active ✅</p>
        <a href="/api/logout" className="text-red-500">Logout</a>
      </div>
    );
  } catch {
    redirect('/login');
  }
}