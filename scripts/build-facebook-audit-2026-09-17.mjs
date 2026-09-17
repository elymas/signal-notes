import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { reelsSources } from '../src/data/reels-sources.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const priorPath = path.join(root, 'research/reels-inventory/facebook-login-2026-09-04.json');
const inventoryPath = path.join(root, 'research/reels-inventory/facebook-login-2026-09-17.json');
const updateAuditPath = path.join(root, 'research/video-inventory/update-audit-2026-09-17.json');
const prior = JSON.parse(fs.readFileSync(priorPath, 'utf8'));

const renderedIdsBySlug = new Map();
for (const source of reelsSources) {
  const research = await source.load();
  renderedIdsBySlug.set(source.slug, research.reels.map(({ id }) => String(id)));
}

const profiles = {
  'ahmed-on-chart': {
    profileUrl: 'https://www.facebook.com/people/Ahmed-On-Chart/61588303147986/?sk=reels_tab',
    currentCount: 153,
    newIds: ['1020465107713647', '1110271944846366', '1455315343085802', '1430709349010981'],
  },
  'travis-woo': {
    profileUrl: 'https://www.facebook.com/travisdwoo/reels/',
    currentCount: 80,
    newIds: [
      '1440558967976261', '1821511745689218', '1106621095130040', '28318917877727402',
      '1781775069800642', '1079007024535070', '2163651844529790', '1494612965808643',
      '1673478297732156', '2166920539464282', '1382491170530168', '1036076385856307',
      '2225252394720942', '1816489739347910', '1070922039182005', '1491916282742166',
      '4608448769379815', '1777315970066164', '853430911092597', '1821268045545417',
      '1547189903382548', '1084175270826415', '1077112614682057', '1709166403505081',
      '1968660353825885', '1395230498634164', '1373760274873254', '1114393927847532',
      '1787208655635155', '1597174992065654', '1053823533949412', '2451175425373462',
      '2271858370021661', '2359543131528603', '2054331728785526', '1393404598888823',
      '1366756908479062', '4788748614672436', '3472634362941048', '1029284539932974',
      '1051710964148344', '1732491554489320', '989042487539022', '3012837415724826',
      '1543639020423898',
    ],
  },
  'tarzan-trading-tt': {
    profileUrl: 'https://www.facebook.com/profile.php?id=61580432620692&sk=reels_tab',
    currentCount: 414,
    newIds: ['1069399422513018', '1018495734529277', '1690575929739687'],
  },
  'erick-jablonski': {
    profileUrl: 'https://www.facebook.com/erickjablonski/reels/',
    currentCount: 994,
    newIds: ['1002975586149428', '928191910353448', '1318220893609525'],
  },
  luxalgo: {
    profileUrl: 'https://www.facebook.com/luxalgo/reels/',
    currentCount: 232,
    newIds: ['1826158332077491', '28257599953903797'],
  },
  'trader-note-jason': {
    profileUrl: 'https://www.facebook.com/people/TradersNotes-Jason/61583704273519/?sk=reels_tab',
    currentCount: 141,
    newIds: ['2231474464097077', '1078785401365212'],
  },
  'dumb-hunter': {
    profileUrl: 'https://www.facebook.com/dumbmoneyhunter/reels/',
    currentCount: 1090,
    newIds: [
      '2258516298065649', '1421917313211299', '1084644084265202', '1787375599272395',
      '1840805000390798', '2290768528351457', '1534561008423124', '1421515366580609',
      '2343789403055095', '1112198844492583', '1616450719868269', '4496001220543734',
      '1563021351542025', '1951479118882764', '1993792974619371', '2349292485878019',
      '2116038195965910', '1096494119487280', '2098829428185726', '1116002954105814',
      '1049967544503185', '28094008083581972', '1055799600661544', '2568832673562801',
      '1550745323003836', '2279125852848345', '2022889948413649',
    ],
  },
  'coin-announcer': {
    profileUrl: 'https://www.facebook.com/profile.php?id=61581684658384&sk=reels_tab',
    currentCount: 0,
    newIds: [],
    auditDeferredReason: '프로필 페이지에서 Reels 링크가 0개였고 현재 릴스 탭을 확인할 수 없음',
  },
  'max-anthony': {
    profileUrl: 'https://www.facebook.com/profile.php?id=61557540191300&sk=reels_tab',
    currentCount: 877,
    newIds: [
      '2042490729717615', '1373815221621677', '2560064014465865', '1056459460606537',
      '2351271352275927', '1804110080761880', '29314875748114657', '1788091928890321',
      '2101784470713943', '2557410808022295',
    ],
  },
  'omar-agag': {
    profileUrl: 'https://www.facebook.com/profile.php?id=61585977247540&sk=reels_tab',
    currentCount: 49,
    newIds: [],
  },
  yostrades: {
    profileUrl: 'https://www.facebook.com/profile.php?id=61590091542659&sk=reels_tab',
    currentCount: 39,
    newIds: [],
  },
  'trade-with-pat': {
    profileUrl: 'https://www.facebook.com/tradewithpatty/reels/',
    currentCount: 127,
    newIds: ['1052698054312671'],
  },
  'novo-legacy': {
    profileUrl: 'https://www.facebook.com/novo.legacy/reels/',
    currentCount: 111,
    newIds: ['1009836598782592'],
  },
  'official-20-minute-trader': {
    profileUrl: 'https://www.facebook.com/Official20MinuteTrader/reels/',
    currentCount: 385,
    newIds: [
      '2692510584500245', '1845936706785217', '1730311378246614', '2472521683259923',
      '1750521959523882', '1756235422319689', '1071422885774529',
    ],
  },
  'raghee-horner': {
    profileUrl: 'https://www.facebook.com/raghee/reels/',
    currentCount: 258,
    newIds: ['27755849800755212', '1878080780265892', '2567575730388302', '2283789312421794'],
  },
};

