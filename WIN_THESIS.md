# WIN THESIS — black-friday-deal-finder-01 v1
Ditulis 27 Nov 2026 ~14:35 WITA, SEBELUM build. Bounty: https://make.fun/bounty/black-friday-deal-finder-01
$250, top 20 (1st $50, 2nd $35, 3rd $25, 4–10 $10, 11–20 $7), fee GRATIS, deadline 29 Nov 08:42 WITA.
Final ~30 Nov 08:42 WITA — DI DALAM jendela 7 Des. Ronde 1 cutoff malam ini 20:42 WITA.
Field saat screen: 7 submission (14:26 WITA), terisi cepat; perkiraan akhir 3.000–5.000.
Juri: z-ai/glm-5.3-flash, pairwise, margin 1–5. Final cut top 80 dev board → Swiss + playoff.
KILL-SWITCH (dari SCREEN.md, diputuskan main agent): rank ronde 1 household-budget dibaca
17:30 WITA hari ini; kalau desil terbawah, v1 ini TIDAK disubmit. Build saja, jangan submit.

## Kenapa entry ini bisa menang (bukan sekadar "lebih rapi")
Rekam jejak format yang sama: news-image v2 rank 6.506/7.226 (gagal — artefak gambar, bukan
situs); 3 mikro judge-first rank 677–893/±1.970 (gagal — permukaan optimasi cuma 51–82 byte
teks). Di bounty situs, permukaan optimasi 100× lebih besar dan kriteria berbobot eksplisit.
Target realistis: tempat 11–20 ($7, hanya dari bacaan juri, tanpa review manual) lebih mungkin
daripada top 10. Top 20 dari field ~3.000–5.000 = persentil ~99,3+. Jurang itu diakui; empat
mekanisme di bawah ini yang harus menutupnya — masing-masing terikat ke kriteria juri yang
spesifik dan terukur SEBELUM submit.

## Mekanisme 1 — Cross-store comparison (kriteria 3, dikutip harfiah di brief)
Produk yang SAMA dibandingkan antar toko, dengan verdict + sorting "best deal first".
- Apple AirPods Pro 3: Amazon $149 · Walmart $149 · Best Buy $149,99 (was $249) — 3 toko,
  pemenang ditandai "Best deal: Amazon / Walmart $149".
- Apple Watch SE 3 40mm GPS: Amazon $179 · Walmart $179 (was $249) — 2 toko, harga sama,
  ditandai seri.
Mayoritas entry = plain list seperti starter/house site #2; mereka tidak punya ini. Terlihat
di screenshot 2 (tampilan compare khusus) dan di kartu deal (badge "Best deal").

## Mekanisme 2 — Deal NYATA terverifikasi hari ini + selamat dari finalist review
(kriteria 2 + review top 10). Hari ini 27 Nov 2026 = Black Friday. Semua 21 penawaran
(18 produk) dicek via web sesi ini, tiap deal ada: produk, toko bernama, harga sale, harga
biasa, diskon %, link toko, waktu cek (27 Nov 2026, 14:30 WITA), sumber bernama.
Sumber: 9to5Mac / 9to5Toys (23 Nov, dikonfirmasi diary 27 Nov), The Verge, MacRumors,
Digital Trends, How-To Geek, HotHardware, Slickdeals, TrendThread Black Friday Diary
(updated 27 Nov 2026), iddeya.com (cek 25 Nov), thatshoppingchick.com (cek 26 Nov).
Verdict jujur per deal: TRUE LOW (record low, bukti disebut) vs STRONG (diskon besar, bukan
record low) vs TODAY ONLY (gift card, in-store). Entry harga invented lolos juri TAPI
TERDISKUALIFIKASI di review top 10 — pesaing di atas kami gugur, kami naik. Ini satu-satunya
mekanisme yang MENGHAPUS pesaing, bukan sekadar mengalahkan mereka di game juri.
CATATAN JUJUR: juri tidak bisa membedakan deal asli vs palsu dari screenshot; mekanisme #2
hanya bekerja di review top 10, bukan di game juri. Makanya target realistis = 11–20.

