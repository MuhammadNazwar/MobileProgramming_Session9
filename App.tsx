import React, { useEffect, useState } from 'react';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import {
  Alert,
  FlatList,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ambilSemuaLaporan,
  hapusLaporan,
  initDatabase,
  LaporanLapangan,
  tambahLaporan,
  updateLaporan,
} from './database';
import { BLUE_THEME } from './theme';

type StatusKondisi = 'Aman' | 'Perlu Perbaikan' | 'Bahaya';

const OPSI_KONDISI: StatusKondisi[] = ['Aman', 'Perlu Perbaikan', 'Bahaya'];

export default function LaporanScreen() {
  const [daftarLaporan, setDaftarLaporan] = useState<LaporanLapangan[]>([]);
  const [lokasi, setLokasi] = useState('');
  const [kondisi, setKondisi] = useState<StatusKondisi>('Aman');
  const [deskripsi, setDeskripsi] = useState('');
  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    const setup = async () => {
      await initDatabase();
      await muatData();
    };
    setup();
  }, []);

  const muatData = async () => {
    const data = await ambilSemuaLaporan();
    setDaftarLaporan(data);
  };

  const resetForm = () => {
    setLokasi('');
    setKondisi('Aman');
    setDeskripsi('');
    setEditId(null);
  };

  const handleSimpan = async () => {
    if (!lokasi.trim()) {
      Alert.alert('Validasi', 'Nama lokasi wajib diisi.');
      return;
    }

    if (editId !== null) {
      await updateLaporan(editId, lokasi.trim(), kondisi, deskripsi.trim());
      Alert.alert('Sukses', 'Laporan berhasil diperbarui.');
    } else {
      await tambahLaporan(lokasi.trim(), kondisi, deskripsi.trim());
      Alert.alert('Sukses', 'Laporan baru berhasil disimpan.');
    }

    resetForm();
    await muatData();
  };

  const handleEdit = (item: LaporanLapangan) => {
    setEditId(item.id);
    setLokasi(item.lokasi);
    setKondisi(item.kondisi);
    setDeskripsi(item.deskripsi ?? '');
  };

  const handleHapus = (id: number) => {
    Alert.alert('Konfirmasi', 'Hapus laporan kondisi ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          await hapusLaporan(id);
          await muatData();
        },
      },
    ]);
  };

  const getStatusTheme = (status: string) => {
    switch (status) {
      case 'Aman':
        return BLUE_THEME.status.Aman;
      case 'Perlu Perbaikan':
        return BLUE_THEME.status['Perlu Perbaikan'];
      case 'Bahaya':
        return BLUE_THEME.status.Bahaya;
      default:
        return {
          solid: BLUE_THEME.primary,
          soft: BLUE_THEME.surfaceBlue,
          text: BLUE_THEME.primaryDark,
        };
    }
  };

  const jumlahAman = daftarLaporan.filter((item) => item.kondisi === 'Aman').length;
  const jumlahPerbaikan = daftarLaporan.filter(
    (item) => item.kondisi === 'Perlu Perbaikan'
  ).length;
  const jumlahBahaya = daftarLaporan.filter((item) => item.kondisi === 'Bahaya').length;

  return (
    <View style={styles.container}>
      <ExpoStatusBar style="light" />

      {/* HEADER TEMA BIRU */}
      <SafeAreaView style={styles.headerSafeArea}>
        <View style={styles.headerBanner}>
          <View style={styles.headerTopRow}>
            <View style={styles.headerTitleGroup}>
              <Text style={styles.headerTitle}>Laporan Kondisi Lapangan</Text>
              <Text style={styles.headerSubtitle}>
                Pencatatan & pemantauan lapangan secara offline
              </Text>
            </View>
            <View style={styles.totalBadge}>
              <Text style={styles.totalNumber}>{daftarLaporan.length}</Text>
              <Text style={styles.totalLabel}>Total</Text>
            </View>
          </View>

          {/* RINGKASAN STATUS */}
          <View style={styles.summaryRow}>
            <View style={styles.summaryPill}>
              <View
                style={[styles.summaryDot, { backgroundColor: BLUE_THEME.status.Aman.solid }]}
              />
              <Text style={styles.summaryText}>Aman: {jumlahAman}</Text>
            </View>
            <View style={styles.summaryPill}>
              <View
                style={[
                  styles.summaryDot,
                  { backgroundColor: BLUE_THEME.status['Perlu Perbaikan'].solid },
                ]}
              />
              <Text style={styles.summaryText}>Perbaikan: {jumlahPerbaikan}</Text>
            </View>
            <View style={styles.summaryPill}>
              <View
                style={[styles.summaryDot, { backgroundColor: BLUE_THEME.status.Bahaya.solid }]}
              />
              <Text style={styles.summaryText}>Bahaya: {jumlahBahaya}</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        {/* FORM INPUT */}
        <View style={styles.formCard}>
          <View style={styles.formHeaderRow}>
            <View style={styles.formAccentBar} />
            <Text style={styles.formTitle}>
              {editId !== null ? 'Edit Laporan Lapangan' : 'Tambah Laporan Baru'}
            </Text>
            {editId !== null && (
              <View style={styles.editModeBadge}>
                <Text style={styles.editModeText}>Mode Edit</Text>
              </View>
            )}
          </View>

          <Text style={styles.label}>Lokasi / Titik Pantau</Text>
          <TextInput
            style={styles.input}
            placeholder="Contoh: Gudang Sektor B / Tiang Listrik #12"
            placeholderTextColor={BLUE_THEME.textMuted}
            value={lokasi}
            onChangeText={setLokasi}
          />

          <Text style={styles.label}>Status Kondisi</Text>
          <View style={styles.statusContainer}>
            {OPSI_KONDISI.map((item) => {
              const isSelected = kondisi === item;
              const statusColor = getStatusTheme(item);
              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.8}
                  style={[
                    styles.statusButton,
                    isSelected && {
                      backgroundColor: statusColor.solid,
                      borderColor: statusColor.solid,
                    },
                  ]}
                  onPress={() => setKondisi(item)}
                >
                  <Text
                    style={[
                      styles.statusText,
                      isSelected && { color: BLUE_THEME.textOnPrimary },
                    ]}
                    numberOfLines={1}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>Catatan / Deskripsi</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Detail temuan di lapangan..."
            placeholderTextColor={BLUE_THEME.textMuted}
            value={deskripsi}
            onChangeText={setDeskripsi}
            multiline
          />

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.btnSimpan}
              activeOpacity={0.85}
              onPress={handleSimpan}
            >
              <Text style={styles.btnText}>
                {editId !== null ? 'Update Laporan' : 'Simpan Laporan'}
              </Text>
            </TouchableOpacity>

            {editId !== null && (
              <TouchableOpacity
                style={styles.btnBatal}
                activeOpacity={0.85}
                onPress={resetForm}
              >
                <Text style={styles.btnText}>Batal</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* JUDUL DAFTAR */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Daftar Laporan Tersimpan</Text>
          <Text style={styles.sectionCount}>{daftarLaporan.length} data</Text>
        </View>

        {/* DAFTAR LAPORAN */}
        <FlatList
          data={daftarLaporan}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>Belum Ada Laporan</Text>
              <Text style={styles.emptyText}>
                Tambahkan laporan kondisi lapangan pertama Anda melalui formulir di atas.
              </Text>
            </View>
          }
          renderItem={({ item }) => {
            const statusTheme = getStatusTheme(item.kondisi);
            return (
              <View style={[styles.card, { borderLeftColor: statusTheme.solid }]}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{item.lokasi}</Text>
                  <View style={[styles.badge, { backgroundColor: statusTheme.soft }]}>
                    <Text style={[styles.badgeText, { color: statusTheme.text }]}>
                      {item.kondisi}
                    </Text>
                  </View>
                </View>

                <Text style={styles.cardDate}>{item.tanggal}</Text>
                {item.deskripsi ? (
                  <Text style={styles.cardDesc}>{item.deskripsi}</Text>
                ) : null}

                <View style={styles.cardActions}>
                  <TouchableOpacity
                    style={styles.actionChipEdit}
                    activeOpacity={0.75}
                    onPress={() => handleEdit(item)}
                  >
                    <Text style={styles.linkEdit}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionChipHapus}
                    activeOpacity={0.75}
                    onPress={() => handleHapus(item.id)}
                  >
                    <Text style={styles.linkHapus}>Hapus</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BLUE_THEME.background,
  },
  headerSafeArea: {
    backgroundColor: BLUE_THEME.primaryDark,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: BLUE_THEME.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  headerBanner: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 14 : 12,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  headerTitleGroup: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: BLUE_THEME.textOnPrimary,
    letterSpacing: 0.2,
  },
  headerSubtitle: {
    fontSize: 12,
    color: BLUE_THEME.textOnPrimaryMuted,
    marginTop: 3,
  },
  totalBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(191, 219, 254, 0.35)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
    minWidth: 56,
  },
  totalNumber: {
    fontSize: 17,
    fontWeight: '800',
    color: BLUE_THEME.textOnPrimary,
  },
  totalLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: BLUE_THEME.textOnPrimaryMuted,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  summaryPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 999,
  },
  summaryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  summaryText: {
    fontSize: 11,
    fontWeight: '600',
    color: BLUE_THEME.textOnPrimary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  formCard: {
    backgroundColor: BLUE_THEME.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: BLUE_THEME.border,
    shadowColor: BLUE_THEME.primaryDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  formHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  formAccentBar: {
    width: 4,
    height: 18,
    borderRadius: 2,
    backgroundColor: BLUE_THEME.primary,
    marginRight: 8,
  },
  formTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: BLUE_THEME.primaryDark,
    flex: 1,
  },
  editModeBadge: {
    backgroundColor: BLUE_THEME.surfaceBlue,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  editModeText: {
    fontSize: 11,
    fontWeight: '700',
    color: BLUE_THEME.primary,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: BLUE_THEME.primaryDark,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: BLUE_THEME.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: BLUE_THEME.surfaceTint,
    color: BLUE_THEME.textPrimary,
    fontSize: 14,
  },
  textArea: {
    height: 68,
    textAlignVertical: 'top',
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 9,
    paddingHorizontal: 4,
    borderWidth: 1,
    borderColor: BLUE_THEME.border,
    backgroundColor: BLUE_THEME.background,
    borderRadius: 10,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: BLUE_THEME.primaryDark,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  btnSimpan: {
    flex: 1,
    backgroundColor: BLUE_THEME.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: BLUE_THEME.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 3,
  },
  btnBatal: {
    backgroundColor: BLUE_THEME.neutralButton,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: BLUE_THEME.textOnPrimary,
    fontWeight: '700',
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BLUE_THEME.primaryDark,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: '600',
    color: BLUE_THEME.accent,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyCard: {
    backgroundColor: BLUE_THEME.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: BLUE_THEME.border,
    padding: 24,
    alignItems: 'center',
    marginTop: 6,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: BLUE_THEME.primaryDark,
    marginBottom: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: BLUE_THEME.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  card: {
    backgroundColor: BLUE_THEME.surface,
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: BLUE_THEME.border,
    borderLeftWidth: 5,
    shadowColor: BLUE_THEME.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: BLUE_THEME.textPrimary,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardDate: {
    fontSize: 11,
    color: BLUE_THEME.textMuted,
    marginTop: 4,
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: BLUE_THEME.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: BLUE_THEME.divider,
    paddingTop: 10,
  },
  actionChipEdit: {
    backgroundColor: BLUE_THEME.background,
    borderWidth: 1,
    borderColor: BLUE_THEME.border,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  actionChipHapus: {
    backgroundColor: BLUE_THEME.dangerSoft,
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  linkEdit: {
    color: BLUE_THEME.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  linkHapus: {
    color: BLUE_THEME.danger,
    fontWeight: '700',
    fontSize: 13,
  },
});
