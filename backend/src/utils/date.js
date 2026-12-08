export function parseDate(value) {
    if (value instanceof Date) return value;
    if (typeof value !== "string") return value;

    const trimmed = value.trim();

    // 1. GG-AA-YYYY formatı
    const dmy = /^(\d{2})-(\d{2})-(\d{4})$/.exec(trimmed);
    if (dmy) {
        const [, gun, ay, yil] = dmy.map(Number);
        const tarih = new Date(Date.UTC(yil, ay - 1, gun));
        if (tarih.getUTCDate() !== gun || tarih.getUTCMonth() !== ay - 1) {
            return new Date(NaN);
        }
        return tarih;
    }

    // 2. YYYY-MM-DD formatı
    const ymd = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
    if (ymd) {
        const [, yil, ay, gun] = ymd.map(Number);
        const tarih = new Date(Date.UTC(yil, ay - 1, gun));
        if (tarih.getUTCDate() !== gun || tarih.getUTCMonth() !== ay - 1) {
            return new Date(NaN);
        }
        return tarih;
    }

    // 3. ISO / standart tarih string'i
    const parsed = new Date(trimmed);
    return Number.isNaN(parsed.getTime()) ? new Date(NaN) : parsed;
}

export function formatDate(tarih) {
    if (!(tarih instanceof Date) || Number.isNaN(tarih.getTime())) return tarih;
    const gun = String(tarih.getUTCDate()).padStart(2, "0");
    const ay = String(tarih.getUTCMonth() + 1).padStart(2, "0");
    return `${gun}-${ay}-${tarih.getUTCFullYear()}`;
}

export function todayStart() {
    const s = new Date();
    return new Date(Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate()));
}