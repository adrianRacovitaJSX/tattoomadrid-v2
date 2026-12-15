'use client';

import Link from 'next/link';
import { track } from './track';

/** Enlace a la landing de financiación que registra desde dónde se pulsa. */
export default function FinancingLink({
  placement,
  href = '/financiar-tatuaje',
  className,
  children,
}: {
  placement: string;
  href?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} onClick={() => track('financing_click', { placement })} className={className}>
      {children}
    </Link>
  );
}
