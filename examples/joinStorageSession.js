/**
 * This function calls joinStorageSession.
 */
async function joinStorageSessionManually(formValues) {
    $('#logs-header')[0].scrollIntoView({
        block: 'start',
    });

    try {
        console.log('[JOIN_STORAGE_SESSION] Calling JoinStorageSession for channel', formValues.channelName);

        // Create KVS client
        const kinesisVideoClient = new AWS.KinesisVideo.KinesisVideoClient({
            region: formValues.region,
            credentials: {
                accessKeyId: formValues.accessKeyId,
                secretAccessKey: formValues.secretAccessKey,
                sessionToken: formValues.sessionToken,
            },
            endpoint: formValues.endpoint,
            useDualstackEndpoint: formValues.useDualStackEndpoints,
        });

        // Step 1: Obtain the ARN of the Signaling Channel
        const describeSignalingChannelResponse = await kinesisVideoClient
            .send(new AWS.KinesisVideo.DescribeSignalingChannelCommand({
                ChannelName: formValues.channelName,
            }));
        const channelARN = describeSignalingChannelResponse.ChannelInfo.ChannelARN;

        // Step 2: Obtain the WEBRTC endpoint
        const getSignalingChannelEndpointResponse = await kinesisVideoClient
            .send(new AWS.KinesisVideo.GetSignalingChannelEndpointCommand({
                ChannelARN: channelARN,
                SingleMasterChannelEndpointConfiguration: {
                    Protocols: ['WEBRTC'],
                    Role: KVSWebRTC.Role.MASTER,
                },
            }));
        const webrtcEndpoint = getSignalingChannelEndpointResponse.ResourceEndpointList[0].ResourceEndpoint;

        const kinesisVideoWebRTCStorageClient = new AWS.KinesisVideoWebRTCStorage.KinesisVideoWebRTCStorageClient({
            region: formValues.region,
            credentials: {
                accessKeyId: formValues.accessKeyId,
                secretAccessKey: formValues.secretAccessKey,
                sessionToken: formValues.sessionToken,
            },
            endpoint: webrtcEndpoint,
            maxAttempts: 1,
            requestHandler: {
                requestTimeout: retryIntervalForJoinStorageSession,
            },
            // The WebRTC endpoint doesn't expose its Date header to the page, so this client
            // can't correct a skewed clock. Use the KinesisVideo client's clock offset instead.
            systemClockOffset: kinesisVideoClient.config.systemClockOffset,
        });

        // Step 3. Call JoinStorageSession
        await kinesisVideoWebRTCStorageClient
            .send(new AWS.KinesisVideoWebRTCStorage.JoinStorageSessionCommand({
                channelArn: channelARN,
            }));

        console.log('[JOIN_STORAGE_SESSION] Finished invoking JoinStorageSession for channel', formValues.channelName);
    } catch (e) {
        console.error('[JOIN_STORAGE_SESSION] Encountered error:', e);
    }
}
