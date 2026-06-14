'use client';

import { useParams, useRouter } from 'next/navigation';

export default function PlayNowButton({ label }: { label: string }) {
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  return (
    <button
      onClick={() => router.push(`/${locale}/game`)}
      className="btn btn-success"
      style={{ fontSize: 15, padding: '12px 36px', minHeight: 48, boxShadow: '0 4px 20px rgba(34,197,94,0.3)' }}
    >
      ▶ {label}
    </button>
  );
}
