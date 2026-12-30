/**
 * Tgsnake - Telegram MTProto library for javascript or typescript. Copyright (C) 2026 tgsnake
 * [https://github.com/tgsnake](https://github.com/tgsnake)
 *
 * THIS FILE IS PART OF TGSNAKE
 *
 * Tgsnake is a free software: you can redistribute it and/or modify it under the terms of the MIT
 * License as published.
 */
import { inspect as nodeInspect } from 'node:util';

import bigInt from 'big-integer';

// Other platform compatibility
// After this line, we will provide some compatibility for Deno, Bun, and Browser so that the same code can run in both environments without modification.
const isDeno = 'Deno' in globalThis, // Further Notes: Reffering to Cloudflare acquired Deno and it will end development of the Deno runtime, the Deno platform may will be deprecated in the future, but we will still provide compatibility for it for now. We will see what happens in the future, but for now, we will still provide compatibility for Deno.
  isBun = 'Bun' in globalThis,
  isBrowser = !isDeno && !isBun && 'window' in globalThis; // Browser compatibility

/**
 * Identifies the runtime platform environment. Can be 'Deno', 'Bun', 'Browser', or 'Node'.
 *
 * @type {'Deno' | 'Bun' | 'Browser' | 'Node'}
 */
const platform = isDeno ? 'Deno' : isBun ? 'Bun' : isBrowser ? 'Browser' : 'Node';
/**
 * Platform-independent utility function to deeply inspect objects. Uses `Deno.inspect` in Deno
 * environment, otherwise falls back to Node's `util.inspect`.
 */
const denoObj: unknown = Reflect.get(globalThis, 'Deno');
const denoInspect: unknown =
  typeof denoObj === 'object' && denoObj !== null ? Reflect.get(denoObj, 'inspect') : undefined;
// eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
const denoInspectFn = denoInspect as typeof nodeInspect;
const inspect: typeof nodeInspect =
  isDeno && typeof denoInspect === 'function' ? denoInspectFn : nodeInspect;

export { Buffer } from 'node:buffer';
export { gunzipSync, gzipSync } from 'node:zlib';
export { BytesIO } from '@tgsnake/bytesio';
export { Logger } from '@tgsnake/log';
export { bigInt, inspect, platform };
