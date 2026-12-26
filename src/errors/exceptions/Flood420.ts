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

export class Flood extends RPCError {
  override code = 420;
  override name = 'FLOOD';
}
export class TwoFaConfirmWait extends Flood {
  override id = '2FA_CONFIRM_WAIT_X';
  override message =
    "Since this account is active and protected by a 2FA password, we will delete it in 1 week for security purposes. You can cancel this process at any time, you'll be able to reset your account in {value} seconds.";
}
export class AddressInvalid extends Flood {
  override id = 'ADDRESS_INVALID';
  override message = 'The specified geopoint address is invalid.';
}
export class FloodPremiumWait extends Flood {
  override id = 'FLOOD_PREMIUM_WAIT_X';
  override message =
    'Please wait {value} seconds before repeating the action, or purchase a [Telegram Premium subscription](https://core.telegram.org/api/premium) to remove this rate limit.';
}
export class FloodTestPhoneWait extends Flood {
  override id = 'FLOOD_TEST_PHONE_WAIT_X';
  override message = 'A wait of {value} seconds is required in the test servers';
}
export class FloodWait extends Flood {
  override id = 'FLOOD_WAIT_X';
  override message = 'Please wait {value} seconds before repeating the action.';
}
export class FrozenMethodInvalid extends Flood {
  override id = 'FROZEN_METHOD_INVALID';
  override message =
    'The current account is [frozen](https://core.telegram.org/api/auth#frozen-accounts), and thus cannot execute the specified action.';
}
export class PremiumSubActiveUntil extends Flood {
  override id = 'PREMIUM_SUB_ACTIVE_UNTIL_X';
  override message = 'You already have a premium subscription active until unixtime {value} .';
}
export class SlowmodeWait extends Flood {
  override id = 'SLOWMODE_WAIT_X';
  override message =
    'Slowmode is enabled in this chat: wait {value} seconds before sending another message to this chat.';
}
export class TakeoutInitDelay extends Flood {
  override id = 'TAKEOUT_INIT_DELAY_X';
  override message =
    "Sorry, for security reasons, you will be able to begin downloading your data in {value} seconds. We have notified all your devices about the export request to make sure it's authorized and to give you time to react if it's not.";
}
