import type {
  AuditContext, AuditData, SeoContext, SeoAuditData, OptimizationContext, AdvancedOptimizationData,
} from '../types';

async function post<T>(type: 'ux' | 'seo' | 'optimization', context: unknown): Promise<T> {
  const res = await fetch('/api/audit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, context }),
  });
  // A platform error (timeout, payload too large) is not JSON.
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new Error(data?.error || `The server couldn't complete the audit (${res.status}). Please try again.`);
  }
  return data as T;
}

export const runUxAudit = (context: AuditContext) => post<AuditData>('ux', context);
export const runSeoAudit = (context: SeoContext) => post<SeoAuditData>('seo', context);
export const runDeepOptimization = (context: OptimizationContext) =>
  post<AdvancedOptimizationData>('optimization', context);
