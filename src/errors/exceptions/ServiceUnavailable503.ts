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

export class ServiceUnavailable extends RPCError {
  override code = 503;
  override name = 'SERVICE_UNAVAILABLE';
}
export class ApiCallError extends ServiceUnavailable {
  override id = 'ApiCallError';
  override message = 'Telegram is having internal problems. Please try again later.';
}
export class MsgWaitTimeout extends ServiceUnavailable {
  override id = 'MSG_WAIT_TIMEOUT';
  override message =
    'Spent too much time waiting for a previous query in the invokeAfterMsg request queue, aborting!';
}
export class Timeout extends ServiceUnavailable {
  override id = 'Timeout';
  override message = 'Timeout while fetching data.';
}
