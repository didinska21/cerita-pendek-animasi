# Kios Bayangan Hilang

[![Competition](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/didinska21/cerita-pendek-animasi/rank.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/didinska21/cerita-pendek-animasi/reward.svg)](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

Cerita pendek berbahasa Indonesia untuk lomba **Cerita Pendek Terbaik untuk Animasi AI** di make.fun. Di kios pasar malam yang menampung bayangan yang kabur dari pemiliknya, Mira menemukan kembali keberanian menari setelah kehilangan ibunya.

## Menjalankan

Gunakan Node.js 22.18 atau lebih baru. Program hanya memakai pustaka standar `node:fs` dan `node:path`, tanpa dependensi tambahan.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/cerita-pendek-out node main.ts
```

Program membuat direktori tujuan bila belum ada, lalu menulis cerita dalam UTF-8 ke `entry.txt`. Jika `MAKEFUN_OUTPUT_DIR` tidak disetel, direktori tujuan adalah `/output`. Teks keluaran selalu sama dan tidak memiliki newline di akhir.

## Lisensi

[MIT](LICENSE).
