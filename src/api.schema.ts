// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
//
// `@type` field is optional for requests with no other required fields.
//
// Query and path parameters together with schema fields all follow snake_case
// convention for consistency with the API design.
//
// Schema and type names follow PascalCase convention for consistency with the
// API design.

import * as z from "zod";
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
import { ErrorResponseSchema } from "@dsbunny/error-schema";
import { FileStatAndChecksumsSchema } from '@dsbunny/metadata-schema';
import { JsonPatchOperationSchema } from '@dsbunny/patch-schema';
import { AssetSchema, DerivedAssetSchema } from './asset.schema.js';
import {
	PresignedIndexedUrlSchema,
	PresignedUrlSchema,
} from './presigned-url.schema.js';
import { UploadSchema } from './upload.schema.js';

export const DamPingResponseSchema = z.object({
	ping: z.literal('pong'),
	timestamp: z.iso.datetime(),
}).register(dsbunnyRegistry, {
	id: 'DamPingResponseSchema',
	description: 'DAM ping response schema',
});
export type DamPingResponse = z.infer<typeof DamPingResponseSchema>;

export const CreateExternalUploadCallbacksResponseSchema = z.object({
	'@type': z.literal('CreateExternalUploadCallbacksResponse'),
	create_multipart_upload_url: z.url().max(16384),
	head_object_url: z.url().max(2048),
}).register(dsbunnyRegistry, {
	id: 'CreateExternalUploadCallbacksResponseSchema',
	description: 'Create external upload callbacks response schema',
});
export type CreateExternalUploadCallbacksResponse = z.infer<typeof CreateExternalUploadCallbacksResponseSchema>;

export const AdoptCompletedUploadBodySchema = z.object({
	'@type': z.literal('AdoptCompletedUploadBody'),
	file: FileStatAndChecksumsSchema,
}).register(dsbunnyRegistry, {
	id: 'AdoptCompletedUploadBodySchema',
	description: 'Adopt completed upload body schema',
});
export type AdoptCompletedUploadBody = z.infer<typeof AdoptCompletedUploadBodySchema>;

export const AdoptCompletedUploadResponseSchema = z.object({
	'@type': z.literal('AdoptCompletedUploadResponse'),
}).register(dsbunnyRegistry, {
	id: 'AdoptCompletedUploadResponseSchema',
	description: 'Adopt completed upload response schema',
});
export type AdoptCompletedUploadResponse = z.infer<typeof AdoptCompletedUploadResponseSchema>;

// #region Assets
export const ListAssetsResponseSchema = z.object({
	'@type': z.literal('ListAssetsResponse'),
	assets: z.array(AssetSchema),
	next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
	id: 'ListAssetsResponseSchema',
	description: 'List assets response schema',
});
export type ListAssetsResponse = z.infer<typeof ListAssetsResponseSchema>;

export const ListDerivedAssetsResponseSchema = z.object({
	'@type': z.literal('ListDerivedAssetsResponse'),
	derived_assets: z.array(DerivedAssetSchema),
}).register(dsbunnyRegistry, {
	id: 'ListDerivedAssetsResponseSchema',
	description: 'Active derived assets for an asset',
});
export type ListDerivedAssetsResponse = z.infer<typeof ListDerivedAssetsResponseSchema>;

export const FindDerivedAssetBodySchema = z.object({
	'@type': z.literal('FindDerivedAssetBody'),
	content_type: DerivedAssetSchema.shape.content_type,
	filters: DerivedAssetSchema.shape.filters,
	resolution: DerivedAssetSchema.shape.resolution,
}).register(dsbunnyRegistry, {
	id: 'FindDerivedAssetBodySchema',
	description: 'Find a derived asset by content type, filters and resolution',
});
export type FindDerivedAssetBody = z.infer<typeof FindDerivedAssetBodySchema>;

export const FindDerivedAssetResponseSchema = z.object({
	'@type': z.literal('FindDerivedAssetResponse'),
	derived_asset_id: z.uuid().nullable(),
}).register(dsbunnyRegistry, {
	id: 'FindDerivedAssetResponseSchema',
	description: 'The ID of the matching active derived asset, or null',
});
export type FindDerivedAssetResponse = z.infer<typeof FindDerivedAssetResponseSchema>;

