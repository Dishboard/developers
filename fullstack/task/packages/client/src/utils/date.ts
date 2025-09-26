export function toDate(input?: string | number | Date): Date | null {
    if (input == null) return null;
    if (input instanceof Date) return isNaN(input.getTime()) ? null : input;
    const value = typeof input === 'string' ? Number(input) : input;
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
}

export function formatRelative(from: Date): string {
    const diff = Math.max(0, Date.now() - from.getTime());
    const s = Math.floor(diff / 1000);
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const d = Math.floor(h / 24);
    return `${d}d ago`;
}
