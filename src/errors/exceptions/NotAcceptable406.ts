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

export class NotAcceptable extends RPCError {
  override code = 406;
  override name = 'NOT_ACCEPTABLE';
}
export class AllowPaymentRequired extends NotAcceptable {
  override id = 'ALLOW_PAYMENT_REQUIRED';
  override message =
    'This peer only accepts [paid messages &raquo;](https://core.telegram.org/api/paid-messages): this error is only emitted for older layers without paid messages support, so the client must be updated in order to use paid messages.  .';
}
export class ApiGiftRestrictedUpdateApp extends NotAcceptable {
  override id = 'API_GIFT_RESTRICTED_UPDATE_APP';
  override message = 'Please update the app to access the gift API.';
}
export class AuthKeyDuplicated extends NotAcceptable {
  override id = 'AUTH_KEY_DUPLICATED';
  override message =
    'Concurrent usage of the current session from multiple connections was detected, the current session was invalidated by the server for security reasons!';
}
export class BannedRightsInvalid extends NotAcceptable {
  override id = 'BANNED_RIGHTS_INVALID';
  override message = 'You provided some invalid flags in the banned rights.';
}
export class BusinessAddressActive extends NotAcceptable {
  override id = 'BUSINESS_ADDRESS_ACTIVE';
  override message =
    'The user is currently advertising a [Business Location](https://core.telegram.org/api/business#location), the location may only be changed (or removed) using [account.updateBusinessLocation &raquo;](https://core.telegram.org/method/account.updateBusinessLocation).  .';
}
export class CallProtocolCompatLayerInvalid extends NotAcceptable {
  override id = 'CALL_PROTOCOL_COMPAT_LAYER_INVALID';
  override message =
    'The other side of the call does not support any of the VoIP protocols supported by the local client, as specified by the `protocol.layer` and `protocol.library_versions` fields.';
}
export class ChannelPrivate extends NotAcceptable {
  override id = 'CHANNEL_PRIVATE';
  override message = "You haven't joined this channel/supergroup.";
}
export class ChannelTooLarge extends NotAcceptable {
  override id = 'CHANNEL_TOO_LARGE';
  override message =
    'Channel is too large to be deleted; this error is issued when trying to delete channels with more than 1000 members (subject to change).';
}
export class ChatForwardsRestricted extends NotAcceptable {
  override id = 'CHAT_FORWARDS_RESTRICTED';
  override message = "You can't forward messages from a protected chat.";
}
export class EditMessageTempRestricted extends NotAcceptable {
  override id = 'EDIT_MESSAGE_TEMP_RESTRICTED';
  override message =
    'Message editing is temporarily forbidden for this user due to regulatory restrictions.';
}
export class FilerefUpgradeNeeded extends NotAcceptable {
  override id = 'FILEREF_UPGRADE_NEEDED';
  override message =
    'The client has to be updated in order to support [file references](https://core.telegram.org/api/file-references).';
}
export class FreshChangeAdminsForbidden extends NotAcceptable {
  override id = 'FRESH_CHANGE_ADMINS_FORBIDDEN';
  override message = "You were just elected admin, you can't add or modify other admins yet.";
}
export class FreshChangePhoneForbidden extends NotAcceptable {
  override id = 'FRESH_CHANGE_PHONE_FORBIDDEN';
  override message =
    "You can't change phone number right after logging in, please wait at least 24 hours.";
}
export class FreshResetAuthorisationForbidden extends NotAcceptable {
  override id = 'FRESH_RESET_AUTHORISATION_FORBIDDEN';
  override message =
    "You can't logout other sessions if less than 24 hours have passed since you logged on the current session.";
}
export class GiftcodeNotAllowed extends NotAcceptable {
  override id = 'GIFTCODE_NOT_ALLOWED';
  override message = '';
}
export class InviteHashExpired extends NotAcceptable {
  override id = 'INVITE_HASH_EXPIRED';
  override message = 'The invite link has expired.';
}
export class PaymentUnsupported extends NotAcceptable {
  override id = 'PAYMENT_UNSUPPORTED';
  override message =
    'A detailed description of the error will be received separately as described [here &raquo;](https://core.telegram.org/api/errors#406-not-acceptable).';
}
export class PeerIdInvalid extends NotAcceptable {
  override id = 'PEER_ID_INVALID';
  override message = 'The provided peer id is invalid.';
}
export class PhoneNumberInvalid extends NotAcceptable {
  override id = 'PHONE_NUMBER_INVALID';
  override message = 'The phone number is invalid.';
}
export class PhonePasswordFlood extends NotAcceptable {
  override id = 'PHONE_PASSWORD_FLOOD';
  override message = 'You have tried logging in too many times.';
}
export class PollCountryRestricted extends NotAcceptable {
  override id = 'POLL_COUNTRY_RESTRICTED';
  override message =
    "Users from the current user's country cannot vote in this [country-restricted poll &raquo;](https://core.telegram.org/api/poll#country-restricted-polls).";
}
export class PollMemberRestricted extends NotAcceptable {
  override id = 'POLL_MEMBER_RESTRICTED';
  override message = 'Only channel subscribers can vote in this poll.';
}
export class PrecheckoutFailed extends NotAcceptable {
  override id = 'PRECHECKOUT_FAILED';
  override message =
    'Precheckout failed, a detailed and localized description for the error will be emitted via an [updateServiceNotification as specified here &raquo;](https://core.telegram.org/api/errors#406-not-acceptable).';
}
export class PremiumCurrentlyUnavailable extends NotAcceptable {
  override id = 'PREMIUM_CURRENTLY_UNAVAILABLE';
  override message = 'You cannot currently purchase a Premium subscription.';
}
export class PreviousChatImportActiveWaitmin extends NotAcceptable {
  override id = 'PREVIOUS_CHAT_IMPORT_ACTIVE_WAIT_XMIN';
  override message =
    'Import for this chat is already in progress, wait {value} minutes before starting a new one.';
}
export class PrivacyPremiumRequired extends NotAcceptable {
  override id = 'PRIVACY_PREMIUM_REQUIRED';
  override message =
    'You need a [Telegram Premium subscription](https://core.telegram.org/api/premium) to send a message to this user.';
}
export class SendCodeUnavailable extends NotAcceptable {
  override id = 'SEND_CODE_UNAVAILABLE';
  override message =
    'Returned when all available options for this type of number were already used (e.g. flash-call, then SMS, then this error might be returned to trigger a second resend).';
}
export class StargiftExportInProgress extends NotAcceptable {
  override id = 'STARGIFT_EXPORT_IN_PROGRESS';
  override message =
    'A gift export is in progress, a detailed and localized description for the error will be emitted via an [updateServiceNotification as specified here &raquo;](https://core.telegram.org/api/errors#406-not-acceptable).';
}
export class StarsFormAmountMismatch extends NotAcceptable {
  override id = 'STARS_FORM_AMOUNT_MISMATCH';
  override message =
    'The form amount has changed, please fetch the new form using [payments.getPaymentForm](https://core.telegram.org/method/payments.getPaymentForm) and restart the process.';
}
export class StickersetInvalid extends NotAcceptable {
  override id = 'STICKERSET_INVALID';
  override message = 'The provided sticker set is invalid.';
}
export class StickersetOwnerAnonymous extends NotAcceptable {
  override id = 'STICKERSET_OWNER_ANONYMOUS';
  override message =
    "Provided stickerset can't be installed as group stickerset to prevent admin deanonymization.";
}
export class TopicClosed extends NotAcceptable {
  override id = 'TOPIC_CLOSED';
  override message = "This topic was closed, you can't send messages to it anymore.";
}
export class TopicDeleted extends NotAcceptable {
  override id = 'TOPIC_DELETED';
  override message = 'The specified topic was deleted.';
}
export class TranslationsDisabled extends NotAcceptable {
  override id = 'TRANSLATIONS_DISABLED';
  override message =
    'Translations are unavailable, a detailed and localized description for the error will be emitted via an [updateServiceNotification as specified here &raquo;](https://core.telegram.org/api/errors#406-not-acceptable).';
}
export class UpdateAppToLogin extends NotAcceptable {
  override id = 'UPDATE_APP_TO_LOGIN';
  override message = 'Please update your client to login.';
}
export class UserpicPrivacyRequired extends NotAcceptable {
  override id = 'USERPIC_PRIVACY_REQUIRED';
  override message =
    'You need to disable privacy settings for your profile picture in order to make your geolocation public.';
}
export class UserpicUploadRequired extends NotAcceptable {
  override id = 'USERPIC_UPLOAD_REQUIRED';
  override message = 'You must have a profile picture to publish your geolocation.';
}
export class UserRestricted extends NotAcceptable {
  override id = 'USER_RESTRICTED';
  override message = "You're spamreported, you can't create channels or chats.";
}