export const ListDeletedAssetsResponseSchema = z.object({
	'@type': z.literal('ListDeletedAssetsResponse'),
	assets: z.array(AssetSchema),
	next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
	id: 'ListDeletedAssetsResponseSchema',
	description: 'List deleted assets response schema',
});
export type ListDeletedAssetsResponse = z.infer<typeof ListDeletedAssetsResponseSchema>;

export const GetAssetSuggestionsResponseSchema = z.object({
	'@type': z.literal('GetAssetSuggestionsResponse').optional(),
	c: z.string()
		.describe('Asset name auto-complete for given prefix'),
	s: z.array(z.string())
		.describe('Asset name suggestions for given input'),
}).register(dsbunnyRegistry, {
	id: 'GetAssetSuggestionsResponseSchema',
	description: 'Get asset suggestions response schema',
});
export type GetAssetSuggestionsResponse = z.infer<typeof GetAssetSuggestionsResponseSchema>;

export const GetAssetAvailabilityResponseSchema = z.object({
	'@type': z.literal('GetAssetAvailabilityResponse'),
	is_available: z.boolean()
		.describe('Indicates if the asset name is available'),
}).register(dsbunnyRegistry, {
	id: 'GetAssetAvailabilityResponseSchema',
	description: 'Get asset availability response schema',
});
export type GetAssetAvailabilityResponse = z.infer<typeof GetAssetAvailabilityResponseSchema>;

export const GetAssetResponseSchema = z.object({
	'@type': z.literal('GetAssetResponse').optional(),
	asset: AssetSchema,
}).register(dsbunnyRegistry, {
	id: 'GetAssetResponseSchema',
	description: 'Get asset response schema',
});
export type GetAssetResponse = z.infer<typeof GetAssetResponseSchema>;

export const DeleteAssetResponseSchema = z.object({
	'@type': z.literal('DeleteAssetResponse'),
}).register(dsbunnyRegistry, {
	id: 'DeleteAssetResponseSchema',
	description: 'Delete asset response schema',
});
export type DeleteAssetResponse = z.infer<typeof DeleteAssetResponseSchema>;

