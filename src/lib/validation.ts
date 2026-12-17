export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return "Email wajib diisi untuk melanjutkan.";
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(trimmed)) {
    return "Format email belum tepat. Contoh: mahasiswa@unj.ac.id";
  }
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Kata sandi wajib diisi.";
  if (password.length < 6) {
    return "Gunakan minimal 6 karakter untuk keamanan akunmu.";
  }
  return null;
}

export function validateName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return "Nama lengkap wajib diisi.";
  if (trimmed.length < 2) return "Nama terlalu pendek. Minimal 2 karakter.";
  return null;
}

export function formatRelativeTime(isoDate: string): string {
  const date = new Date(isoDate);
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Baru saja";
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam lalu`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return "Kemarin";
  return `${diffDay} hari lalu`;
}
