import type { DivisionTheme } from '@/src/data/site';

export function resolveDivisionFromPath(pathname: string): DivisionTheme {
  if (pathname.startsWith('/healthcare')) {
    return 'healthcare';
  }
  if (pathname.startsWith('/corporate') || pathname.startsWith('/immigration')) {
    return 'corporate';
  }
  return 'neutral';
}
