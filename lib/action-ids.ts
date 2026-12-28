/**
 * Server-Action ids of the original Next.js build.
 *
 * The client chunks in /public were compiled by Next from `createServerReference(id, ...)`
 * calls.  The id is what the browser sends in the `Next-Action` header; the table below maps
 * every id back to the action name implemented in ./actions.ts, so calls coming from the
 * pre-rendered pages are routed to the right implementation.
 */
export const ACTION_IDS: Record<string, string> = {
  blockChannelLink: '60d99a4e431ea81bfa63f4c26a35acd97bc709c966',
  deleteFeedbackAction: '4012ed8b17add6f1e8770b40b9f8a847575e3558ab',
  deleteReplyAction: '60564df515f58f9b2d89617c800d48eac360a77b34',
  deployMassReaction: '7066bcc9381a8ed974e57d5cd4f074ea8868023e5e',
  fetchActiveBotsCount: '00c8f8878714fe14c4d814b40937b8e8bc85b9d614',
  fetchAnalysisData: '008ca7982b85b0a34a27def2c072241ce73e03684c',
  fetchChannelDetails: '4050995211bdb47d01ceb752e261b34ef3909fae85',
  fetchMyStatus: '0033f207e8213771ee658960d898154aec020ac9bb',
  generatePairingCode: '4033037e527d47daafed861c641ea3b5943e157d95',
  generateQrCode: '001049288d123098df5701279517f5e97699751976',
  getActiveManualAd: '0042bbdbb051e56c5dad39e5e952e444611f345d73',
  getAdsForViewer: '0051292f0a629911e7aa22f0e4316bb4bf28b225a0',
  getApiPageData: '00eaed22bc83d6c8f0900224d478ee7d50c567d727',
  getBotData: '003943f2cec314624e9a9bcfcc8125ffbe29b69240',
  getHeaderUser: '0024f7d099f638783cfc13988c530c88cfe3a40b68',
  getMyChannelBlocks: '0023e49dd2cd656e0f993fcaef0a17c8aaaaad18a9',
  getPublicHomeAds: '007f805fd517b884ca3b9c545656fd4bd383d0dd98',
  getQrStatus: '602c539bd76aaeeef1f8e71ef393270f46446f50ef',
  getSreactSettings: '00221b4d22771757b524f1fdc71cd6a4264692197f',
  getTurnstileSiteKey: '00012898e85c50e420002d3e9a4a051081262028dd',
  getUnbanInfo: '001dd9887190a3fe1a6cc64c9008f1b52500f1ed7b',
  getUserProfileData: '78cf727f77dd88936d2e4887c3ddafd9e243df1de9',
  likeReplyAction: '60a92d7c99d5d5d52a7a427914d1151bf9885524bc',
  listFeedbackAction: '0046ce9ddbf98c71b5377664caf4edab542284a7d2',
  loginToDashboard: '60364df9a4cd45fc79b34089bffb613282949be930',
  logoutUser: '00b0adba2d0e51d4b8c2a84643b9f5d5f208fa183e',
  postFeedbackAction: '4040274cb98c01465aaa5b2ff001423e1229ad38f6',
  reactFeedbackAction: '600770ce337313f43ca6dea8022487c1620e569b1f',
  removeAutoReactChannel: '00558bb67d0e3829e5a8db7fb9b0354fe02e2c3b48',
  replyFeedbackAction: '603a1871070f12cc62266297e2c94aa93297885087',
  requestFullDpPairCode: '40a1ce446f5eb90cc970c835b67b96c0c8e867ce88',
  resetSreactSettings: '0081056727ef0a2fa3f18c344aa9c9074fbd13fdb5',
  resolveAutoReactChannel: '403cc78039e1f1f2962771a1331e93b5153d14b761',
  rewardBotActivation: '40cc2ef449ab7025b541e61d67495d887e8df30424',
  runFullDpApi: '40d15ce7d95aa2f4f9e783c81f63285875f41ec9d9',
  saveAutoReactChannel: '4099a7fa801f8295ca16f19699df2466e73dc5cb28',
  searchChannelUnban: '40ed3f2d48e3d58c27b93e987cf30695854a422a5b',
  submitMassVote: '70f344274a3e84fb7dbbbaad7bcdaff46f7281ef0d',
  togglePinAction: '404e38882df754b521f672b2fe77e1b23afdffd3ec',
  updateBotSettings: '40b18a54f95c60a3b749f9f8da38ed1c38256916b7',
  updateSreactSettings: '60382c8f88c6b66128ddee014c705446bdb398e368',
  uploadFullDpPhoto: '40506a3c3fc442890498a147324d056f3a97347cc0',
  warmFullDpService: '000caaea954c4bb684460f910be977a8ba8df610aa',
};

export const ID_TO_ACTION: Record<string, string> = Object.fromEntries(
  Object.entries(ACTION_IDS).map(([name, id]) => [id, name]),
);

export const ACTION_NAMES = Object.keys(ACTION_IDS);
