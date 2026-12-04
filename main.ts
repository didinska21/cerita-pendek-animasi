import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const story = `Di ujung pasar malam ada kios tanpa barang—hanya dinding putih penuh bayangan. Bayangan-bayangan itu bergerak sendiri: ada yang menari, ada yang duduk meringkuk, ada yang mengetuk kaca seolah ingin pulang. “Bayangan yang kabur dari pemiliknya,” kata nenek penjaga kios. “Mereka pergi saat pemiliknya berhenti melakukan hal yang paling ia sukai.”

Mira menatap satu bayangan di sudut. Bayangan itu berputar anggun, seperti penari. Itu bayangannya sendiri. Sejak ibunya tiada, Mira berhenti menari—dan malam itu juga bayangannya pergi.

“Dia masih menunggumu,” bisik nenek itu.

Mira menarik napas. Ia mengangkat tangan, lalu menari—kikuk, lalu semakin berani—di antara lampion dan asap sate. Di dinding, bayangannya bangkit, berputar, dan akhirnya melompat turun, menyatu lagi di kakinya tepat saat musik pasar berhenti. Mira tersenyum. Untuk pertama kalinya sejak pemakaman itu, kakinya terasa ringan.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.txt'), story, 'utf8');