export const RecoverAssetBodySchema = z.object({
	'@type': z.literal('RecoverAssetBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'RecoverAssetBodySchema',
	description: 'Recover asset body schema',
});
export type RecoverAssetBody = z.infer<typeof RecoverAssetBodySchema>;

export const RecoverAssetResponseSchema = z.object({
	'@type': z.literal('RecoverAssetResponse'),
	asset: AssetSchema,
}).register(dsbunnyRegistry, {
	id: 'RecoverAssetResponseSchema',
	description: 'Recover asset response schema',
});
export type RecoverAssetResponse = z.infer<typeof RecoverAssetResponseSchema>;

export const GetAssetDownloadLocationResponseSchema = z.object({
	'@type': z.literal('GetAssetDownloadLocationResponse'),
	presigned_url: PresignedUrlSchema
		.describe('Presigned URL for downloading the asset'),
}).register(dsbunnyRegistry, {
	id: 'GetAssetDownloadLocationResponseSchema',
	description: 'Get download location response schema',
});
export type GetAssetDownloadLocationResponse = z.infer<typeof GetAssetDownloadLocationResponseSchema>;

export const PatchAssetBodySchema = z.object({
	'@type': z.literal('PatchAssetBody'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
	id: 'PatchAssetBodySchema',
	description: 'Patch asset body schema',
});
export type PatchAssetBody = z.infer<typeof PatchAssetBodySchema>;

export const PatchAssetResponseSchema = z.object({
	'@type': z.literal('PatchAssetResponse'),
	asset: AssetSchema,
}).register(dsbunnyRegistry, {
	id: 'PatchAssetResponseSchema',
	description: 'Patch asset response schema',
});
export type PatchAssetResponse = z.infer<typeof PatchAssetResponseSchema>;

export const ListAssetPostersResponseSchema = z.object({
	'@type': z.literal('ListAssetPostersResponse'),
	posters: z.array(PresignedIndexedUrlSchema)
		.describe('List of presigned URLs for asset posters'),
}).register(dsbunnyRegistry, {
	id: 'ListAssetPostersResponseSchema',
	description: 'List asset posters response schema',
});
export type ListAssetPostersResponse = z.infer<typeof ListAssetPostersResponseSchema>;

export const GetAssetPosterResponseSchema = z.object({
	'@type': z.literal('GetAssetPosterResponse'),
	presigned_url: PresignedUrlSchema
		.describe('Presigned URL for the asset poster'),
}).register(dsbunnyRegistry, {
	id: 'GetAssetPosterResponseSchema',
	description: 'Get asset poster response schema',
});
export type GetAssetPosterResponse = z.infer<typeof GetAssetPosterResponseSchema>;

	export const GetAssetThumbnailResponseSchema = z.object({
	'@type': z.literal('GetAssetThumbnailResponse'),
	presigned_url: PresignedUrlSchema
		.describe('Presigned URL for the asset thumbnail'),
}).register(dsbunnyRegistry, {
	id: 'GetAssetThumbnailResponseSchema',
	description: 'Get asset thumbnail response schema',
});
export type GetAssetThumbnailResponse = z.infer<typeof GetAssetThumbnailResponseSchema>;

export const RecreateAssetMetadataBodySchema = z.object({
	'@type': z.literal('RecreateAssetMetadataBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'RecreateAssetMetadataBodySchema',
	description: 'Recreate asset metadata body schema',
});
export type RecreateAssetMetadataBody = z.infer<typeof RecreateAssetMetadataBodySchema>;

export const RecreateAssetMetadataResponseSchema = z.object({
	'@type': z.literal('RecreateAssetMetadataResponse'),
}).register(dsbunnyRegistry, {
	id: 'RecreateAssetMetadataResponseSchema',
	description: 'Recreate asset metadata response schema',
});
export type RecreateAssetMetadataResponse = z.infer<typeof RecreateAssetMetadataResponseSchema>;

export const RecreateAssetAnimatedPosterBodySchema = z.object({
	'@type': z.literal('RecreateAssetAnimatedPosterBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'RecreateAssetAnimatedPosterBodySchema',
	description: 'Recreate asset animated poster body schema',
});
export type RecreateAssetAnimatedPosterBody = z.infer<typeof RecreateAssetAnimatedPosterBodySchema>;

export const RecreateAssetAnimatedPosterResponseSchema = z.object({
	'@type': z.literal('RecreateAssetAnimatedPosterResponse'),
}).register(dsbunnyRegistry, {
	id: 'RecreateAssetAnimatedPosterResponseSchema',
	description: 'Recreate asset animated poster response schema',
});
export type RecreateAssetAnimatedPosterResponse = z.infer<typeof RecreateAssetAnimatedPosterResponseSchema>;

export const RecreateAssetPosterSeriesBodySchema = z.object({
	'@type': z.literal('RecreateAssetPosterSeriesBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'RecreateAssetPosterSeriesBodySchema',
	description: 'Recreate asset poster series body schema',
});
export type RecreateAssetPosterSeriesBody = z.infer<typeof RecreateAssetPosterSeriesBodySchema>;

export const RecreateAssetPosterSeriesResponseSchema = z.object({
	'@type': z.literal('RecreateAssetPosterSeriesResponse'),
}).register(dsbunnyRegistry, {
	id: 'RecreateAssetPosterSeriesResponseSchema',
	description: 'Recreate asset poster series response schema',
});
export type RecreateAssetPosterSeriesResponse = z.infer<typeof RecreateAssetPosterSeriesResponseSchema>;

export const RecreateAssetTileSeriesBodySchema = z.object({
	'@type': z.literal('RecreateAssetTileSeriesBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'RecreateAssetTileSeriesBodySchema',
	description: 'Recreate asset tile series body schema',
});
export type RecreateAssetTileSeriesBody = z.infer<typeof RecreateAssetTileSeriesBodySchema>;

export const RecreateAssetTileSeriesResponseSchema = z.object({
	'@type': z.literal('RecreateAssetTileSeriesResponse'),
}).register(dsbunnyRegistry, {
	id: 'RecreateAssetTileSeriesResponseSchema',
	description: 'Recreate asset tile series response schema',
});
export type RecreateAssetTileSeriesResponse = z.infer<typeof RecreateAssetTileSeriesResponseSchema>;

export const RecreateAssetPrevueBodySchema = z.object({
	'@type': z.literal('RecreateAssetPrevueBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'RecreateAssetPrevueBodySchema',
	description: 'Recreate asset prevue body schema',
});
export type RecreateAssetPrevueBody = z.infer<typeof RecreateAssetPrevueBodySchema>;

export const RecreateAssetPrevueResponseSchema = z.object({
	'@type': z.literal('RecreateAssetPrevueResponse'),
}).register(dsbunnyRegistry, {
	id: 'RecreateAssetPrevueResponseSchema',
	description: 'Recreate asset prevue response schema',
});
export type RecreateAssetPrevueResponse = z.infer<typeof RecreateAssetPrevueResponseSchema>;

export const RecreateAssetPosterBodySchema = z.object({
	'@type': z.literal('RecreateAssetPosterBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'RecreateAssetPosterBodySchema',
	description: 'Recreate asset poster body schema',
});
export type RecreateAssetPosterBody = z.infer<typeof RecreateAssetPosterBodySchema>;

export const RecreateAssetPosterResponseSchema = z.object({
	'@type': z.literal('RecreateAssetPosterResponse'),
}).register(dsbunnyRegistry, {
	id: 'RecreateAssetPosterResponseSchema',
	description: 'Recreate asset poster response schema',
});
export type RecreateAssetPosterResponse = z.infer<typeof RecreateAssetPosterResponseSchema>;
// #endregion

// #region Uploads
export const ListUploadsResponseSchema = z.object({
	'@type': z.literal('ListUploadsResponse'),
	uploads: z.array(UploadSchema),
	next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
	id: 'ListUploadsResponseSchema',
	description: 'List uploads response schema',
});
export type ListUploadsResponse = z.infer<typeof ListUploadsResponseSchema>;

export const CreateUploadBodySchema = z.object({
	'@type': z.literal('CreateUploadBody'),
	client_request_token: z.string().max(64).optional()
		.describe('Client request token for short-term idempotency.'),
	filename: z.string()
		.describe('Original name of the file to be uploaded.'),
	user_tags: z.array(z.string().max(64)).optional()
		.describe('List of user-defined tags associated with the upload.'),
	system_tags: z.array(z.string().max(64)).optional()
		.describe('List of system-defined tags associated with the upload.'),
}).register(dsbunnyRegistry, {
	id: 'CreateUploadBodySchema',
	description: 'Create upload body schema',
	});
export type CreateUploadBody = z.infer<typeof CreateUploadBodySchema>;

export const CreateUploadResponseSchema = z.object({
	'@type': z.literal('CreateUploadResponse'),
	upload_id: z.string()
		.describe('Unique identifier of the upload.'),
	asset_name: z.string()
		.describe('Name of the asset to be uploaded.'),
}).register(dsbunnyRegistry, {
	id: 'CreateUploadResponseSchema',
	description: 'Create upload response schema',
});
export type CreateUploadResponse = z.infer<typeof CreateUploadResponseSchema>;

export const GetUploadResponseSchema = z.object({
	'@type': z.literal('GetUploadResponse'),
	upload: UploadSchema,
}).register(dsbunnyRegistry, {
	id: 'GetUploadResponseSchema',
	description: 'Get upload response schema',
});
export type GetUploadResponse = z.infer<typeof GetUploadResponseSchema>;

export const CreateUploadVersionBodySchema = z.object({
	'@type': z.literal('CreateUploadVersionBody'),
	client_request_token: z.string().max(64).optional()
		.describe('Client request token for short-term idempotency.'),
	filename: z.string()
}).register(dsbunnyRegistry, {
	id: 'CreateUploadVersionBodySchema',
	description: 'Create upload version body schema',
});
export type CreateUploadVersionBody = z.infer<typeof CreateUploadVersionBodySchema>;

export const CreateUploadVersionResponseSchema = z.object({
	'@type': z.literal('CreateUploadVersionResponse'),
	upload_id: z.string()
		.describe('Unique identifier of the upload version.'),
	asset_name: z.string()
		.describe('Name of the asset to be uploaded.'),
}).register(dsbunnyRegistry, {
	id: 'CreateUploadVersionResponseSchema',
	description: 'Create upload version response schema',
});
export type CreateUploadVersionResponse = z.infer<typeof CreateUploadVersionResponseSchema>;

export const CreateUploadUrlBodySchema = z.object({
	'@type': z.literal('CreateUploadUrlBody'),
	part_number: z.number()
		.describe('Part number for the upload.'),
}).register(dsbunnyRegistry, {
	id: 'CreateUploadUrlBodySchema',
	description: 'Create upload URL body schema',
});
export type CreateUploadUrlBody = z.infer<typeof CreateUploadUrlBodySchema>;

export const CreateUploadUrlResponseSchema = z.object({
	'@type': z.literal('CreateUploadUrlResponse'),
	presigned_url: PresignedUrlSchema
		.describe('Presigned URL for uploading the asset.'),
}).register(dsbunnyRegistry, {
	id: 'CreateUploadUrlResponseSchema',
	description: 'Create upload URL response schema',
});
export type CreateUploadUrlResponse = z.infer<typeof CreateUploadUrlResponseSchema>;

export const UploadPartBodySchema = z.object({
	'@type': z.literal('UploadPartBody'),
	part_number: z.number()
		.describe('Part number for the upload.'),
	etag: z.string()
		.describe('ETag of the uploaded part, used for validation.'),
	size: z.number()
		.describe('Size of the uploaded part in bytes.'),
}).register(dsbunnyRegistry, {
	id: 'UploadPartBodySchema',
	description: 'Upload part body schema',
});
export type UploadPartBody = z.infer<typeof UploadPartBodySchema>;

export const UploadPartResponseSchema = z.object({
	'@type': z.literal('UploadPartResponse'),
}).register(dsbunnyRegistry, {
	id: 'UploadPartResponseSchema',
	description: 'Upload part response schema',
});
export type UploadPartResponse = z.infer<typeof UploadPartResponseSchema>;

export const PatchUploadBodySchema = z.object({
	'@type': z.literal('PatchUploadBody'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
	id: 'PatchUploadBodySchema',
	description: 'Patch upload body schema',
});
export type PatchUploadBody = z.infer<typeof PatchUploadBodySchema>;

export const PatchUploadResponseSchema = z.object({
	'@type': z.literal('PatchUploadResponse'),
	upload: UploadSchema
		.describe('The patched upload object.'),
}).register(dsbunnyRegistry, {
	id: 'PatchUploadResponseSchema',
	description: 'Patch upload response schema',
});
export type PatchUploadResponse = z.infer<typeof PatchUploadResponseSchema>;

export const UploadCompleteBodySchema = z.object({
	'@type': z.literal('UploadCompleteBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'UploadCompleteBodySchema',
	description: 'Upload complete body schema',
});
export type UploadCompleteBody = z.infer<typeof UploadCompleteBodySchema>;

export const UploadCompleteResponseSchema = z.object({
	'@type': z.literal('UploadCompleteResponse'),
}).register(dsbunnyRegistry, {
	id: 'UploadCompleteResponseSchema',
	description: 'Upload complete response schema',
});
export type UploadCompleteResponse = z.infer<typeof UploadCompleteResponseSchema>;

export const UploadPollResponseSchema = z.object({
	'@type': z.literal('UploadPollResponse'),
	items_done: z.array(z.string())
		.describe('List of upload IDs that have been successfully completed.'),
	items_failed: z.array(z.string())
		.describe('List of upload IDs that have failed.'),
	items_rejected: z.array(z.string())
		.describe('List of upload IDs that have been rejected.'),
	items_progress: z.array(z.string())
		.describe('List of upload IDs that are still in progress.'),
}).register(dsbunnyRegistry, {
	id: 'UploadPollResponseSchema',
	description: 'Upload poll response schema',
});
export type UploadPollResponse = z.infer<typeof UploadPollResponseSchema>;

export const CreateAssetFromUploadBodySchema = z.object({
	'@type': z.literal('CreateAssetFromUploadBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'CreateAssetFromUploadBodySchema',
	description: 'Create asset from upload body schema',
});
export type CreateAssetFromUploadBody = z.infer<typeof CreateAssetFromUploadBodySchema>;

export const CreateAssetFromUploadResponseSchema = z.object({
	'@type': z.literal('CreateAssetFromUploadResponse'),
	asset: AssetSchema,
}).register(dsbunnyRegistry, {
	id: 'CreateAssetFromUploadResponseSchema',
	description: 'Create asset from upload response schema',
});
export type CreateAssetFromUploadResponse = z.infer<typeof CreateAssetFromUploadResponseSchema>;

export const CreateAssetFromUploadVersionBodySchema = z.object({
	'@type': z.literal('CreateAssetFromUploadVersionBody'),
}).optional().register(dsbunnyRegistry, {
	id: 'CreateAssetFromUploadVersionBodySchema',
	description: 'Create asset from upload version body schema',
});
export type CreateAssetFromUploadVersionBody = z.infer<typeof CreateAssetFromUploadVersionBodySchema>;

export const CreateAssetFromUploadVersionResponseSchema = z.object({
	'@type': z.literal('CreateAssetFromUploadVersionResponse'),
	asset: AssetSchema,
}).register(dsbunnyRegistry, {
	id: 'CreateAssetFromUploadVersionResponseSchema',
	description: 'Create asset from upload version response schema',
});
export type CreateAssetFromUploadVersionResponse = z.infer<typeof CreateAssetFromUploadVersionResponseSchema>;

export const CreateDerivedAssetFromUploadBodySchema = z.object({
	'@type': z.literal('CreateDerivedAssetFromUploadBody'),
	source_version: DerivedAssetSchema.shape.source_version,
	content_type: DerivedAssetSchema.shape.content_type,
	filters: DerivedAssetSchema.shape.filters,
	resolution: DerivedAssetSchema.shape.resolution,
}).register(dsbunnyRegistry, {
	id: 'CreateDerivedAssetFromUploadBodySchema',
	description: 'Create a derived asset from an upload body',
});
export type CreateDerivedAssetFromUploadBody = z.infer<typeof CreateDerivedAssetFromUploadBodySchema>;

export const CreateDerivedAssetFromUploadResponseSchema = z.object({
	'@type': z.literal('CreateDerivedAssetFromUploadResponse'),
	derived_asset: DerivedAssetSchema,
}).register(dsbunnyRegistry, {
	id: 'CreateDerivedAssetFromUploadResponseSchema',
	description: 'Create derived asset from upload response schema',
});
export type CreateDerivedAssetFromUploadResponse = z.infer<typeof CreateDerivedAssetFromUploadResponseSchema>;
// #endregion

// #region API
export const DamAssetBodySchema = z.union([
	FindDerivedAssetBodySchema,
	PatchAssetBodySchema,
	RecoverAssetBodySchema,
]).register(dsbunnyRegistry, {
	id: 'DamAssetBodySchema',
	description: 'DAM asset body request schema',
});
export type DamAssetBody = z.infer<typeof DamAssetBodySchema>;

export const DamUploadBodyRequestSchema = z.union([
	CreateUploadBodySchema,
	CreateUploadVersionBodySchema,
	CreateUploadUrlBodySchema,
	UploadPartBodySchema,
	PatchUploadBodySchema,
	UploadCompleteBodySchema,
	CreateAssetFromUploadBodySchema,
	CreateAssetFromUploadVersionBodySchema,
	CreateDerivedAssetFromUploadBodySchema,
]).register(dsbunnyRegistry, {
	id: 'DamUploadBodyRequestSchema',
	description: 'DAM upload body request schema',
});
export type DamUploadBodyRequest = z.infer<typeof DamUploadBodyRequestSchema>;

type DamStandardAssetResponse =
	| z.infer<typeof ListAssetsResponseSchema>
	| z.infer<typeof ListDeletedAssetsResponseSchema>
	| z.infer<typeof GetAssetSuggestionsResponseSchema>
	| z.infer<typeof GetAssetAvailabilityResponseSchema>
	| z.infer<typeof GetAssetResponseSchema>
	| z.infer<typeof DeleteAssetResponseSchema>
	| z.infer<typeof RecoverAssetResponseSchema>
	| z.infer<typeof GetAssetDownloadLocationResponseSchema>
	| z.infer<typeof PatchAssetResponseSchema>
	| z.infer<typeof ListAssetPostersResponseSchema>
	| z.infer<typeof GetAssetPosterResponseSchema>
	| z.infer<typeof GetAssetThumbnailResponseSchema>
	| z.infer<typeof ErrorResponseSchema>;
const DamStandardAssetResponseSchema: z.ZodType<DamStandardAssetResponse> = z.union([
	ListAssetsResponseSchema,
	ListDeletedAssetsResponseSchema,
	GetAssetSuggestionsResponseSchema,
	GetAssetAvailabilityResponseSchema,
	GetAssetResponseSchema,
	DeleteAssetResponseSchema,
	RecoverAssetResponseSchema,
	GetAssetDownloadLocationResponseSchema,
	PatchAssetResponseSchema,
	ListAssetPostersResponseSchema,
	GetAssetPosterResponseSchema,
	GetAssetThumbnailResponseSchema,
	ErrorResponseSchema,
]);
export const DamAssetResponseSchema: z.ZodType<
	z.infer<typeof DamStandardAssetResponseSchema> | ListDerivedAssetsResponse | FindDerivedAssetResponse
> = z.union([
	DamStandardAssetResponseSchema,
	ListDerivedAssetsResponseSchema,
	FindDerivedAssetResponseSchema,
]).register(dsbunnyRegistry, {
	id: 'DamAssetResponseSchema',
	description: 'DAM asset response schema'
});
export type DamAssetResponse = z.infer<typeof DamAssetResponseSchema>;

export const DamUploadResponseSchema = z.union([
	ListUploadsResponseSchema,
	CreateUploadResponseSchema,
	GetUploadResponseSchema,
	CreateUploadVersionResponseSchema,
	CreateUploadUrlResponseSchema,
	UploadPartResponseSchema,
	PatchUploadResponseSchema,
	UploadCompleteResponseSchema,
	UploadPollResponseSchema,
	CreateAssetFromUploadResponseSchema,
	CreateAssetFromUploadVersionResponseSchema,
	CreateDerivedAssetFromUploadResponseSchema,
	ErrorResponseSchema,
]).register(dsbunnyRegistry, {
	id: 'DamUploadResponseSchema',
	description: 'DAM upload response schema'
});
export type DamUploadResponse = z.infer<typeof DamUploadResponseSchema>;

// `DamResponse` exceeds the maximum length the compiler will serialize.
export type DamResponse = DamAssetResponse | DamUploadResponse;
// #endregion

export const UploadIdParamsSchema = z.object({
	upload_id: z.string(),
}).register(dsbunnyRegistry, {
	id: 'UploadIdParamsSchema',
	description: 'UploadIdParams schema',
});
export type UploadIdParams = z.infer<typeof UploadIdParamsSchema>;

export const AssetIdParamsSchema = z.object({
	asset_id: z.string(),
}).register(dsbunnyRegistry, {
	id: 'AssetIdParamsSchema',
	description: 'AssetIdParams schema',
});
export type AssetIdParams = z.infer<typeof AssetIdParamsSchema>;

export const DerivedAssetParamsSchema = z.object({
	asset_id: z.string(),
	derived_asset_id: z.uuid(),
}).register(dsbunnyRegistry, {
	id: 'DerivedAssetParamsSchema',
	description: 'Source and derived asset IDs',
});
export type DerivedAssetParams = z.infer<typeof DerivedAssetParamsSchema>;

export const AssetVersionParamsSchema = z.object({
	asset_id: z.string(),
	version_number: z.string()
}).register(dsbunnyRegistry, {
	id: 'AssetVersionParamsSchema',
	description: 'AssetVersionParams schema',
});
export type AssetVersionParams = z.infer<typeof AssetVersionParamsSchema>;

export const AssetUploadParamsSchema = z.object({
	asset_id: z.string(),
	upload_id: z.string()
}).register(dsbunnyRegistry, {
	id: 'AssetUploadParamsSchema',
	description: 'AssetUploadParams schema',
});
export type AssetUploadParams = z.infer<typeof AssetUploadParamsSchema>;

// Query parameters must use snake_case for code legibility.
export const GetAssetQuerySchema = z.object({
	projection: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
	id: 'GetAssetQuerySchema',
	description: 'GetAssetQuery schema',
});
export type GetAssetQuery = z.infer<typeof GetAssetQuerySchema>;

export const PollUploadQuerySchema = z.object({
	upload_id: z.array(z.string()),
}).register(dsbunnyRegistry, {
	id: 'PollUploadQuerySchema',
	description: 'PollUploadQuery schema',
});
export type PollUploadQuery = z.infer<typeof PollUploadQuerySchema>;

export const ListUploadsQuerySchema = z.object({
	upload_id: z.array(z.string()),
}).register(dsbunnyRegistry, {
	id: 'ListUploadsQuerySchema',
	description: 'ListUploadsQuery schema',
});
export type ListUploadsQuery = z.infer<typeof ListUploadsQuerySchema>;

export const ListAssetsQuerySchema = z.object({
	asset_type: z.string().optional(),
	sort_by: z.string().optional(),
	sort_dir: z.string().optional(),
	projection: z.array(z.string()).optional(),
	max_results: z.string().optional(),
	next_token: z.string().optional(),
	q: z.string().optional(),
	tags: z.array(z.string()).optional(),
	asset_id: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
	id: 'ListAssetsQuerySchema',
	description: 'ListAssetsQuery schema',
});
export type ListAssetsQuery = z.infer<typeof ListAssetsQuerySchema>;

export const ListDeletedAssetsQuerySchema = z.object({
	asset_type: z.string().optional(),
	sort_by: z.string().optional(),
	sort_dir: z.string().optional(),
	projection: z.array(z.string()).optional(),
	max_results: z.string().optional(),
	next_token: z.string().optional(),
	q: z.string().optional(),
	tags: z.array(z.string()).optional(),
	asset_id: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
	id: 'ListDeletedAssetsQuerySchema',
	description: 'ListDeletedAssetsQuery schema',
});
export type ListDeletedAssetsQuery = z.infer<typeof ListDeletedAssetsQuerySchema>;

export const GetAssetSuggestionsQuerySchema = z.object({
	q: z.string(),
}).register(dsbunnyRegistry, {
	id: 'GetAssetSuggestionsQuerySchema',
	description: 'GetAssetSuggestionsQuery schema',
});
export type GetAssetSuggestionsQuery = z.infer<typeof GetAssetSuggestionsQuerySchema>;

export const GetAssetAvailabilityQuerySchema = z.object({
	name: z.string(),
}).register(dsbunnyRegistry, {
	id: 'GetAssetAvailabilityQuerySchema',
	description: 'GetAssetAvailabilityQuery schema',
});
export type GetAssetAvailabilityQuery = z.infer<typeof GetAssetAvailabilityQuerySchema>;

export const GetAssetDownloadLocationQuerySchema = z.object({
	version: z.string().optional(),
}).register(dsbunnyRegistry, {
	id: 'GetAssetDownloadLocationQuerySchema',
	description: 'GetAssetDownloadLocationQuery schema',
});
export type GetAssetDownloadLocationQuery = z.infer<typeof GetAssetDownloadLocationQuerySchema>;

export const ListAssetPostersQuerySchema = z.object({
	quality: z.string(),
}).register(dsbunnyRegistry, {
	id: 'ListAssetPostersQuerySchema',
	description: 'ListAssetPostersQuery schema',
});
export type ListAssetPostersQuery = z.infer<typeof ListAssetPostersQuerySchema>;

export const GetAssetThumbnailQuerySchema = z.object({
	version: z.string().optional(),
}).register(dsbunnyRegistry, {
	id: 'GetAssetThumbnailQuerySchema',
	description: 'GetAssetThumbnailQuery schema',
});
export type GetAssetThumbnailQuery = z.infer<typeof GetAssetThumbnailQuerySchema>;

export const CreateAssetFromUploadQuerySchema = z.object({
	projection: z.string(),
}).register(dsbunnyRegistry, {
	id: 'CreateAssetFromUploadQuerySchema',
	description: 'CreateAssetFromUploadQuery schema',
});
export type CreateAssetFromUploadQuery = z.infer<typeof CreateAssetFromUploadQuerySchema>;

export const CreateAssetFromUploadVersionQuerySchema = z.object({
	projection: z.string(),
}).register(dsbunnyRegistry, {
	id: 'CreateAssetFromUploadVersionQuerySchema',
	description: 'CreateAssetFromUploadVersionQuery schema',
});
export type CreateAssetFromUploadVersionQuery = z.infer<typeof CreateAssetFromUploadVersionQuerySchema>;
