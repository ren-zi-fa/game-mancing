# Mancing Mania — Danau Senja

Game mancing santai bergaya pixel-art yang berjalan di browser. Lempar pancing,
tunggu gigitan, sentak tepat waktu, lalu gulung ikan tanpa memutus tali. Setiap
ikan memberi poin berdasarkan spesies dan bobotnya; koleksi dan rekor tersimpan
otomatis di perangkat.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
```

Perintah lain:

```bash
npm run build    # cek tipe + build produksi ke dist/
npm run preview  # sajikan hasil build
npm run lint     # ESLint
```

## Cara bermain

1. **Tahan & lepas** tombol aksi (atau `Spasi`) untuk mengisi tenaga lemparan.
   Lemparan lebih jauh memperbesar peluang ikan langka.
2. **Tunggu gigitan.** Bobber akan beriak sesekali. Jangan sentak sebelum tanda
   seru `!` muncul di atas bobber.
3. **Sentak** dengan klik atau `Spasi` sebelum bar waktu habis. Kalau telat,
   ikan masih memberi satu kesempatan gigitan lagi sebelum kabur.
4. **Tarik & kendurkan.** Tahan untuk menambah jarak tarikan; tegangan tali ikut
   naik perlahan. Lepas sebentar saat tegangan mendekati merah. Tegangan penuh =
   tali putus, dan ikan kabur.

`Esc` menutup jendela koleksi/panduan.

## Ikan & poin

| Spesies     | Kelangkaan | Poin dasar | Bobot (kg) |
| ----------- | ---------- | ---------- | ---------- |
| Ikan Mas    | Umum       | 10         | 0.3–1.6    |
| Ikan Torut  | Langka Muda| 25         | 0.6–2.8    |
| Ikan Buntal | Langka     | 40         | 0.3–1.4    |
| Ikan Koi    | Langka     | 60         | 1.0–4.2    |
| Ikan Piranha| Epik       | 100        | 0.5–2.2    |

Poin satu tangkapan = `poin dasar × (0.85 + rasio bobot × 0.55)`. Ikan yang lebih
berat di dalam rentangnya memberi bonus. Progres disimpan di
`localStorage` dengan kunci `mancing-mania-save-v1`.

## Teknologi

- React 19 + TypeScript + Vite (tanpa game engine).
- Seluruh pemandangan (langit, bukit, air, riak, bobber, efek) digambar sebagai
  SVG; sprite karakter dan ikan berupa PNG transparan di `public/assets-game`.
- Efek suara disintesis saat runtime lewat Web Audio API — tidak ada file audio.
- Font pixel: [Pixelify Sans](https://fontsource.org/fonts/pixelify-sans) dan
  [Silkscreen](https://fontsource.org/fonts/silkscreen) via Fontsource.

## Struktur

```
src/
  game/
    constants.ts        # ukuran frame karakter, titik pancing, konstanta fase
    fish.ts             # data 5 spesies, undian, bobot, perhitungan poin
    save.ts             # muat/simpan progres localStorage
    audio.ts            # synth Web Audio
    types.ts            # tipe publik (GameApi, ActiveFish, Fx, …)
    pose.ts             # pemetaan fase → pose karakter
    engine.ts           # antarmuka "mesin" yang dipakai fungsi ronde
    rounds.ts           # transisi ronde (isi tenaga, lempar, tarik, gigit, sentak)
    useMediaQuery.ts    # deteksi breakpoint responsif
    useScheduler.ts     # pengatur timer & animation frame
    useFishingGame.ts   # merangkai state + mesin + aksi input
  components/
    Backdrop.tsx        # SVG pemandangan + lapisan air depan
    Scene.tsx           # komposisi panggung, karakter, dan rig
    Rig.tsx             # tali, bobber, splash, gelembung "!", ikan melompat
    Hud.tsx             # poin, rekor, jumlah tangkapan, tombol
    ControlBar.tsx      # status fase, meter, tombol aksi, koleksi singkat
    Overlays.tsx        # layar mulai & hasil tangkapan
    Modals.tsx          # koleksi lengkap & panduan
  App.tsx
  App.css
public/assets-game/
  characters/           # ready, cast, strike, catch (PNG transparan)
  fish/                 # mas, koi, torut, buntal, piranha (PNG transparan)
```

Aset sumber (`*.jpeg`) tetap disimpan di `public/assets-game/`; turunan
transparan dihasilkan dari file tersebut.
