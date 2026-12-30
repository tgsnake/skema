/**
 * Tgsnake - Telegram MTProto library for javascript or typescript. Copyright (C) 2026 tgsnake
 * [https://github.com/tgsnake](https://github.com/tgsnake)
 *
 * THIS FILE IS PART OF TGSNAKE
 *
 * Tgsnake is a free software: you can redistribute it and/or modify it under the terms of the MIT
 * License as published.
 */

import { Buffer, inspect } from '../../deps.js';
import type { BytesIO } from '../../deps.js';
import { Logger } from '../../Logger.js';
import { AllTLObject } from '../class/All.js';

interface TLReadableClass {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  read: (data: BytesIO, ...args: unknown[]) => Promise<any>;
  write: (...args: unknown[]) => Buffer;
  ID?: number;
}

type TLNamespace = Record<string, unknown>;

let Raw: TLNamespace | undefined = undefined;
let Primitive: Record<string, unknown> | undefined = undefined;
const coreClasses: {
  Message?: TLReadableClass;
  GzipPacked?: TLReadableClass;
  MsgContainer?: TLReadableClass;
} = {};

/**
 * Explicitly sets or pre-populates the Raw namespace module for TLObject constructor dispatch.
 *
 * @internal
 */
function setRaw(raw: TLNamespace) {
  Raw = raw;
}

function isReadableClass(value: unknown): value is TLReadableClass {
  return (
    (typeof value === 'function' || (typeof value === 'object' && value !== null)) &&
    'read' in value &&
    typeof value.read === 'function' &&
    'write' in value &&
    typeof value.write === 'function'
  );
}

async function getModule(name: string): Promise<TLReadableClass> {
  if (!name) {
    throw new Error("name of module can't be undefined");
  }
  if (!Raw) {
    Raw = await import('../class/Raw.js');
  }
  if (!Primitive) {
    Primitive = await import('./primitive/index.js');
  }
  if (name === 'Message') {
    return (coreClasses.Message ??= (await import('./Message.js')).Message);
  } else if (name === 'GzipPacked') {
    return (coreClasses.GzipPacked ??= (await import('./GzipPacked.js')).GzipPacked);
  } else if (name === 'MsgContainer') {
    return (coreClasses.MsgContainer ??= (await import('./MsgContainer.js')).MsgContainer);
  } else if (name.startsWith('Primitive')) {
    const prim = Primitive[name.split('.')[1]];
    if (!isReadableClass(prim)) {
      throw new Error(`Primitive class not found: ${name}`);
    }
    return prim;
  } else {
    const split = name.split('.');
    let target: unknown = undefined;
    if (split.length === 3) {
      const ns = Raw[split[1]];
      if (typeof ns === 'object' && ns !== null) {
        target = Reflect.get(ns, split[2]);
      }
    } else {
      target = Raw[split[1]];
    }
    if (!isReadableClass(target)) {
      throw new Error(`TLObject class not found: ${name}`);
    }
    return target;
  }
}

/**
 * Base abstract class for all Type Language (TL) schema objects within the MTProto protocol.
 *
 * @remarks
 *   In the Telegram MTProto protocol, messages and API payloads are defined in a custom ID-based
 *   schema language called Type Language (TL). `TLObject` is the root class providing fundamental
 *   binary serialization (`write`) and deserialization (`read`) interfaces, alongside custom
 *   console print formatters and standard JSON serializers.
 */
export class TLObject {
  /**
   * The internal slot list storing serialization field property names.
   *
   * @internal
   */
  _slots!: string[];

  /**
   * A dynamic reference to the current subclass constructor. Enables late static binding for
   * instance methods to access static helper operations.
   */
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  cls: TLReadableClass = this.constructor as unknown as TLReadableClass;

  /** The unique 32-bit integer identifier (CRC32 checksum) of this TL constructor. */
  constructorId!: number;

  /** The unique 32-bit integer identifier of the parent/abstract type this TL subclass represents. */
  subclassOfId!: number;

  /** The canonical string name of this class representation. */
  className!: string;

  /** The underlying classification type (e.g. `request`, `constructor`, `function`). */
  classType!: string;

  /** Constructs a new TLObject instance, initializing slots and late-bound constructors. */
  constructor() {
    this._slots = [];
    this.constructorId = this.cls.ID ?? 0;
    this.className = 'TLObject';
  }

