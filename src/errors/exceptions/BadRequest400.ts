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

export class BadRequest extends RPCError {
  override code = 400;
  override name = 'BAD_REQUEST';
}
export class AboutTooLong extends BadRequest {
  override id = 'ABOUT_TOO_LONG';
  override message = 'About string too long.';
}
export class AccessTokenExpired extends BadRequest {
  override id = 'ACCESS_TOKEN_EXPIRED';
  override message = 'Access token expired.';
}
export class AccessTokenInvalid extends BadRequest {
  override id = 'ACCESS_TOKEN_INVALID';
  override message = 'Access token invalid.';
}
export class AddressInvalid extends BadRequest {
  override id = 'ADDRESS_INVALID';
  override message = 'The specified geopoint address is invalid.';
}
export class AdminsTooMuch extends BadRequest {
  override id = 'ADMINS_TOO_MUCH';
  override message = 'There are too many admins.';
}
export class AdminIdInvalid extends BadRequest {
  override id = 'ADMIN_ID_INVALID';
  override message = 'The specified admin ID is invalid.';
}
export class AdminRankEmojiNotAllowed extends BadRequest {
  override id = 'ADMIN_RANK_EMOJI_NOT_ALLOWED';
  override message = 'An admin rank cannot contain emojis.';
}
export class AdminRankInvalid extends BadRequest {
  override id = 'ADMIN_RANK_INVALID';
  override message = 'The specified admin rank is invalid.';
}
export class AdminRightsEmpty extends BadRequest {
  override id = 'ADMIN_RIGHTS_EMPTY';
  override message =
    'The chatAdminRights constructor passed in keyboardButtonRequestPeer.peer_type.user_admin_rights has no rights set (i.e. flags is 0).';
}
export class AdExpired extends BadRequest {
  override id = 'AD_EXPIRED';
  override message = 'The ad has expired (too old or not found).';
}
export class AicomposeFloodPremium extends BadRequest {
  override id = 'AICOMPOSE_FLOOD_PREMIUM';
  override message =
    "You've reached the daily limit of AI text transformations, upgrade to [Telegram Premium](https://core.telegram.org/api/premium) to get **50x** times more AI text transformations per day!";
}
export class AicomposeToneInvalid extends BadRequest {
  override id = 'AICOMPOSE_TONE_INVALID';
  override message = 'The specified tone is invalid.';
}
export class AicomposeToneTitleInvalid extends BadRequest {
  override id = 'AICOMPOSE_TONE_TITLE_INVALID';
  override message = 'The specified tone title is invalid.';
}
export class AiComposeTaskMissing extends BadRequest {
  override id = 'AI_COMPOSE_TASK_MISSING';
  override message =
    'No AI task was specified. The caller must provide at least one of: proofread, translate (with a target language), tone, or emojify.';
}
export class AlbumPhotosTooMany extends BadRequest {
  override id = 'ALBUM_PHOTOS_TOO_MANY';
  override message = 'You have uploaded too many profile photos, delete some before retrying.';
}
export class ApiIdInvalid extends BadRequest {
  override id = 'API_ID_INVALID';
  override message = 'API ID invalid.';
}
export class ApiIdPublishedFlood extends BadRequest {
  override id = 'API_ID_PUBLISHED_FLOOD';
  override message = "This API id was published somewhere, you can't use it now.";
}
export class ArticleTitleEmpty extends BadRequest {
  override id = 'ARTICLE_TITLE_EMPTY';
  override message = 'The title of the article is empty.';
}
export class AudioContentUrlEmpty extends BadRequest {
  override id = 'AUDIO_CONTENT_URL_EMPTY';
  override message = 'The remote URL specified in the content field is empty.';
}
export class AudioTitleEmpty extends BadRequest {
  override id = 'AUDIO_TITLE_EMPTY';
  override message = 'An empty audio title was provided.';
}
export class AuthBytesInvalid extends BadRequest {
  override id = 'AUTH_BYTES_INVALID';
  override message = 'The provided authorization is invalid.';
}
export class AuthTokenAlreadyAccepted extends BadRequest {
  override id = 'AUTH_TOKEN_ALREADY_ACCEPTED';
  override message = 'The specified auth token was already accepted.';
}
export class AuthTokenException extends BadRequest {
  override id = 'AUTH_TOKEN_EXCEPTION';
  override message = 'An error occurred while importing the auth token.';
}
export class AuthTokenExpired extends BadRequest {
  override id = 'AUTH_TOKEN_EXPIRED';
  override message = 'The authorization token has expired.';
}
export class AuthTokenInvalid extends BadRequest {
  override id = 'AUTH_TOKEN_INVALID';
  override message = 'The specified auth token is invalid.';
}
export class AuthTokenInvalidx extends BadRequest {
  override id = 'AUTH_TOKEN_INVALIDX';
  override message = 'The specified auth token is invalid.';
}
export class AutoarchiveNotAvailable extends BadRequest {
  override id = 'AUTOARCHIVE_NOT_AVAILABLE';
  override message =
    'The autoarchive setting is not available at this time: please check the value of the [autoarchive_setting_available field in client config &raquo;](https://core.telegram.org/api/config#client-configuration) before calling this method.';
}
export class BalanceTooLow extends BadRequest {
  override id = 'BALANCE_TOO_LOW';
  override message =
    'The transaction cannot be completed because the current [Telegram Stars balance](https://core.telegram.org/api/stars) is too low.';
}
export class BankCardNumberInvalid extends BadRequest {
  override id = 'BANK_CARD_NUMBER_INVALID';
  override message = 'The specified card number is invalid.';
}
export class BannedRightsInvalid extends BadRequest {
  override id = 'BANNED_RIGHTS_INVALID';
  override message = 'You provided some invalid flags in the banned rights.';
}
export class BasePortLocInvalid extends BadRequest {
  override id = 'BASE_PORT_LOC_INVALID';
  override message = 'The base port location is invalid';
}
export class BirthdayAlready extends BadRequest {
  override id = 'BIRTHDAY_ALREADY';
  override message = 'The target user already has a birthday set.';
}
export class BirthdayInvalid extends BadRequest {
  override id = 'BIRTHDAY_INVALID';
  override message = 'An invalid age was specified, must be between 0 and 150 years.';
}
export class BoostsEmpty extends BadRequest {
  override id = 'BOOSTS_EMPTY';
  override message = 'No boost slots were specified.';
}
export class BoostsRequired extends BadRequest {
  override id = 'BOOSTS_REQUIRED';
  override message =
    'The specified channel must first be [boosted by its users](https://core.telegram.org/api/boost) in order to perform this action.';
}
export class BoostNotModified extends BadRequest {
  override id = 'BOOST_NOT_MODIFIED';
  override message =
    "You're already [boosting](https://core.telegram.org/api/boost) the specified channel.";
}
export class BoostPeerInvalid extends BadRequest {
  override id = 'BOOST_PEER_INVALID';
  override message = 'The specified `boost_peer` is invalid.';
}
export class BotsTooMuch extends BadRequest {
  override id = 'BOTS_TOO_MUCH';
  override message = 'There are too many bots in this chat/channel.';
}
export class BotAlreadyDisabled extends BadRequest {
  override id = 'BOT_ALREADY_DISABLED';
  override message = 'The connected business bot was already disabled for the specified peer.';
}
export class BotAppBotInvalid extends BadRequest {
  override id = 'BOT_APP_BOT_INVALID';
  override message = 'The bot_id passed in the inputBotAppShortName constructor is invalid.';
}
export class BotAppInvalid extends BadRequest {
  override id = 'BOT_APP_INVALID';
  override message = 'The specified bot app is invalid.';
}
export class BotAppShortnameInvalid extends BadRequest {
  override id = 'BOT_APP_SHORTNAME_INVALID';
  override message = 'The specified bot app short name is invalid.';
}
export class BotBusinessMissing extends BadRequest {
  override id = 'BOT_BUSINESS_MISSING';
  override message =
    'The specified bot is not a business bot (the [user](https://core.telegram.org/constructor/user).`bot_business` flag is not set).';
}
export class BotChannelsNa extends BadRequest {
  override id = 'BOT_CHANNELS_NA';
  override message = "Bots can't edit admin privileges.";
}
export class BotCommandDescriptionInvalid extends BadRequest {
  override id = 'BOT_COMMAND_DESCRIPTION_INVALID';
  override message = 'The specified command description is invalid.';
}
export class BotCommandInvalid extends BadRequest {
  override id = 'BOT_COMMAND_INVALID';
  override message = 'The specified command is invalid.';
}
export class BotCreateLimitExceeded extends BadRequest {
  override id = 'BOT_CREATE_LIMIT_EXCEEDED';
  override message =
    "The current user already owns the maximum allowed number of owned bots, as specified by [`bots_create_limit_default` &raquo;](https://core.telegram.org/api/config#bots-create-limit-default) and [`bots_create_limit_premium` &raquo;](https://core.telegram.org/api/config#bots-create-limit-premium); if the current user doesn't have Telegram Premium, upgrading to Premium will allow them to create more bots.";
}
export class BotDomainInvalid extends BadRequest {
  override id = 'BOT_DOMAIN_INVALID';
  override message = 'Bot domain invalid.';
}
export class BotFallbackUnsupported extends BadRequest {
  override id = 'BOT_FALLBACK_UNSUPPORTED';
  override message = "The fallback flag can't be set for bots.";
}
export class BotGamesDisabled extends BadRequest {
  override id = 'BOT_GAMES_DISABLED';
  override message = "Games can't be sent to channels.";
}
export class BotGroupsBlocked extends BadRequest {
  override id = 'BOT_GROUPS_BLOCKED';
  override message = "This bot can't be added to groups.";
}
export class BotIdInvalid extends BadRequest {
  override id = 'BOT_ID_INVALID';
  override message = 'The specified bot ID is invalid.';
}
export class BotInlineDisabled extends BadRequest {
  override id = 'BOT_INLINE_DISABLED';
  override message = "This bot can't be used in inline mode.";
}
export class BotInvalid extends BadRequest {
  override id = 'BOT_INVALID';
  override message = 'This is not a valid bot.';
}
export class BotInvoiceInvalid extends BadRequest {
  override id = 'BOT_INVOICE_INVALID';
  override message = 'The specified invoice is invalid.';
}
export class BotMethodInvalid extends BadRequest {
  override id = 'BOT_METHOD_INVALID';
  override message = 'The specified method cannot be used by bots.';
}
export class BotMissing extends BadRequest {
  override id = 'BOT_MISSING';
  override message =
    "Only bots can call this method, please use [@stickers](https://t.me/stickers) if you're a user.";
}
export class BotNotConnectedYet extends BadRequest {
  override id = 'BOT_NOT_CONNECTED_YET';
  override message =
    'No [business bot](https://core.telegram.org/api/business#connected-bots) is connected to the currently logged in user.';
}
export class BotOnesideNotAvail extends BadRequest {
  override id = 'BOT_ONESIDE_NOT_AVAIL';
  override message = "Bots can't pin messages in PM just for themselves.";
}
export class BotPaymentsDisabled extends BadRequest {
  override id = 'BOT_PAYMENTS_DISABLED';
  override message = 'Please enable bot payments in botfather before calling this method.';
}
export class BotPollsDisabled extends BadRequest {
  override id = 'BOT_POLLS_DISABLED';
  override message = 'Sending polls by bots has been disabled';
}
export class BotResponseTimeout extends BadRequest {
  override id = 'BOT_RESPONSE_TIMEOUT';
  override message = 'A timeout occurred while fetching data from the bot.';
}
export class BotScoreNotModified extends BadRequest {
  override id = 'BOT_SCORE_NOT_MODIFIED';
  override message = "The score wasn't modified.";
}
export class BotWebviewDisabled extends BadRequest {
  override id = 'BOT_WEBVIEW_DISABLED';
  override message =
    'A webview cannot be opened in the specified conditions: emitted for example if `from_bot_menu` or `url` are set and `peer` is not the chat with the bot.';
}
export class BroadcastIdInvalid extends BadRequest {
  override id = 'BROADCAST_ID_INVALID';
  override message = 'Broadcast ID invalid.';
}
export class BroadcastPublicVotersForbidden extends BadRequest {
  override id = 'BROADCAST_PUBLIC_VOTERS_FORBIDDEN';
  override message = "You can't forward polls with public voters.";
}
export class BroadcastRequired extends BadRequest {
  override id = 'BROADCAST_REQUIRED';
  override message =
    'This method can only be called on a channel, please use stats.getMegagroupStats for supergroups.';
}
export class BusinessConnectionInvalid extends BadRequest {
  override id = 'BUSINESS_CONNECTION_INVALID';
  override message =
    'The `connection_id` passed to the wrapping [invokeWithBusinessConnection](https://core.telegram.org/api/business) call is invalid.';
}
export class BusinessConnectionNotAllowed extends BadRequest {
  override id = 'BUSINESS_CONNECTION_NOT_ALLOWED';
  override message =
    "This method was invoked over a business connection using [invokeWithBusinessConnection](https://core.telegram.org/api/business#connected-bots), but either (1) we're a user, and users cannot invoke methods over a business connection; (2) we're a bot, but business mode was disabled in @botfather or (3); we're a bot, but this method cannot be invoked over a business connection.";
}
export class BusinessPeerInvalid extends BadRequest {
  override id = 'BUSINESS_PEER_INVALID';
  override message =
    "Messages can't be set to the specified peer through the current [business connection](https://core.telegram.org/api/business#connected-bots).";
}
export class BusinessPeerUsageMissing extends BadRequest {
  override id = 'BUSINESS_PEER_USAGE_MISSING';
  override message =
    "You cannot send a message to a user through a [business connection](https://core.telegram.org/api/business#connected-bots) if the user hasn't recently contacted us.";
}
export class BusinessRecipientsEmpty extends BadRequest {
  override id = 'BUSINESS_RECIPIENTS_EMPTY';
  override message =
    "You didn't set any flag in inputBusinessBotRecipients, thus the bot cannot work with *any* peer.";
}
export class BusinessWorkHoursEmpty extends BadRequest {
  override id = 'BUSINESS_WORK_HOURS_EMPTY';
  override message = 'No work hours were specified.';
}
export class BusinessWorkHoursPeriodInvalid extends BadRequest {
  override id = 'BUSINESS_WORK_HOURS_PERIOD_INVALID';
  override message =
    'The specified work hours are invalid, see [here &raquo;](https://core.telegram.org/api/business#opening-hours) for the exact requirements.';
}
export class ButtonCopyTextInvalid extends BadRequest {
  override id = 'BUTTON_COPY_TEXT_INVALID';
  override message =
    'The specified [keyboardButtonCopy](https://core.telegram.org/constructor/keyboardButtonCopy).`copy_text` is invalid.';
}
export class ButtonDataInvalid extends BadRequest {
  override id = 'BUTTON_DATA_INVALID';
  override message = 'The data of one or more of the buttons you provided is invalid.';
}
export class ButtonIdInvalid extends BadRequest {
  override id = 'BUTTON_ID_INVALID';
  override message = 'The specified button ID is invalid.';
}
export class ButtonInvalid extends BadRequest {
  override id = 'BUTTON_INVALID';
  override message = 'The specified button is invalid.';
}
export class ButtonPosInvalid extends BadRequest {
  override id = 'BUTTON_POS_INVALID';
  override message =
    'The position of one of the keyboard buttons is invalid (i.e. a Game or Pay button not in the first position, and so on...).';
}
export class ButtonTextInvalid extends BadRequest {
  override id = 'BUTTON_TEXT_INVALID';
  override message = 'The specified button text is invalid.';
}
export class ButtonTypeInvalid extends BadRequest {
  override id = 'BUTTON_TYPE_INVALID';
  override message = 'The type of one or more of the buttons you provided is invalid.';
}
export class ButtonUrlInvalid extends BadRequest {
  override id = 'BUTTON_URL_INVALID';
  override message = 'Button URL invalid.';
}
export class ButtonUserInvalid extends BadRequest {
  override id = 'BUTTON_USER_INVALID';
  override message = 'The `user_id` passed to inputKeyboardButtonUserProfile is invalid!';
}
export class ButtonUserPrivacyRestricted extends BadRequest {
  override id = 'BUTTON_USER_PRIVACY_RESTRICTED';
  override message =
    'The privacy setting of the user specified in a [inputKeyboardButtonUserProfile](https://core.telegram.org/constructor/inputKeyboardButtonUserProfile) button do not allow creating such a button.';
}
export class CallAlreadyAccepted extends BadRequest {
  override id = 'CALL_ALREADY_ACCEPTED';
  override message = 'The call was already accepted.';
}
export class CallAlreadyDeclined extends BadRequest {
  override id = 'CALL_ALREADY_DECLINED';
  override message = 'The call was already declined.';
}
export class CallNotActive extends BadRequest {
  override id = 'CALL_NOT_ACTIVE';
  override message = 'The specified call is not active.';
}
export class CallOccupyFailed extends BadRequest {
  override id = 'CALL_OCCUPY_FAILED';
  override message = 'The call failed because the user is already making another call.';
}
export class CallPeerInvalid extends BadRequest {
  override id = 'CALL_PEER_INVALID';
  override message = 'The provided call peer object is invalid.';
}
export class CallProtocolFlagsInvalid extends BadRequest {
  override id = 'CALL_PROTOCOL_FLAGS_INVALID';
  override message = 'Call protocol flags invalid.';
}
export class CallProtocolLayerInvalid extends BadRequest {
  override id = 'CALL_PROTOCOL_LAYER_INVALID';
  override message = 'The specified protocol layer version range is invalid.';
}
export class CdnMethodInvalid extends BadRequest {
  override id = 'CDN_METHOD_INVALID';
  override message = "You can't call this method in a CDN DC.";
}
export class ChannelsAdminLocatedTooMuch extends BadRequest {
  override id = 'CHANNELS_ADMIN_LOCATED_TOO_MUCH';
  override message = 'The user has reached the limit of public geogroups.';
}
export class ChannelsAdminPublicTooMuch extends BadRequest {
  override id = 'CHANNELS_ADMIN_PUBLIC_TOO_MUCH';
  override message =
    "You're admin of too many public channels, make some channels private to change the username of this channel.";
}
export class ChannelsTooMuch extends BadRequest {
  override id = 'CHANNELS_TOO_MUCH';
  override message = 'You have joined too many channels/supergroups.';
}
export class ChannelAddInvalid extends BadRequest {
  override id = 'CHANNEL_ADD_INVALID';
  override message = 'Internal error.';
}
export class ChannelBanned extends BadRequest {
  override id = 'CHANNEL_BANNED';
  override message = 'The channel is banned';
}
export class ChannelForumMissing extends BadRequest {
  override id = 'CHANNEL_FORUM_MISSING';
  override message = 'This supergroup is not a forum.';
}
export class ChannelIdInvalid extends BadRequest {
  override id = 'CHANNEL_ID_INVALID';
  override message = 'The specified supergroup ID is invalid.';
}
export class ChannelInvalid extends BadRequest {
  override id = 'CHANNEL_INVALID';
  override message = 'The provided channel is invalid.';
}
export class ChannelMonoforumUnsupported extends BadRequest {
  override id = 'CHANNEL_MONOFORUM_UNSUPPORTED';
  override message =
    '[Monoforums](https://core.telegram.org/api/channel#monoforums) do not support this feature.';
}
export class ChannelParicipantMissing extends BadRequest {
  override id = 'CHANNEL_PARICIPANT_MISSING';
  override message = 'The current user is not in the channel.';
}
export class ChannelPrivate extends BadRequest {
  override id = 'CHANNEL_PRIVATE';
  override message = "You haven't joined this channel/supergroup.";
}
export class ChannelTooBig extends BadRequest {
  override id = 'CHANNEL_TOO_BIG';
  override message = 'This channel has too many participants (>1000) to be deleted.';
}
export class ChannelTooLarge extends BadRequest {
  override id = 'CHANNEL_TOO_LARGE';
  override message =
    'Channel is too large to be deleted; this error is issued when trying to delete channels with more than 1000 members (subject to change).';
}
export class ChargeAlreadyRefunded extends BadRequest {
  override id = 'CHARGE_ALREADY_REFUNDED';
  override message = 'The transaction was already refunded.';
}
export class ChargeIdEmpty extends BadRequest {
  override id = 'CHARGE_ID_EMPTY';
  override message = 'The specified charge_id is empty.';
}
export class ChargeIdInvalid extends BadRequest {
  override id = 'CHARGE_ID_INVALID';
  override message = 'The specified charge_id is invalid.';
}
export class ChatlinksTooMuch extends BadRequest {
  override id = 'CHATLINKS_TOO_MUCH';
  override message =
    'Too many [business chat links](https://core.telegram.org/api/business#business-chat-links) were created, please delete some older links.';
}
export class ChatlinkSlugEmpty extends BadRequest {
  override id = 'CHATLINK_SLUG_EMPTY';
  override message = 'The specified slug is empty.';
}
export class ChatlinkSlugExpired extends BadRequest {
  override id = 'CHATLINK_SLUG_EXPIRED';
  override message =
    'The specified [business chat link](https://core.telegram.org/api/business#business-chat-links) has expired.';
}
export class ChatlistsTooMuch extends BadRequest {
  override id = 'CHATLISTS_TOO_MUCH';
  override message =
    'You have created too many folder links, hitting the `chatlist_invites_limit_default`/`chatlist_invites_limit_premium` [limits &raquo;](https://core.telegram.org/api/config#chatlist-invites-limit-default).';
}
export class ChatlistExcludeInvalid extends BadRequest {
  override id = 'CHATLIST_EXCLUDE_INVALID';
  override message = 'The specified `exclude_peers` are invalid.';
}
export class ChatAboutNotModified extends BadRequest {
  override id = 'CHAT_ABOUT_NOT_MODIFIED';
  override message = 'About text has not changed.';
}
export class ChatAboutTooLong extends BadRequest {
  override id = 'CHAT_ABOUT_TOO_LONG';
  override message = 'Chat about too long.';
}
export class ChatAdminRequired extends BadRequest {
  override id = 'CHAT_ADMIN_REQUIRED';
  override message = 'You must be an admin in this chat to do this.';
}
export class ChatDiscussionUnallowed extends BadRequest {
  override id = 'CHAT_DISCUSSION_UNALLOWED';
  override message = "You can't enable forum topics in a discussion group linked to a channel.";
}
export class ChatForwardsRestricted extends BadRequest {
  override id = 'CHAT_FORWARDS_RESTRICTED';
  override message = "You can't forward messages from a protected chat.";
}
export class ChatIdEmpty extends BadRequest {
  override id = 'CHAT_ID_EMPTY';
  override message = 'The provided chat ID is empty.';
}
export class ChatIdInvalid extends BadRequest {
  override id = 'CHAT_ID_INVALID';
  override message = 'The provided chat id is invalid.';
}
export class ChatInvalid extends BadRequest {
  override id = 'CHAT_INVALID';
  override message = 'Invalid chat.';
}
export class ChatInvitePermanent extends BadRequest {
  override id = 'CHAT_INVITE_PERMANENT';
  override message = "You can't set an expiration date on permanent invite links.";
}
export class ChatLinkExists extends BadRequest {
  override id = 'CHAT_LINK_EXISTS';
  override message = "The chat is public, you can't hide the history to new users.";
}
export class ChatMemberAddFailed extends BadRequest {
  override id = 'CHAT_MEMBER_ADD_FAILED';
  override message = 'Could not add participants.';
}
export class ChatNotModified extends BadRequest {
  override id = 'CHAT_NOT_MODIFIED';
  override message =
    'No changes were made to chat information because the new information you passed is identical to the current information.';
}
export class ChatPublicRequired extends BadRequest {
  override id = 'CHAT_PUBLIC_REQUIRED';
  override message = 'You can only enable join requests in public groups.';
}
export class ChatRestricted extends BadRequest {
  override id = 'CHAT_RESTRICTED';
  override message = "You can't send messages in this chat, you were restricted.";
}
export class ChatRevokeDateUnsupported extends BadRequest {
  override id = 'CHAT_REVOKE_DATE_UNSUPPORTED';
  override message = '`min_date` and `max_date` are not available for using with non-user peers.';
}
export class ChatSendInlineForbidden extends BadRequest {
  override id = 'CHAT_SEND_INLINE_FORBIDDEN';
  override message = "You can't send inline messages in this group.";
}
export class ChatTitleEmpty extends BadRequest {
  override id = 'CHAT_TITLE_EMPTY';
  override message = 'No chat title provided.';
}
export class ChatTooBig extends BadRequest {
  override id = 'CHAT_TOO_BIG';
  override message =
    'This method is not available for groups with more than `chat_read_mark_size_threshold` members, [see client configuration &raquo;](https://core.telegram.org/api/config#client-configuration).';
}
export class ChatWriteForbidden extends BadRequest {
  override id = 'CHAT_WRITE_FORBIDDEN';
  override message = "You can't write in this chat.";
}
export class CodeEmpty extends BadRequest {
  override id = 'CODE_EMPTY';
  override message = 'The provided code is empty.';
}
export class CodeHashInvalid extends BadRequest {
  override id = 'CODE_HASH_INVALID';
  override message = 'Code hash invalid.';
}
export class CodeInvalid extends BadRequest {
  override id = 'CODE_INVALID';
  override message = 'Code invalid.';
}
export class CollectibleInvalid extends BadRequest {
  override id = 'COLLECTIBLE_INVALID';
  override message = 'The specified collectible is invalid.';
}
export class CollectibleNotFound extends BadRequest {
  override id = 'COLLECTIBLE_NOT_FOUND';
  override message = 'The specified collectible could not be found.';
}
export class CollectionIdInvalid extends BadRequest {
  override id = 'COLLECTION_ID_INVALID';
  override message = 'The specified collection ID is invalid.';
}
export class ColorInvalid extends BadRequest {
  override id = 'COLOR_INVALID';
  override message = 'The specified color palette ID was invalid.';
}
export class ConnectionApiIdInvalid extends BadRequest {
  override id = 'CONNECTION_API_ID_INVALID';
  override message = 'The provided API id is invalid.';
}
export class ConnectionAppVersionEmpty extends BadRequest {
  override id = 'CONNECTION_APP_VERSION_EMPTY';
  override message = 'App version is empty.';
}
export class ConnectionDeviceModelEmpty extends BadRequest {
  override id = 'CONNECTION_DEVICE_MODEL_EMPTY';
  override message = 'The specified device model is empty.';
}
export class ConnectionIdInvalid extends BadRequest {
  override id = 'CONNECTION_ID_INVALID';
  override message = 'The specified connection ID is invalid.';
}
export class ConnectionLangPackInvalid extends BadRequest {
  override id = 'CONNECTION_LANG_PACK_INVALID';
  override message = 'The specified language pack is empty.';
}
export class ConnectionLayerInvalid extends BadRequest {
  override id = 'CONNECTION_LAYER_INVALID';
  override message = 'Layer invalid.';
}
export class ConnectionNotInited extends BadRequest {
  override id = 'CONNECTION_NOT_INITED';
  override message = 'Please initialize the connection using initConnection before making queries.';
}
export class ConnectionSystemEmpty extends BadRequest {
  override id = 'CONNECTION_SYSTEM_EMPTY';
  override message = 'The specified system version is empty.';
}
export class ConnectionSystemLangCodeEmpty extends BadRequest {
  override id = 'CONNECTION_SYSTEM_LANG_CODE_EMPTY';
  override message = 'The specified system language code is empty.';
}
export class ContactAddMissing extends BadRequest {
  override id = 'CONTACT_ADD_MISSING';
  override message = 'Contact to add is missing.';
}
export class ContactIdInvalid extends BadRequest {
  override id = 'CONTACT_ID_INVALID';
  override message = 'The provided contact ID is invalid.';
}
export class ContactMissing extends BadRequest {
  override id = 'CONTACT_MISSING';
  override message = 'The specified user is not a contact.';
}
export class ContactNameEmpty extends BadRequest {
  override id = 'CONTACT_NAME_EMPTY';
  override message = 'Contact name empty.';
}
export class ContactReqMissing extends BadRequest {
  override id = 'CONTACT_REQ_MISSING';
  override message = 'Missing contact request.';
}
export class CreateCallFailed extends BadRequest {
  override id = 'CREATE_CALL_FAILED';
  override message = 'An error occurred while creating the call.';
}
export class CredentialInvalid extends BadRequest {
  override id = 'CREDENTIAL_INVALID';
  override message = 'The specified credential is invalid.';
}
export class CurrencyTotalAmountInvalid extends BadRequest {
  override id = 'CURRENCY_TOTAL_AMOUNT_INVALID';
  override message = 'The total amount of all prices is invalid.';
}
export class CustomReactionsTooMany extends BadRequest {
  override id = 'CUSTOM_REACTIONS_TOO_MANY';
  override message = 'Too many custom reactions were specified.';
}
export class DataHashSizeInvalid extends BadRequest {
  override id = 'DATA_HASH_SIZE_INVALID';
  override message = 'The size of the specified secureValueErrorData.data_hash is invalid.';
}
export class DataInvalid extends BadRequest {
  override id = 'DATA_INVALID';
  override message = 'Encrypted data invalid.';
}
export class DataJsonInvalid extends BadRequest {
  override id = 'DATA_JSON_INVALID';
  override message = 'The provided JSON data is invalid.';
}
export class DataTooLong extends BadRequest {
  override id = 'DATA_TOO_LONG';
  override message = 'Data too long.';
}
export class DateEmpty extends BadRequest {
  override id = 'DATE_EMPTY';
  override message = 'Date empty.';
}
export class DcIdInvalid extends BadRequest {
  override id = 'DC_ID_INVALID';
  override message = 'The provided DC ID is invalid.';
}
export class DhGAInvalid extends BadRequest {
  override id = 'DH_G_A_INVALID';
  override message = 'g_a invalid.';
}
export class DocumentInvalid extends BadRequest {
  override id = 'DOCUMENT_INVALID';
  override message = 'The specified document is invalid.';
}
export class EffectChatInvalid extends BadRequest {
  override id = 'EFFECT_CHAT_INVALID';
  override message =
    'Message [effects](https://core.telegram.org/api/effects) can only be used in private 1-on-1 chats, but the caller tried to send a message with an effect to a group or channel.';
}
export class EffectIdInvalid extends BadRequest {
  override id = 'EFFECT_ID_INVALID';
  override message = 'The specified effect ID is invalid.';
}
export class EmailHashExpired extends BadRequest {
  override id = 'EMAIL_HASH_EXPIRED';
  override message = 'Email hash expired.';
}
export class EmailInstallMissing extends BadRequest {
  override id = 'EMAIL_INSTALL_MISSING';
  override message = 'Attempting to send a code to the recovery email, but no email is configured.';
}
export class EmailInvalid extends BadRequest {
  override id = 'EMAIL_INVALID';
  override message = 'The specified email is invalid.';
}
export class EmailNotAllowed extends BadRequest {
  override id = 'EMAIL_NOT_ALLOWED';
  override message = 'The specified email cannot be used to complete the operation.';
}
export class EmailNotSetup extends BadRequest {
  override id = 'EMAIL_NOT_SETUP';
  override message =
    'In order to change the login email with emailVerifyPurposeLoginChange, an existing login email must already be set using emailVerifyPurposeLoginSetup.';
}
export class EmailUnconfirmed extends BadRequest {
  override id = 'EMAIL_UNCONFIRMED';
  override message = 'Email unconfirmed.';
}
export class EmailUnconfirmedX extends BadRequest {
  override id = 'EMAIL_UNCONFIRMED_X';
  override message =
    "The provided email isn't confirmed, {value} is the length of the verification code that was just sent to the email: use [account.verifyEmail](https://core.telegram.org/method/account.verifyEmail) to enter the received verification code and enable the recovery email.";
}
export class EmailVerifyExpired extends BadRequest {
  override id = 'EMAIL_VERIFY_EXPIRED';
  override message = 'The verification email has expired.';
}
export class EmojiInvalid extends BadRequest {
  override id = 'EMOJI_INVALID';
  override message = 'The specified theme emoji is valid.';
}
export class EmojiMarkupInvalid extends BadRequest {
  override id = 'EMOJI_MARKUP_INVALID';
  override message = 'The specified `video_emoji_markup` was invalid.';
}
export class EmojiNotModified extends BadRequest {
  override id = 'EMOJI_NOT_MODIFIED';
  override message = "The theme wasn't changed.";
}
export class EmoticonEmpty extends BadRequest {
  override id = 'EMOTICON_EMPTY';
  override message = 'The emoji is empty.';
}
export class EmoticonInvalid extends BadRequest {
  override id = 'EMOTICON_INVALID';
  override message = 'The specified emoji is invalid.';
}
export class EmoticonStickerpackMissing extends BadRequest {
  override id = 'EMOTICON_STICKERPACK_MISSING';
  override message = 'inputStickerSetDice.emoji cannot be empty.';
}
export class EncryptedMessageInvalid extends BadRequest {
  override id = 'ENCRYPTED_MESSAGE_INVALID';
  override message = 'Encrypted message invalid.';
}
export class EncryptionAlreadyAccepted extends BadRequest {
  override id = 'ENCRYPTION_ALREADY_ACCEPTED';
  override message = 'Secret chat already accepted.';
}
export class EncryptionAlreadyDeclined extends BadRequest {
  override id = 'ENCRYPTION_ALREADY_DECLINED';
  override message = 'The secret chat was already declined.';
}
export class EncryptionDeclined extends BadRequest {
  override id = 'ENCRYPTION_DECLINED';
  override message = 'The secret chat was declined.';
}
export class EncryptionIdInvalid extends BadRequest {
  override id = 'ENCRYPTION_ID_INVALID';
  override message = 'The provided secret chat ID is invalid.';
}
export class EntitiesTooLong extends BadRequest {
  override id = 'ENTITIES_TOO_LONG';
  override message = 'You provided too many styled message entities.';
}
export class EntityBoundsInvalid extends BadRequest {
  override id = 'ENTITY_BOUNDS_INVALID';
  override message =
    'A specified [entity offset or length](https://core.telegram.org/api/entities#entity-length) is invalid, see [here &raquo;](https://core.telegram.org/api/entities#entity-length) for info on how to properly compute the entity offset/length.';
}
export class EntityDateFormatInvalid extends BadRequest {
  override id = 'ENTITY_DATE_FORMAT_INVALID';
  override message =
    'One of the passed messageEntityFormattedDate objects has an invalid format (i.e. an invalid combination of the format flags).';
}
export class EntityDateInvalid extends BadRequest {
  override id = 'ENTITY_DATE_INVALID';
  override message =
    'One of the passed messageEntityFormattedDate objects has an invalid date: the allowed value ranges from `0` to the current date plus 1098 days (`time()+1098*86400`).';
}
export class EntityDateTooLong extends BadRequest {
  override id = 'ENTITY_DATE_TOO_LONG';
  override message =
    'The maximum text span that can be covered by a date entity is 31 UTF-16 code units if any of the date formatting flags is set, or 127 UTF-16 code units without.  .';
}
export class EntityMentionUserInvalid extends BadRequest {
  override id = 'ENTITY_MENTION_USER_INVALID';
  override message = 'You mentioned an invalid user.';
}
export class ErrorTextEmpty extends BadRequest {
  override id = 'ERROR_TEXT_EMPTY';
  override message = 'The provided error message is empty.';
}
export class ExpiresAtInvalid extends BadRequest {
  override id = 'EXPIRES_AT_INVALID';
  override message = 'The specified `expires_at` timestamp is invalid.';
}
export class ExpireDateInvalid extends BadRequest {
  override id = 'EXPIRE_DATE_INVALID';
  override message = 'The specified expiration date is invalid.';
}
export class ExportCardInvalid extends BadRequest {
  override id = 'EXPORT_CARD_INVALID';
  override message = 'Provided card is invalid.';
}
export class ExtendedMediaAmountInvalid extends BadRequest {
  override id = 'EXTENDED_MEDIA_AMOUNT_INVALID';
  override message =
    'The specified `stars_amount` of the passed [inputMediaPaidMedia](https://core.telegram.org/constructor/inputMediaPaidMedia) is invalid.';
}
export class ExtendedMediaEmpty extends BadRequest {
  override id = 'EXTENDED_MEDIA_EMPTY';
  override message = 'The specified extended media is empty.';
}
export class ExtendedMediaInvalid extends BadRequest {
  override id = 'EXTENDED_MEDIA_INVALID';
  override message = 'The specified paid media is invalid.';
}
export class ExtendedMediaPeerInvalid extends BadRequest {
  override id = 'EXTENDED_MEDIA_PEER_INVALID';
  override message = 'Paid media is not allowed for the target peer.';
}
export class ExternalUrlInvalid extends BadRequest {
  override id = 'EXTERNAL_URL_INVALID';
  override message = 'External URL invalid.';
}
export class FieldNameEmpty extends BadRequest {
  override id = 'FIELD_NAME_EMPTY';
  override message = 'The field with the name FIELD_NAME is missing';
}
export class FieldNameInvalid extends BadRequest {
  override id = 'FIELD_NAME_INVALID';
  override message = 'The field with the name FIELD_NAME is invalid';
}
export class FileContentTypeInvalid extends BadRequest {
  override id = 'FILE_CONTENT_TYPE_INVALID';
  override message = 'File content-type is invalid.';
}
export class FileEmtpy extends BadRequest {
  override id = 'FILE_EMTPY';
  override message = 'An empty file was provided.';
}
export class FileIdInvalid extends BadRequest {
  override id = 'FILE_ID_INVALID';
  override message = 'The provided file id is invalid.';
}
export class FileMigrate extends BadRequest {
  override id = 'FILE_MIGRATE_X';
  override message =
    'The file currently being accessed is stored in DC {value}, please re-send the query to that DC.';
}
export class FilePartsInvalid extends BadRequest {
  override id = 'FILE_PARTS_INVALID';
  override message = 'The number of file parts is invalid.';
}
export class FilePartEmpty extends BadRequest {
  override id = 'FILE_PART_EMPTY';
  override message = 'The provided file part is empty.';
}
export class FilePartInvalid extends BadRequest {
  override id = 'FILE_PART_INVALID';
  override message = 'The file part number is invalid.';
}
export class FilePartLengthInvalid extends BadRequest {
  override id = 'FILE_PART_LENGTH_INVALID';
  override message = 'The length of a file part is invalid.';
}
export class FilePartSizeChanged extends BadRequest {
  override id = 'FILE_PART_SIZE_CHANGED';
  override message = 'Provided file part size has changed.';
}
export class FilePartSizeInvalid extends BadRequest {
  override id = 'FILE_PART_SIZE_INVALID';
  override message = 'The provided file part size is invalid.';
}
export class FilePartTooBig extends BadRequest {
  override id = 'FILE_PART_TOO_BIG';
  override message = 'The uploaded file part is too big.';
}
export class FilePartTooSmall extends BadRequest {
  override id = 'FILE_PART_TOO_SMALL';
  override message =
    'The size of the uploaded file part is too small, please see the documentation for the allowed sizes.';
}
export class FilePartMissing extends BadRequest {
  override id = 'FILE_PART_X_MISSING';
  override message =
    'Part {value} of the file is missing from storage. Try repeating the method call to resave the part.';
}
export class FileReferenceAny extends BadRequest {
  override id = 'FILE_REFERENCE_*';
  override message =
    'The file reference expired, it [must be refreshed](https://core.telegram.org/api/file_reference).';
}
export class FileReferenceEmpty extends BadRequest {
  override id = 'FILE_REFERENCE_EMPTY';
  override message =
    'An empty [file reference](https://core.telegram.org/api/file-references) was specified.';
}
export class FileReferenceExpired extends BadRequest {
  override id = 'FILE_REFERENCE_EXPIRED';
  override message =
    'File reference expired, it must be refetched as described in [the documentation](https://core.telegram.org/api/file-references).';
}
export class FileReferenceInvalid extends BadRequest {
  override id = 'FILE_REFERENCE_INVALID';
  override message =
    'The specified [file reference](https://core.telegram.org/api/file-references) is invalid.';
}
export class FileReferenceXEmpty extends BadRequest {
  override id = 'FILE_REFERENCE_X_EMPTY';
  override message =
    'The file reference of the media file at offset {value} in the multi_media array is invalid.';
}
export class FileReferenceXExpired extends BadRequest {
  override id = 'FILE_REFERENCE_X_EXPIRED';
  override message =
    'The file reference of the media file at index {value} in the passed media array expired, it [must be refreshed as specified in the documentation](https://core.telegram.org/api/file-references). .';
}
export class FileReferenceXInvalid extends BadRequest {
  override id = 'FILE_REFERENCE_X_INVALID';
  override message =
    'The [file reference](https://core.telegram.org/api/file-references) of the media file at index {value} in the passed media array is invalid.';
}
export class FileTitleEmpty extends BadRequest {
  override id = 'FILE_TITLE_EMPTY';
  override message = 'An empty file title was specified.';
}
export class FileTokenInvalid extends BadRequest {
  override id = 'FILE_TOKEN_INVALID';
  override message =
    'The master DC did not accept the `file_token` (e.g., the token has expired). Continue downloading the file from the master DC using upload.getFile.';
}
export class FilterIdInvalid extends BadRequest {
  override id = 'FILTER_ID_INVALID';
  override message = 'The specified filter ID is invalid.';
}
export class FilterIncludeEmpty extends BadRequest {
  override id = 'FILTER_INCLUDE_EMPTY';
  override message = 'The include_peers vector of the filter is empty.';
}
export class FilterNotSupported extends BadRequest {
  override id = 'FILTER_NOT_SUPPORTED';
  override message = 'The specified filter cannot be used in this context.';
}
export class FilterTitleEmpty extends BadRequest {
  override id = 'FILTER_TITLE_EMPTY';
  override message = 'The title field of the filter is empty.';
}
export class FirstnameInvalid extends BadRequest {
  override id = 'FIRSTNAME_INVALID';
  override message = 'The first name is invalid.';
}
export class FolderIdEmpty extends BadRequest {
  override id = 'FOLDER_ID_EMPTY';
  override message = 'An empty folder ID was specified.';
}
export class FolderIdInvalid extends BadRequest {
  override id = 'FOLDER_ID_INVALID';
  override message = 'Invalid folder ID.';
}
export class FormExpired extends BadRequest {
  override id = 'FORM_EXPIRED';
  override message =
    'The form was generated more than 10 minutes ago and has expired, please re-generate it using [payments.getPaymentForm](https://core.telegram.org/method/payments.getPaymentForm) and pass the new `form_id`.';
}
export class FormIdEmpty extends BadRequest {
  override id = 'FORM_ID_EMPTY';
  override message = 'The specified form ID is empty.';
}
export class FormSubmitDuplicate extends BadRequest {
  override id = 'FORM_SUBMIT_DUPLICATE';
  override message = 'The same payment form was already submitted.  .';
}
export class FormUnsupported extends BadRequest {
  override id = 'FORM_UNSUPPORTED';
  override message = 'Please update your client.';
}
export class ForumEnabled extends BadRequest {
  override id = 'FORUM_ENABLED';
  override message =
    "You can't execute the specified action because the group is a [forum](https://core.telegram.org/api/forum), disable forum functionality to continue.";
}
export class FreshChangeAdminsForbidden extends BadRequest {
  override id = 'FRESH_CHANGE_ADMINS_FORBIDDEN';
  override message = "You were just elected admin, you can't add or modify other admins yet.";
}
export class FromMessageBotDisabled extends BadRequest {
  override id = 'FROM_MESSAGE_BOT_DISABLED';
  override message = "Bots can't use fromMessage min constructors.";
}
export class FromPeerInvalid extends BadRequest {
  override id = 'FROM_PEER_INVALID';
  override message = 'The specified from_id is invalid.';
}
export class FrozenParticipantMissing extends BadRequest {
  override id = 'FROZEN_PARTICIPANT_MISSING';
  override message =
    'The current account is [frozen](https://core.telegram.org/api/auth#frozen-accounts), and cannot access the specified peer.';
}
export class GameBotInvalid extends BadRequest {
  override id = 'GAME_BOT_INVALID';
  override message = "Bots can't send another bot's game.";
}
export class GeneralModifyIconForbidden extends BadRequest {
  override id = 'GENERAL_MODIFY_ICON_FORBIDDEN';
  override message = 'You can\'t modify the icon of the "General" topic.';
}
export class GeoPointInvalid extends BadRequest {
  override id = 'GEO_POINT_INVALID';
  override message = 'Invalid geoposition provided.';
}
export class GiftMonthsInvalid extends BadRequest {
  override id = 'GIFT_MONTHS_INVALID';
  override message = 'The value passed in invoice.inputInvoicePremiumGiftStars.months is invalid.';
}
export class GiftSlugExpired extends BadRequest {
  override id = 'GIFT_SLUG_EXPIRED';
  override message = 'The specified gift slug has expired.';
}
export class GiftSlugInvalid extends BadRequest {
  override id = 'GIFT_SLUG_INVALID';
  override message = 'The specified slug is invalid.';
}
export class GiftStarsInvalid extends BadRequest {
  override id = 'GIFT_STARS_INVALID';
  override message = 'The specified amount of stars is invalid.';
}
export class GifContentTypeInvalid extends BadRequest {
  override id = 'GIF_CONTENT_TYPE_INVALID';
  override message = 'GIF content-type invalid.';
}
export class GifIdInvalid extends BadRequest {
  override id = 'GIF_ID_INVALID';
  override message = 'The provided GIF ID is invalid.';
}
export class GraphExpiredReload extends BadRequest {
  override id = 'GRAPH_EXPIRED_RELOAD';
  override message = 'This graph has expired, please obtain a new graph token.';
}
export class GraphInvalidReload extends BadRequest {
  override id = 'GRAPH_INVALID_RELOAD';
  override message =
    'Invalid graph token provided, please reload the stats and provide the updated token.';
}
export class GraphOutdatedReload extends BadRequest {
  override id = 'GRAPH_OUTDATED_RELOAD';
  override message =
    'The graph is outdated, please get a new async token using stats.getBroadcastStats.';
}
export class GroupcallAlreadyDiscarded extends BadRequest {
  override id = 'GROUPCALL_ALREADY_DISCARDED';
  override message = 'The group call was already discarded.';
}
export class GroupcallForbidden extends BadRequest {
  override id = 'GROUPCALL_FORBIDDEN';
  override message = 'The specified group call cannot be used in this context.';
}
export class GroupcallInvalid extends BadRequest {
  override id = 'GROUPCALL_INVALID';
  override message = 'The specified group call is invalid.';
}
export class GroupcallJoinMissing extends BadRequest {
  override id = 'GROUPCALL_JOIN_MISSING';
  override message = "You haven't joined this group call.";
}
export class GroupcallNotModified extends BadRequest {
  override id = 'GROUPCALL_NOT_MODIFIED';
  override message = "Group call settings weren't modified.";
}
export class GroupcallSsrcDuplicateMuch extends BadRequest {
  override id = 'GROUPCALL_SSRC_DUPLICATE_MUCH';
  override message = 'The app needs to retry joining the group call with a new SSRC value.';
}
export class GroupedMediaInvalid extends BadRequest {
  override id = 'GROUPED_MEDIA_INVALID';
  override message = 'Invalid grouped media.';
}
export class GroupCallInvalid extends BadRequest {
  override id = 'GROUP_CALL_INVALID';
  override message = 'The group call is invalid';
}
export class HashtagInvalid extends BadRequest {
  override id = 'HASHTAG_INVALID';
  override message = 'The specified hashtag is invalid.';
}
export class HashInvalid extends BadRequest {
  override id = 'HASH_INVALID';
  override message = 'The provided hash is invalid.';
}
export class HashSizeInvalid extends BadRequest {
  override id = 'HASH_SIZE_INVALID';
  override message = 'The size of the specified secureValueError.hash is invalid.';
}
export class HideRequesterMissing extends BadRequest {
  override id = 'HIDE_REQUESTER_MISSING';
  override message = 'The join request was missing or was already handled.';
}
export class IdExpired extends BadRequest {
  override id = 'ID_EXPIRED';
  override message = 'The passed prepared inline message ID has expired.';
}
export class IdInvalid extends BadRequest {
  override id = 'ID_INVALID';
  override message = 'The passed ID is invalid.';
}
export class ImageProcessFailed extends BadRequest {
  override id = 'IMAGE_PROCESS_FAILED';
  override message = 'Failure while processing image.';
}
export class ImportFileInvalid extends BadRequest {
  override id = 'IMPORT_FILE_INVALID';
  override message = 'The specified chat export file is invalid.';
}
export class ImportFormatDateInvalid extends BadRequest {
  override id = 'IMPORT_FORMAT_DATE_INVALID';
  override message = 'The date specified in the import file is invalid.';
}
export class ImportFormatUnrecognized extends BadRequest {
  override id = 'IMPORT_FORMAT_UNRECOGNIZED';
  override message = 'The specified chat export file was exported from an unsupported chat app.';
}
export class ImportHistoryLogEmpty extends BadRequest {
  override id = 'IMPORT_HISTORY_LOG_EMPTY';
  override message = '';
}
export class ImportIdInvalid extends BadRequest {
  override id = 'IMPORT_ID_INVALID';
  override message = 'The specified import ID is invalid.';
}
export class ImportTokenInvalid extends BadRequest {
  override id = 'IMPORT_TOKEN_INVALID';
  override message = 'The specified token is invalid.';
}
export class InlineResultExpired extends BadRequest {
  override id = 'INLINE_RESULT_EXPIRED';
  override message = 'The inline query expired.';
}
export class InputChatlistInvalid extends BadRequest {
  override id = 'INPUT_CHATLIST_INVALID';
  override message = 'The specified folder is invalid.';
}
export class InputConstructorInvalid extends BadRequest {
  override id = 'INPUT_CONSTRUCTOR_INVALID';
  override message = 'The specified TL constructor is invalid.';
}
export class InputFetchError extends BadRequest {
  override id = 'INPUT_FETCH_ERROR';
  override message = 'An error occurred while parsing the provided TL constructor.';
}
export class InputFetchFail extends BadRequest {
  override id = 'INPUT_FETCH_FAIL';
  override message = 'An error occurred while parsing the provided TL constructor.';
}
export class InputFileInvalid extends BadRequest {
  override id = 'INPUT_FILE_INVALID';
  override message =
    'The specified [InputFile](https://core.telegram.org/type/InputFile) is invalid.';
}
export class InputFilterInvalid extends BadRequest {
  override id = 'INPUT_FILTER_INVALID';
  override message = 'The specified filter is invalid.';
}
export class InputLayerInvalid extends BadRequest {
  override id = 'INPUT_LAYER_INVALID';
  override message = 'The specified layer is invalid.';
}
export class InputMethodInvalid extends BadRequest {
  override id = 'INPUT_METHOD_INVALID';
  override message = 'The specified method is invalid.';
}
export class InputPeersEmpty extends BadRequest {
  override id = 'INPUT_PEERS_EMPTY';
  override message = 'The specified peer array is empty.';
}
export class InputPurposeInvalid extends BadRequest {
  override id = 'INPUT_PURPOSE_INVALID';
  override message = 'The specified payment purpose is invalid.';
}
export class InputRequestTooLong extends BadRequest {
  override id = 'INPUT_REQUEST_TOO_LONG';
  override message = 'The request payload is too long.';
}
export class InputStarsAmountInvalid extends BadRequest {
  override id = 'INPUT_STARS_AMOUNT_INVALID';
  override message =
    'The specified offer amount in stars is invalid, see [here &raquo;](https://core.telegram.org/api/gifts#collectible-gift-purchase-offers) for the allowed range.';
}
export class InputStarsNanosInvalid extends BadRequest {
  override id = 'INPUT_STARS_NANOS_INVALID';
  override message =
    'The specified offer amount in nanotons is invalid, see [here &raquo;](https://core.telegram.org/api/gifts#collectible-gift-purchase-offers) for the allowed range.';
}
export class InputTextEmpty extends BadRequest {
  override id = 'INPUT_TEXT_EMPTY';
  override message = 'The specified text is empty.';
}
export class InputTextTooLong extends BadRequest {
  override id = 'INPUT_TEXT_TOO_LONG';
  override message = 'The specified text is too long.';
}
export class InputUserDeactivated extends BadRequest {
  override id = 'INPUT_USER_DEACTIVATED';
  override message = 'The specified user was deleted.';
}
export class InvitesTooMuch extends BadRequest {
  override id = 'INVITES_TOO_MUCH';
  override message =
    'The maximum number of per-folder invites specified by the `chatlist_invites_limit_default`/`chatlist_invites_limit_premium` [client configuration parameters &raquo;](https://core.telegram.org/api/config#chatlist-invites-limit-default) was reached.';
}
export class InviteForbiddenWithJoinas extends BadRequest {
  override id = 'INVITE_FORBIDDEN_WITH_JOINAS';
  override message =
    "If the user has anonymously joined a group call as a channel, they can't invite other users to the group call because that would cause deanonymization, because the invite would be sent using the original user ID, not the anonymized channel ID.";
}
export class InviteHashEmpty extends BadRequest {
  override id = 'INVITE_HASH_EMPTY';
  override message = 'The invite hash is empty.';
}
export class InviteHashExpired extends BadRequest {
  override id = 'INVITE_HASH_EXPIRED';
  override message = 'The invite link has expired.';
}
export class InviteHashInvalid extends BadRequest {
  override id = 'INVITE_HASH_INVALID';
  override message = 'The invite hash is invalid.';
}
export class InviteRequestSent extends BadRequest {
  override id = 'INVITE_REQUEST_SENT';
  override message = 'You have successfully requested to join this chat or channel.';
}
export class InviteRevokedMissing extends BadRequest {
  override id = 'INVITE_REVOKED_MISSING';
  override message = 'The specified invite link was already revoked or is invalid.';
}
export class InviteSlugEmpty extends BadRequest {
  override id = 'INVITE_SLUG_EMPTY';
  override message = 'The specified invite slug is empty.';
}
export class InviteSlugExpired extends BadRequest {
  override id = 'INVITE_SLUG_EXPIRED';
  override message = 'The specified chat folder link has expired.';
}
export class InviteSlugInvalid extends BadRequest {
  override id = 'INVITE_SLUG_INVALID';
  override message = 'The specified invitation slug is invalid.';
}
export class InvoiceInvalid extends BadRequest {
  override id = 'INVOICE_INVALID';
  override message = 'The specified invoice is invalid.';
}
export class InvoicePayloadInvalid extends BadRequest {
  override id = 'INVOICE_PAYLOAD_INVALID';
  override message = 'The specified invoice payload is invalid.';
}
export class JoinAsPeerInvalid extends BadRequest {
  override id = 'JOIN_AS_PEER_INVALID';
  override message = 'The specified peer cannot be used to join a group call.';
}
export class LanguageInvalid extends BadRequest {
  override id = 'LANGUAGE_INVALID';
  override message = 'The specified lang_code is invalid.';
}
export class LangCodeInvalid extends BadRequest {
  override id = 'LANG_CODE_INVALID';
  override message = 'The specified language code is invalid.';
}
export class LangCodeNotSupported extends BadRequest {
  override id = 'LANG_CODE_NOT_SUPPORTED';
  override message = 'The specified language code is not supported.';
}
export class LangPackInvalid extends BadRequest {
  override id = 'LANG_PACK_INVALID';
  override message = 'The provided language pack is invalid.';
}
export class LastnameInvalid extends BadRequest {
  override id = 'LASTNAME_INVALID';
  override message = 'The last name is invalid.';
}
export class LimitInvalid extends BadRequest {
  override id = 'LIMIT_INVALID';
  override message = 'The provided limit is invalid.';
}
export class LimitPerPostInvalid extends BadRequest {
  override id = 'LIMIT_PER_POST_INVALID';
  override message = 'The specified reactions_limit value is invalid.';
}
export class LinkNotModified extends BadRequest {
  override id = 'LINK_NOT_MODIFIED';
  override message = 'Discussion link not modified.';
}
export class LocationInvalid extends BadRequest {
  override id = 'LOCATION_INVALID';
  override message = 'The provided location is invalid.';
}
export class ManagerInvalid extends BadRequest {
  override id = 'MANAGER_INVALID';
  override message = 'The specified manager bot is invalid.';
}
export class ManagerPermissionMissing extends BadRequest {
  override id = 'MANAGER_PERMISSION_MISSING';
  override message =
    'The specified manager bot does not have the [user](https://core.telegram.org/constructor/user).`bot_can_manage_bots` flag set.';
}
export class MaxDateInvalid extends BadRequest {
  override id = 'MAX_DATE_INVALID';
  override message = 'The specified maximum date is invalid.';
}
export class MaxIdInvalid extends BadRequest {
  override id = 'MAX_ID_INVALID';
  override message = 'The provided max ID is invalid.';
}
export class MaxQtsInvalid extends BadRequest {
  override id = 'MAX_QTS_INVALID';
  override message = 'The specified max_qts is invalid.';
}
export class Md5ChecksumInvalid extends BadRequest {
  override id = 'MD5_CHECKSUM_INVALID';
  override message = 'The MD5 checksums do not match.';
}
export class MediaAlreadyPaid extends BadRequest {
  override id = 'MEDIA_ALREADY_PAID';
  override message = 'You already paid for the specified media.';
}
export class MediaCaptionTooLong extends BadRequest {
  override id = 'MEDIA_CAPTION_TOO_LONG';
  override message = 'The caption is too long.';
}
export class MediaEmpty extends BadRequest {
  override id = 'MEDIA_EMPTY';
  override message = 'The provided media object is invalid.';
}
export class MediaFileInvalid extends BadRequest {
  override id = 'MEDIA_FILE_INVALID';
  override message = 'The specified media file is invalid.';
}
export class MediaGroupedInvalid extends BadRequest {
  override id = 'MEDIA_GROUPED_INVALID';
  override message = 'You tried to send media of different types in an album.';
}
export class MediaInvalid extends BadRequest {
  override id = 'MEDIA_INVALID';
  override message = 'Media invalid.';
}
export class MediaNewInvalid extends BadRequest {
  override id = 'MEDIA_NEW_INVALID';
  override message = 'The new media is invalid.';
}
export class MediaPrevInvalid extends BadRequest {
  override id = 'MEDIA_PREV_INVALID';
  override message = 'Previous media invalid.';
}
export class MediaTtlInvalid extends BadRequest {
  override id = 'MEDIA_TTL_INVALID';
  override message = 'The specified media TTL is invalid.';
}
export class MediaTypeInvalid extends BadRequest {
  override id = 'MEDIA_TYPE_INVALID';
  override message = 'The specified media type cannot be used in stories.';
}
export class MediaVideoStoryMissing extends BadRequest {
  override id = 'MEDIA_VIDEO_STORY_MISSING';
  override message =
    'A non-story video cannot be repubblished as a story (emitted when trying to resend a non-story video as a story using inputDocument).';
}
export class MegagroupGeoRequired extends BadRequest {
  override id = 'MEGAGROUP_GEO_REQUIRED';
  override message = 'This method can only be invoked on a geogroup.';
}
export class MegagroupIdInvalid extends BadRequest {
  override id = 'MEGAGROUP_ID_INVALID';
  override message = 'Invalid supergroup ID.';
}
export class MegagroupPrehistoryHidden extends BadRequest {
  override id = 'MEGAGROUP_PREHISTORY_HIDDEN';
  override message = "Group with hidden history for new members can't be set as discussion groups.";
}
export class MegagroupRequired extends BadRequest {
  override id = 'MEGAGROUP_REQUIRED';
  override message = 'You can only use this method on a supergroup.';
}
export class MessageEditTimeExpired extends BadRequest {
  override id = 'MESSAGE_EDIT_TIME_EXPIRED';
  override message =
    "You can't edit this message anymore, too much time has passed since its creation.";
}
export class MessageEmpty extends BadRequest {
  override id = 'MESSAGE_EMPTY';
  override message = 'The provided message is empty.';
}
export class MessageIdsEmpty extends BadRequest {
  override id = 'MESSAGE_IDS_EMPTY';
  override message = 'No message ids were provided.';
}
export class MessageIdInvalid extends BadRequest {
  override id = 'MESSAGE_ID_INVALID';
  override message = 'The provided message id is invalid.';
}
export class MessageNotModified extends BadRequest {
  override id = 'MESSAGE_NOT_MODIFIED';
  override message =
    "The provided message data is identical to the previous message data, the message wasn't modified.";
}
export class MessageNotReadYet extends BadRequest {
  override id = 'MESSAGE_NOT_READ_YET';
  override message = "The specified message wasn't read yet.";
}
export class MessagePollClosed extends BadRequest {
  override id = 'MESSAGE_POLL_CLOSED';
  override message = 'Poll closed.';
}
export class MessageRequired extends BadRequest {
  override id = 'MESSAGE_REQUIRED';
  override message = 'A non-empty list of IDs must be passed to `id`.';
}
export class MessageTooLong extends BadRequest {
  override id = 'MESSAGE_TOO_LONG';
  override message = 'The provided message is too long.';
}
export class MessageTooOld extends BadRequest {
  override id = 'MESSAGE_TOO_OLD';
  override message = 'The message is too old, the requested information is not available.';
}
export class MethodInvalid extends BadRequest {
  override id = 'METHOD_INVALID';
  override message = 'The specified method is invalid.';
}
export class MinDateInvalid extends BadRequest {
  override id = 'MIN_DATE_INVALID';
  override message = 'The specified minimum date is invalid.';
}
export class MonthInvalid extends BadRequest {
  override id = 'MONTH_INVALID';
  override message =
    'The number of months specified in inputInvoicePremiumGiftStars.months is invalid.';
}
export class MsgIdInvalid extends BadRequest {
  override id = 'MSG_ID_INVALID';
  override message = 'Invalid message ID provided.';
}
export class MsgTooOld extends BadRequest {
  override id = 'MSG_TOO_OLD';
  override message =
    '[`chat_read_mark_expire_period` seconds](https://core.telegram.org/api/config#chat-read-mark-expire-period) have passed since the message was sent, read receipts were deleted.';
}
export class MsgVoiceMissing extends BadRequest {
  override id = 'MSG_VOICE_MISSING';
  override message = 'The specified message is not a voice message.';
}
export class MsgVoiceTooLong extends BadRequest {
  override id = 'MSG_VOICE_TOO_LONG';
  override message = 'The specified voice message is too long to be transcribed.';
}
export class MsgWaitFailed extends BadRequest {
  override id = 'MSG_WAIT_FAILED';
  override message = 'A waiting call returned an error.';
}
export class MultiMediaTooLong extends BadRequest {
  override id = 'MULTI_MEDIA_TOO_LONG';
  override message = 'Too many media files for album.';
}
export class NameInvalid extends BadRequest {
  override id = 'NAME_INVALID';
  override message = 'The specified bot name is invalid.';
}
export class NeedActionMissing extends BadRequest {
  override id = 'NEED_ACTION_MISSING';
  override message =
    "The caller didn't specify a valid action (either save or suggest) for the contact profile photo upload.";
}
export class NewSaltInvalid extends BadRequest {
  override id = 'NEW_SALT_INVALID';
  override message = 'The new salt is invalid.';
}
export class NewSettingsEmpty extends BadRequest {
  override id = 'NEW_SETTINGS_EMPTY';
  override message =
    'No password is set on the current account, and no new password was specified in `new_settings`.';
}
export class NewSettingsInvalid extends BadRequest {
  override id = 'NEW_SETTINGS_INVALID';
  override message = 'The new password settings are invalid.';
}
export class NextOffsetInvalid extends BadRequest {
  override id = 'NEXT_OFFSET_INVALID';
  override message = 'The specified offset is longer than 64 bytes.';
}
export class NogeneralHideForbidden extends BadRequest {
  override id = 'NOGENERAL_HIDE_FORBIDDEN';
  override message = 'Only the "General" topic with `id=1` can be hidden.';
}
export class NotEligible extends BadRequest {
  override id = 'NOT_ELIGIBLE';
  override message = 'The current user is not eligible to join the Peer-to-Peer Login Program.';
}
export class NotJoined extends BadRequest {
  override id = 'NOT_JOINED';
  override message = "The current user hasn't joined the Peer-to-Peer Login Program.";
}
export class NoPaymentNeeded extends BadRequest {
  override id = 'NO_PAYMENT_NEEDED';
  override message = 'The upgrade/transfer of the specified gift was already paid for or is free.';
}
export class OffsetInvalid extends BadRequest {
  override id = 'OFFSET_INVALID';
  override message = 'The provided offset is invalid.';
}
export class OffsetPeerIdInvalid extends BadRequest {
  override id = 'OFFSET_PEER_ID_INVALID';
  override message = 'The provided offset peer is invalid.';
}
export class OptionsTooMuch extends BadRequest {
  override id = 'OPTIONS_TOO_MUCH';
  override message = 'Too many options provided.';
}
export class OptionInvalid extends BadRequest {
  override id = 'OPTION_INVALID';
  override message = 'Invalid option selected.';
}
export class OrderInvalid extends BadRequest {
  override id = 'ORDER_INVALID';
  override message = 'The specified username order is invalid.';
}
export class PackShortNameInvalid extends BadRequest {
  override id = 'PACK_SHORT_NAME_INVALID';
  override message = 'Short pack name invalid.';
}
export class PackShortNameOccupied extends BadRequest {
  override id = 'PACK_SHORT_NAME_OCCUPIED';
  override message = 'A stickerpack with this name already exists.';
}
export class PackTitleInvalid extends BadRequest {
  override id = 'PACK_TITLE_INVALID';
  override message = 'The stickerpack title is invalid.';
}
export class PackTypeInvalid extends BadRequest {
  override id = 'PACK_TYPE_INVALID';
  override message = 'The masks and emojis flags are mutually exclusive.';
}
export class ParentPeerInvalid extends BadRequest {
  override id = 'PARENT_PEER_INVALID';
  override message = 'The specified `parent_peer` is invalid.';
}
export class ParticipantsTooFew extends BadRequest {
  override id = 'PARTICIPANTS_TOO_FEW';
  override message = 'Not enough participants.';
}
export class ParticipantIdInvalid extends BadRequest {
  override id = 'PARTICIPANT_ID_INVALID';
  override message = 'The specified participant ID is invalid.';
}
export class ParticipantJoinMissing extends BadRequest {
  override id = 'PARTICIPANT_JOIN_MISSING';
  override message =
    "Trying to enable a presentation, when the user hasn't joined the Video Chat with [phone.joinGroupCall](https://core.telegram.org/method/phone.joinGroupCall).";
}
export class ParticipantVersionOutdated extends BadRequest {
  override id = 'PARTICIPANT_VERSION_OUTDATED';
  override message =
    'The other participant does not use an up to date telegram client with support for calls.';
}
export class PasskeyOriginMismatch extends BadRequest {
  override id = 'PASSKEY_ORIGIN_MISMATCH';
  override message =
    "Third-party clients currently don't support passkeys even when changing the origin.";
}
export class PasswordEmpty extends BadRequest {
  override id = 'PASSWORD_EMPTY';
  override message = 'The provided password is empty.';
}
export class PasswordHashInvalid extends BadRequest {
  override id = 'PASSWORD_HASH_INVALID';
  override message = 'The provided password hash is invalid.';
}
export class PasswordMissing extends BadRequest {
  override id = 'PASSWORD_MISSING';
  override message =
    'You must [enable 2FA](https://core.telegram.org/api/srp) before executing this operation.';
}
export class PasswordRecoveryExpired extends BadRequest {
  override id = 'PASSWORD_RECOVERY_EXPIRED';
  override message = 'The recovery code has expired.';
}
export class PasswordRecoveryNa extends BadRequest {
  override id = 'PASSWORD_RECOVERY_NA';
  override message = "No email was set, can't recover password via email.";
}
export class PasswordRequired extends BadRequest {
  override id = 'PASSWORD_REQUIRED';
  override message =
    'A [2FA password](https://core.telegram.org/api/srp) must be configured to use Telegram Passport.';
}
export class PasswordTooFresh extends BadRequest {
  override id = 'PASSWORD_TOO_FRESH_X';
  override message =
    'The password was modified less than 24 hours ago, try again in {value} seconds.';
}
export class PaymentCredentialsInvalid extends BadRequest {
  override id = 'PAYMENT_CREDENTIALS_INVALID';
  override message = 'The specified payment credentials are invalid.';
}
export class PaymentProviderInvalid extends BadRequest {
  override id = 'PAYMENT_PROVIDER_INVALID';
  override message = 'The specified payment provider is invalid.';
}
export class PaymentRequired extends BadRequest {
  override id = 'PAYMENT_REQUIRED';
  override message =
    'Payment is required for this action, see [here &raquo;](https://core.telegram.org/api/gifts) for more info.';
}
export class PeersListEmpty extends BadRequest {
  override id = 'PEERS_LIST_EMPTY';
  override message = 'The specified list of peers is empty.';
}
export class PeerFlood extends BadRequest {
  override id = 'PEER_FLOOD';
  override message =
    'The current account is spamreported, you cannot execute this action, check @spambot for more info.';
}
export class PeerHistoryEmpty extends BadRequest {
  override id = 'PEER_HISTORY_EMPTY';
  override message = "You can't pin an empty chat with a user.";
}
export class PeerIdInvalid extends BadRequest {
  override id = 'PEER_ID_INVALID';
  override message = 'The provided peer id is invalid.';
}
export class PeerIdNotSupported extends BadRequest {
  override id = 'PEER_ID_NOT_SUPPORTED';
  override message = 'The provided peer ID is not supported.';
}
export class PeerTypesInvalid extends BadRequest {
  override id = 'PEER_TYPES_INVALID';
  override message =
    'The passed [keyboardButtonSwitchInline](https://core.telegram.org/constructor/keyboardButtonSwitchInline).`peer_types` field is invalid.';
}
export class PersistentTimestampEmpty extends BadRequest {
  override id = 'PERSISTENT_TIMESTAMP_EMPTY';
  override message = 'Persistent timestamp empty.';
}
export class PersistentTimestampInvalid extends BadRequest {
  override id = 'PERSISTENT_TIMESTAMP_INVALID';
  override message = 'Persistent timestamp invalid.';
}
export class PhoneCodeEmpty extends BadRequest {
  override id = 'PHONE_CODE_EMPTY';
  override message = 'phone_code is missing.';
}
export class PhoneCodeExpired extends BadRequest {
  override id = 'PHONE_CODE_EXPIRED';
  override message = 'The phone code you provided has expired.';
}
export class PhoneCodeHashEmpty extends BadRequest {
  override id = 'PHONE_CODE_HASH_EMPTY';
  override message = 'phone_code_hash is missing.';
}
export class PhoneCodeInvalid extends BadRequest {
  override id = 'PHONE_CODE_INVALID';
  override message = 'The provided phone code is invalid.';
}
export class PhoneHashExpired extends BadRequest {
  override id = 'PHONE_HASH_EXPIRED';
  override message = 'An invalid or expired `phone_code_hash` was provided.';
}
export class PhoneNotOccupied extends BadRequest {
  override id = 'PHONE_NOT_OCCUPIED';
  override message = 'No user is associated to the specified phone number.';
}
export class PhoneNumberAppSignupForbidden extends BadRequest {
  override id = 'PHONE_NUMBER_APP_SIGNUP_FORBIDDEN';
  override message = "You can't sign up using this app.";
}
export class PhoneNumberBanned extends BadRequest {
  override id = 'PHONE_NUMBER_BANNED';
  override message = 'The provided phone number is banned from telegram.';
}
export class PhoneNumberFlood extends BadRequest {
  override id = 'PHONE_NUMBER_FLOOD';
  override message = 'You asked for the code too many times.';
}
export class PhoneNumberInvalid extends BadRequest {
  override id = 'PHONE_NUMBER_INVALID';
  override message = 'The phone number is invalid.';
}
export class PhoneNumberOccupied extends BadRequest {
  override id = 'PHONE_NUMBER_OCCUPIED';
  override message = 'The phone number is already in use.';
}
export class PhoneNumberUnoccupied extends BadRequest {
  override id = 'PHONE_NUMBER_UNOCCUPIED';
  override message = 'The phone number is not yet being used.';
}
export class PhonePasswordProtected extends BadRequest {
  override id = 'PHONE_PASSWORD_PROTECTED';
  override message = 'This phone is password protected.';
}
export class PhotoContentTypeInvalid extends BadRequest {
  override id = 'PHOTO_CONTENT_TYPE_INVALID';
  override message = 'Photo mime-type invalid.';
}
export class PhotoContentUrlEmpty extends BadRequest {
  override id = 'PHOTO_CONTENT_URL_EMPTY';
  override message = 'Photo URL invalid.';
}
export class PhotoCropFileMissing extends BadRequest {
  override id = 'PHOTO_CROP_FILE_MISSING';
  override message = 'Photo crop file missing.';
}
export class PhotoCropSizeSmall extends BadRequest {
  override id = 'PHOTO_CROP_SIZE_SMALL';
  override message = 'Photo is too small.';
}
export class PhotoExtInvalid extends BadRequest {
  override id = 'PHOTO_EXT_INVALID';
  override message = 'The extension of the photo is invalid.';
}
export class PhotoFileMissing extends BadRequest {
  override id = 'PHOTO_FILE_MISSING';
  override message = 'Profile photo file missing.';
}
export class PhotoIdInvalid extends BadRequest {
  override id = 'PHOTO_ID_INVALID';
  override message = 'Photo ID invalid.';
}
export class PhotoInvalid extends BadRequest {
  override id = 'PHOTO_INVALID';
  override message = 'Photo invalid.';
}
export class PhotoInvalidDimensions extends BadRequest {
  override id = 'PHOTO_INVALID_DIMENSIONS';
  override message = 'The photo dimensions are invalid.';
}
export class PhotoSaveFileInvalid extends BadRequest {
  override id = 'PHOTO_SAVE_FILE_INVALID';
  override message = 'Internal issues, try again later.';
}
export class PhotoThumbUrlEmpty extends BadRequest {
  override id = 'PHOTO_THUMB_URL_EMPTY';
  override message = 'Photo thumbnail URL is empty.';
}
export class PhotoThumbUrlInvalid extends BadRequest {
  override id = 'PHOTO_THUMB_URL_INVALID';
  override message = 'The photo thumb URL is invalid';
}
export class PinnedDialogsTooMuch extends BadRequest {
  override id = 'PINNED_DIALOGS_TOO_MUCH';
  override message = 'Too many pinned dialogs.';
}
export class PinnedTooMuch extends BadRequest {
  override id = 'PINNED_TOO_MUCH';
  override message = 'There are too many pinned topics, unpin some first.';
}
export class PinnedTopicNotModified extends BadRequest {
  override id = 'PINNED_TOPIC_NOT_MODIFIED';
  override message = 'The specified topic is already pinned.';
}
export class PinRestricted extends BadRequest {
  override id = 'PIN_RESTRICTED';
  override message = "You can't pin messages.";
}
export class PollAnswersInvalid extends BadRequest {
  override id = 'POLL_ANSWERS_INVALID';
  override message = 'Invalid poll answers were provided.';
}
export class PollAnswerInvalid extends BadRequest {
  override id = 'POLL_ANSWER_INVALID';
  override message = 'One of the poll answers is not acceptable.';
}
export class PollOptionDuplicate extends BadRequest {
  override id = 'POLL_OPTION_DUPLICATE';
  override message = 'Duplicate poll options provided.';
}
export class PollOptionInvalid extends BadRequest {
  override id = 'POLL_OPTION_INVALID';
  override message = 'Invalid poll option provided.';
}
export class PollQuestionInvalid extends BadRequest {
  override id = 'POLL_QUESTION_INVALID';
  override message = 'One of the poll questions is not acceptable.';
}
export class PollUnsupported extends BadRequest {
  override id = 'POLL_UNSUPPORTED';
  override message = 'This layer does not support polls in the invoked method';
}
export class PollVoteRequired extends BadRequest {
  override id = 'POLL_VOTE_REQUIRED';
  override message = 'Cast a vote in the poll before calling this method';
}
export class PremiumAccountRequired extends BadRequest {
  override id = 'PREMIUM_ACCOUNT_REQUIRED';
  override message = 'A premium account is required to execute this action.';
}
export class PremiumPurposeInvalid extends BadRequest {
  override id = 'PREMIUM_PURPOSE_INVALID';
  override message = 'The specified InputStorePaymentPurpose is invalid.';
}
export class PricingChatInvalid extends BadRequest {
  override id = 'PRICING_CHAT_INVALID';
  override message =
    'The pricing for the [subscription](https://core.telegram.org/api/subscriptions) is invalid, the maximum price is specified in the [`stars_subscription_amount_max` config key &raquo;](https://core.telegram.org/api/config#stars-subscription-amount-max).';
}
export class PrivacyKeyInvalid extends BadRequest {
  override id = 'PRIVACY_KEY_INVALID';
  override message = 'The privacy key is invalid.';
}
export class PrivacyTooLong extends BadRequest {
  override id = 'PRIVACY_TOO_LONG';
  override message = 'Too many privacy rules were specified, the current limit is 1000.';
}
export class PrivacyValueInvalid extends BadRequest {
  override id = 'PRIVACY_VALUE_INVALID';
  override message = 'The specified privacy rule combination is invalid.';
}
export class PublicBroadcastExpected extends BadRequest {
  override id = 'PUBLIC_BROADCAST_EXPECTED';
  override message = '`channel` only accepts a channel, but a supergroup was passed.';
}
export class PublicKeyInvalid extends BadRequest {
  override id = 'PUBLIC_KEY_INVALID';
  override message = 'The specified e2e public key is invalid.';
}
export class PublicKeyRequired extends BadRequest {
  override id = 'PUBLIC_KEY_REQUIRED';
  override message = 'A public key is required.';
}
export class PurposeInvalid extends BadRequest {
  override id = 'PURPOSE_INVALID';
  override message = 'The specified payment purpose is invalid.';
}
export class QueryIdEmpty extends BadRequest {
  override id = 'QUERY_ID_EMPTY';
  override message = 'The query ID is empty.';
}
export class QueryIdInvalid extends BadRequest {
  override id = 'QUERY_ID_INVALID';
  override message = 'The query ID is invalid.';
}
export class QueryTooShort extends BadRequest {
  override id = 'QUERY_TOO_SHORT';
  override message = 'The query string is too short.';
}
export class QuickRepliesBotNotAllowed extends BadRequest {
  override id = 'QUICK_REPLIES_BOT_NOT_ALLOWED';
  override message =
    '[Quick replies](https://core.telegram.org/api/business#quick-reply-shortcuts) cannot be used by bots.';
}
export class QuickRepliesTooMuch extends BadRequest {
  override id = 'QUICK_REPLIES_TOO_MUCH';
  override message =
    'A maximum of [appConfig.`quick_replies_limit`](https://core.telegram.org/api/config#quick-replies-limit) shortcuts may be created, the limit was reached.';
}
export class QuizAnswerMissing extends BadRequest {
  override id = 'QUIZ_ANSWER_MISSING';
  override message =
    'You can forward a quiz while hiding the original author only after choosing an option in the quiz.';
}
export class QuizCorrectAnswersEmpty extends BadRequest {
  override id = 'QUIZ_CORRECT_ANSWERS_EMPTY';
  override message = 'No correct quiz answer was specified.';
}
export class QuizCorrectAnswersTooMuch extends BadRequest {
  override id = 'QUIZ_CORRECT_ANSWERS_TOO_MUCH';
  override message =
    'You specified too many correct answers in a quiz, quizzes can only have one right answer!';
}
export class QuizCorrectAnswerInvalid extends BadRequest {
  override id = 'QUIZ_CORRECT_ANSWER_INVALID';
  override message = 'An invalid value was provided to the correct_answers field.';
}
export class QuizMultipleInvalid extends BadRequest {
  override id = 'QUIZ_MULTIPLE_INVALID';
  override message = "Quizzes can't have the multiple_choice flag set!";
}
export class QuoteTextInvalid extends BadRequest {
  override id = 'QUOTE_TEXT_INVALID';
  override message = 'The specified `reply_to`.`quote_text` field is invalid.';
}
export class RaiseHandForbidden extends BadRequest {
  override id = 'RAISE_HAND_FORBIDDEN';
  override message = 'You cannot raise your hand.';
}
export class RandomIdDuplicate extends BadRequest {
  override id = 'RANDOM_ID_DUPLICATE';
  override message = 'You provided a random ID that was already used.';
}
export class RandomIdEmpty extends BadRequest {
  override id = 'RANDOM_ID_EMPTY';
  override message = 'Random ID empty.';
}
export class RandomIdExpired extends BadRequest {
  override id = 'RANDOM_ID_EXPIRED';
  override message =
    "The specified `random_id` was expired (most likely it didn't follow the required `uint64_t random_id = (time() << 32) | ((uint64_t)random_uint32_t())` format, or the specified time is too far in the past).";
}
export class RandomIdInvalid extends BadRequest {
  override id = 'RANDOM_ID_INVALID';
  override message = 'A provided random ID is invalid.';
}
export class RandomLengthInvalid extends BadRequest {
  override id = 'RANDOM_LENGTH_INVALID';
  override message = 'Random length invalid.';
}
export class RangesInvalid extends BadRequest {
  override id = 'RANGES_INVALID';
  override message = 'Invalid range provided.';
}
export class ReactionsCountInvalid extends BadRequest {
  override id = 'REACTIONS_COUNT_INVALID';
  override message = 'The specified number of reactions is invalid.';
}
export class ReactionsTooMany extends BadRequest {
  override id = 'REACTIONS_TOO_MANY';
  override message =
    "The message already has exactly `reactions_uniq_max` reaction emojis, you can't react with a new emoji, see [the docs for more info &raquo;](https://core.telegram.org/api/config#client-configuration).";
}
export class ReactionEmpty extends BadRequest {
  override id = 'REACTION_EMPTY';
  override message = 'Empty reaction provided.';
}
export class ReactionInvalid extends BadRequest {
  override id = 'REACTION_INVALID';
  override message = 'The specified reaction is invalid.';
}
export class ReceiptEmpty extends BadRequest {
  override id = 'RECEIPT_EMPTY';
  override message = 'The specified receipt is empty.';
}
export class ReflectorNotAvailable extends BadRequest {
  override id = 'REFLECTOR_NOT_AVAILABLE';
  override message = 'The call reflector is not available';
}
export class ReplyMarkupBuyEmpty extends BadRequest {
  override id = 'REPLY_MARKUP_BUY_EMPTY';
  override message = 'Reply markup for buy button empty.';
}
export class ReplyMarkupGameEmpty extends BadRequest {
  override id = 'REPLY_MARKUP_GAME_EMPTY';
  override message =
    "A game message is being edited, but the newly provided keyboard doesn't have a keyboardButtonGame button.";
}
export class ReplyMarkupInvalid extends BadRequest {
  override id = 'REPLY_MARKUP_INVALID';
  override message = 'The provided reply markup is invalid.';
}
export class ReplyMarkupTooLong extends BadRequest {
  override id = 'REPLY_MARKUP_TOO_LONG';
  override message = 'The specified reply_markup is too long.';
}
export class ReplyMessagesTooMuch extends BadRequest {
  override id = 'REPLY_MESSAGES_TOO_MUCH';
  override message =
    'Each shortcut can contain a maximum of [appConfig.`quick_reply_messages_limit`](https://core.telegram.org/api/config#quick-reply-messages-limit) messages, the limit was reached.';
}
export class ReplyMessageIdInvalid extends BadRequest {
  override id = 'REPLY_MESSAGE_ID_INVALID';
  override message = 'The specified reply-to message ID is invalid.';
}
export class ReplyToInvalid extends BadRequest {
  override id = 'REPLY_TO_INVALID';
  override message = 'The specified `reply_to` field is invalid.';
}
export class ReplyToMonoforumPeerInvalid extends BadRequest {
  override id = 'REPLY_TO_MONOFORUM_PEER_INVALID';
  override message = 'The specified inputReplyToMonoForum.monoforum_peer_id is invalid.';
}
export class ReplyToUserInvalid extends BadRequest {
  override id = 'REPLY_TO_USER_INVALID';
  override message = 'The replied-to user is invalid.';
}
export class RequestMsgExpired extends BadRequest {
  override id = 'REQUEST_MSG_EXPIRED';
  override message = 'The request specified in request_msg_id has already expired.';
}
export class RequestTokenInvalid extends BadRequest {
  override id = 'REQUEST_TOKEN_INVALID';
  override message =
    'The master DC did not accept the `request_token` from the CDN DC. Continue downloading the file from the master DC using upload.getFile.';
}
export class ResellStarsTooFew extends BadRequest {
  override id = 'RESELL_STARS_TOO_FEW';
  override message = 'The offered price is too low.';
}
export class ResellStarsTooMuch extends BadRequest {
  override id = 'RESELL_STARS_TOO_MUCH';
  override message = 'The offered price is too high.';
}
export class ResetRequestMissing extends BadRequest {
  override id = 'RESET_REQUEST_MISSING';
  override message = 'No password reset is in progress.';
}
export class ResultsTooMuch extends BadRequest {
  override id = 'RESULTS_TOO_MUCH';
  override message = 'Too many results were provided.';
}
export class ResultIdDuplicate extends BadRequest {
  override id = 'RESULT_ID_DUPLICATE';
  override message = 'You provided a duplicate result ID.';
}
export class ResultIdEmpty extends BadRequest {
  override id = 'RESULT_ID_EMPTY';
  override message = 'Result ID empty.';
}
export class ResultIdInvalid extends BadRequest {
  override id = 'RESULT_ID_INVALID';
  override message = 'One of the specified result IDs is invalid.';
}
export class ResultTypeInvalid extends BadRequest {
  override id = 'RESULT_TYPE_INVALID';
  override message = 'Result type invalid.';
}
export class RevoteNotAllowed extends BadRequest {
  override id = 'REVOTE_NOT_ALLOWED';
  override message = 'You cannot change your vote.';
}
export class RightsNotModified extends BadRequest {
  override id = 'RIGHTS_NOT_MODIFIED';
  override message = 'The new admin rights are equal to the old rights, no change was made.';
}
export class RingtoneInvalid extends BadRequest {
  override id = 'RINGTONE_INVALID';
  override message = 'The specified ringtone is invalid.';
}
export class RingtoneMimeInvalid extends BadRequest {
  override id = 'RINGTONE_MIME_INVALID';
  override message = 'The MIME type for the ringtone is invalid.';
}
export class RsaDecryptFailed extends BadRequest {
  override id = 'RSA_DECRYPT_FAILED';
  override message = 'Internal RSA decryption failed.';
}
export class SavedIdEmpty extends BadRequest {
  override id = 'SAVED_ID_EMPTY';
  override message = 'The passed inputSavedStarGiftChat.saved_id is empty.';
}
export class SavedPeerInvalid extends BadRequest {
  override id = 'SAVED_PEER_INVALID';
  override message = '';
}
export class ScheduleBotNotAllowed extends BadRequest {
  override id = 'SCHEDULE_BOT_NOT_ALLOWED';
  override message = 'Bots cannot schedule messages.';
}
export class ScheduleDateInvalid extends BadRequest {
  override id = 'SCHEDULE_DATE_INVALID';
  override message = 'Invalid schedule date provided.';
}
export class ScheduleDateTooLate extends BadRequest {
  override id = 'SCHEDULE_DATE_TOO_LATE';
  override message = "You can't schedule a message this far in the future.";
}
export class ScheduleStatusPrivate extends BadRequest {
  override id = 'SCHEDULE_STATUS_PRIVATE';
  override message =
    "Can't schedule until user is online, if the user's last seen timestamp is hidden by their privacy settings.";
}
export class ScheduleTooMuch extends BadRequest {
  override id = 'SCHEDULE_TOO_MUCH';
  override message = 'There are too many scheduled messages.';
}
export class ScoreInvalid extends BadRequest {
  override id = 'SCORE_INVALID';
  override message = 'The specified game score is invalid.';
}
export class SearchQueryEmpty extends BadRequest {
  override id = 'SEARCH_QUERY_EMPTY';
  override message = 'The search query is empty.';
}
export class SearchWithLinkNotSupported extends BadRequest {
  override id = 'SEARCH_WITH_LINK_NOT_SUPPORTED';
  override message = 'You cannot provide a search query and an invite link at the same time.';
}
export class SecondsInvalid extends BadRequest {
  override id = 'SECONDS_INVALID';
  override message = 'Invalid duration provided.';
}
export class SecureSecretRequired extends BadRequest {
  override id = 'SECURE_SECRET_REQUIRED';
  override message = 'A secure secret is required.';
}
export class SelfDeleteRestricted extends BadRequest {
  override id = 'SELF_DELETE_RESTRICTED';
  override message =
    "Business bots can't delete messages just for the user, `revoke` **must** be set.";
}
export class SendAsPeerInvalid extends BadRequest {
  override id = 'SEND_AS_PEER_INVALID';
  override message = "You can't send messages as the specified peer.";
}
export class SendMessageGameInvalid extends BadRequest {
  override id = 'SEND_MESSAGE_GAME_INVALID';
  override message =
    'An inputBotInlineMessageGame can only be contained in an inputBotInlineResultGame, not in an inputBotInlineResult/inputBotInlineResultPhoto/etc.';
}
export class SendMessageMediaInvalid extends BadRequest {
  override id = 'SEND_MESSAGE_MEDIA_INVALID';
  override message = 'Invalid media provided.';
}
export class SendMessageTypeInvalid extends BadRequest {
  override id = 'SEND_MESSAGE_TYPE_INVALID';
  override message = 'The message type is invalid.';
}
export class SessionTooFresh extends BadRequest {
  override id = 'SESSION_TOO_FRESH_X';
  override message =
    'This session was created less than 24 hours ago, try again in {value} seconds.';
}
export class SettingsInvalid extends BadRequest {
  override id = 'SETTINGS_INVALID';
  override message = 'Invalid settings were provided.';
}
export class Sha256HashInvalid extends BadRequest {
  override id = 'SHA256_HASH_INVALID';
  override message = 'The provided SHA256 hash is invalid.';
}
export class ShortcutInvalid extends BadRequest {
  override id = 'SHORTCUT_INVALID';
  override message = 'The specified shortcut is invalid.';
}
export class ShortnameOccupyFailed extends BadRequest {
  override id = 'SHORTNAME_OCCUPY_FAILED';
  override message =
    'An error occurred when trying to register the short-name used for the sticker pack. Try a different name';
}
export class ShortNameInvalid extends BadRequest {
  override id = 'SHORT_NAME_INVALID';
  override message = 'The specified short name is invalid.';
}
export class ShortNameOccupied extends BadRequest {
  override id = 'SHORT_NAME_OCCUPIED';
  override message = 'The specified short name is already in use.';
}
export class SlotsEmpty extends BadRequest {
  override id = 'SLOTS_EMPTY';
  override message = 'The specified slot list is empty.';
}
export class SlowmodeMultiMsgsDisabled extends BadRequest {
  override id = 'SLOWMODE_MULTI_MSGS_DISABLED';
  override message = 'Slowmode is enabled, you cannot forward multiple messages to this group.';
}
export class SlugInvalid extends BadRequest {
  override id = 'SLUG_INVALID';
  override message = 'The specified invoice slug is invalid.';
}
export class SmsjobIdInvalid extends BadRequest {
  override id = 'SMSJOB_ID_INVALID';
  override message = 'The specified job ID is invalid.';
}
export class SmsCodeCreateFailed extends BadRequest {
  override id = 'SMS_CODE_CREATE_FAILED';
  override message = 'An error occurred while creating the SMS code.';
}
export class SrpAInvalid extends BadRequest {
  override id = 'SRP_A_INVALID';
  override message = 'The specified inputCheckPasswordSRP.A value is invalid.';
}
export class SrpIdInvalid extends BadRequest {
  override id = 'SRP_ID_INVALID';
  override message = 'Invalid SRP ID provided.';
}
export class SrpPasswordChanged extends BadRequest {
  override id = 'SRP_PASSWORD_CHANGED';
  override message = 'Password has changed.';
}
export class StargiftAlreadyConverted extends BadRequest {
  override id = 'STARGIFT_ALREADY_CONVERTED';
  override message = 'The specified star gift was already converted to Stars.';
}
export class StargiftAlreadyRefunded extends BadRequest {
  override id = 'STARGIFT_ALREADY_REFUNDED';
  override message = 'The specified star gift was already refunded.';
}
export class StargiftAlreadyUpgraded extends BadRequest {
  override id = 'STARGIFT_ALREADY_UPGRADED';
  override message = 'The specified gift was already upgraded to a collectible gift.';
}
export class StargiftAttributeInvalid extends BadRequest {
  override id = 'STARGIFT_ATTRIBUTE_INVALID';
  override message = 'One of the specified star gift attributes is invalid.';
}
export class StargiftInvalid extends BadRequest {
  override id = 'STARGIFT_INVALID';
  override message = 'The passed gift is invalid.';
}
export class StargiftMessageInvalid extends BadRequest {
  override id = 'STARGIFT_MESSAGE_INVALID';
  override message = 'The specified inputInvoiceStarGift.message is invalid.';
}
export class StargiftNotFound extends BadRequest {
  override id = 'STARGIFT_NOT_FOUND';
  override message = 'The specified gift was not found.';
}
export class StargiftNotOwner extends BadRequest {
  override id = 'STARGIFT_NOT_OWNER';
  override message = "You're not the owner of the gift you trying to transfer.";
}
export class StargiftNotUnique extends BadRequest {
  override id = 'STARGIFT_NOT_UNIQUE';
  override message = "You can't transfer a non-collectible gift.";
}
export class StargiftObjectInvalid extends BadRequest {
  override id = 'STARGIFT_OBJECT_INVALID';
  override message = 'The specified star gift object is invalid.';
}
export class StargiftOfferInvalid extends BadRequest {
  override id = 'STARGIFT_OFFER_INVALID';
  override message = 'The specified offer amount is invalid.';
}
export class StargiftOfferNotAllowed extends BadRequest {
  override id = 'STARGIFT_OFFER_NOT_ALLOWED';
  override message = "You can't send a purchase offer for this gift.";
}
export class StargiftOwnerInvalid extends BadRequest {
  override id = 'STARGIFT_OWNER_INVALID';
  override message = 'You cannot transfer or sell a gift owned by another user.';
}
export class StargiftPeerInvalid extends BadRequest {
  override id = 'STARGIFT_PEER_INVALID';
  override message = 'The specified inputSavedStarGiftChat.peer is invalid.';
}
export class StargiftResellCurrencyNotAllowed extends BadRequest {
  override id = 'STARGIFT_RESELL_CURRENCY_NOT_ALLOWED';
  override message =
    "You can't buy the gift using the specified currency (i.e. trying to pay in Stars for TON gifts).";
}
export class StargiftResellTooEarly extends BadRequest {
  override id = 'STARGIFT_RESELL_TOO_EARLY_X';
  override message = 'You will be able to resell this gift in {value} seconds.';
}
export class StargiftSlugInvalid extends BadRequest {
  override id = 'STARGIFT_SLUG_INVALID';
  override message = 'The specified gift slug is invalid.';
}
export class StargiftTransferTooEarly extends BadRequest {
  override id = 'STARGIFT_TRANSFER_TOO_EARLY_X';
  override message = 'You cannot transfer this gift yet, wait {value} seconds.';
}
export class StargiftUpgradeUnavailable extends BadRequest {
  override id = 'STARGIFT_UPGRADE_UNAVAILABLE';
  override message =
    'A received gift can only be upgraded to a collectible gift if the [messageActionStarGift](https://core.telegram.org/constructor/messageActionStarGift)/[savedStarGift](https://core.telegram.org/constructor/savedStarGift).`can_upgrade` flag is set.';
}
export class StargiftUsageLimited extends BadRequest {
  override id = 'STARGIFT_USAGE_LIMITED';
  override message = 'The gift is sold out.';
}
export class StargiftUserUsageLimited extends BadRequest {
  override id = 'STARGIFT_USER_USAGE_LIMITED';
  override message =
    "You've reached the starGift.limited_per_user limit, you can't buy any more gifts of this type.";
}
export class StarrefAwaitingEnd extends BadRequest {
  override id = 'STARREF_AWAITING_END';
  override message =
    'The previous referral program was terminated less than 24 hours ago: further changes can be made after the date specified in userFull.starref_program.end_date.';
}
export class StarrefExpired extends BadRequest {
  override id = 'STARREF_EXPIRED';
  override message = 'The specified referral link is invalid.';
}
export class StarrefHashRevoked extends BadRequest {
  override id = 'STARREF_HASH_REVOKED';
  override message = 'The specified affiliate link was already revoked.';
}
export class StarrefPermilleInvalid extends BadRequest {
  override id = 'STARREF_PERMILLE_INVALID';
  override message =
    'The specified commission_permille is invalid: the minimum and maximum values for this parameter are contained in the [starref_min_commission_permille](https://core.telegram.org/api/config#starref-min-commission-permille) and [starref_max_commission_permille](https://core.telegram.org/api/config#starref-max-commission-permille) client configuration parameters.';
}
export class StarrefPermilleTooLow extends BadRequest {
  override id = 'STARREF_PERMILLE_TOO_LOW';
  override message =
    'The specified commission_permille is too low: the minimum and maximum values for this parameter are contained in the [starref_min_commission_permille](https://core.telegram.org/api/config#starref-min-commission-permille) and [starref_max_commission_permille](https://core.telegram.org/api/config#starref-max-commission-permille) client configuration parameters.';
}
export class StarsAmountInvalid extends BadRequest {
  override id = 'STARS_AMOUNT_INVALID';
  override message = 'The specified amount in stars is invalid.';
}
export class StarsInvoiceInvalid extends BadRequest {
  override id = 'STARS_INVOICE_INVALID';
  override message = 'The specified Telegram Star invoice is invalid.';
}
export class StarsPaymentRequired extends BadRequest {
  override id = 'STARS_PAYMENT_REQUIRED';
  override message =
    'To import this chat invite link, you must first [pay for the associated Telegram Star subscription &raquo;](https://core.telegram.org/api/subscriptions#channel-subscriptions).';
}
export class StartParamEmpty extends BadRequest {
  override id = 'START_PARAM_EMPTY';
  override message = 'The start parameter is empty.';
}
export class StartParamInvalid extends BadRequest {
  override id = 'START_PARAM_INVALID';
  override message = 'Start parameter invalid.';
}
export class StartParamTooLong extends BadRequest {
  override id = 'START_PARAM_TOO_LONG';
  override message = 'Start parameter is too long.';
}
export class StickerpackStickersTooMuch extends BadRequest {
  override id = 'STICKERPACK_STICKERS_TOO_MUCH';
  override message = "There are too many stickers in this stickerpack, you can't add any more.";
}
export class StickersetInvalid extends BadRequest {
  override id = 'STICKERSET_INVALID';
  override message = 'The provided sticker set is invalid.';
}
export class StickersetNotModified extends BadRequest {
  override id = 'STICKERSET_NOT_MODIFIED';
  override message = 'The passed stickerset information is equal to the current information.';
}
export class StickersEmpty extends BadRequest {
  override id = 'STICKERS_EMPTY';
  override message = 'No sticker provided.';
}
export class StickersTooMuch extends BadRequest {
  override id = 'STICKERS_TOO_MUCH';
  override message = "There are too many stickers in this stickerpack, you can't add any more.";
}
export class StickerDocumentInvalid extends BadRequest {
  override id = 'STICKER_DOCUMENT_INVALID';
  override message = 'The specified sticker document is invalid.';
}
export class StickerEmojiInvalid extends BadRequest {
  override id = 'STICKER_EMOJI_INVALID';
  override message = 'Sticker emoji invalid.';
}
export class StickerFileInvalid extends BadRequest {
  override id = 'STICKER_FILE_INVALID';
  override message = 'Sticker file invalid.';
}
export class StickerGifDimensions extends BadRequest {
  override id = 'STICKER_GIF_DIMENSIONS';
  override message = 'The specified video sticker has invalid dimensions.';
}
export class StickerIdInvalid extends BadRequest {
  override id = 'STICKER_ID_INVALID';
  override message = 'The provided sticker ID is invalid.';
}
export class StickerInvalid extends BadRequest {
  override id = 'STICKER_INVALID';
  override message = 'The provided sticker is invalid.';
}
export class StickerMimeInvalid extends BadRequest {
  override id = 'STICKER_MIME_INVALID';
  override message = 'The specified sticker MIME type is invalid.';
}
export class StickerPngDimensions extends BadRequest {
  override id = 'STICKER_PNG_DIMENSIONS';
  override message = 'Sticker png dimensions invalid.';
}
export class StickerPngNopng extends BadRequest {
  override id = 'STICKER_PNG_NOPNG';
  override message = 'One of the specified stickers is not a valid PNG file.';
}
export class StickerTgsNodoc extends BadRequest {
  override id = 'STICKER_TGS_NODOC';
  override message = 'You must send the animated sticker as a document.';
}
export class StickerTgsNotgs extends BadRequest {
  override id = 'STICKER_TGS_NOTGS';
  override message = 'Invalid TGS sticker provided.';
}
export class StickerThumbPngNopng extends BadRequest {
  override id = 'STICKER_THUMB_PNG_NOPNG';
  override message = 'Incorrect stickerset thumb file provided, PNG / WEBP expected.';
}
export class StickerThumbTgsNotgs extends BadRequest {
  override id = 'STICKER_THUMB_TGS_NOTGS';
  override message = 'Incorrect stickerset TGS thumb file provided.';
}
export class StickerVideoBig extends BadRequest {
  override id = 'STICKER_VIDEO_BIG';
  override message = 'The specified video sticker is too big.';
}
export class StickerVideoNodoc extends BadRequest {
  override id = 'STICKER_VIDEO_NODOC';
  override message = 'You must send the video sticker as a document.';
}
export class StickerVideoNowebm extends BadRequest {
  override id = 'STICKER_VIDEO_NOWEBM';
  override message = 'The specified video sticker is not in webm format.';
}
export class StoriesNeverCreated extends BadRequest {
  override id = 'STORIES_NEVER_CREATED';
  override message = "This peer hasn't ever posted any stories.";
}
export class StoriesTooMuch extends BadRequest {
  override id = 'STORIES_TOO_MUCH';
  override message =
    'You have hit the maximum active stories limit as specified by the [`story_expiring_limit_*` client configuration parameters](https://core.telegram.org/api/config#story-expiring-limit-default): you should buy a [Premium](https://core.telegram.org/api/premium) subscription, delete an active story, or wait for the oldest story to expire.';
}
export class StoryIdEmpty extends BadRequest {
  override id = 'STORY_ID_EMPTY';
  override message = 'You specified no story IDs.';
}
export class StoryIdInvalid extends BadRequest {
  override id = 'STORY_ID_INVALID';
  override message = 'The specified story ID is invalid.';
}
export class StoryLiveAlready extends BadRequest {
  override id = 'STORY_LIVE_ALREADY_X';
  override message = 'This peer already has an active live story, and its ID is equal to {value}.';
}
export class StoryNotModified extends BadRequest {
  override id = 'STORY_NOT_MODIFIED';
  override message =
    "The new story information you passed is equal to the previous story information, thus it wasn't modified.";
}
export class StoryPeriodInvalid extends BadRequest {
  override id = 'STORY_PERIOD_INVALID';
  override message = 'The specified story period is invalid for this account.';
}
export class StorySendFloodMonthly extends BadRequest {
  override id = 'STORY_SEND_FLOOD_MONTHLY_X';
  override message =
    "You've hit the monthly story limit as specified by the [`stories_sent_monthly_limit_*` client configuration parameters](https://core.telegram.org/api/config#stories-sent-monthly-limit-default): wait {value} seconds before posting a new story.";
}
export class StorySendFloodWeekly extends BadRequest {
  override id = 'STORY_SEND_FLOOD_WEEKLY_X';
  override message =
    "You've hit the weekly story limit as specified by the [`stories_sent_weekly_limit_*` client configuration parameters](https://core.telegram.org/api/config#stories-sent-weekly-limit-default): wait for {value} seconds before posting a new story.";
}
export class SubscriptionExportMissing extends BadRequest {
  override id = 'SUBSCRIPTION_EXPORT_MISSING';
  override message =
    'You cannot send a [bot subscription invoice](https://core.telegram.org/api/subscriptions#bot-subscriptions) directly, you may only create invoice links using [payments.exportInvoice](https://core.telegram.org/method/payments.exportInvoice).';
}
export class SubscriptionIdInvalid extends BadRequest {
  override id = 'SUBSCRIPTION_ID_INVALID';
  override message = 'The specified subscription_id is invalid.';
}
export class SubscriptionPeriodInvalid extends BadRequest {
  override id = 'SUBSCRIPTION_PERIOD_INVALID';
  override message = 'The specified subscription_pricing.period is invalid.';
}
export class SuggestedPostAmountInvalid extends BadRequest {
  override id = 'SUGGESTED_POST_AMOUNT_INVALID';
  override message = 'The specified price for the suggested post is invalid.';
}
export class SuggestedPostPeerInvalid extends BadRequest {
  override id = 'SUGGESTED_POST_PEER_INVALID';
  override message =
    'You cannot send suggested posts to non-[monoforum](https://core.telegram.org/api/monoforum) peers.';
}
export class SwitchPmTextEmpty extends BadRequest {
  override id = 'SWITCH_PM_TEXT_EMPTY';
  override message = 'The switch_pm.text field was empty.';
}
export class SwitchWebviewUrlInvalid extends BadRequest {
  override id = 'SWITCH_WEBVIEW_URL_INVALID';
  override message = 'The URL specified in switch_webview.url is invalid!';
}
export class TakeoutInvalid extends BadRequest {
  override id = 'TAKEOUT_INVALID';
  override message = 'The specified takeout ID is invalid.';
}
export class TakeoutRequired extends BadRequest {
  override id = 'TAKEOUT_REQUIRED';
  override message =
    'A [takeout](https://core.telegram.org/api/takeout) session needs to be initialized first, [see here &raquo; for more info](https://core.telegram.org/api/takeout).';
}
export class TaskAlreadyExists extends BadRequest {
  override id = 'TASK_ALREADY_EXISTS';
  override message = 'An email reset was already requested.';
}
export class TempAuthKeyAlreadyBound extends BadRequest {
  override id = 'TEMP_AUTH_KEY_ALREADY_BOUND';
  override message = 'The passed temporary key is already bound to another **perm_auth_key_id**.';
}
export class TempAuthKeyEmpty extends BadRequest {
  override id = 'TEMP_AUTH_KEY_EMPTY';
  override message = 'No temporary auth key provided.';
}
export class TermsUrlInvalid extends BadRequest {
  override id = 'TERMS_URL_INVALID';
  override message =
    'The specified [invoice](https://core.telegram.org/constructor/invoice).`terms_url` is invalid.';
}
export class TextdraftPeerInvalid extends BadRequest {
  override id = 'TEXTDRAFT_PEER_INVALID';
  override message = 'sendMessageTextDraftAction can only be used in private 1-on-1 chats.';
}
export class ThemeFileInvalid extends BadRequest {
  override id = 'THEME_FILE_INVALID';
  override message = 'Invalid theme file provided.';
}
export class ThemeFormatInvalid extends BadRequest {
  override id = 'THEME_FORMAT_INVALID';
  override message = 'Invalid theme format provided.';
}
export class ThemeInvalid extends BadRequest {
  override id = 'THEME_INVALID';
  override message = 'Invalid theme provided.';
}
export class ThemeMimeInvalid extends BadRequest {
  override id = 'THEME_MIME_INVALID';
  override message = "The theme's MIME type is invalid.";
}
export class ThemeParamsInvalid extends BadRequest {
  override id = 'THEME_PARAMS_INVALID';
  override message = 'The specified `theme_params` field is invalid.';
}
export class ThemeSlugInvalid extends BadRequest {
  override id = 'THEME_SLUG_INVALID';
  override message = 'The specified theme slug is invalid.';
}
export class ThemeTitleInvalid extends BadRequest {
  override id = 'THEME_TITLE_INVALID';
  override message = 'The specified theme title is invalid.';
}
export class TimezoneInvalid extends BadRequest {
  override id = 'TIMEZONE_INVALID';
  override message = 'The specified timezone does not exist.';
}
export class TitleInvalid extends BadRequest {
  override id = 'TITLE_INVALID';
  override message = 'The specified stickerpack title is invalid.';
}
export class TmpPasswordDisabled extends BadRequest {
  override id = 'TMP_PASSWORD_DISABLED';
  override message = 'The temporary password is disabled.';
}
export class TmpPasswordInvalid extends BadRequest {
  override id = 'TMP_PASSWORD_INVALID';
  override message = 'The passed tmp_password is invalid.';
}
export class TodoItemsEmpty extends BadRequest {
  override id = 'TODO_ITEMS_EMPTY';
  override message =
    'A checklist was specified, but no [checklist items](https://core.telegram.org/api/todo) were passed.';
}
export class TodoItemsTooMuch extends BadRequest {
  override id = 'TODO_ITEMS_TOO_MUCH';
  override message = 'You specified too many todo list items.';
}
export class TodoItemDuplicate extends BadRequest {
  override id = 'TODO_ITEM_DUPLICATE';
  override message = 'Duplicate [checklist items](https://core.telegram.org/api/todo) detected.';
}
export class TodoNotModified extends BadRequest {
  override id = 'TODO_NOT_MODIFIED';
  override message = 'No todo items were specified, so no changes were made to the todo list.';
}
export class TokenEmpty extends BadRequest {
  override id = 'TOKEN_EMPTY';
  override message = 'The specified token is empty.';
}
export class TokenInvalid extends BadRequest {
  override id = 'TOKEN_INVALID';
  override message = 'The provided token is invalid.';
}
export class TokenTypeInvalid extends BadRequest {
  override id = 'TOKEN_TYPE_INVALID';
  override message = 'The specified token type is invalid.';
}
export class TopicsEmpty extends BadRequest {
  override id = 'TOPICS_EMPTY';
  override message = 'You specified no topic IDs.';
}
export class TopicClosed extends BadRequest {
  override id = 'TOPIC_CLOSED';
  override message = "This topic was closed, you can't send messages to it anymore.";
}
export class TopicCloseSeparately extends BadRequest {
  override id = 'TOPIC_CLOSE_SEPARATELY';
  override message = 'The `close` flag cannot be provided together with any of the other flags.';
}
export class TopicDeleted extends BadRequest {
  override id = 'TOPIC_DELETED';
  override message = 'The specified topic was deleted.';
}
export class TopicHideSeparately extends BadRequest {
  override id = 'TOPIC_HIDE_SEPARATELY';
  override message = 'The `hide` flag cannot be provided together with any of the other flags.';
}
export class TopicIdInvalid extends BadRequest {
  override id = 'TOPIC_ID_INVALID';
  override message = 'The specified topic ID is invalid.';
}
export class TopicNotModified extends BadRequest {
  override id = 'TOPIC_NOT_MODIFIED';
  override message =
    'The updated topic info is equal to the current topic info, nothing was changed.';
}
export class TopicTitleEmpty extends BadRequest {
  override id = 'TOPIC_TITLE_EMPTY';
  override message = 'The specified topic title is empty.';
}
export class ToIdInvalid extends BadRequest {
  override id = 'TO_ID_INVALID';
  override message =
    'The specified `to_id` of the passed inputInvoiceStarGiftResale or inputInvoiceStarGiftTransfer is invalid.';
}
export class ToLangInvalid extends BadRequest {
  override id = 'TO_LANG_INVALID';
  override message = 'The specified destination language is invalid.';
}
export class TransactionIdInvalid extends BadRequest {
  override id = 'TRANSACTION_ID_INVALID';
  override message = 'The specified transaction ID is invalid.';
}
export class TranscriptionFailed extends BadRequest {
  override id = 'TRANSCRIPTION_FAILED';
  override message = 'Audio transcription failed.';
}
export class TranslateReqQuotaExceeded extends BadRequest {
  override id = 'TRANSLATE_REQ_QUOTA_EXCEEDED';
  override message =
    'Translation is currently unavailable due to a temporary server-side lack of resources.';
}
export class TtlDaysInvalid extends BadRequest {
  override id = 'TTL_DAYS_INVALID';
  override message = 'The provided TTL is invalid.';
}
export class TtlMediaInvalid extends BadRequest {
  override id = 'TTL_MEDIA_INVALID';
  override message = 'Invalid media Time To Live was provided.';
}
export class TtlPeriodInvalid extends BadRequest {
  override id = 'TTL_PERIOD_INVALID';
  override message = 'The specified TTL period is invalid.';
}
export class TypesEmpty extends BadRequest {
  override id = 'TYPES_EMPTY';
  override message = 'No top peer type was provided.';
}
export class TypeConstructorInvalid extends BadRequest {
  override id = 'TYPE_CONSTRUCTOR_INVALID';
  override message = 'The type constructor is invalid';
}
export class UNSUPPORTED extends BadRequest {
  override id = 'UNSUPPORTED';
  override message =
    '`require_payment` cannot be *set* by users, only by monoforums: users must instead use the [inputPrivacyKeyNoPaidMessages](https://core.telegram.org/constructor/inputPrivacyKeyNoPaidMessages) privacy setting to remove a previously added exemption.';
}
export class UntilDateInvalid extends BadRequest {
  override id = 'UNTIL_DATE_INVALID';
  override message = 'Invalid until date provided.';
}
export class UrlExpired extends BadRequest {
  override id = 'URL_EXPIRED';
  override message = 'The specified OAuth request has expired.';
}
export class UrlInvalid extends BadRequest {
  override id = 'URL_INVALID';
  override message = 'Invalid URL provided.';
}
export class UsageLimitInvalid extends BadRequest {
  override id = 'USAGE_LIMIT_INVALID';
  override message = 'The specified usage limit is invalid.';
}
export class UsernamesActiveTooMuch extends BadRequest {
  override id = 'USERNAMES_ACTIVE_TOO_MUCH';
  override message = 'The maximum number of active usernames was reached.';
}
export class UsernameInvalid extends BadRequest {
  override id = 'USERNAME_INVALID';
  override message = 'The provided username is not valid.';
}
export class UsernameNotModified extends BadRequest {
  override id = 'USERNAME_NOT_MODIFIED';
  override message = 'The username was not modified.';
}
export class UsernameNotOccupied extends BadRequest {
  override id = 'USERNAME_NOT_OCCUPIED';
  override message = 'The provided username is not occupied.';
}
export class UsernameOccupied extends BadRequest {
  override id = 'USERNAME_OCCUPIED';
  override message = 'The provided username is already occupied.';
}
export class UsernamePurchaseAvailable extends BadRequest {
  override id = 'USERNAME_PURCHASE_AVAILABLE';
  override message = 'The specified username can be purchased on https://fragment.com.';
}
export class UsernameSuffixMissing extends BadRequest {
  override id = 'USERNAME_SUFFIX_MISSING';
  override message = 'The required `bot` suffix is missing from the passed username.';
}
export class UserpicUploadRequired extends BadRequest {
  override id = 'USERPIC_UPLOAD_REQUIRED';
  override message = 'You must have a profile picture to publish your geolocation.';
}
export class UsersTooFew extends BadRequest {
  override id = 'USERS_TOO_FEW';
  override message = 'Not enough users (to create a chat, for example).';
}
export class UsersTooMuch extends BadRequest {
  override id = 'USERS_TOO_MUCH';
  override message =
    'The maximum number of users has been exceeded (to create a chat, for example).';
}
export class UserAdminInvalid extends BadRequest {
  override id = 'USER_ADMIN_INVALID';
  override message = "You're not an admin.";
}
export class UserAlreadyInvited extends BadRequest {
  override id = 'USER_ALREADY_INVITED';
  override message = 'You have already invited this user.';
}
export class UserAlreadyParticipant extends BadRequest {
  override id = 'USER_ALREADY_PARTICIPANT';
  override message = 'The user is already in the group.';
}
export class UserBannedInChannel extends BadRequest {
  override id = 'USER_BANNED_IN_CHANNEL';
  override message = "You're banned from sending messages in supergroups/channels.";
}
export class UserBlocked extends BadRequest {
  override id = 'USER_BLOCKED';
  override message = 'User blocked.';
}
export class UserBot extends BadRequest {
  override id = 'USER_BOT';
  override message = 'Bots can only be admins in channels.';
}
export class UserBotInvalid extends BadRequest {
  override id = 'USER_BOT_INVALID';
  override message =
    'User accounts must provide the `bot` method parameter when calling this method. If there is no such method parameter, this method can only be invoked by bot accounts.';
}
export class UserBotRequired extends BadRequest {
  override id = 'USER_BOT_REQUIRED';
  override message = 'This method can only be called by a bot.';
}
export class UserBotToBotDisabled extends BadRequest {
  override id = 'USER_BOT_TO_BOT_DISABLED';
  override message =
    "Bot-to-bot messaging is disabled because one of the two bots hasn't enabled the Bot to Bot setting in @BotFather.";
}
export class UserChannelsTooMuch extends BadRequest {
  override id = 'USER_CHANNELS_TOO_MUCH';
  override message =
    'One of the users you tried to add is already in too many channels/supergroups.';
}
export class UserCreator extends BadRequest {
  override id = 'USER_CREATOR';
  override message =
    "For channels.editAdmin: you've tried to edit the admin rights of the owner, but you're not the owner; for channels.leaveChannel: you can't leave this channel, because you're its creator.";
}
export class UserGiftUnavailable extends BadRequest {
  override id = 'USER_GIFT_UNAVAILABLE';
  override message =
    'Gifts are not available in the current region ([stars_gifts_enabled](https://core.telegram.org/api/config#stars-gifts-enabled) is equal to false).';
}
export class UserIdInvalid extends BadRequest {
  override id = 'USER_ID_INVALID';
  override message = 'The provided user ID is invalid.';
}
export class UserInvalid extends BadRequest {
  override id = 'USER_INVALID';
  override message = 'Invalid user provided.';
}
export class UserIsBlocked extends BadRequest {
  override id = 'USER_IS_BLOCKED';
  override message = 'You were blocked by this user.';
}
export class UserIsBot extends BadRequest {
  override id = 'USER_IS_BOT';
  override message = "Bots can't send messages to other bots.";
}
export class UserKicked extends BadRequest {
  override id = 'USER_KICKED';
  override message = 'This user was kicked from this supergroup/channel.';
}
export class UserNotMutualContact extends BadRequest {
  override id = 'USER_NOT_MUTUAL_CONTACT';
  override message = 'The provided user is not a mutual contact.';
}
export class UserNotParticipant extends BadRequest {
  override id = 'USER_NOT_PARTICIPANT';
  override message = "You're not a member of this supergroup/channel.";
}
export class UserPublicMissing extends BadRequest {
  override id = 'USER_PUBLIC_MISSING';
  override message = 'Cannot generate a link to stories posted by a peer without a username.';
}
export class UserVolumeInvalid extends BadRequest {
  override id = 'USER_VOLUME_INVALID';
  override message = 'The specified user volume is invalid.';
}
export class VenueIdInvalid extends BadRequest {
  override id = 'VENUE_ID_INVALID';
  override message = 'The specified venue ID is invalid.';
}
export class VideoContentTypeInvalid extends BadRequest {
  override id = 'VIDEO_CONTENT_TYPE_INVALID';
  override message = "The video's content type is invalid.";
}
export class VideoDurationInvalid extends BadRequest {
  override id = 'VIDEO_DURATION_INVALID';
  override message = 'The duration of the specified video is invalid.';
}
export class VideoFileInvalid extends BadRequest {
  override id = 'VIDEO_FILE_INVALID';
  override message = 'The specified video file is invalid.';
}
export class VideoPauseForbidden extends BadRequest {
  override id = 'VIDEO_PAUSE_FORBIDDEN';
  override message = 'You cannot pause the video stream.';
}
export class VideoStopForbidden extends BadRequest {
  override id = 'VIDEO_STOP_FORBIDDEN';
  override message = 'You cannot stop the video stream.';
}
export class VideoTitleEmpty extends BadRequest {
  override id = 'VIDEO_TITLE_EMPTY';
  override message = 'The specified video title is empty.';
}
export class VoiceMessagesForbidden extends BadRequest {
  override id = 'VOICE_MESSAGES_FORBIDDEN';
  override message = "This user's privacy settings forbid you from sending voice messages.";
}
export class VolumeLocNotFound extends BadRequest {
  override id = 'VOLUME_LOC_NOT_FOUND';
  override message = "The volume location can't be found";
}
export class WallpaperFileInvalid extends BadRequest {
  override id = 'WALLPAPER_FILE_INVALID';
  override message = 'The specified wallpaper file is invalid.';
}
export class WallpaperInvalid extends BadRequest {
  override id = 'WALLPAPER_INVALID';
  override message = 'The specified wallpaper is invalid.';
}
export class WallpaperMimeInvalid extends BadRequest {
  override id = 'WALLPAPER_MIME_INVALID';
  override message = 'The specified wallpaper MIME type is invalid.';
}
export class WallpaperNotFound extends BadRequest {
  override id = 'WALLPAPER_NOT_FOUND';
  override message = 'The specified wallpaper could not be found.';
}
export class WcConvertUrlInvalid extends BadRequest {
  override id = 'WC_CONVERT_URL_INVALID';
  override message = 'WC convert URL invalid.';
}
export class WebappReqIdInvalid extends BadRequest {
  override id = 'WEBAPP_REQ_ID_INVALID';
  override message = 'The specified webapp_req_id is invalid.';
}
export class WebauthTokenExpired extends BadRequest {
  override id = 'WEBAUTH_TOKEN_EXPIRED';
  override message = 'The specified auth token has expired.';
}
export class WebdocumentInvalid extends BadRequest {
  override id = 'WEBDOCUMENT_INVALID';
  override message = 'Invalid webdocument URL provided.';
}
export class WebdocumentMimeInvalid extends BadRequest {
  override id = 'WEBDOCUMENT_MIME_INVALID';
  override message = 'Invalid webdocument mime type provided.';
}
export class WebdocumentSizeTooBig extends BadRequest {
  override id = 'WEBDOCUMENT_SIZE_TOO_BIG';
  override message = 'Webdocument is too big!';
}
export class WebdocumentUrlEmpty extends BadRequest {
  override id = 'WEBDOCUMENT_URL_EMPTY';
  override message = 'The passed web document URL is empty.';
}
export class WebdocumentUrlInvalid extends BadRequest {
  override id = 'WEBDOCUMENT_URL_INVALID';
  override message = 'The specified webdocument URL is invalid.';
}
export class WebpageCurlFailed extends BadRequest {
  override id = 'WEBPAGE_CURL_FAILED';
  override message = 'Failure while fetching the webpage with cURL.';
}
export class WebpageMediaEmpty extends BadRequest {
  override id = 'WEBPAGE_MEDIA_EMPTY';
  override message = 'Webpage media empty.';
}
export class WebpageNotFound extends BadRequest {
  override id = 'WEBPAGE_NOT_FOUND';
  override message = 'A preview for the specified webpage `url` could not be generated.';
}
export class WebpageUrlInvalid extends BadRequest {
  override id = 'WEBPAGE_URL_INVALID';
  override message = 'The specified webpage `url` is invalid.';
}
export class WebpushAuthInvalid extends BadRequest {
  override id = 'WEBPUSH_AUTH_INVALID';
  override message = 'The specified web push authentication secret is invalid.';
}
export class WebpushKeyInvalid extends BadRequest {
  override id = 'WEBPUSH_KEY_INVALID';
  override message = 'The specified web push elliptic curve Diffie-Hellman public key is invalid.';
}
export class WebpushTokenInvalid extends BadRequest {
  override id = 'WEBPUSH_TOKEN_INVALID';
  override message = 'The specified web push token is invalid.';
}
export class YouBlockedUser extends BadRequest {
  override id = 'YOU_BLOCKED_USER';
  override message = 'You blocked this user.';
}