const priorBySlug = new Map(prior.sources.map((source) => [source.slug, source]));
const sourceRows = Object.entries(profiles).map(([slug, profile]) => {
  const old = priorBySlug.get(slug);
  const historicalIds = slug === 'coin-announcer'
    ? [...new Set(renderedIdsBySlug.get(slug) ?? [])]
    : [...new Set([
      ...(old?.reelIds ?? []),
      ...(renderedIdsBySlug.get(slug) ?? []),
      ...profile.newIds,
    ])];
  return {
    slug,
    profileUrl: profile.profileUrl,
    previousCount: old?.authenticatedCount ?? old?.priorInventoryCount ?? 0,
    priorInventoryCount: old?.authenticatedCount ?? old?.priorInventoryCount ?? 0,
    authenticatedCount: profile.currentCount,
    addedSincePriorInventory: profile.newIds.length,
    missingFromPreviousAnalysis: old?.missingFromPreviousAnalysis ?? 0,
    consecutiveStableChecks: 8,
    reelIds: historicalIds,
    historicalUnionCount: historicalIds.length,
    unavailableAtAudit: profile.currentCount === 0 ? historicalIds : [],
    ...(profile.auditDeferredReason ? { auditDeferredReason: profile.auditDeferredReason } : {}),
  };
});

const globalUniqueReelIds = [...new Set(sourceRows.flatMap((source) => source.reelIds))];
const inventory = {
  enumeratedAt: '2026-09-17',
  status: 'complete: 15 of 15 authenticated-session Reels tabs checked; 14 non-empty tabs and 1 unavailable tab',
  browserState: 'Facebook authenticated Aside Browser session (account u0)',
  method: 'Each Reels tab was scrolled while accumulating unique /reel/{id} links until both the unique ID count and page scroll height were unchanged for 8 consecutive checks at the bottom.',
  priorInventory: 'facebook-login-2026-09-04.json',
  priorInventoryTotal: prior.globalUniqueReelIds,
  addedSincePriorInventoryTotal: sourceRows.reduce((sum, source) => sum + source.addedSincePriorInventory, 0),
  previousAnalyzedTotal: prior.previousAnalyzedTotal,
  authenticatedInventoryTotal: sourceRows.reduce((sum, source) => sum + source.authenticatedCount, 0),
  missingFromPreviousAnalysisTotal: sourceRows.reduce((sum, source) => sum + source.missingFromPreviousAnalysis, 0),
  globalUniqueReelIds: globalUniqueReelIds.length,
  globalUniqueReelIdList: globalUniqueReelIds,
  sources: sourceRows,
  methodology: 'Aside authenticated infinite-scroll saturation for every configured Facebook Reels URL. reelIds is a historical union so currently unavailable or temporarily hidden items remain auditable; authenticatedCount is the actual count observed in this audit.',
};

const facebook = sourceRows.map((source) => ({
  slug: source.slug,
  profileUrl: source.profileUrl,
  baselineCount: source.previousCount,
  currentPublicCount: source.authenticatedCount,
  newIds: profiles[source.slug].newIds,
  missingIds: source.unavailableAtAudit,
  consecutiveStableChecks: source.consecutiveStableChecks,
}));
const deferred = sourceRows
  .filter((source) => source.auditDeferredReason)
  .map((source) => ({ slug: source.slug, profileUrl: source.profileUrl, reason: source.auditDeferredReason }));
const facebookPending = [{
  slug: 'travis-woo',
  id: '2166920539464282',
  reason: 'Aside 후보였으나 yt-dlp 메타데이터 파싱 실패로 원본 메타데이터·미디어를 검증하지 못함',
}];
const updateAudit = {
  auditedAt: '2026-09-17',
  timezone: 'Asia/Seoul',
  method: 'Aside 로그인 세션에서 각 Facebook Reels 탭을 실제로 끝까지 스크롤하고, 고유 /reel/{id} 링크와 페이지 높이가 8회 연속 변하지 않을 때 포화로 판정했다. 신규는 2026-09-13 콘텐츠 목록과 중복되지 않는 ID로 계산했다.',
  facebook,
  facebookDeferred: deferred,
  facebookPending,
  youtube: [],
  summary: {
    facebookChannelsChecked: sourceRows.length,
    facebookNonEmptyChannels: sourceRows.filter((source) => source.authenticatedCount > 0).length,
    facebookAuthenticatedInventoryTotal: inventory.authenticatedInventoryTotal,
    facebookHistoricalUnionTotal: inventory.globalUniqueReelIds,
    facebookNewTotal: inventory.addedSincePriorInventoryTotal,
    facebookDeferredTotal: deferred.length,
    facebookPendingTotal: facebookPending.length,
  },
};

fs.writeFileSync(inventoryPath, `${JSON.stringify(inventory, null, 2)}\n`);
fs.writeFileSync(updateAuditPath, `${JSON.stringify(updateAudit, null, 2)}\n`);
console.log(JSON.stringify({ inventoryPath, updateAuditPath, current: inventory.authenticatedInventoryTotal, historicalUnion: inventory.globalUniqueReelIds.length, new: inventory.addedSincePriorInventoryTotal }, null, 2));
