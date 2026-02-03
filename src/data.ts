// src/data.ts
// src/data.ts
import type { Course } from './types';

export const COURSES: Course[] = [
  {
    id: 'indo-101',
    title: 'Mahir Bahasa Indonesia',
    description: 'Panduan lengkap tata bahasa, ejaan (PUEBI), dan penulisan efektif.',
    lessons: [
      {
        id: 'l1',
        title: '1. Sejarah & Kedudukan',
        content: `
# Sejarah dan Kedudukan Bahasa Indonesia

**1.1 Asal Usul**
Bahasa Indonesia lahir dari bahasa Melayu Riau. Dipilih karena bahasa Melayu sudah menjadi *lingua franca* (bahasa pengantar) di Nusantara sejak lama dan sistemnya sederhana (tidak mengenal tingkatan bahasa kasar/halus).

**1.2 Peristiwa Sumpah Pemuda**
Pada 28 Oktober 1928, para pemuda mengikrarkan: *"Menjunjung bahasa persatuan, bahasa Indonesia."* Ini adalah tonggak resmi pengakuan bahasa Indonesia.

**1.3 Kedudukan Hukum**
- Sebagai Bahasa Nasional (Lambang kebanggaan & identitas).
- Sebagai Bahasa Negara (Bahasa resmi kenegaraan, pengantar pendidikan).
`
      },
      {
        id: 'l2',
        title: '2. Ejaan (Huruf Kapital)',
        content: `
# Penggunaan Huruf Kapital (PUEBI)

**2.1 Awal Kalimat & Nama Orang**
Huruf kapital dipakai sebagai huruf pertama awal kalimat dan nama orang (termasuk julukan).
- *Benar:* Adik membaca buku.
- *Benar:* Jenderal Soedirman.

**2.2 Nama Geografi**
Dipakai jika diikuti nama tempat.
- *Benar:* Pulau Bali, Sungai Musi.
- *Salah:* mandi di sungai, pergi ke pulau (tanpa nama spesifik).

**2.3 Nama Bangsa & Bahasa**
- *Benar:* bangsa Indonesia, bahasa Inggris.
- *Salah:* Bangsa Indonesia (huruf 'b' pada bangsa tidak kapital).
`
      },
      {
        id: 'l3',
        title: '3. Ejaan (Huruf Miring)',
        content: `
# Penggunaan Huruf Miring

**3.1 Judul Karya**
Dipakai untuk menuliskan judul buku, nama majalah, atau nama surat kabar yang dikutip dalam tulisan.
- *Contoh:* Saya sudah membaca novel *Laskar Pelangi*.

**3.2 Bahasa Asing & Daerah**
Dipakai untuk menuliskan kata atau ungkapan dalam bahasa daerah atau bahasa asing.
- *Contoh:* Nama ilmiah buah manggis ialah *Garcinia mangostana*.
- *Contoh:* Orang tua itu melakukan upacara *peusijuek*.
`
      },
      {
        id: 'l4',
        title: '4. Tanda Baca Dasar',
        content: `
# Tanda Baca Utama

**4.1 Tanda Titik (.)**
- Dipakai pada akhir kalimat pernyataan.
- Dipakai untuk memisahkan angka jam, menit, dan detik (01.35.20).

**4.2 Tanda Koma (,)**
- Dipakai di antara unsur-unsur dalam perincian (Apel, jeruk, dan mangga).
- Dipakai sebelum kata penghubung: *tetapi, melainkan, sedangkan*.
- Dipakai untuk memisahkan anak kalimat yang mendahului induk kalimat. (*Kalau hujan, saya tidak datang.*)

**4.3 Tanda Titik Dua (:)**
- Dipakai pada akhir pernyataan lengkap yang diikuti pemerian/penjelasan.
`
      },
      {
        id: 'l5',
        title: '5. Kata Baku & Tidak Baku',
        content: `
# Kata Baku dan Tidak Baku

**5.1 Definisi**
Kata baku adalah kata yang penulisannya sesuai dengan kaidah standar (KBBI). Digunakan dalam surat resmi, karya ilmiah, dan pidato.

**5.2 Contoh Sering Salah**
Berikut adalah daftar kata baku (kiri) vs tidak baku (kanan):
- **Apotek** (bukan Apotik)
- **Aktivitas** (bukan Aktifitas)
- **Analisis** (bukan Analisa)
- **Napas** (bukan Nafas)
- **Risiko** (bukan Resiko)
- **Praktik** (bukan Praktek)
`
      },
      {
        id: 'l6',
        title: '6. Imbuhan (Prefiks)',
        content: `
# Afiksasi: Awalan (Prefiks)

**6.1 Awalan 'meN-'**
Berfungsi membentuk kata kerja aktif.
- meN- + tulis = Menulis
- meN- + sapu = Menyapu (Huruf 's' luluh)
- meN- + potong = Memotong (Huruf 'p' luluh)

**6.2 Awalan 'di-'**
Berfungsi membentuk kata kerja pasif.
- *Ingat:* 'di-' sebagai imbuhan disambung (dimakan), sedangkan 'di' sebagai kata depan dipisah (di rumah).

**6.3 Awalan 'ber-'**
Bermakna melakukan tindakan atau memiliki.
- Ber- + ajar = Belajar (Pengecualian khusus).
`
      },
      {
        id: 'l7',
        title: '7. Kelas Kata',
        content: `
# Klasifikasi Kata

**7.1 Verba (Kata Kerja)**
Kata yang menyatakan perbuatan atau tindakan.
- Contoh: Lari, makan, tidur, bekerja.

**7.2 Nomina (Kata Benda)**
Kata yang mengacu pada benda, manusia, atau konsep.
- Contoh: Meja, kemerdekaan, pemerintah.

**7.3 Adjektiva (Kata Sifat)**
Kata yang menerangkan sifat atau keadaan.
- Contoh: Cantik, cepat, luas, merah.

**7.4 Adverbia (Kata Keterangan)**
Memberi keterangan tambahan (tempat, waktu, suasana).
- Contoh: Di sana, kemarin, sangat.
`
      },
      {
        id: 'l8',
        title: '8. Kalimat Efektif',
        content: `
# Kalimat Efektif

**8.1 Syarat Utama**
Kalimat efektif harus dapat menyampaikan gagasan penulis kepada pembaca dengan tepat tanpa menimbulkan tafsir ganda.

**8.2 Ciri-ciri:**
1. **Kesepadanan Struktur:** Minimal memiliki Subjek dan Predikat jelas.
2. **Kehematan Kata:** Tidak boros kata.
   - *Salah:* Para bapak-bapak sekalian.
   - *Benar:* Para bapak atau Bapak-bapak.
3. **Kelogisan:** Masuk akal.
   - *Salah:* Waktu dan tempat kami persilakan (Waktu tidak bisa dipersilakan).
   - *Benar:* Kepada Bapak A, kami persilakan.
`
      },
      {
        id: 'l9',
        title: '9. Paragraf & Ide Pokok',
        content: `
# Paragraf

**9.1 Ide Pokok**
Gagasan utama yang menjadi inti pembahasan dalam sebuah paragraf. Biasanya terdapat dalam Kalimat Utama.

**9.2 Jenis Paragraf Berdasarkan Letak Kalimat Utama:**
1. **Deduktif:** Kalimat utama di awal paragraf (Umum ke Khusus).
2. **Induktif:** Kalimat utama di akhir paragraf (Khusus ke Umum).
3. **Campuran:** Di awal dan ditegaskan kembali di akhir.
`
      },
      {
        id: 'l10',
        title: '10. Majas (Gaya Bahasa)',
        content: `
# Majas

**10.1 Majas Perbandingan**
- **Personifikasi:** Benda mati seolah hidup (*Angin membelai rambutku*).
- **Metafora:** Perbandingan langsung (*Dia adalah tulang punggung keluarga*).
- **Simile:** Perbandingan dengan kata 'seperti/laksana' (*Wajahnya bersinar laksana bulan*).

**10.2 Majas Pertentangan**
- **Hiperbola:** Melebih-lebihkan (*Suaranya membelah angkasa*).
- **Litotes:** Merendahkan diri (*Mampirlah ke gubuk kami*).
`
      },
      {
        id: 'l11',
        title: '11. Teks Deskripsi',
        content: `
# Teks Deskripsi

**11.1 Pengertian**
Teks yang menggambarkan suatu objek (tempat, orang, benda) secara rinci sehingga pembaca seolah-olah melihat, mendengar, atau merasakannya sendiri.

**11.2 Struktur**
1. **Identifikasi:** Pengenalan objek yang akan dideskripsikan.
2. **Deskripsi Bagian:** Penjelasan rinci tentang bagian-bagian objek.
3. **Simpulan/Kesan:** (Opsional) Kesan penulis terhadap objek.
`
      },
      {
        id: 'l12',
        title: '12. Teks Prosedur',
        content: `
# Teks Prosedur

**12.1 Pengertian**
Teks yang berisi langkah-langkah atau tahapan untuk melakukan sesuatu.

**12.2 Struktur**
1. **Tujuan:** Apa yang akan dibuat/dilakukan.
2. **Alat dan Bahan:** Material yang dibutuhkan.
3. **Langkah-langkah:** Urutan kegiatan secara sistematis.
4. **Penutup:** Kalimat penekanan atau ucapan selamat mencoba.

**12.3 Ciri Kebahasaan**
Banyak menggunakan kata kerja imperatif (perintah): *Potonglah, aduklah, masukkan*.
`
      },
      {
        id: 'l13',
        title: '13. Teks Eksposisi',
        content: `
# Teks Eksposisi

**13.1 Pengertian**
Teks yang bertujuan untuk menjelaskan informasi atau pengetahuan berdasarkan fakta dan argumen kuat.

**13.2 Struktur**
1. **Tesis (Pernyataan Pendapat):** Sudut pandang penulis terhadap masalah.
2. **Argumentasi:** Alasan logis dan data untuk memperkuat tesis.
3. **Penegasan Ulang:** Kesimpulan atau rangkuman pendapat.

**13.3 Contoh Topik**
"Dampak Pemanasan Global" atau "Pentingnya Sarapan Pagi".
`
      },
      {
        id: 'l14',
        title: '14. Surat Resmi',
        content: `
# Penulisan Surat Resmi

**14.1 Karakteristik**
Menggunakan bahasa baku, memiliki kop surat, nomor surat, lampiran, dan perihal.

**14.2 Bagian-Bagian Surat**
1. **Kop Surat:** Identitas instansi.
2. **Tanggal:** Tanpa nama kota jika sudah ada di kop.
3. **Alamat Tujuan:** Gunakan "Yth." (bukan Kepada).
   - *Benar:* Yth. Kepala Sekolah...
4. **Salam Pembuka:** "Dengan hormat,".
5. **Isi:** Pembuka, Inti, Penutup.
6. **Salam Penutup:** "Hormat kami,".
`
      },
      {
        id: 'l15',
        title: '15. Penulisan Kutipan',
        content: `
# Kutipan & Daftar Pustaka

**15.1 Kutipan Langsung**
Mengambil kalimat persis dari sumber aslinya.
- Kurang dari 4 baris: Masuk dalam teks dengan tanda petik.
- Lebih dari 4 baris: Dipisah dari teks utama, menjorok ke dalam.

**15.2 Daftar Pustaka (Format Umum)**
Rumus: **NA. TA. JU. KO: PE.**
(Nama. Tahun. Judul. Kota: Penerbit.)

*Contoh:*
Keraf, Gorys. 2004. *Komposisi: Sebuah Pengantar Kemahiran Bahasa*. Flores: Nusa Indah.
`
      }
    ]
  }
];