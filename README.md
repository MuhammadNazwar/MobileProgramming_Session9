# Session 9 - Aplikasi Laporan Kondisi Lapangan

## 1. Identitas Mahasiswa
**Muhammad Nazwar Abdillah Putra** - 41155050240029

## 2. Deskripsi Proyek
<p align="justify">
Aplikasi Laporan Kondisi Lapangan merupakan proyek pengembangan aplikasi mobile sederhana menggunakan framework React Native dan Expo dengan bahasa pemrograman TypeScript serta memanfaatkan SQLite sebagai layanan basis data lokal. Praktikum ini bertujuan untuk memahami penerapan konsep CRUD (Create, Read, Update, Delete) dalam pengembangan aplikasi mobile melalui pembuatan aplikasi pencatatan dan pemantauan kondisi lapangan.
</p>
<p align="justify">
Dalam aplikasi ini, pengguna dapat menambahkan laporan kondisi lapangan berdasarkan lokasi atau titik pantau, menentukan status kondisi, menambahkan catatan atau deskripsi, melihat daftar laporan yang telah tersimpan, mengubah informasi laporan, serta menghapus laporan yang sudah tidak diperlukan. Pengembangan aplikasi mencakup pembuatan antarmuka pengguna (User Interface), pengelolaan data, penerapan operasi CRUD, serta integrasi SQLite menggunakan library expo-sqlite sebagai basis data lokal. Dengan penyimpanan lokal tersebut, data laporan dapat tetap diakses meskipun perangkat tidak terhubung dengan internet.
</p>

## 3. Fitur Utama
- **Create Report:** Memungkinkan pengguna menambahkan laporan kondisi lapangan berdasarkan lokasi, status kondisi, dan deskripsi.
- **Read Report:** Menampilkan daftar laporan kondisi lapangan yang telah tersimpan pada database SQLite.
- **Update Report:** Memungkinkan pengguna mengubah informasi laporan yang sudah dibuat.
- **Delete Report:** Memungkinkan pengguna menghapus laporan yang sudah tidak diperlukan.
- **Status Classification:** Menyediakan tiga kategori kondisi lapangan, yaitu Aman, Perlu Perbaikan, dan Bahaya.
- **Report Summary:** Menampilkan ringkasan jumlah laporan berdasarkan kategori kondisi lapangan.
- **Local Database Integration:** Menggunakan SQLite sebagai basis data lokal untuk menyimpan dan mengelola informasi laporan.
- **Offline Data Management:** Memungkinkan aplikasi mengelola dan mengakses data tanpa memerlukan koneksi internet.

## 4. Teknologi yang Digunakan
| Teknologi | Kegunaan |
|---|---|
| React Native | Framework untuk pengembangan aplikasi mobile |
| Expo | Platform dan tool untuk mempermudah pengembangan serta menjalankan aplikasi React Native |
| TypeScript | Bahasa pemrograman untuk implementasi logika dan komponen aplikasi |
| SQLite | Basis data lokal untuk menyimpan dan mengelola data laporan |
| Expo SQLite | Library untuk mengintegrasikan SQLite dengan aplikasi React Native |
| VSCodium | Code editor untuk menulis dan mengelola kode program |
| Node.js & npm | Lingkungan runtime dan pengelolaan dependency proyek |

## 5. Cara Instalasi dan Menjalankan Aplikasi
**Persyaratan:**
- Node.js dan npm.
- Expo CLI melalui NPX.
- VSCodium atau code editor lainnya.
- Expo Go pada perangkat Android atau emulator Android.
**Langkah-langkah instalasi:**
1. Clone repository dari GitHub.
   ```bash
   git clone https://github.com/MuhammadNazwar/MobileProgramming_Session9.git
   ```
2. Masuk ke direktori proyek.
   ```bash
   cd MobileProgramming_Session9
   ```
3. Instal seluruh dependency yang dibutuhkan.
   ```bash
   npm install
   ```
4. Pastikan dependency Expo SQLite telah tersedia pada proyek.
5. Buka proyek menggunakan VSCodium.
   ```bash
   codium .
   ```
6. Jalankan aplikasi menggunakan Expo.
   ```bash
   npx expo start
   ```
