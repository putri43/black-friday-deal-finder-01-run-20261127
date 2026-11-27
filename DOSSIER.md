# DOSSIER — black-friday-deal-finder-01 v2 (BUILD ONLY, belum bundle/submit)
Dibangun 28 Nov 2026 ~01:05–01:35 WITA. Repo: https://github.com/putri43/black-friday-deal-finder-01-run-20261127
Commit v2: (lihat `git log` — judul "DealScope v2: 41 verified deals, audit scores, fake-sale audit, cross-store gaps").
Repo PUBLIC, dibuat 2026-11-27T06:51:34Z — SETELAH kompetisi buka (00:42Z). Homepage = halaman
bounty, topic `makefun`. v1: submission 01a21dcd-13ba-755c-853d-f811d49fabf2, commit b7301e3.

## Situs — DealScope v2
Situs statis pencari deal Black Friday / Cyber Monday 2026, 4 file, tanpa framework, tanpa
gambar, tanpa network request. `index.html` (shell) / `style.css` (tampilan) / `data.js`
(data deal saja) / `app.js` (render + search/filter/sort/compare + skor audit saja).
- 41 penawaran (36 produk), tiap kartu: produk, kategori, toko, harga sale, harga biasa,
  diskon %, $ saved, skor audit /100 + bar, verdict + bukti, flag INFLATED WAS bila ada,
  waktu cek + sumber bernama, link toko.
- Cross-store: AirPods Pro 3 di Amazon $149 / Walmart $149 / Best Buy $179,99; Apple Watch
  SE 3 di Amazon $179 / Walmart $179; Switch 2 bundle di Amazon $499 / Walmart $499 —
  tabel compare + badge "Best deal" + strip 4 gap terbesar (hemat $50,00 / $30,99 / $30,00 / $10,00).
- Verdict jujur: TRUE LOW 18 / STRONG 22 / TODAY ONLY 1 (gift card Best Buy $100→$60, in-store).
  (Koreksi hitung v1: DOSSIER v1 tulis TRUE LOW 9 / STRONG 11 — hitung ulang dari data.js
  v1 adalah TRUE LOW 10 / STRONG 10 / TODAY ONLY 1.)
- Skor audit per deal: min(100, round(diskon% + bonus verdict − penalti flag));
  TRUE LOW +30, STRONG +12, TODAY ONLY +8, INFLATED WAS −25. Rentang v2: 21–97.
- Fake-Sale Audit: 3 flag INFLATED WAS + seksi khusus (Fire TV Stick 4K Plus, Hisense QD5,
  Shark PowerDetect — bukti: Tom's Guide MSRP hike 61%; Slickdeals "comparable value";
  Best Buy "Comp. Value").
- Strip ringkasan cover (dihitung app.js dari data): 41 deals · $10.886,01 total saving ·
  avg 36,7% off · 18 all-time lows.
