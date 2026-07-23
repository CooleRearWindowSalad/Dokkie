export function readStoredArray<T>(key: string): T[] {
    const raw = localStorage.getItem(key);

    if (!raw) {
        return [];
    }

    try {
        return JSON.parse(raw) as T[];
    } catch {
        return [];
    }
}

export function writeStoredArray<T>(key: string, values: T[]): void {
    localStorage.setItem(key, JSON.stringify(values));
}
