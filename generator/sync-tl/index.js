/**
 * Tgsnake - Telegram MTProto library for javascript or typescript. Copyright (C) 2026 tgsnake
 * [https://github.com/tgsnake](https://github.com/tgsnake)
 *
 * THIS FILE IS PART OF TGSNAKE
 *
 * Tgsnake is a free software: you can redistribute it and/or modify it under the terms of the MIT
 * License as published.
 */

import fs from 'fs';
import path from 'path';

async function getTl(route) {
  const readme = fs.readFileSync(path.join(route, 'README.md'), 'utf8');
  const prev = fs.readFileSync(path.join(route, 'generator/api/source/api.tl'), 'utf8');
  /*const layer = await (
    await fetch(
      'https://raw.githubusercontent.com/telegramdesktop/tdesktop/dev/Telegram/SourceFiles/mtproto/scheme/layer.tl',
      {
        method: 'GET',
        mode: 'cors',
      },
    )
  ).text();*/
  const tl = await (
    await fetch(
      'https://raw.githubusercontent.com/telegramdesktop/tdesktop/dev/Telegram/SourceFiles/mtproto/scheme/api.tl',
      {
        method: 'GET',
        mode: 'cors',
      },
    )
  ).text(); /*+
    '\n\n' +
    layer;*/
  const re = /\/\/\s+LAYER\s+(\d+)/i;
  const reMd = /<b>Layer\s+(\d+)<\/b>/i;
  const [fullTL, intTL] = tl.match(re); // layer.match(re);
  const [fullPr, intPr] = prev.match(re);
  const [fullMd, intMd] = readme.match(reMd);
  if (+intTL !== +intPr) {
    fs.writeFileSync(
      path.join(route, 'generator/api/source/api.tl'),
      `// https://raw.githubusercontent.com/telegramdesktop/tdesktop/dev/Telegram/SourceFiles/mtproto/scheme/api.tl\n${tl}`,
    );
  }
  if (+intTL !== +intMd) {
    fs.writeFileSync(path.join(route, 'README.md'), readme.replace(reMd, `<b>Layer ${intTL}</b>`));
  }
  return;
}
console.log(
  "--- WARNING!! ---\n\nTHIS ACTION WILL BE CHANGE THE api.tl and README.md\nTHIS ACTION CAN'T BE CANCELLED!\n\n--- build:sync ---",
);
getTl(process.cwd());