  /**
   * Reads and deserializes a generic TLObject from a binary stream.
   *
   * @remarks
   *   This method first reads the leading 32-bit little-endian integer from the stream, which is
   *   treated as the unique `constructorId` (or Class ID). It resolves the constructor class
   *   dynamically from the global TL object map (`AllTLObject`) and delegates parsing to the
   *   subclass's static `read` method.
   * @param data - The `BytesIO` buffer stream containing the serialized TLObject.
   * @param args - Additional arguments passed down to the resolved subclass's static read
   *   implementation.
   * @returns A promise resolving to the parsed class instance.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  static async read(data: BytesIO, ...args: unknown[]): Promise<any> {
    const id = data.readUInt32LE(4);
    const tlMap = AllTLObject as Record<number, string>;
    Logger.debug(
      `[1.raw.core.TLObject] Reading TLObject with id: ${id.toString(16)} (${tlMap[id]})`,
    );
    const _class = await getModule(tlMap[id]);
    return await _class.read(data, ...args);
  }

  /**
   * Serializes constructor arguments into a raw binary buffer.
   *
   * @remarks
   *   This base implementation acts as an abstract stub returning an empty Buffer. Subclasses
   *   override this static method to handle specific binary serialization layouts.
   * @param _args - Arguments to be serialized.
   * @returns An empty `Buffer` of size 0.
   */
  static write(..._args: unknown[]): Buffer {
    return Buffer.alloc(0);
  }

  /**
   * Deserializes a binary stream into this specific TLObject instance.
   *
   * @param data - The `BytesIO` buffer stream containing the serialized TLObject.
   * @param args - Additional arguments passed down to the read parser.
   * @returns A promise resolving to the parsed instance.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  read(data: BytesIO, ...args: unknown[]): Promise<any> {
    return this.cls.read(data, ...args);
  }

  /**
   * Serializes the current class instance into a raw binary buffer.
   *
   * @param args - Arguments passed down to the writer.
   * @returns A Buffer containing the serialized representation of this object.
   */
  write(...args: unknown[]): Buffer {
    return this.cls.write(...args);
  }

  /**
   * Builds the plain object representation used by custom inspect handlers.
   *
   * @ignore
   * @returns An object containing enumerable public properties to display.
   */
  protected _toInspectObject(): Record<string, unknown> {
    const toPrint: Record<string, unknown> = {
        _: this.className,
      },
      ignore = new Set(['slots', 'className', 'constructorId', 'subclassOfId', 'classType', 'cls']);
    for (const key in this) {
      if (Object.hasOwn(this, key)) {
        const value = this[key];
        if (ignore.has(key)) {
          continue;
        }
        if (!key.startsWith('_') && value !== undefined && value !== null) {
          toPrint[key] = value;
        }
      }
    }
    return toPrint;
  }

  /**
   * Custom inspect handler for Node.js console output (`util.inspect`). Omits private properties
   * (prefixed with `_`) and structural metadata to keep console outputs clean.
   *
   * @ignore
   * @returns An object containing enumerable public properties to display.
   */
  [Symbol.for('nodejs.util.inspect.custom')](): Record<string, unknown> {
    return this._toInspectObject();
  }

  /**
   * Custom inspect handler for Deno runtime terminal output (`Deno.inspect`). Wraps the Node.js
   * inspect output and enables terminal colors.
   *
   * @ignore
   * @returns The colorized, formatted representation of the TLObject.
   */
  [Symbol.for('Deno.customInspect')](): string {
    return inspect(this._toInspectObject(), { colors: true });
  }

  /**
   * Serializes the TLObject instance to a clean JSON-compatible representation.
   *
   * @remarks
   *   Correctly stringifies extremely large fields (e.g. bigints) that are normally not
   *   serializable in standard `JSON.stringify` calls.
   * @returns A plain object containing class attributes and values.
   */
  toJSON(): Record<string, unknown> {
    const toPrint: Record<string, unknown> = {
        _: this.className,
      },
      ignore = new Set(['slots', 'className', 'constructorId', 'subclassOfId', 'classType', 'cls']);
    for (const key in this) {
      if (Object.hasOwn(this, key)) {
        const value = this[key];
        if (ignore.has(key)) {
          continue;
        }
        if (!key.startsWith('_') && value !== undefined && value !== null) {
          if (typeof value === 'bigint') {
            toPrint[key] = String(value);
          } else if (Array.isArray(value)) {
            toPrint[key] = value.map((v: unknown) => (typeof v === 'bigint' ? String(v) : v));
          } else {
            toPrint[key] = value;
          }
        }
      }
    }
    return toPrint;
  }

  /**
   * Formats the TLObject into a structured string.
   *
   * @returns A string starting with the constructor name followed by a pretty JSON payload.
   */
  toString(): string {
    return `[constructor of ${this.className}] ${JSON.stringify(this, null, 2)}`;
  }
}

export { setRaw };
