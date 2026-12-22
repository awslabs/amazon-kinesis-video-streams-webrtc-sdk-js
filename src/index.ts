/*!
Amazon Kinesis Video Streams WebRTC SDK for JavaScript
Copyright 2019-2019 Amazon.com, Inc. or its affiliates. All Rights Reserved.

This product includes software developed at
Amazon Web Services, Inc. (http://aws.amazon.com/).
*/
export { Role } from './Role';
export { SignalingClient } from './SignalingClient';
export { SigV4RequestSigner } from './SigV4RequestSigner';
export { QueryParams } from './QueryParams';
export { RequestSigner } from './RequestSigner';
export { generateStunUrl, FipsConfig } from './FipsUtils';

// `as string` keeps the published type `string` instead of a literal type.
export const VERSION = '2.9.0' as string;
