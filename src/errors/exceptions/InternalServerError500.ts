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

export class InternalServerError extends RPCError {
  override code = 500;
  override name = 'INTERNAL_SERVER_ERROR';
}
export class AicomposeTimeout extends InternalServerError {
  override id = 'AICOMPOSE_TIMEOUT';
  override message = 'A timeout occurred while composing the message.';
}
export class ApiCallError extends InternalServerError {
  override id = 'API_CALL_ERROR';
  override message =
    'API call error due to Telegram having internal problems. Please try again later';
}
export class AuthKeyUnsynchronized extends InternalServerError {
  override id = 'AUTH_KEY_UNSYNCHRONIZED';
  override message = 'Internal error, please repeat the method call.';
}
export class AuthRestart extends InternalServerError {
  override id = 'AUTH_RESTART';
  override message = 'Restart the authorization process.';
}
export class AuthRestartX extends InternalServerError {
  override id = 'AUTH_RESTART_X';
  override message = 'Internal error (debug info {value}), please repeat the method call.';
}
export class CallOccupyFailed extends InternalServerError {
  override id = 'CALL_OCCUPY_FAILED';
  override message = 'The call failed because the user is already making another call.';
}
export class CdnSaltsEmpty extends InternalServerError {
  override id = 'CDN_SALTS_EMPTY';
  override message = '';
}
export class CdnUploadTimeout extends InternalServerError {
  override id = 'CDN_UPLOAD_TIMEOUT';
  override message = 'A server-side timeout occurred while reuploading the file to the CDN DC.';
}
export class ChatIdGenerateFailed extends InternalServerError {
  override id = 'CHAT_ID_GENERATE_FAILED';
  override message = 'Failure while generating the chat ID.';
}
export class ChatInvalid extends InternalServerError {
  override id = 'CHAT_INVALID';
  override message = 'Invalid chat.';
}
export class ChatOccupyLocFailed extends InternalServerError {
  override id = 'CHAT_OCCUPY_LOC_FAILED';
  override message = 'An internal error occurred while creating the chat';
}
export class ChatOccupyUsernameFailed extends InternalServerError {
  override id = 'CHAT_OCCUPY_USERNAME_FAILED';
  override message =
    'Failure to occupy chat username due to Telegram having internal problems. Please try again later';
}
export class ChpCallFail extends InternalServerError {
  override id = 'CHP_CALL_FAIL';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class EncryptionDeclineAdminFailed extends InternalServerError {
  override id = 'ENCRYPTION_DECLINE_ADMIN_FAILED';
  override message = '';
}
export class EncryptionOccupyAdminFailed extends InternalServerError {
  override id = 'ENCRYPTION_OCCUPY_ADMIN_FAILED';
  override message =
    'Failed occupying memory for admin info due to Telegram having internal problems. Please try again later';
}
export class EncryptionOccupyFailed extends InternalServerError {
  override id = 'ENCRYPTION_OCCUPY_FAILED';
  override message = 'Internal server error while accepting secret chat';
}
export class FolderDeacAutofixAll extends InternalServerError {
  override id = 'FOLDER_DEAC_AUTOFIX_ALL';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class GroupcallAddParticipantsFailed extends InternalServerError {
  override id = 'GROUPCALL_ADD_PARTICIPANTS_FAILED';
  override message =
    'Failure while adding voice chat member due to Telegram having internal problems. Please try again later';
}
export class GroupedIdOccupyFailed extends InternalServerError {
  override id = 'GROUPED_ID_OCCUPY_FAILED';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class HistoryGetFailed extends InternalServerError {
  override id = 'HISTORY_GET_FAILED';
  override message =
    "The chat history couldn't be retrieved due to Telegram having internal problems. Please try again later";
}
export class ImageEngineDown extends InternalServerError {
  override id = 'IMAGE_ENGINE_DOWN';
  override message =
    'Image engine down due to Telegram having internal problems. Please try again later';
}
export class InterdcCallError extends InternalServerError {
  override id = 'INTERDC_X_CALL_ERROR';
  override message =
    'An error occurred while Telegram was intercommunicating with DC{value}. Please try again later';
}
export class InterdcCallRichError extends InternalServerError {
  override id = 'INTERDC_X_CALL_RICH_ERROR';
  override message =
    'A rich error occurred while Telegram was intercommunicating with DC{value}. Please try again later';
}
export class MemberChatAddFailed extends InternalServerError {
  override id = 'MEMBER_CHAT_ADD_FAILED';
  override message = '';
}
export class MemberFetchFailed extends InternalServerError {
  override id = 'MEMBER_FETCH_FAILED';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class MemberNotFound extends InternalServerError {
  override id = 'MEMBER_NOT_FOUND';
  override message = '';
}
export class MemberNoLocation extends InternalServerError {
  override id = 'MEMBER_NO_LOCATION';
  override message =
    "Couldn't find the member's location due to Telegram having internal problems. Please try again later";
}
export class MemberOccupyPrimaryLocFailed extends InternalServerError {
  override id = 'MEMBER_OCCUPY_PRIMARY_LOC_FAILED';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class MemberOccupyUsernameFailed extends InternalServerError {
  override id = 'MEMBER_OCCUPY_USERNAME_FAILED';
  override message =
    'Failure to occupy member username due to Telegram having internal problems. Please try again later';
}
export class MsgidDecreaseRetry extends InternalServerError {
  override id = 'MSGID_DECREASE_RETRY';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class MsgRangeUnsync extends InternalServerError {
  override id = 'MSG_RANGE_UNSYNC';
  override message =
    'Message range unsynchronized due to Telegram having internal problems. Please try again later';
}
export class MsgWaitFailed extends InternalServerError {
  override id = 'MSG_WAIT_FAILED';
  override message = 'A waiting call returned an error.';
}
export class MtSendQueueTooLong extends InternalServerError {
  override id = 'MT_SEND_QUEUE_TOO_LONG';
  override message =
    'The MTProto send queue has grown too much due to Telegram having internal problems. Please try again later';
}
export class NeedChatInvalid extends InternalServerError {
  override id = 'NEED_CHAT_INVALID';
  override message = 'The provided chat is invalid';
}
export class NeedDocInvalid extends InternalServerError {
  override id = 'NEED_DOC_INVALID';
  override message = '';
}
export class NeedMemberInvalid extends InternalServerError {
  override id = 'NEED_MEMBER_INVALID';
  override message = 'The provided member is invalid or does not exist';
}
export class NoWorkersRunning extends InternalServerError {
  override id = 'No_workers_running';
  override message = 'The Telegram server is restarting its workers. Try again later.';
}
export class OauthRequestInvalid extends InternalServerError {
  override id = 'OAUTH_REQUEST_INVALID';
  override message = 'The specified OAuth request is invalid.';
}
export class ParticipantCallFailed extends InternalServerError {
  override id = 'PARTICIPANT_CALL_FAILED';
  override message =
    'Failure while making call due to Telegram having internal problems. Please try again later';
}
export class PasskeyAuthRestart extends InternalServerError {
  override id = 'PASSKEY_AUTH_RESTART';
  override message = '';
}
export class PersistentTimestampOutdated extends InternalServerError {
  override id = 'PERSISTENT_TIMESTAMP_OUTDATED';
  override message =
    'Channel internal replication issues, try again later (treat this like an RPC_CALL_FAIL).';
}
export class PhotoCreateFailed extends InternalServerError {
  override id = 'PHOTO_CREATE_FAILED';
  override message =
    'The creation of the photo failed due to Telegram having internal problems. Please try again later';
}
export class PostponedTimeout extends InternalServerError {
  override id = 'POSTPONED_TIMEOUT';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class PtsChangeEmpty extends InternalServerError {
  override id = 'PTS_CHANGE_EMPTY';
  override message = 'No PTS change';
}
export class RandomIdDuplicate extends InternalServerError {
  override id = 'RANDOM_ID_DUPLICATE';
  override message = 'You provided a random ID that was already used.';
}
export class RegIdGenerateFailed extends InternalServerError {
  override id = 'REG_ID_GENERATE_FAILED';
  override message =
    'The registration id failed to generate due to Telegram having internal problems. Please try again later';
}
export class RpcCallFail extends InternalServerError {
  override id = 'RPC_CALL_FAIL';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class RpcConnectFailed extends InternalServerError {
  override id = 'RPC_CONNECT_FAILED';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class RpcMcgetFail extends InternalServerError {
  override id = 'RPC_MCGET_FAIL';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class SendMediaInvalid extends InternalServerError {
  override id = 'SEND_MEDIA_INVALID';
  override message = 'The specified media is invalid.';
}
export class SignInFailed extends InternalServerError {
  override id = 'SIGN_IN_FAILED';
  override message = 'Failure while signing in.';
}
export class StorageCheckFailed extends InternalServerError {
  override id = 'STORAGE_CHECK_FAILED';
  override message =
    'Server storage check failed due to Telegram having internal problems. Please try again later';
}
export class StoreInvalidScalarType extends InternalServerError {
  override id = 'STORE_INVALID_SCALAR_TYPE';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class TranslateReqFailed extends InternalServerError {
  override id = 'TRANSLATE_REQ_FAILED';
  override message = 'Translation failed, please try again later.';
}
export class TranslationTimeout extends InternalServerError {
  override id = 'TRANSLATION_TIMEOUT';
  override message = 'A timeout occurred while translating the specified text.';
}
export class UnknownMethod extends InternalServerError {
  override id = 'UNKNOWN_METHOD';
  override message = 'The method you tried to call cannot be called on non-CDN DCs';
}
export class UploadNoVolume extends InternalServerError {
  override id = 'UPLOAD_NO_VOLUME';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class VolumeLocNotFound extends InternalServerError {
  override id = 'VOLUME_LOC_NOT_FOUND';
  override message = 'Telegram is having internal problems. Please try again later';
}
export class VolumeMoveInvalid extends InternalServerError {
  override id = 'VOLUME_MOVE_INVALID';
  override message = '';
}
export class WorkerBusyTooLongRetry extends InternalServerError {
  override id = 'WORKER_BUSY_TOO_LONG_RETRY';
  override message =
    'Server workers are too busy right now due to Telegram having internal problems. Please try again later';
}
export class WpIdGenerateFailed extends InternalServerError {
  override id = 'WP_ID_GENERATE_FAILED';
  override message = 'Telegram is having internal problems. Please try again later';
}
