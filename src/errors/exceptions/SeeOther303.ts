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

export class SeeOther extends RPCError {
  override code = 303;
  override name = 'SEE_OTHER';
}
export class FileMigrate extends SeeOther {
  override id = 'FILE_MIGRATE_X';
  override message = 'The file to be accessed is currently stored in DC{value}';
}
export class NetworkMigrate extends SeeOther {
  override id = 'NETWORK_MIGRATE_X';
  override message =
    'Your IP address is associated to DC {value}, please re-send the query to that DC.';
}
export class PhoneMigrate extends SeeOther {
  override id = 'PHONE_MIGRATE_X';
  override message =
    'Your phone number is associated to DC {value}, please re-send the query to that DC.';
}
export class StatsMigrate extends SeeOther {
  override id = 'STATS_MIGRATE_X';
  override message =
    'Channel statistics for the specified channel are stored on DC {value}, please re-send the query to that DC.';
}
export class UserMigrate extends SeeOther {
  override id = 'USER_MIGRATE_X';
  override message =
    'Your account is associated to DC {value}, please re-send the query to that DC.';
}
