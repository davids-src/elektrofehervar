import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className = 'h-10 w-auto' }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Elektro Fehérvár főoldal"
      className="inline-flex shrink-0 items-center"
    >
      <Image
        src="/logo.png"
        alt="Elektro Fehérvár logó"
        width={1200}
        height={294}
        priority
        className={cn('w-auto object-contain', className)}
      />
    </Link>
  );
}
