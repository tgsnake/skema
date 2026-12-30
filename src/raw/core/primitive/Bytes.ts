/**
 * Tgsnake - Telegram MTProto library for javascript or typescript. Copyright (C) 2026 tgsnake
 * [https://github.com/tgsnake](https://github.com/tgsnake)
 *
 * THIS FILE IS PART OF TGSNAKE
 *
 * Tgsnake is a free software: you can redistribute it and/or modify it under the terms of the MIT
 * License as published.
 */

import { Buffer } from '../../../deps.js';
import type { BytesIO } from '../../../deps.js';
import { bigintToBuffer, bufferToBigint, mod } from '../../../helpers.js';
import { TLObject } from '../TLObject.js';

/**
 * Serializer and deserializer for raw, variable-length byte arrays.
 *
 * @remarks
 *   In MTProto, raw byte arrays are serialized with a custom length-prefix scheme:
 *
 *   - If the array is 253 bytes or shorter:
 *   - The first byte contains the exact length.
 *   - Followed by the raw payload bytes.
 *   - Followed by `0-3` padding bytes to align the entire block to a 4-byte boundary.
 *   - If the array is longer than 253 bytes:
 *   - The first byte is written as exactly `254` (0xfe).
 *   - The next 3 bytes contain the little-endian length.
 *   - Followed by the raw payload bytes.
 *   - Followed by `0-3` padding bytes to align the entire block to a 4-byte boundary.
 *
 * @extends TLObject
 */
export class Bytes extends TLObject {
  /**
   * Serializes a Node.js Buffer value into a length-prefixed and padded MTProto binary structure.
   *
   * @param value - The input Buffer to serialize.
   * @returns A Buffer containing the formatted prefix, data, and padding bytes.
   */
  static override write(value: Buffer): Buffer {
    const length = Buffer.byteLength(value);
    if (length <= 253) {
      return Buffer.concat([Buffer.from([length]), value, Buffer.alloc(mod(-(length + 1), 4))]);
    } else {
      return Buffer.concat([
        Buffer.from([254]),
        bigintToBuffer(BigInt(length), 3),
        value,
        Buffer.alloc(mod(-length, 4)),
      ]);
    }
  }

  /**
   * Reads, decodes, and aligns a variable-length byte array from a binary stream.
   *
   * @param data - The `BytesIO` stream to read the byte array from.
   * @param _args - Unused additional parameters.
   * @returns A promise resolving to the decoded Node.js Buffer.
   */
  static override read(data: BytesIO, ..._args: unknown[]): Promise<Buffer> {
    const lenPrefix = data.read(1);
    if (Buffer.byteLength(lenPrefix) !== 1) {
      return Promise.reject(new Error('Unexpected EOF while reading Bytes length prefix'));
    }
    let [length] = new Uint8Array(lenPrefix);
    if (length <= 253) {
      const x = data.read(length);
      if (Buffer.byteLength(x) !== length) {
        return Promise.reject(
          new Error(`Unexpected EOF: expected ${length} bytes, received ${Buffer.byteLength(x)}`),
        );
      }
      const padding = mod(-(length + 1), 4),
        pad = data.read(padding);
      if (Buffer.byteLength(pad) !== padding) {
        return Promise.reject(new Error(`Unexpected EOF while reading ${padding} padding bytes`));
      }
      return Promise.resolve(x);
    } else {
      const lenBuf = data.read(3);
      if (Buffer.byteLength(lenBuf) !== 3) {
        return Promise.reject(
          new Error('Unexpected EOF while reading 3-byte extended Bytes length'),
        );
      }
      length = Number(bufferToBigint(lenBuf));
      const x = data.read(length);
      if (Buffer.byteLength(x) !== length) {
        return Promise.reject(
          new Error(`Unexpected EOF: expected ${length} bytes, received ${Buffer.byteLength(x)}`),
        );
      }
      const padding = mod(-length, 4),
        pad = data.read(padding);
      if (Buffer.byteLength(pad) !== padding) {
        return Promise.reject(new Error(`Unexpected EOF while reading ${padding} padding bytes`));
      }
      return Promise.resolve(x);
    }
  }
}
