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

export class Forbidden extends RPCError {
  override code = 403;
  override name = 'FORBIDDEN';
}
export class AccessDenied extends Forbidden {
  override id = 'ACCESS_DENIED';
  override message = 'The account was deactivated, or is a bot/service account.';
}
export class AllowPaymentRequired extends Forbidden {
  override id = 'ALLOW_PAYMENT_REQUIRED_X';
  override message =
    'This peer charges {value} [Telegram Stars](https://core.telegram.org/api/stars) per message, but the `allow_paid_stars` was not set or its value is smaller than {value}.';
}
export class AnonymousReactionsDisabled extends Forbidden {
  override id = 'ANONYMOUS_REACTIONS_DISABLED';
  override message =
    'Sorry, anonymous administrators cannot leave reactions or participate in polls.';
}
export class BotAccessForbidden extends Forbidden {
  override id = 'BOT_ACCESS_FORBIDDEN';
  override message =
    'The specified method *can* be used over a [business connection](https://core.telegram.org/api/bots/connected-business-bots) for some operations, but the specified query attempted an operation that is not allowed over a business connection.';
}
export class BotForumCreateForbidden extends Forbidden {
  override id = 'BOT_FORUM_CREATE_FORBIDDEN';
  override message =
    "Since the bot's user.bot_forum_can_manage_topics flag is **not** set, the user cannot create or modify bot forum topics.";
}
export class BotGuardNotSupported extends Forbidden {
  override id = 'BOT_GUARD_NOT_SUPPORTED';
  override message =
    'This bot is not designated as a "join guard" bot. This method is only available to bots that mediate user joins to chats. .';
}
export class BotVerifierForbidden extends Forbidden {
  override id = 'BOT_VERIFIER_FORBIDDEN';
  override message =
    'This bot cannot assign [verification icons](https://core.telegram.org/api/bots/verification).';
}
export class BroadcastForbidden extends Forbidden {
  override id = 'BROADCAST_FORBIDDEN';
  override message =
    'Channel poll voters and reactions cannot be fetched to prevent deanonymization.';
}
export class ChannelPrivate extends Forbidden {
  override id = 'CHANNEL_PRIVATE';
  override message = "You haven't joined this channel/supergroup.";
}
export class ChannelPublicGroupNa extends Forbidden {
  override id = 'CHANNEL_PUBLIC_GROUP_NA';
  override message = 'channel/supergroup not available.';
}
export class ChatActionForbidden extends Forbidden {
  override id = 'CHAT_ACTION_FORBIDDEN';
  override message = 'You cannot execute this action.';
}
export class ChatAdminInviteRequired extends Forbidden {
  override id = 'CHAT_ADMIN_INVITE_REQUIRED';
  override message = 'You do not have the rights to do this.';
}
export class ChatAdminRequired extends Forbidden {
  override id = 'CHAT_ADMIN_REQUIRED';
  override message = 'You must be an admin in this chat to do this.';
}
export class ChatForbidden extends Forbidden {
  override id = 'CHAT_FORBIDDEN';
  override message = 'This chat is not available to the current user.';
}
export class ChatGuestSendForbidden extends Forbidden {
  override id = 'CHAT_GUEST_SEND_FORBIDDEN';
  override message =
    'You join the discussion group before commenting, see [here &raquo;](https://core.telegram.org/api/discussion#requiring-users-to-join-the-group) for more info.';
}
export class ChatSendAudiosForbidden extends Forbidden {
  override id = 'CHAT_SEND_AUDIOS_FORBIDDEN';
  override message = "You can't send audio messages in this chat.";
}
export class ChatSendDocsForbidden extends Forbidden {
  override id = 'CHAT_SEND_DOCS_FORBIDDEN';
  override message = "You can't send documents in this chat.";
}
export class ChatSendGameForbidden extends Forbidden {
  override id = 'CHAT_SEND_GAME_FORBIDDEN';
  override message = "You can't send a game to this chat.";
}
export class ChatSendGifsForbidden extends Forbidden {
  override id = 'CHAT_SEND_GIFS_FORBIDDEN';
  override message = "You can't send gifs in this chat.";
}
export class ChatSendInlineForbidden extends Forbidden {
  override id = 'CHAT_SEND_INLINE_FORBIDDEN';
  override message = "You can't send inline messages in this group.";
}
export class ChatSendMediaForbidden extends Forbidden {
  override id = 'CHAT_SEND_MEDIA_FORBIDDEN';
  override message = "You can't send media in this chat.";
}
export class ChatSendPhotosForbidden extends Forbidden {
  override id = 'CHAT_SEND_PHOTOS_FORBIDDEN';
  override message = "You can't send photos in this chat.";
}
export class ChatSendPlainForbidden extends Forbidden {
  override id = 'CHAT_SEND_PLAIN_FORBIDDEN';
  override message = "You can't send non-media (text) messages in this chat.";
}
export class ChatSendPollForbidden extends Forbidden {
  override id = 'CHAT_SEND_POLL_FORBIDDEN';
  override message = "You can't send polls in this chat.";
}
export class ChatSendRoundvideosForbidden extends Forbidden {
  override id = 'CHAT_SEND_ROUNDVIDEOS_FORBIDDEN';
  override message = "You can't send round videos to this chat.";
}
export class ChatSendStickersForbidden extends Forbidden {
  override id = 'CHAT_SEND_STICKERS_FORBIDDEN';
  override message = "You can't send stickers in this chat.";
}
export class ChatSendVideosForbidden extends Forbidden {
  override id = 'CHAT_SEND_VIDEOS_FORBIDDEN';
  override message = "You can't send videos in this chat.";
}
export class ChatSendVoicesForbidden extends Forbidden {
  override id = 'CHAT_SEND_VOICES_FORBIDDEN';
  override message = "You can't send voice recordings in this chat.";
}
export class ChatSendWebpageForbidden extends Forbidden {
  override id = 'CHAT_SEND_WEBPAGE_FORBIDDEN';
  override message = "You can't send webpage previews to this chat.";
}
export class ChatTypeInvalid extends Forbidden {
  override id = 'CHAT_TYPE_INVALID';
  override message = 'The specified user type is invalid.';
}
export class ChatWriteForbidden extends Forbidden {
  override id = 'CHAT_WRITE_FORBIDDEN';
  override message = "You can't write in this chat.";
}
export class EditBotInviteForbidden extends Forbidden {
  override id = 'EDIT_BOT_INVITE_FORBIDDEN';
  override message = "Normal users can't edit invites that were created by bots.";
}
export class GroupcallAlreadyStarted extends Forbidden {
  override id = 'GROUPCALL_ALREADY_STARTED';
  override message =
    'The groupcall has already started, you can join directly using [phone.joinGroupCall](https://core.telegram.org/method/phone.joinGroupCall).';
}
export class GroupcallChangeForbidden extends Forbidden {
  override id = 'GROUPCALL_CHANGE_FORBIDDEN';
  override message = 'You cannot change this group call setting.';
}
export class GroupcallForbidden extends Forbidden {
  override id = 'GROUPCALL_FORBIDDEN';
  override message = 'The specified group call cannot be used in this context.';
}
export class InlineBotRequired extends Forbidden {
  override id = 'INLINE_BOT_REQUIRED';
  override message = 'Only the inline bot can edit message.';
}
export class MessageAuthorRequired extends Forbidden {
  override id = 'MESSAGE_AUTHOR_REQUIRED';
  override message = 'Message author required.';
}
export class MessageDeleteForbidden extends Forbidden {
  override id = 'MESSAGE_DELETE_FORBIDDEN';
  override message =
    "You can't delete one of the messages you tried to delete, most likely because it is a service message.";
}
export class NotEligible extends Forbidden {
  override id = 'NOT_ELIGIBLE';
  override message = 'The current user is not eligible to join the Peer-to-Peer Login Program.';
}
export class ParticipantJoinMissing extends Forbidden {
  override id = 'PARTICIPANT_JOIN_MISSING';
  override message =
    "Trying to enable a presentation, when the user hasn't joined the Video Chat with [phone.joinGroupCall](https://core.telegram.org/method/phone.joinGroupCall).";
}
export class PeerIdInvalid extends Forbidden {
  override id = 'PEER_ID_INVALID';
  override message = 'The provided peer id is invalid.';
}
export class PollVoteRequired extends Forbidden {
  override id = 'POLL_VOTE_REQUIRED';
  override message = 'Cast a vote in the poll before calling this method.';
}
export class PremiumAccountRequired extends Forbidden {
  override id = 'PREMIUM_ACCOUNT_REQUIRED';
  override message = 'A premium account is required to execute this action.';
}
export class PrivacyPremiumRequired extends Forbidden {
  override id = 'PRIVACY_PREMIUM_REQUIRED';
  override message =
    'You need a [Telegram Premium subscription](https://core.telegram.org/api/premium) to send a message to this user.';
}
export class PublicChannelMissing extends Forbidden {
  override id = 'PUBLIC_CHANNEL_MISSING';
  override message = 'You can only export group call invite links for public chats or channels.';
}
export class RightForbidden extends Forbidden {
  override id = 'RIGHT_FORBIDDEN';
  override message = 'Your admin rights do not allow you to do this.';
}
export class SensitiveChangeForbidden extends Forbidden {
  override id = 'SENSITIVE_CHANGE_FORBIDDEN';
  override message = "You can't change your sensitive content settings.";
}
export class TakeoutRequired extends Forbidden {
  override id = 'TAKEOUT_REQUIRED';
  override message =
    'A [takeout](https://core.telegram.org/api/takeout) session needs to be initialized first, [see here &raquo; for more info](https://core.telegram.org/api/takeout).';
}
export class UserBannedInChannel extends Forbidden {
  override id = 'USER_BANNED_IN_CHANNEL';
  override message = "You're banned from sending messages in supergroups/channels.";
}
export class UserBotInvalid extends Forbidden {
  override id = 'USER_BOT_INVALID';
  override message =
    'User accounts must provide the `bot` method parameter when calling this method. If there is no such method parameter, this method can only be invoked by bot accounts.';
}
export class UserChannelsTooMuch extends Forbidden {
  override id = 'USER_CHANNELS_TOO_MUCH';
  override message =
    'One of the users you tried to add is already in too many channels/supergroups.';
}
export class UserDeleted extends Forbidden {
  override id = 'USER_DELETED';
  override message =
    "You can't send this secret message because the other participant deleted their account.";
}
export class UserDisallowedStargifts extends Forbidden {
  override id = 'USER_DISALLOWED_STARGIFTS';
  override message =
    "The recipient user has configured restrictions on which categories of star gifts they're willing to accept (unique, limited, or unlimited): the sender attempted to get a payment form for a gift that falls into a category the recipient has blocked.";
}
export class UserInvalid extends Forbidden {
  override id = 'USER_INVALID';
  override message = 'Invalid user provided.';
}
export class UserIsBlocked extends Forbidden {
  override id = 'USER_IS_BLOCKED';
  override message = 'You were blocked by this user.';
}
export class UserNotMutualContact extends Forbidden {
  override id = 'USER_NOT_MUTUAL_CONTACT';
  override message = 'The provided user is not a mutual contact.';
}
export class UserNotParticipant extends Forbidden {
  override id = 'USER_NOT_PARTICIPANT';
  override message = "You're not a member of this supergroup/channel.";
}
export class UserPermissionDenied extends Forbidden {
  override id = 'USER_PERMISSION_DENIED';
  override message =
    "The user hasn't granted or has revoked the bot's access to change their emoji status using [bots.toggleUserEmojiStatusPermission](https://core.telegram.org/method/bots.toggleUserEmojiStatusPermission).";
}
export class UserPrivacyRestricted extends Forbidden {
  override id = 'USER_PRIVACY_RESTRICTED';
  override message = "The user's privacy settings do not allow you to do this.";
}
export class UserRestricted extends Forbidden {
  override id = 'USER_RESTRICTED';
  override message = "You're spamreported, you can't create channels or chats.";
}
export class VoiceMessagesForbidden extends Forbidden {
  override id = 'VOICE_MESSAGES_FORBIDDEN';
  override message = "This user's privacy settings forbid you from sending voice messages.";
}
export class YourPrivacyRestricted extends Forbidden {
  override id = 'YOUR_PRIVACY_RESTRICTED';
  override message =
    'You cannot fetch the read date of this message because you have disallowed other users to do so for *your* messages; to fix, allow other users to see *your* exact last online date OR purchase a [Telegram Premium](https://core.telegram.org/api/premium) subscription.';
}