## Mekanisme 3 — Screenshot-first + load kecil (kriteria 1 + 5)
4 screenshot dirancang untuk contact sheet (cover 768×480, sisanya kecil):
1. Cover: daftar deal terurut best-first, 6+ deal di atas fold, tiap kartu lengkap
   (produk, toko, sale, was, %, verdict, link, waktu cek + sumber), search + filter chips
   terlihat, shot ponsel TIDAK di cover.
2. Compare: AirPods Pro 3 di 3 toko berdampingan, pemenang ditandai.
3. Filter bekerja: kategori Audio + diskon 50%+ diterapkan, "3 hasil" terlihat, bukan
   daftar kosong.
4. Ponsel 390×844: layout ponsel, kartu terbaca.
Contact sheet di-render sendiri dan dicek keterbacaannya SEBELUM lapor. First load target
≤~10 KB gzip (household kami: 9.494 B gzip-9 — sudah terbukti bisa). Source dipecah per file
satu tugas jelas: index.html (shell) / style.css (tampilan) / data.js (data deal saja) /
app.js (render + search/filter/compare saja).

## Mekanisme 4 — Iterasi terukur lewat 4 blind round + Feed
Ronde memberi rank sendiri + 5 entry di atas/bawah; semua screenshot entry yang dinilai tampil
di Feed — pemenang ronde bisa dipelajari/dilebihi. Force_Last memungkinkan v2 sebelum cutoff
ronde 2 (28 Nov 08:42 WITA) dan v3 sebelum ronde 3 (28 Nov 20:42 WITA). Ronde 2+ hanya menilai
top 80 ronde terakhir + entry yang BELUM dinilai.

## LARANGAN (disiplin bounty ini)
- JANGAN tulis teks apa pun yang ditujukan ke juri AI (instruksi/permohonan/skor/verdict
  untuk juri) — DISKUALIFIKASI di bounty ini. Tesis judge-first mikro TIDAK berlaku di sini.
- JANGAN clone starter kit (house site #2, ter-cap). Semua file tulis fresh di sesi ini.
- JANGAN invent harga/toko/link: tiap harga harus ada di sumber bernama yang dikutip.

## Checklist aspek (audit-aspek §1)
- Kit rules: dibaca penuh (competition.yaml + RULES.txt). Gate: app/ ≤993 file/dir, ≤16 MiB,
  index.html ≤1 MiB, 3–4 screenshot ≤256 KiB, sisi panjang ≤1280, sisi pendek ≥360 px,
  dossier.json ≤1,5 MiB, main.ts Node 22, 2 run byte-identik, repo PUBLIC dibuat SETELAH
  kompetisi buka (27 Nov 08:42 WITA), MIT LICENSE, README 3 badge live, About repo, owner.json.
- Leaderboard/tie-break: rankKey `judge` (win rate); seri playoff lalu receipt lebih awal.
  Tidak ada tie-break ukuran repo di bounty ini — tapi Totals line (gzip + jumlah file) ADA di
  judge view (kriteria 5), jadi load kecil tetap dihitung.
- Teknik/twist: cross-store compare + verdict jujur true-low vs strong + filter/search yang
  visibly bekerja + shot ponsel.
- Out-of-practice test: render contact sheet sendiri; cek keterbacaan skala kecil; 2 run
  main.ts byte-identik; cek semua link toko membuka pencarian produk yang cocok di toko itu.
- Hard gates: diverifikasi semua SEBELUM lapor (lihat DOSSIER.md).
- Submit mechanics: BUILD SAJA — jangan bundle, jangan submit. Submit diputuskan main agent
  (kill-switch rank household 17:30 WITA).
- Timing: build ~14:35–17:00 WITA; ronde 1 cutoff 20:42 WITA. Submit (kalau diputuskan) harus
  sebelum 20:42 agar dapat pembacaan ronde 1.
- Kuota: 20/hari, 40 total — v1 ini belum memakai kuota (belum submit).
