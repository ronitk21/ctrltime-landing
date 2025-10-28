import { HeroSection } from '@/components/Hero';
import Navbar from '@/components/navbar';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <div className="h-screen px-2.5">
      <Navbar />
      <HeroSection session={!!session?.user} />
    </div>
  );
}
