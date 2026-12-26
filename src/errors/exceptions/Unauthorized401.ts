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

export class Unauthorized extends RPCError {
  override code = 401;
  override name = 'UNAUTHORIZED';
}
export class ActiveUserRequired extends Unauthorized {
  override id = 'ACTIVE_USER_REQUIRED';
  override message = 'The method is only available to already activated users';
}
export class AuthKeyInvalid extends Unauthorized {
  override id = 'AUTH_KEY_INVALID';
  override message = 'The specified auth key is invalid.';
}
export class AuthKeyPermEmpty extends Unauthorized {
  override id = 'AUTH_KEY_PERM_EMPTY';
  override message =
    'The method is unavailable for temporary authorization keys, not bound to a permanent authorization key.';
}
export class AuthKeyUnregistered extends Unauthorized {
  override id = 'AUTH_KEY_UNREGISTERED';
  override message =
    'The specified authorization key is not registered in the system (for example, a PFS temporary key has expired).';
}
export class SessionExpired extends Unauthorized {
  override id = 'SESSION_EXPIRED';
  override message = 'The session has expired.';
}
export class SessionPasswordNeeded extends Unauthorized {
  override id = 'SESSION_PASSWORD_NEEDED';
  override message = '2FA is enabled, use a password to login.';
}
export class SessionRevoked extends Unauthorized {
  override id = 'SESSION_REVOKED';
  override message = 'The session was revoked by the user.';
}
export class UserDeactivated extends Unauthorized {
  override id = 'USER_DEACTIVATED';
  override message = 'The current account was deleted by the user.';
}
export class UserDeactivatedBan extends Unauthorized {
  override id = 'USER_DEACTIVATED_BAN';
  override message = "The current account was deleted and banned by Telegram's antispam system.";
}
