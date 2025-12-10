export const dynamic = 'force-dynamic';
export const revalidate = 0;
import ClientShell from './ClientShell';

export default function KontoLayout({ children }: { children: React.ReactNode }) {
  return <ClientShell>{children}</ClientShell>;
}