- Search + filter kategori/toko/diskon + sort (best deal = skor audit / saving / harga) —
  semua bekerja (diuji via CDP: #/deals50 → "Showing 12 of 41 deals · 50% off or more",
  12 kartu; #/audio → 9 kartu; default 41 kartu).
- Views: `#/` daftar · `#/compare` compare · `#/deals50` 50%+ · `#/audio` Audio. Kategori
  baru: Gaming (Switch 2 bundle).

## Deal terverifikasi (harga, toko, sumber; 19 deal v1 dicek 27 Nov 2026 14:30 WITA, 2 update
## harga + 20 deal baru dicek 28 Nov 2026 ~01:00 WITA)
| Produk | Toko | Sale | Was | % | Verdict | Sumber |
|---|---|---|---|---|---|---|
| Apple AirPods Pro 3 | Amazon | $149 | $249 | 40 | TRUE LOW | The Verge · 9to5Mac |
| Apple AirPods Pro 3 | Walmart | $149 | $249 | 40 | TRUE LOW | The Verge |
| Apple AirPods Pro 3 | Best Buy | $179.99 | $249 | 28 | TRUE LOW | The Verge (update 28 Nov; v1 $149.99) |
| Apple Watch SE 3 40mm GPS | Amazon | $179 | $249 | 28 | STRONG | AppleInsider |
| Apple Watch SE 3 40mm GPS | Walmart | $179 | $249 | 28 | STRONG | That Shopping Chick (26 Nov) |
| MacBook Air M5 13" 16/512 | Amazon | $999 | $1,299 | 23 | TRUE LOW | 9to5Toys (update 28 Nov; v1 $989.10) |
| Apple Watch Series 12 42mm | Amazon | $299 | $399 | 25 | TRUE LOW | 9to5Mac |
| Apple AirTag 2 (single) | Amazon | $18 | $29 | 38 | TRUE LOW | 9to5Mac · TrendThread diary |
| Apple iPad mini OLED 128GB | Amazon | $599 | $699 | 14 | TRUE LOW | 9to5Mac · TrendThread diary |
| Apple Pencil (USB-C) | Amazon | $49 | $79 | 38 | TRUE LOW | 9to5Mac |
| Fire TV Stick 4K Plus ⚠ | Amazon | $29.99 | $69.99 | 57 | STRONG | iddeya.com (cek 25 Nov) |
| Kindle Colorsoft 16GB | Amazon | $169.99 | $289.99 | 41 | STRONG | iddeya.com |
| Sony WH-1000XM5 | Best Buy | $169.99 | $398 | 57 | TRUE LOW | HotHardware · Slickdeals |
| TCL 65" S4CF 4K Fire TV | Best Buy | $229.99 | $469.99 | 51 | STRONG | iddeya.com |
| HP OmniBook 5 14" OLED | Best Buy | $449.99 | $799.99 | 44 | STRONG | iddeya.com |
| Shark PowerDetect ⚠ | Best Buy | $199.99 | $499.99 | 60 | STRONG | iddeya.com |
| Hisense 98" QD5 ⚠ | Best Buy | $800 | $2,500 | 68 | STRONG | TrendThread diary (26 Nov) |
| LG C5 65" OLED evo 4K | Best Buy | $1,399 | $2,499 | 44 | STRONG | theblackfridaydeals.com (15 Nov) |
| Beats Studio Pro | Walmart | $99 | $299 | 67 | TRUE LOW | That Shopping Chick (26 Nov) |
| Best Buy $100 gift card | Best Buy | $60 | $100 | 40 | TODAY ONLY | TrendThread diary |
| Apple Watch Ultra 4 | Amazon | $649.99 | $799 | 19 | STRONG | AppleInsider |
| Apple MacBook Neo 256GB | Amazon | $599 | $699 | 14 | STRONG | 9to5Toys (28 Nov) |
| Apple MacBook Neo 512GB | Amazon | $699 | $799 | 13 | STRONG | 9to5Toys (28 Nov) |
| Apple AirPods Max 2 | Amazon | $419 | $549 | 24 | TRUE LOW | 9to5Toys (28 Nov) |
| Beats 360 Wireless Over-Ear | Amazon | $249 | $349 | 29 | TRUE LOW | 9to5Toys (28 Nov) |
| Apple Watch Series 12 46mm | Amazon | $349 | $449 | 22 | TRUE LOW | 9to5Toys (28 Nov) |
| MacBook Air M5 13" 16/1TB | Amazon | $1,199 | $1,599 | 25 | STRONG | 9to5Toys (28 Nov) |
| Amazon Echo Time | Amazon | $100 | $200 | 50 | TRUE LOW | 9to5Toys (28 Nov) |
| Amazon Fire TV Stick 4K (new) | Amazon | $20 | $60 | 67 | TRUE LOW | 9to5Toys (28 Nov) |
| Anker Prime 25W Qi2 3-in-1 | Amazon | $95 | $150 | 37 | STRONG | 9to5Toys (28 Nov) |
| Apple iPad Pro M5 13" 512GB | Amazon | $1,349 | $1,699 | 21 | TRUE LOW | 9to5Toys (28 Nov) |
| Nintendo Switch 2 + MK World | Amazon | $499 | $549.99 | 9 | STRONG | The Verge (28 Nov) |
| Nintendo Switch 2 + MK World | Walmart | $499 | $549.99 | 9 | STRONG | The Verge (28 Nov) |
| Bose QuietComfort | Amazon | $169 | $359 | 53 | STRONG | Tom's Guide (28 Nov) |
| Kindle Paperwhite 2024 | Amazon | $129 | $199 | 35 | STRONG | Tom's Guide (28 Nov) |
| LG 48" B6 OLED TV | Best Buy | $599 | $1,199 | 50 | STRONG | Tom's Guide · TechRadar (28 Nov) |
| TCL 75" QM8L Mini-LED TV | Amazon | $1,397 | $2,999 | 53 | STRONG | Tom's Guide · TechRadar (28 Nov) |
| Samsung 65" S84H OLED TV | Best Buy | $899 | $2,099 | 57 | STRONG | dealnews (28 Nov) |
| Ninja Air Fryer Pro 4-in-1 | Amazon | $79 | $129 | 39 | TRUE LOW | Tom's Guide (28 Nov) |
| Samsung Galaxy Buds 4 Pro | Amazon | $169.99 | $249.99 | 32 | TRUE LOW | 9to5Toys · SammyGuru (28 Nov) |
| Apple iPad mini 7 (A17 Pro) 128GB | Amazon | $499 | $599 | 17 | STRONG | AppleInsider · Tom's Guide (28 Nov) |

⚠ = flag INFLATED WAS (lihat seksi Fake-Sale Audit di situs). Total saving $10.886,01,
rata-rata diskon 36,7%, 18 all-time low — dihitung node dari 41 pasangan sale/was (bukan
angka ketik tangan). Verifikasi nama sebelum build (28 Nov ~01:05 WITA): "MacBook Neo"
NYATA (9to5Toys: 256GB $599 Reg. $699, 512GB $699 Reg. $799); "Amazon Echo Time" NYATA
(9to5Toys main event: $100 Reg. $200, all-time low); "iPad mini A17 Pro 11 inch" SALAH
ukuran — iPad mini 7 layarnya 8,3 inch, nama diperbaiki jadi "Apple iPad mini 7 (A17 Pro)
128GB", harga $499/$599 tetap. 0 deal di-drop, total tetap 41.

Catatan kejujuran: harga-harga di atas dibaca dari sumber bernama di atas pada tanggal
cek masing-masing (23–28 Nov), dan 3 nama mencurigakan diverifikasi ulang lewat pencarian
web sesi ini 28 Nov ~01:05 WITA. Link toko di situs = pencarian toko untuk produk persis
itu (pola kanonik amazon.com/s?k=, bestbuy.com/site/searchpage.jsp?st=,
walmart.com/search?q=) — BUKAN deep-link produk, karena tidak ada sesi browser live
untuk menangkap URL produk. Link membuka daftar produk yang cocok di toko itu.
Harga bisa bergerak per jam di Black Friday — situs menulis "confirm at checkout".
Satu tracker (Inc.com) menulis MBA M5 16/512 $1,049 di Amazon vs 9to5Toys $999 —
DOSSIER mencatat perbedaan ini; harga yang dipakai $999 (9to5Toys, 27 Nov).

## Screenshots (4, render asli kode sendiri, Chromium upstream Playwright 159 via CDP)
| File | View | Ukuran | Dimensi |
|---|---|---|---|
| 1-deals.jpg | #/ daftar best-first | 144.044 B | 1280×800 |
| 2-compare.jpg | #/compare | 106.844 B | 1280×800 |
| 3-filter.jpg | #/deals50 (50%+, 12 hasil) | 144.219 B | 1280×800 |
| 4-deals-phone.jpg | #/ ponsel | 69.962 B | 390×844 |
Keempat shot dibaca visual: strip ringkasan (41 deals · $10.886,01 · 36,7% · 18 all-time
low), strip 4 gap, strip compare 3 produk, dan layout ponsel semuanya terbaca. Shot 3
terlihat sama dengan shot 1 di atas fold (strip-strip di atas toolbar) — bedanya di grid
di bawah fold: 12 kartu 50%+ vs 41 kartu, diverifikasi lewat DOM ("Showing 12 of 41 deals
· 50% off or more"). Tooling: Chromium bawaan VM menolak start tanpa policy WebGL dan
memblokir navigasi localhost (LNA) — screenshot diambil dengan Chromium upstream
Playwright 159 (chrome-linux64) via CDP; script di ~/workspace/makefun/shot.mjs, policy
WebGL di ~/workspace/makefun/chrome-policy.txt. Server lokal python http.server :8080.

## Verifikasi hard gates (semua LOLOS)
- app/ 4 file, 33.055 B (≤993 file/dir, ≤16 MiB) — PASS
- index.html 4.149 B (≤1 MiB) — PASS
- Screenshots 4 file, masing-masing ≤256 KiB; sisi panjang ≤1280, sisi pendek ≥360 — PASS
- dossier.json 659.291 B (≤1,5 MiB), 2 run main.ts byte-identik (diff -r out out2 kosong) — PASS
- First load: 4 file, 9.187 B gzip-9 (target ≤~10 KB) — PASS
- Referensi eksternal: hanya 41 link toko sebagai `<a href>` (diizinkan); tidak ada script/
  stylesheet/font eksternal, tidak ada @import/url() eksternal — PASS
- Teks ke juri AI: tidak ada (grep judge/juri di app/, README, main.ts = nol) — PASS
- main.ts Node (lokal v24.22.1, stdlib saja), vendor/makefun-frontend.ts = sha256 kit persis
  (4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240) — PASS
- owner.json ada (.makefun/owner.json, wallet HfVa23hc8UJNzdjE8WspVzZCvug46yLKHJfAdLRTguJq) — PASS
- Semua file tulis fresh di sesi ini (data.js/app.js/style.css/index.html ditulis ulang
  penuh, bukan patch); starter kit TIDAK di-clone (hanya vendor lib + LICENSE disalin
  dari kit, sesuai aturan) — PASS
- Diskon % dihitung dari sale/was dan cocok di semua 41 penawaran (diverifikasi node:
  total saving $10.886,01; avg 36,7%; TRUE LOW 18 / STRONG 22 / TODAY ONLY 1; skor 21–97) — PASS
- Perilaku diuji via CDP: default 41 kartu, #/deals50 12 kartu, #/audio 9 kartu, skor
  kartu pertama 97/100, 3 flag di grid, 4 gap, 3 audit row, semua link toko pola kanonik — PASS

## Yang BELUM dilakukan (sesuai tugas)
- TIDAK bundle, TIDAK submit. v2 ini commit + push SAJA; submit (Force_Last) diputuskan
  submitter terpisah.
- R3 cutoff 28 Nov 20:42 WITA — Force_Last v2 harus sebelum itu agar dapat pembacaan ronde 3.
