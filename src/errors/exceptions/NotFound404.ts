/**
 * Tgsnake - Telegram MTProto library for javascript or typescript. Copyright (C) 2026 tgsnake
 * [https://github.com/tgsnake](https://github.com/tgsnake)
 *
 * THIS FILE IS PART OF TGSNAKE
 *
 * Tgsnake is a free software: you can redistribute it and/or modify it under the terms of the MIT
 * License as published.
 */

/** Warning!! * This file is auto generate. * All change made in this file will be lost! * */
import { RPCError } from '../RpcError.js';

export class NotFound extends RPCError {
  override code = 404;
  override name = 'NOT_FOUND';
}
export class MethodInvalid extends NotFound {
  override id = 'METHOD_INVALID';
  override message = 'The specified method is invalid.';
}
export class PeerIdInvalid extends NotFound {
  override id = 'PEER_ID_INVALID';
  override message = 'The provided peer id is invalid.';
}
