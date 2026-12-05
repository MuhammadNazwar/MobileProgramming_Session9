export const BLUE_THEME = {
  // Warna utama nuansa biru
  primary: '#1D4ED8',        // Royal Blue utama (tombol utama, aksen kuat)
  primaryDark: '#1E3A8A',    // Deep Navy Blue (header banner)
  primaryLight: '#3B82F6',   // Bright Blue (highlight, link)
  accent: '#0284C7',         // Ocean Sky Blue (aksen sekunder)

  // Latar belakang & permukaan
  background: '#EFF6FF',     // Soft Ice Blue (latar halaman)
  surface: '#FFFFFF',        // Putih bersih untuk kartu
  surfaceTint: '#F8FAFC',    // Latar input
  surfaceBlue: '#DBEAFE',    // Latar pill/badge biru lembut
  border: '#BFDBFE',         // Garis tepi biru halus
  divider: '#E2E8F0',        // Garis pemisah

  // Tipografi
  textPrimary: '#0F172A',    // Navy gelap untuk judul
  textSecondary: '#334155',  // Abu kebiruan untuk isi
  textMuted: '#64748B',      // Abu kebiruan untuk metadata/tanggal
  textOnPrimary: '#FFFFFF',  // Teks di atas biru gelap
  textOnPrimaryMuted: '#BFDBFE',

  // Warna status kondisi
  status: {
    Aman: {
      solid: '#16A34A',
      soft: '#DCFCE7',
      text: '#166534',
    },
    'Perlu Perbaikan': {
      solid: '#D97706',
      soft: '#FEF3C7',
      text: '#92400E',
    },
    Bahaya: {
      solid: '#DC2626',
      soft: '#FEE2E2',
      text: '#991B1B',
    },
  },

  // Aksi hapus
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  neutralButton: '#64748B',
} as const;
