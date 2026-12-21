---
title: "SureiDrop"
number: "01"
stack: "TanStack Start • Cloudflare Workers • TypeScript"
status: "Live"
tags:
  - Cloudflare Workers
  - TanStack Start
  - Media Resolver
githubUrl: "https://github.com/syhfq211/surei-drop"
summary: "Layanan publik untuk mengunduh media dari tautan TikTok, YouTube, Instagram, dan X. Berjalan penuh di Cloudflare Workers Free tanpa server, tanpa penyimpanan media, dan tanpa API konverter berbayar."
order: 0
liveUrl: "https://drop.sureispace.my.id"
---

## Masalah

Mengunduh media dari media sosial biasanya berakhir di situs penuh iklan, popup, dan permintaan instalasi aplikasi. Sebagian besar dari situs itu juga menyimpan salinan berkas di server mereka sendiri, sehingga tautan mati beberapa hari kemudian.

## Solusi Teknis

SureiDrop membaca tautan publik yang ditempel, mengambil URL media yang memang sudah dilayani platform ke peramban mana pun, lalu menyiarkannya kembali ke pengguna. Tidak ada berkas yang disimpan: aliran data diteruskan langsung dari CDN platform ke peramban.

- **Tanpa server:** seluruh aplikasi berjalan sebagai satu Worker dengan D1 untuk cache hasil dan KV untuk pembatas laju. Tidak ada VPS, kontainer, maupun biner native seperti *ffmpeg*.
- **Metadata sebelum unduh:** setiap varian ditampilkan lengkap dengan resolusi, codec, *frame rate*, dan ukuran berkas agar pengguna tahu persis apa yang akan diunduh.
- **TikTok resolusi asli:** karena layanan pihak ketiga membatasi kuota dan merusak kualitas HD, halaman TikTok dibaca langsung, termasuk menyelesaikan tantangan *proof-of-work* yang dipakai TikTok untuk menyaring permintaan otomatis.
- **Token unduh bertanda tangan:** tautan unduh ditandatangani HMAC dengan masa berlaku 10 menit dan dibatasi hanya ke *host* CDN platform, sehingga Worker tidak bisa dipakai sebagai proksi terbuka.
- **Proteksi penyalahgunaan:** Cloudflare Turnstile tak terlihat ditambah pembatas 60 permintaan per jam per alamat IP dan 5000 per hari untuk seluruh situs.

## Hasil

Berjalan di `drop.sureispace.my.id` pada tingkat gratis Cloudflare. Unduhan dialirkan, bukan disangga, dengan batas 2 GB per berkas.