7. Setelah Expo berhasil dijalankan, scan QR Code menggunakan aplikasi Expo Go atau jalankan melalui emulator Android.
8. Aplikasi Laporan Kondisi Lapangan siap digunakan untuk mengelola data laporan.

## 6. Repository
**File utama:**
| Nama File | Keterangan |
|---|---|
| `App.tsx` | File utama aplikasi yang mengatur antarmuka, pengelolaan state, serta proses CRUD laporan kondisi lapangan |
| `database.ts` | File yang berisi konfigurasi database SQLite, inisialisasi tabel, serta fungsi Create, Read, Update, dan Delete |
| `theme.ts` | File yang mengatur tema warna aplikasi, termasuk warna untuk setiap kategori status kondisi |
| `index.ts` | File utama untuk proses registrasi dan menjalankan aplikasi |
| `app.json` | File konfigurasi aplikasi Expo |
| `package.json` | File yang berisi informasi proyek, dependency, dan perintah untuk menjalankan aplikasi |
| `tsconfig.json` | File konfigurasi TypeScript |
| `assets/` | Folder yang menyimpan aset pendukung aplikasi |

## 7. Dokumentasi dan Demo
### A. Create (Menambahkan Data)

Proses penambahan laporan kondisi lapangan. Pengguna dapat mengisi nama lokasi atau titik pantau, memilih status kondisi lapangan, serta menambahkan catatan atau deskripsi sebelum menyimpan laporan.

<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/51b742f1-cee3-4fb8-a7a3-02b115d055ea" />
<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/95f69fe6-205d-4532-afda-69b14b5dc6f2" />

### B. Read (Menampilkan Data)

Proses pengambilan dan penampilan seluruh data laporan yang telah tersimpan pada database SQLite. Setiap laporan menampilkan nama lokasi, status kondisi, tanggal laporan, serta deskripsi apabila tersedia.

<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/e8726cd6-a1c4-4293-8096-adfb90ff0276" />

### C. Update (Mengubah Data)

Proses perubahan informasi laporan yang telah tersimpan. Pengguna dapat memilih laporan yang ingin diubah, memperbarui informasi lokasi, status kondisi, maupun deskripsi, kemudian menyimpan perubahan tersebut.

<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/487e981c-5dee-4838-b9a8-52b2d84eaa00" />
<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/0a97072d-db16-4ba9-8e56-9f478648248e" />
<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/75dd4b95-2134-4bf5-a7a4-2d25e410483f" />
<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/1485e16d-8f97-4c17-9f2d-e60ef8dab617" />

### D. Delete (Menghapus Data)

Proses penghapusan laporan kondisi lapangan yang sudah tidak diperlukan. Pengguna akan mendapatkan konfirmasi sebelum laporan dihapus dari database SQLite.

<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/18c4cc43-c78d-408d-94d0-6fe514781477" />
<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/5a4231ee-73a4-4574-a68f-ef53839f3e70" />
<img width="350" height="778" alt="image" src="https://github.com/user-attachments/assets/79c00a19-4656-4d5a-804d-bb6cb587d080" />

---

## Kesimpulan
<p align="justify">
Melalui praktikum Session 9 ini, mahasiswa dapat memahami penerapan konsep CRUD (Create, Read, Update, Delete) menggunakan React Native dan Expo dengan bahasa pemrograman TypeScript. Pembuatan aplikasi Laporan Kondisi Lapangan memberikan pemahaman mengenai proses penambahan, penampilan, perubahan, dan penghapusan data melalui antarmuka aplikasi. Selain itu, praktikum ini juga memberikan pengalaman dalam mengintegrasikan SQLite menggunakan library expo-sqlite sebagai layanan basis data lokal untuk menyimpan dan mengelola informasi laporan.
</p>
<p align="justify">
Proyek ini menjadi salah satu bentuk penerapan pengembangan aplikasi mobile yang menggabungkan antarmuka pengguna, pengelolaan data, serta integrasi basis data lokal. Dengan adanya penerapan operasi CRUD dan SQLite, aplikasi Laporan Kondisi Lapangan dapat digunakan untuk mencatat serta memantau kondisi berbagai lokasi secara lebih terstruktur dan efisien tanpa harus bergantung pada koneksi internet.
</p>
