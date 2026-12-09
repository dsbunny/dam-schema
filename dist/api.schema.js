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
import { PresignedIndexedUrlSchema, PresignedUrlSchema, } from './presigned-url.schema.js';
import { UploadSchema } from './upload.schema.js';
export const DamPingResponseSchema = z.object({
    ping: z.literal('pong'),
    timestamp: z.iso.datetime(),
}).register(dsbunnyRegistry, {
    id: 'DamPingResponseSchema',
    description: 'DAM ping response schema',
});
export const CreateExternalUploadCallbacksResponseSchema = z.object({
    '@type': z.literal('CreateExternalUploadCallbacksResponse'),
    create_multipart_upload_url: z.url().max(16384),
    head_object_url: z.url().max(2048),
}).register(dsbunnyRegistry, {
    id: 'CreateExternalUploadCallbacksResponseSchema',
    description: 'Create external upload callbacks response schema',
});
export const AdoptCompletedUploadBodySchema = z.object({
    '@type': z.literal('AdoptCompletedUploadBody'),
    file: FileStatAndChecksumsSchema,
}).register(dsbunnyRegistry, {
    id: 'AdoptCompletedUploadBodySchema',
    description: 'Adopt completed upload body schema',
});
export const AdoptCompletedUploadResponseSchema = z.object({
    '@type': z.literal('AdoptCompletedUploadResponse'),
}).register(dsbunnyRegistry, {
    id: 'AdoptCompletedUploadResponseSchema',
    description: 'Adopt completed upload response schema',
});
// #region Assets
export const ListAssetsResponseSchema = z.object({
    '@type': z.literal('ListAssetsResponse'),
    assets: z.array(AssetSchema),
    next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
    id: 'ListAssetsResponseSchema',
    description: 'List assets response schema',
});
export const ListDerivedAssetsResponseSchema = z.object({
    '@type': z.literal('ListDerivedAssetsResponse'),
    derived_assets: z.array(DerivedAssetSchema),
}).register(dsbunnyRegistry, {
    id: 'ListDerivedAssetsResponseSchema',
    description: 'Active derived assets for an asset',
});
export const FindDerivedAssetBodySchema = z.object({
    '@type': z.literal('FindDerivedAssetBody'),
    content_type: DerivedAssetSchema.shape.content_type,
    filters: DerivedAssetSchema.shape.filters,
    resolution: DerivedAssetSchema.shape.resolution,
}).register(dsbunnyRegistry, {
    id: 'FindDerivedAssetBodySchema',
    description: 'Find a derived asset by content type, filters and resolution',
});
export const FindDerivedAssetResponseSchema = z.object({
    '@type': z.literal('FindDerivedAssetResponse'),
    derived_asset_id: z.uuid().nullable(),
}).register(dsbunnyRegistry, {
    id: 'FindDerivedAssetResponseSchema',
    description: 'The ID of the matching active derived asset, or null',
});
export const ListDeletedAssetsResponseSchema = z.object({
    '@type': z.literal('ListDeletedAssetsResponse'),
    assets: z.array(AssetSchema),
    next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
    id: 'ListDeletedAssetsResponseSchema',
    description: 'List deleted assets response schema',
});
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
export const GetAssetAvailabilityResponseSchema = z.object({
    '@type': z.literal('GetAssetAvailabilityResponse'),
    is_available: z.boolean()
        .describe('Indicates if the asset name is available'),
}).register(dsbunnyRegistry, {
    id: 'GetAssetAvailabilityResponseSchema',
    description: 'Get asset availability response schema',
});
export const GetAssetResponseSchema = z.object({
    '@type': z.literal('GetAssetResponse').optional(),
    asset: AssetSchema,
}).register(dsbunnyRegistry, {
    id: 'GetAssetResponseSchema',
    description: 'Get asset response schema',
});
export const DeleteAssetResponseSchema = z.object({
    '@type': z.literal('DeleteAssetResponse'),
}).register(dsbunnyRegistry, {
    id: 'DeleteAssetResponseSchema',
    description: 'Delete asset response schema',
});
export const RecoverAssetBodySchema = z.object({
    '@type': z.literal('RecoverAssetBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'RecoverAssetBodySchema',
    description: 'Recover asset body schema',
});
export const RecoverAssetResponseSchema = z.object({
    '@type': z.literal('RecoverAssetResponse'),
    asset: AssetSchema,
}).register(dsbunnyRegistry, {
    id: 'RecoverAssetResponseSchema',
    description: 'Recover asset response schema',
});
export const GetAssetDownloadLocationResponseSchema = z.object({
    '@type': z.literal('GetAssetDownloadLocationResponse'),
    presigned_url: PresignedUrlSchema
        .describe('Presigned URL for downloading the asset'),
}).register(dsbunnyRegistry, {
    id: 'GetAssetDownloadLocationResponseSchema',
    description: 'Get download location response schema',
});
export const PatchAssetBodySchema = z.object({
    '@type': z.literal('PatchAssetBody'),
    patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
    id: 'PatchAssetBodySchema',
    description: 'Patch asset body schema',
});
export const PatchAssetResponseSchema = z.object({
    '@type': z.literal('PatchAssetResponse'),
    asset: AssetSchema,
}).register(dsbunnyRegistry, {
    id: 'PatchAssetResponseSchema',
    description: 'Patch asset response schema',
});
export const ListAssetPostersResponseSchema = z.object({
    '@type': z.literal('ListAssetPostersResponse'),
    posters: z.array(PresignedIndexedUrlSchema)
        .describe('List of presigned URLs for asset posters'),
}).register(dsbunnyRegistry, {
    id: 'ListAssetPostersResponseSchema',
    description: 'List asset posters response schema',
});
export const GetAssetPosterResponseSchema = z.object({
    '@type': z.literal('GetAssetPosterResponse'),
    presigned_url: PresignedUrlSchema
        .describe('Presigned URL for the asset poster'),
}).register(dsbunnyRegistry, {
    id: 'GetAssetPosterResponseSchema',
    description: 'Get asset poster response schema',
});
export const GetAssetThumbnailResponseSchema = z.object({
    '@type': z.literal('GetAssetThumbnailResponse'),
    presigned_url: PresignedUrlSchema
        .describe('Presigned URL for the asset thumbnail'),
}).register(dsbunnyRegistry, {
    id: 'GetAssetThumbnailResponseSchema',
    description: 'Get asset thumbnail response schema',
});
export const RecreateAssetMetadataBodySchema = z.object({
    '@type': z.literal('RecreateAssetMetadataBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'RecreateAssetMetadataBodySchema',
    description: 'Recreate asset metadata body schema',
});
export const RecreateAssetMetadataResponseSchema = z.object({
    '@type': z.literal('RecreateAssetMetadataResponse'),
}).register(dsbunnyRegistry, {
    id: 'RecreateAssetMetadataResponseSchema',
    description: 'Recreate asset metadata response schema',
});
export const RecreateAssetAnimatedPosterBodySchema = z.object({
    '@type': z.literal('RecreateAssetAnimatedPosterBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'RecreateAssetAnimatedPosterBodySchema',
    description: 'Recreate asset animated poster body schema',
});
export const RecreateAssetAnimatedPosterResponseSchema = z.object({
    '@type': z.literal('RecreateAssetAnimatedPosterResponse'),
}).register(dsbunnyRegistry, {
    id: 'RecreateAssetAnimatedPosterResponseSchema',
    description: 'Recreate asset animated poster response schema',
});
export const RecreateAssetPosterSeriesBodySchema = z.object({
    '@type': z.literal('RecreateAssetPosterSeriesBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'RecreateAssetPosterSeriesBodySchema',
    description: 'Recreate asset poster series body schema',
});
export const RecreateAssetPosterSeriesResponseSchema = z.object({
    '@type': z.literal('RecreateAssetPosterSeriesResponse'),
}).register(dsbunnyRegistry, {
    id: 'RecreateAssetPosterSeriesResponseSchema',
    description: 'Recreate asset poster series response schema',
});
export const RecreateAssetTileSeriesBodySchema = z.object({
    '@type': z.literal('RecreateAssetTileSeriesBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'RecreateAssetTileSeriesBodySchema',
    description: 'Recreate asset tile series body schema',
});
export const RecreateAssetTileSeriesResponseSchema = z.object({
    '@type': z.literal('RecreateAssetTileSeriesResponse'),
}).register(dsbunnyRegistry, {
    id: 'RecreateAssetTileSeriesResponseSchema',
    description: 'Recreate asset tile series response schema',
});
export const RecreateAssetPrevueBodySchema = z.object({
    '@type': z.literal('RecreateAssetPrevueBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'RecreateAssetPrevueBodySchema',
    description: 'Recreate asset prevue body schema',
});
export const RecreateAssetPrevueResponseSchema = z.object({
    '@type': z.literal('RecreateAssetPrevueResponse'),
}).register(dsbunnyRegistry, {
    id: 'RecreateAssetPrevueResponseSchema',
    description: 'Recreate asset prevue response schema',
});
export const RecreateAssetPosterBodySchema = z.object({
    '@type': z.literal('RecreateAssetPosterBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'RecreateAssetPosterBodySchema',
    description: 'Recreate asset poster body schema',
});
export const RecreateAssetPosterResponseSchema = z.object({
    '@type': z.literal('RecreateAssetPosterResponse'),
}).register(dsbunnyRegistry, {
    id: 'RecreateAssetPosterResponseSchema',
    description: 'Recreate asset poster response schema',
});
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
export const GetUploadResponseSchema = z.object({
    '@type': z.literal('GetUploadResponse'),
    upload: UploadSchema,
}).register(dsbunnyRegistry, {
    id: 'GetUploadResponseSchema',
    description: 'Get upload response schema',
});
export const CreateUploadVersionBodySchema = z.object({
    '@type': z.literal('CreateUploadVersionBody'),
    client_request_token: z.string().max(64).optional()
        .describe('Client request token for short-term idempotency.'),
    filename: z.string()
}).register(dsbunnyRegistry, {
    id: 'CreateUploadVersionBodySchema',
    description: 'Create upload version body schema',
});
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
export const CreateUploadUrlBodySchema = z.object({
    '@type': z.literal('CreateUploadUrlBody'),
    part_number: z.number()
        .describe('Part number for the upload.'),
}).register(dsbunnyRegistry, {
    id: 'CreateUploadUrlBodySchema',
    description: 'Create upload URL body schema',
});
export const CreateUploadUrlResponseSchema = z.object({
    '@type': z.literal('CreateUploadUrlResponse'),
    presigned_url: PresignedUrlSchema
        .describe('Presigned URL for uploading the asset.'),
}).register(dsbunnyRegistry, {
    id: 'CreateUploadUrlResponseSchema',
    description: 'Create upload URL response schema',
});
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
export const UploadPartResponseSchema = z.object({
    '@type': z.literal('UploadPartResponse'),
}).register(dsbunnyRegistry, {
    id: 'UploadPartResponseSchema',
    description: 'Upload part response schema',
});
export const PatchUploadBodySchema = z.object({
    '@type': z.literal('PatchUploadBody'),
    patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
    id: 'PatchUploadBodySchema',
    description: 'Patch upload body schema',
});
export const PatchUploadResponseSchema = z.object({
    '@type': z.literal('PatchUploadResponse'),
    upload: UploadSchema
        .describe('The patched upload object.'),
}).register(dsbunnyRegistry, {
    id: 'PatchUploadResponseSchema',
    description: 'Patch upload response schema',
});
export const UploadCompleteBodySchema = z.object({
    '@type': z.literal('UploadCompleteBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'UploadCompleteBodySchema',
    description: 'Upload complete body schema',
});
export const UploadCompleteResponseSchema = z.object({
    '@type': z.literal('UploadCompleteResponse'),
}).register(dsbunnyRegistry, {
    id: 'UploadCompleteResponseSchema',
    description: 'Upload complete response schema',
});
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
export const CreateAssetFromUploadBodySchema = z.object({
    '@type': z.literal('CreateAssetFromUploadBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'CreateAssetFromUploadBodySchema',
    description: 'Create asset from upload body schema',
});
export const CreateAssetFromUploadResponseSchema = z.object({
    '@type': z.literal('CreateAssetFromUploadResponse'),
    asset: AssetSchema,
}).register(dsbunnyRegistry, {
    id: 'CreateAssetFromUploadResponseSchema',
    description: 'Create asset from upload response schema',
});
export const CreateAssetFromUploadVersionBodySchema = z.object({
    '@type': z.literal('CreateAssetFromUploadVersionBody'),
}).optional().register(dsbunnyRegistry, {
    id: 'CreateAssetFromUploadVersionBodySchema',
    description: 'Create asset from upload version body schema',
});
export const CreateAssetFromUploadVersionResponseSchema = z.object({
    '@type': z.literal('CreateAssetFromUploadVersionResponse'),
    asset: AssetSchema,
}).register(dsbunnyRegistry, {
    id: 'CreateAssetFromUploadVersionResponseSchema',
    description: 'Create asset from upload version response schema',
});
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
export const CreateDerivedAssetFromUploadResponseSchema = z.object({
    '@type': z.literal('CreateDerivedAssetFromUploadResponse'),
    derived_asset: DerivedAssetSchema,
}).register(dsbunnyRegistry, {
    id: 'CreateDerivedAssetFromUploadResponseSchema',
    description: 'Create derived asset from upload response schema',
});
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
const DamStandardAssetResponseSchema = z.union([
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
export const DamAssetResponseSchema = z.union([
    DamStandardAssetResponseSchema,
    ListDerivedAssetsResponseSchema,
    FindDerivedAssetResponseSchema,
]).register(dsbunnyRegistry, {
    id: 'DamAssetResponseSchema',
    description: 'DAM asset response schema'
});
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
// #endregion
export const UploadIdParamsSchema = z.object({
    upload_id: z.string(),
}).register(dsbunnyRegistry, {
    id: 'UploadIdParamsSchema',
    description: 'UploadIdParams schema',
});
export const AssetIdParamsSchema = z.object({
    asset_id: z.string(),
}).register(dsbunnyRegistry, {
    id: 'AssetIdParamsSchema',
    description: 'AssetIdParams schema',
});
export const DerivedAssetParamsSchema = z.object({
    asset_id: z.string(),
    derived_asset_id: z.uuid(),
}).register(dsbunnyRegistry, {
    id: 'DerivedAssetParamsSchema',
    description: 'Source and derived asset IDs',
});
export const AssetVersionParamsSchema = z.object({
    asset_id: z.string(),
    version_number: z.string()
}).register(dsbunnyRegistry, {
    id: 'AssetVersionParamsSchema',
    description: 'AssetVersionParams schema',
});
export const AssetUploadParamsSchema = z.object({
    asset_id: z.string(),
    upload_id: z.string()
}).register(dsbunnyRegistry, {
    id: 'AssetUploadParamsSchema',
    description: 'AssetUploadParams schema',
});
// Query parameters must use snake_case for code legibility.
export const GetAssetQuerySchema = z.object({
    projection: z.array(z.string()).optional(),
}).register(dsbunnyRegistry, {
    id: 'GetAssetQuerySchema',
    description: 'GetAssetQuery schema',
});
export const PollUploadQuerySchema = z.object({
    upload_id: z.array(z.string()),
}).register(dsbunnyRegistry, {
    id: 'PollUploadQuerySchema',
    description: 'PollUploadQuery schema',
});
export const ListUploadsQuerySchema = z.object({
    upload_id: z.array(z.string()),
}).register(dsbunnyRegistry, {
    id: 'ListUploadsQuerySchema',
    description: 'ListUploadsQuery schema',
});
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
export const GetAssetSuggestionsQuerySchema = z.object({
    q: z.string(),
}).register(dsbunnyRegistry, {
    id: 'GetAssetSuggestionsQuerySchema',
    description: 'GetAssetSuggestionsQuery schema',
});
export const GetAssetAvailabilityQuerySchema = z.object({
    name: z.string(),
}).register(dsbunnyRegistry, {
    id: 'GetAssetAvailabilityQuerySchema',
    description: 'GetAssetAvailabilityQuery schema',
});
export const GetAssetDownloadLocationQuerySchema = z.object({
    version: z.string().optional(),
}).register(dsbunnyRegistry, {
    id: 'GetAssetDownloadLocationQuerySchema',
    description: 'GetAssetDownloadLocationQuery schema',
});
export const ListAssetPostersQuerySchema = z.object({
    quality: z.string(),
}).register(dsbunnyRegistry, {
    id: 'ListAssetPostersQuerySchema',
    description: 'ListAssetPostersQuery schema',
});
export const GetAssetThumbnailQuerySchema = z.object({
    version: z.string().optional(),
}).register(dsbunnyRegistry, {
    id: 'GetAssetThumbnailQuerySchema',
    description: 'GetAssetThumbnailQuery schema',
});
export const CreateAssetFromUploadQuerySchema = z.object({
    projection: z.string(),
}).register(dsbunnyRegistry, {
    id: 'CreateAssetFromUploadQuerySchema',
    description: 'CreateAssetFromUploadQuery schema',
});
export const CreateAssetFromUploadVersionQuerySchema = z.object({
    projection: z.string(),
}).register(dsbunnyRegistry, {
    id: 'CreateAssetFromUploadVersionQuerySchema',
    description: 'CreateAssetFromUploadVersionQuery schema',
});
//# sourceMappingURL=api.schema.js.map