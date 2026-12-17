export const DEVELOPER_ADMIN_EMAILS = [
  'tobingsilitonga13@gmail.com',
  'ecampusuttobingsilitonga@gmail.com',
] as const;

export const DEV_PANEL_SESSION_KEY = 'mrt_dev_panel_open_v1';
export const DEV_AUTH_PENDING_LOCAL_KEY = 'mrt_dev_auth_redirect_pending_v1';
export const DEV_AUTH_PENDING_TTL_MS = 5 * 60 * 1000;

export function isDeveloperEmail(
  email: string | null | undefined,
  emailVerified: boolean
): boolean {
  if (!email || !emailVerified) return false;
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  return (DEVELOPER_ADMIN_EMAILS as readonly string[]).includes(normalized);
}

export function syncDeveloperPanelSessionFlag(isOpen: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (isOpen) {
      window.sessionStorage.setItem(DEV_PANEL_SESSION_KEY, '1');
    } else {
      window.sessionStorage.removeItem(DEV_PANEL_SESSION_KEY);
    }
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

export function markDeveloperAuthPending(nowMs: number = Date.now()): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(DEV_PANEL_SESSION_KEY, '1');
  } catch {
    // Abaikan
  }
  try {
    window.localStorage.setItem(DEV_AUTH_PENDING_LOCAL_KEY, String(nowMs));
  } catch {
    // Abaikan
  }
}

export function clearDeveloperAuthPending(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(DEV_AUTH_PENDING_LOCAL_KEY);
  } catch {
    // Abaikan
  }
}

export function shouldRestoreDeveloperPanelOnBoot(nowMs: number = Date.now()): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem(DEV_PANEL_SESSION_KEY) === '1') {
      return true;
    }
  } catch {
    // Abaikan
  }
  try {
    const raw = window.localStorage.getItem(DEV_AUTH_PENDING_LOCAL_KEY);
    if (!raw) return false;
    const stamped = Number(raw);
    if (Number.isFinite(stamped) && nowMs - stamped >= 0 && nowMs - stamped <= DEV_AUTH_PENDING_TTL_MS) {
      return true;
    }
    window.localStorage.removeItem(DEV_AUTH_PENDING_LOCAL_KEY);
  } catch {
    // Abaikan
  }
  return false;
}

export interface MappedAuthError {
  code: string;
  message: string;
}

export function mapGoogleAuthError(error: unknown): MappedAuthError {
  const rawCode =
    error && typeof error === 'object' && 'code' in error
      ? String((error as { code?: unknown }).code ?? '')
      : '';
  const rawMessage = error instanceof Error ? error.message : String(error ?? '');
  const combined = `${rawCode} ${rawMessage}`.toLowerCase();

  if (combined.includes('popup-blocked')) {
    return {
      code: rawCode || 'auth/popup-blocked',
      message:
        'Popup login Google diblokir peramban. Silakan izinkan popup untuk situs ini lalu klik tombol login kembali.',
    };
  }
  if (combined.includes('popup-closed-by-user')) {
    return {
      code: rawCode || 'auth/popup-closed-by-user',
      message:
        'Jendela login Google tertutup sebelum autentikasi selesai. Silakan klik masuk dan selesaikan proses pada jendela popup.',
    };
  }
  if (combined.includes('cancelled-popup-request')) {
    return {
      code: rawCode || 'auth/cancelled-popup-request',
      message:
        'Permintaan login sebelumnya dibatalkan karena popup dibuka ulang. Silakan klik tombol login satu kali saja.',
    };
  }
  if (combined.includes('unauthorized-domain')) {
    return {
      code: rawCode || 'auth/unauthorized-domain',
      message:
        'Domain aplikasi ini belum masuk daftar Authorized Domains di Firebase Console Authentication.',
    };
  }
  if (
    combined.includes('operation-not-supported-in-this-environment') ||
    combined.includes('web-storage-unsupported')
  ) {
    return {
      code: rawCode || 'auth/operation-not-supported',
      message:
        'Peramban memblokir penyimpanan sementara atau popup Google. Pastikan cookie pihak ketiga & popup diizinkan.',
    };
  }
  if (combined.includes('network-request-failed')) {
    return {
      code: rawCode || 'auth/network-request-failed',
      message:
        'Koneksi internet terputus saat menghubungi Google Auth. Periksa jaringan lalu coba kembali.',
    };
  }

  return {
    code: rawCode || 'auth/unknown',
    message: rawCode
      ? `Gagal masuk dengan akun Google (${rawCode}). Pastikan popup diizinkan lalu coba kembali.`
      : 'Gagal masuk dengan akun Google. Pastikan popup diizinkan lalu silakan coba lagi.',
  };
}

