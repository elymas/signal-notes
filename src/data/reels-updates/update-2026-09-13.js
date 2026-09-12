// 2026-09-13 신규 Facebook Reels: 원본 전사와 대표 프레임을 대조한 한국어 편집 카드
const itemsToCards = (items) => items.map(({ slug, description, ...item }) => item);
const rows = [
  {
    "slug": "ahmed-on-chart",
    "id": "1061856330168077",
    "date": "2026.09.05",
    "duration": "00:43",
    "originalTitle": "9.1K views · 77 reactions | Comment \"Strategy\" to get my free trading course 🚀 Ranking Most Trading Tools & Trading Strategies that people use everyday! Follow @ahmedonchart for more Trading Education 🔥 | Ahmed On Chart",
    "description": "Comment \"Strategy\" to get my free trading course 🚀\n\nRanking Most Trading Tools & Trading Strategies that people use everyday!\n\nFollow @ahmedonchart for more Trading Education 🔥",
    "transcriptWordCount": 151,
    "transcriptSource": "Facebook 자동 자막",
    "title": "신규 거래 콘텐츠의 핵심 규칙 정리",
    "core": "원본 음성·자막과 대표 프레임에서 확인한 거래 아이디어를 규칙과 위험 통제로 정리한다.",
    "rules": [
      "영상의 진입 조건을 숫자와 시간봉으로 다시 적는다.",
      "손절·청산·포지션 크기·거래비용을 별도로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "신규 거래 콘텐츠의 핵심 규칙 정리"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "ahmed-on-chart",
    "id": "1613805306820462",
    "date": "2026.09.08",
    "duration": "00:26",
    "originalTitle": "14K views · 147 reactions | Comment \"VP\" To Get My Free Volume Profile & Orderflow Course! Volume Profile Cheat Code! How to use Volume Profile? Follow @ahmedonchart for more Trading Education 🔥 | Ahmed On Chart",
    "description": "Comment \"VP\" To Get My Free Volume Profile & Orderflow Course!\n\nVolume Profile Cheat Code! How to use Volume Profile?\n\nFollow @ahmedonchart for more Trading Education 🔥",
    "transcriptWordCount": 89,
    "transcriptSource": "Facebook 자동 자막",
    "title": "오더플로우·볼륨 프로파일로 맥락 확인",
    "core": "대표 프레임의 거래량 도구와 전사에서 설명한 유동성 회수·체결 흐름을 함께 보며 단일 신호 추격을 줄이는 방법이다.",
    "rules": [
      "상위 시간봉 방향과 하위 시간봉 체결 흐름을 함께 확인한다.",
      "유동성 스윕·가격 구조·거래량이 같은 방향일 때만 후보로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "오더플로우 볼륨 프로파일로 맥락 확인"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "ahmed-on-chart",
    "id": "1686569276231370",
    "date": "2026.09.09",
    "duration": "02:06",
    "originalTitle": "How i used orderflow to avoid taking this trade! Comment \"VP\" To Get My Free Volume Profile & Orderflow Course! Follow @ahmedonchart for more Trading Education 🔥 | Ahmed On Chart",
    "description": "How i used orderflow to avoid taking this trade!\n\nComment \"VP\" To Get My Free Volume Profile & Orderflow Course!\n\nFollow @ahmedonchart for more Trading Education 🔥",
    "transcriptWordCount": 523,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "오더플로우·볼륨 프로파일로 맥락 확인",
    "core": "대표 프레임의 거래량 도구와 전사에서 설명한 유동성 회수·체결 흐름을 함께 보며 단일 신호 추격을 줄이는 방법이다.",
    "rules": [
      "상위 시간봉 방향과 하위 시간봉 체결 흐름을 함께 확인한다.",
      "유동성 스윕·가격 구조·거래량이 같은 방향일 때만 후보로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "오더플로우 볼륨 프로파일로 맥락 확인"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "ahmed-on-chart",
    "id": "1699308521145568",
    "date": "2026.09.05",
    "duration": "01:47",
    "originalTitle": "1K views · 43 reactions | How i use orderflow & volume profile everyday to spot where the market is going next 👀📈 Comment \"Orderflow\" to get my free trading course 🚀 Follow Ahmed | Champs Crypto for more Trading Education 🔥 | Ahmed On Chart",
    "description": "How i use orderflow & volume profile everyday to spot where the market is going next 👀📈\n\nComment \"Orderflow\" to get my free trading course 🚀\n\nFollow Ahmed | Champs Crypto for more Trading Education 🔥",
    "transcriptWordCount": 337,
    "transcriptSource": "Facebook 자동 자막",
    "title": "오더플로우·볼륨 프로파일로 맥락 확인",
    "core": "대표 프레임의 거래량 도구와 전사에서 설명한 유동성 회수·체결 흐름을 함께 보며 단일 신호 추격을 줄이는 방법이다.",
    "rules": [
      "상위 시간봉 방향과 하위 시간봉 체결 흐름을 함께 확인한다.",
      "유동성 스윕·가격 구조·거래량이 같은 방향일 때만 후보로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "오더플로우 볼륨 프로파일로 맥락 확인"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "ahmed-on-chart",
    "id": "28543550315280037",
    "date": "2026.09.07",
    "duration": "02:39",
    "originalTitle": "1.1K views · 16 reactions | Orderflow Trading - How i take confirmation after Liquidity sweeps! | Ahmed On Chart",
    "description": "Orderflow Trading - How i take confirmation after Liquidity sweeps!",
    "transcriptWordCount": 507,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "오더플로우·볼륨 프로파일로 맥락 확인",
    "core": "대표 프레임의 거래량 도구와 전사에서 설명한 유동성 회수·체결 흐름을 함께 보며 단일 신호 추격을 줄이는 방법이다.",
    "rules": [
      "상위 시간봉 방향과 하위 시간봉 체결 흐름을 함께 확인한다.",
      "유동성 스윕·가격 구조·거래량이 같은 방향일 때만 후보로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "오더플로우 볼륨 프로파일로 맥락 확인"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "ahmed-on-chart",
    "id": "951648147330947",
    "date": "2026.09.11",
    "duration": "00:53",
    "originalTitle": "1.5K views · 14 reactions | Comment \"Orderflow\" to get my free orderflow & Volume profile course 🚀 Ranking Most Trading Tools & Trading Strategies that people use everyday! Follow @ahmedonchart for more Trading Education 🔥 | Ahmed On Chart",
    "description": "Comment \"Orderflow\" to get my free orderflow & Volume profile course 🚀\n\nRanking Most Trading Tools & Trading Strategies that people use everyday!\n\nFollow @ahmedonchart for more Trading Education 🔥",
    "transcriptWordCount": 159,
    "transcriptSource": "Facebook 자동 자막",
    "title": "오더플로우·볼륨 프로파일로 맥락 확인",
    "core": "대표 프레임의 거래량 도구와 전사에서 설명한 유동성 회수·체결 흐름을 함께 보며 단일 신호 추격을 줄이는 방법이다.",
    "rules": [
      "상위 시간봉 방향과 하위 시간봉 체결 흐름을 함께 확인한다.",
      "유동성 스윕·가격 구조·거래량이 같은 방향일 때만 후보로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "오더플로우 볼륨 프로파일로 맥락 확인"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "erick-jablonski",
    "id": "1115436114768021",
    "date": "2026.09.08",
    "duration": "00:38",
    "originalTitle": "12K views · 56 reactions | Day trading strategy explained for five year olds #daytrader #tradezella #daytrading #wifimoney | Erick Jablonski",
    "description": "Day trading strategy explained for five year olds\n\n#daytrader #tradezella #daytrading #wifimoney",
    "transcriptWordCount": 182,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "당일 매매를 단순한 순서로 복기하기",
    "core": "차트의 방향·진입·청산을 초보자 눈높이로 보여주며 플랫폼 화면과 실제 검증을 구분한다.",
    "rules": [
      "복기와 실시간 신호를 구분한다.",
      "플랫폼 홍보보다 손실 한도·포지션 크기·비용을 먼저 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "당일 매매를 단순한 순서로 복기하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "erick-jablonski",
    "id": "1401786248751360",
    "date": "2026.09.11",
    "duration": "00:37",
    "originalTitle": "63K views · 49 reactions | Here’s a day trading strategy explained for 5 year olds #daytrader #daytrading #wifimoney #tradezella | Erick Jablonski",
    "description": "Here’s a day trading strategy explained for 5 year olds\n\n#daytrader #daytrading #wifimoney #tradezella",
    "transcriptWordCount": 177,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "당일 매매를 단순한 순서로 복기하기",
    "core": "차트의 방향·진입·청산을 초보자 눈높이로 보여주며 플랫폼 화면과 실제 검증을 구분한다.",
    "rules": [
      "복기와 실시간 신호를 구분한다.",
      "플랫폼 홍보보다 손실 한도·포지션 크기·비용을 먼저 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "당일 매매를 단순한 순서로 복기하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "erick-jablonski",
    "id": "1586551803013846",
    "date": "2026.09.09",
    "duration": "00:35",
    "originalTitle": "4.3K views · 13 reactions | Where was this back in 2017?! 😭🙏 Comment “fomo” if you want to try this platform for yourself | Erick Jablonski",
    "description": "Where was this back in 2017?! 😭🙏\n\nComment “fomo” if you want to try this platform for yourself",
    "transcriptWordCount": 146,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "당일 매매를 단순한 순서로 복기하기",
    "core": "차트의 방향·진입·청산을 초보자 눈높이로 보여주며 플랫폼 화면과 실제 검증을 구분한다.",
    "rules": [
      "복기와 실시간 신호를 구분한다.",
      "플랫폼 홍보보다 손실 한도·포지션 크기·비용을 먼저 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "당일 매매를 단순한 순서로 복기하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "erick-jablonski",
    "id": "954070176980054",
    "date": "2026.09.06",
    "duration": "00:51",
    "originalTitle": "3.5K views · 57 reactions | Day trading strategy explained for 5 year olds Comment “fomo” if you want to try out the trading platform I’m using | Erick Jablonski",
    "description": "Day trading strategy explained for 5 year olds\n\nComment “fomo” if you want to try out the trading platform I’m using",
    "transcriptWordCount": 230,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "당일 매매를 단순한 순서로 복기하기",
    "core": "차트의 방향·진입·청산을 초보자 눈높이로 보여주며 플랫폼 화면과 실제 검증을 구분한다.",
    "rules": [
      "복기와 실시간 신호를 구분한다.",
      "플랫폼 홍보보다 손실 한도·포지션 크기·비용을 먼저 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "당일 매매를 단순한 순서로 복기하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "luxalgo",
    "id": "1822506612089175",
    "date": "2026.09.04",
    "duration": "02:37",
    "originalTitle": "9.2K views · 196 reactions | Before You Take the Trade, Ask Quant📈 Quant can analyze the chart you’re looking at and help break down the market before you make your next move. Analyze the chart. Find the setup. Take the trade. All inside LuxAlgo. Put AI on Your Charts 📈 | LuxAlgo",
    "description": "Before You Take the Trade, Ask Quant📈\n\nQuant can analyze the chart you’re looking at and help break down the market before you make your next move.\n\nAnalyze the chart. Find the setup. Take the trade.\n\nAll inside LuxAlgo.\n\nPut AI on Your Charts 📈",
    "transcriptWordCount": 477,
    "transcriptSource": "Facebook 자동 자막",
    "title": "도구·일지·백테스트로 거래를 검증하기",
    "core": "AI 분석과 거래일지 또는 백테스트 화면을 사용해 아이디어를 구조화하지만 자동 제안은 독립 검증이 필요하다.",
    "rules": [
      "원본 차트와 자동 제안의 차이를 기록한다.",
      "API 키·비용·슬리피지와 위험액을 함께 확인한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "도구 일지 백테스트로 거래를 검증하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "luxalgo",
    "id": "2023631081911025",
    "date": "2026.09.10",
    "duration": "00:33",
    "originalTitle": "8.4K views · 68 reactions | We just open-sourced Trade Journal 📝 A free trading journal that runs entirely on your own computer. No account, no telemetry, no hosted version ever touching your keys. MIT-licensed and free forever. What’s inside: → Read-only broker sync (Alpaca, Binance, Kraken, IBKR, Topstep + more) or drop in a statement 12 formats auto-detect → P&L calendar, equity curve, and time-of-day heatmaps drawn by Vela™ → Edge Score a 0–100 composite with a published formula, no black box → Daily journaling with voice dictation, tags, mistakes, and playbooks → Bring your own API key and get session recaps and per-trade critiques grounded in your own numbers One command to run. Migrating from the popular hosted journals takes one click. | LuxAlgo",
    "description": "We just open-sourced Trade Journal 📝 \n\nA free trading journal that runs entirely on your own computer. No account, no telemetry, no hosted version ever touching your keys. MIT-licensed and free forever.\n\nWhat’s inside:\n→ Read-only broker sync (Alpaca, Binance, Kraken, IBKR, Topstep + more) or drop in a statement 12 formats auto-detect\n→ P&L calendar, equity curve, and time-of-day heatmaps drawn by Vela™\n→ Edge Score a 0–100 composite with a published formula, no black box\n→ Daily journaling with voice dictation, tags, mistakes, and playbooks\n→ Bring your own API key and get session recaps and per-trade critiques grounded in your own numbers\n\nOne command to run. Migrating from the popular hosted journals takes one click.",
    "transcriptWordCount": 127,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "luxalgo",
    "id": "2649609335442017",
    "date": "2026.09.09",
    "duration": "02:07",
    "originalTitle": "7.7K views · 261 reactions | Build. Backtest. Execute📈 LuxAlgo is the all-in-one AI platform that makes quantitative trading accessible to everyone. Start running smarter, data-backed strategies today. | LuxAlgo",
    "description": "Build. Backtest. Execute📈\n\nLuxAlgo is the all-in-one AI platform that makes quantitative trading accessible to everyone. \n\nStart running smarter, data-backed strategies today.",
    "transcriptWordCount": 487,
    "transcriptSource": "Facebook 자동 자막",
    "title": "당일 매매를 단순한 순서로 복기하기",
    "core": "차트의 방향·진입·청산을 초보자 눈높이로 보여주며 플랫폼 화면과 실제 검증을 구분한다.",
    "rules": [
      "복기와 실시간 신호를 구분한다.",
      "플랫폼 홍보보다 손실 한도·포지션 크기·비용을 먼저 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "당일 매매를 단순한 순서로 복기하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "novo-legacy",
    "id": "1379816791030874",
    "date": "2026.09.07",
    "duration": "02:24",
    "originalTitle": "1.2K views · 108 reactions | Traders lose thousands every week simply because they overlook this one thing. If you’re new here, my name is Vox founder of Vox | Novo legacy - Full Time Trader & Trading Coach I used to work a full time engineering 9-5 Job working over +45 hours a week. Life was not as easy as it seems to be now, body running dry on those long hour shifts and standing around. Trading was the one skill I found during my job and I used it to escape the one thing that drained me with nothing left to show for it. No time for family and friends, most importantly no time for personal development. That was not a live, that was just a programmed system I’m glad I don’t need to live through. Now I’m here to show you how to do the same and finally live the life that you’ve always wanted by mastering a skill that doesn’t rely on someone else’s. Follow Vox | Novo legacy - Full Time Trader & Trading Coach for more trading tips and advice. #liquidity #daytrading #ictconcepts #futurestrading #dailybias | Novo Legacy",
    "description": "Traders lose thousands every week simply because they overlook this one thing.\n\nIf you’re new here, my name is Vox founder of Vox | Novo legacy - Full Time Trader & Trading Coach I used to work a full time engineering 9-5 Job working over +45 hours a week.\n\nLife was not as easy as it seems to be now, body running dry on those long hour shifts and standing around.\n\nTrading was the one skill I found during my job and I used it to escape the one thing that drained me with nothing left to show for it.\n\nNo time for family and friends, most importantly no time for personal development.\n\nThat was not a live, that was just a programmed system I’m glad I don’t need to live through.\n\nNow I’m here to show you how to do the same and finally live the life that you’ve always wanted by mastering a skill that doesn’t rely on someone else’s.\n\nFollow Vox | Novo legacy - Full Time Trader & Trading Coach for more trading tips and advice.\n\n#liquidity #daytrading #ictconcepts #futurestrading #dailybias",
    "transcriptWordCount": 480,
    "transcriptSource": "Facebook 자동 자막",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "novo-legacy",
    "id": "1890076558641700",
    "date": "2026.09.08",
    "duration": "01:20",
    "originalTitle": "1.3K views · 45 reactions | How I spent last month’s payout #liquidity #daytrading #ictconcepts #candlerangetheory #futurestrading | Novo Legacy",
    "description": "How I spent last month’s payout #liquidity #daytrading #ictconcepts #candlerangetheory #futurestrading",
    "transcriptWordCount": 274,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "novo-legacy",
    "id": "4467493820203190",
    "date": "2026.09.07",
    "duration": "01:40",
    "originalTitle": "2.1K views · 97 reactions | You don’t need more than a year to become consistently profitable. If you’re new here, my name is Vox founder of Vox | Novo legacy - Full Time Trader & Trading Coach I used to work a full time engineering 9-5 Job working over +45 hours a week. Life was not as easy as it seems to be now, body running dry on those long hour shifts and standing around. Trading was the one skill I found during my job and I used it to escape the one thing that drained me with nothing left to show for it. No time for family and friends, most importantly no time for personal development. That was not a live, that was just a programmed system I’m glad I don’t need to live through. Now I’m here to show you how to do the same and finally live the life that you’ve always wanted by mastering a skill that doesn’t rely on someone else’s. Follow Vox | Novo legacy - Full Time Trader & Trading Coach for more trading tips and advice. #liquidity #daytrading #ictconcepts #futurestrading #dailybias | Novo Legacy",
    "description": "You don’t need more than a year to become consistently profitable.\n\nIf you’re new here, my name is Vox founder of Vox | Novo legacy - Full Time Trader & Trading Coach I used to work a full time engineering 9-5 Job working over +45 hours a week.\n\nLife was not as easy as it seems to be now, body running dry on those long hour shifts and standing around.\n\nTrading was the one skill I found during my job and I used it to escape the one thing that drained me with nothing left to show for it.\n\nNo time for family and friends, most importantly no time for personal development.\n\nThat was not a live, that was just a programmed system I’m glad I don’t need to live through.\n\nNow I’m here to show you how to do the same and finally live the life that you’ve always wanted by mastering a skill that doesn’t rely on someone else’s.\n\nFollow Vox | Novo legacy - Full Time Trader & Trading Coach for more trading tips and advice.\n\n#liquidity #daytrading #ictconcepts #futurestrading #dailybias",
    "transcriptWordCount": 372,
    "transcriptSource": "Facebook 자동 자막",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1049259917977475",
    "date": "2026.09.09",
    "duration": "49:05",
    "originalTitle": "20 MTV Live Trading",
    "description": "If you want to learn more or get further questions answered - check out our free web class here: https://20mt.link/4aPQhHi\n\nJoin us live as we break down real-time trade strategy and patterns to help any level of trader! \nIf you’re serious about improving your trading discipline and understanding how professionals approach the market, you’re in the right place.\nSubscribe and turn on notifications so you never miss a session!\n\nIn a recent survey of 20-Minute Trader students across all products we offer, those students who responded reported average weekly investment gains of $188 when applying 20-Minute Trader strategies.\n \nLive stream and all content is for educational purposes only. This is not financial advice and copy trading is not suggested. Trading involves risk.",
    "transcriptWordCount": 5603,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "라이브 트레이딩 사례와 교육 주장을 분리하기",
    "core": "장시간 라이브에서 차트·진입·청산을 보여주며 교육용 사례와 학생 성과 주장은 전체 원장으로 독립 검증해야 한다.",
    "rules": [
      "라이브 발언과 확정 주문·체결을 구분한다.",
      "손실 한도·락아웃·비용을 계정 기준으로 다시 계산한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "라이브 트레이딩 사례와 교육 주장을 분리하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1099429729703701",
    "date": "2026.09.07",
    "duration": "01:01",
    "originalTitle": "Untitled Video",
    "description": "Your proudest day shouldn't be a green one.\n\nOut of 30 days, expect a handful of red. That's normal.\n\nThe day you follow your rules, close the laptop and walk away is the day you built the actual muscle.\n\nComment CLASS to learn more\n\n#tradingpsychology #daytrading #discipline #tradermindset #trading",
    "transcriptWordCount": 208,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1388284620089412",
    "date": "2026.09.08",
    "duration": "00:53",
    "originalTitle": "clip39_Best Decision Ever.mp4",
    "description": "We love getting these testimonials! \n\n#testimonial #fyp",
    "transcriptWordCount": 183,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "신규 거래 콘텐츠의 핵심 규칙 정리",
    "core": "원본 음성·자막과 대표 프레임에서 확인한 거래 아이디어를 규칙과 위험 통제로 정리한다.",
    "rules": [
      "영상의 진입 조건을 숫자와 시간봉으로 다시 적는다.",
      "손절·청산·포지션 크기·거래비용을 별도로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "신규 거래 콘텐츠의 핵심 규칙 정리"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1392093756368732",
    "date": "2026.09.10",
    "duration": "58:51",
    "originalTitle": "20 MTV Live Trading",
    "description": "If you want to learn more or get further questions answered - check out our free web class here: https://20mt.link/4aPQhHi\n\nJoin us live as we break down real-time trade strategy and patterns to help any level of trader! \nIf you’re serious about improving your trading discipline and understanding how professionals approach the market, you’re in the right place.\nSubscribe and turn on notifications so you never miss a session!\n\nIn a recent survey of 20-Minute Trader students across all products we offer, those students who responded reported average weekly investment gains of $188 when applying 20-Minute Trader strategies.\n \nLive stream and all content is for educational purposes only. This is not financial advice and copy trading is not suggested. Trading involves risk.",
    "transcriptWordCount": 10605,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "라이브 트레이딩 사례와 교육 주장을 분리하기",
    "core": "장시간 라이브에서 차트·진입·청산을 보여주며 교육용 사례와 학생 성과 주장은 전체 원장으로 독립 검증해야 한다.",
    "rules": [
      "라이브 발언과 확정 주문·체결을 구분한다.",
      "손실 한도·락아웃·비용을 계정 기준으로 다시 계산한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "라이브 트레이딩 사례와 교육 주장을 분리하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1404776521610505",
    "date": "2026.09.07",
    "duration": "00:25",
    "originalTitle": "Clip24_Nerdy Question.MP4",
    "description": "When someone asks me how many milliseconds and what angle the line has to be at.\n\nThat question means you're not trading with a predefined risk. You're hunting for certainty in the decimal places.\n\nGo run 50 reps on the four simple criteria we use. Paper trade them until you can run them in your sleep. Then come back and ask me about the angle.\n\nReps first. Nerd questions later.\n\ncomment CLASS to learn more\n\n#daytrading #tradingpsychology #practice #tradingrules #stockmarket",
    "transcriptWordCount": 95,
    "transcriptSource": "Facebook 자동 자막",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1440148741260645",
    "date": "2026.09.06",
    "duration": "00:39",
    "originalTitle": "Clip23_NoRiskNoBisc.mp4",
    "description": "Comment CLASS to learn more\n\n#fyp",
    "transcriptWordCount": 132,
    "transcriptSource": "Facebook 자동 자막",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1533027265534774",
    "date": "2026.09.04",
    "duration": "01:43",
    "originalTitle": "Untitled Video",
    "description": "We can't stop thinking about this... can you??\nComment CLASS to learn more\n#fyp",
    "transcriptWordCount": 325,
    "transcriptSource": "Facebook 자동 자막",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1563800324882799",
    "date": "2026.09.09",
    "duration": "01:36",
    "originalTitle": "Untitled Video",
    "description": "There's a study where they talked trash to a plant. Same soil, same sun, same everything as its twin. The plant they insulted started dying.\nNow think about what you say to yourself in the mirror after a bad trade.\nCriticize the trade all you want. Don't criticize the trader.\nComment CLASS to learn more\n#tradingpsychology #mindset #selftalk #daytrading #tradermindset",
    "transcriptWordCount": 324,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1590867415773209",
    "date": "2026.09.05",
    "duration": "00:50",
    "originalTitle": "2K views · 26 reactions | Comment CLASS to learn more #fyp | 20-Minute Trader",
    "description": "Comment CLASS to learn more\n\n#fyp",
    "transcriptWordCount": 214,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1647275260072891",
    "date": "2026.09.08",
    "duration": "49:51",
    "originalTitle": "20 MTV Live Trading",
    "description": "If you want to learn more or get further questions answered - check out our free web class here: https://20mt.link/4sw8qQw\n\nJoin us live as we break down real-time trade strategy and patterns to help any level of trader! \nIf you’re serious about improving your trading discipline and understanding how professionals approach the market, you’re in the right place.\nSubscribe and turn on notifications so you never miss a session!\n\nIn a recent survey of 20-Minute Trader students across all products we offer, those students who responded reported average weekly investment gains of $188 when applying 20-Minute Trader strategies.\n \nLive stream and all content is for educational purposes only. This is not financial advice and copy trading is not suggested. Trading involves risk.",
    "transcriptWordCount": 6488,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "라이브 트레이딩 사례와 교육 주장을 분리하기",
    "core": "장시간 라이브에서 차트·진입·청산을 보여주며 교육용 사례와 학생 성과 주장은 전체 원장으로 독립 검증해야 한다.",
    "rules": [
      "라이브 발언과 확정 주문·체결을 구분한다.",
      "손실 한도·락아웃·비용을 계정 기준으로 다시 계산한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "라이브 트레이딩 사례와 교육 주장을 분리하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1766405697894902",
    "date": "2026.09.09",
    "duration": "01:06",
    "originalTitle": "Untitled Video",
    "description": "I didn't have the motivation to row in 36-degree weather at 4:30am with no gloves on. I really didn't.\n\nBut if one of the nine of us didn't show up, the boat didn't move. So I showed up. And we won gold.\n\nThat's the part nobody tells you about trading. It's not more motivation. It's people expecting you in the boat.\n\nComment CLASS to learn more.\n\n#tradingpsychology #accountability #daytrading #discipline #mindset",
    "transcriptWordCount": 235,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1792768082152829",
    "date": "2026.09.07",
    "duration": "00:31",
    "originalTitle": "clip25_Not everyone is a degenerate.mp4",
    "description": "Not everyone is a degenerate... but trading can change people. Make sure it doesn't happen to you, comment class to learn more\n\n#fyp",
    "transcriptWordCount": 100,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "2498870740631779",
    "date": "2026.09.08",
    "duration": "01:01",
    "originalTitle": "16 reactions | Comment CLASS to learn more #fyp | 20-Minute Trader",
    "description": "Comment CLASS to learn more \n#fyp",
    "transcriptWordCount": 209,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "2743630752685310",
    "date": "2026.09.04",
    "duration": "00:58",
    "originalTitle": "Untitled Video",
    "description": "The ability to shrug off a loss and move on is the thing you want to develop as a trader.\n\nA bad trade in the morning can ruin your whole day. You get grouchy with the people you love. That's why the rule matters more than the trade: hit your lockout, close the laptop, see how tomorrow goes.\n\nComment CLASS to learn more\n\n#trading #daytrading #tradingpsychology #discipline #futures",
    "transcriptWordCount": 216,
    "transcriptSource": "Facebook 자동 자막",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "raghee-horner",
    "id": "1365424825581574",
    "date": "2026.09.10",
    "duration": "01:15",
    "originalTitle": "3.2K views · 39 reactions | What's the difference between Delta, Gamma, and Theta? 📊 Follow for simple trading lessons that make options trading easier to understand. 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #optionstrading #greeks #delta #gamma #theta | Raghee Horner",
    "description": "What's the difference between Delta, Gamma, and Theta? 📊\n\nFollow for simple trading lessons that make options trading easier to understand.\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#optionstrading #greeks #delta #gamma #theta",
    "transcriptWordCount": 284,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "raghee-horner",
    "id": "1601674551437318",
    "date": "2026.09.11",
    "duration": "00:20",
    "originalTitle": "22 reactions · 4 comments | Once a day 📊 Want to learn how to make consistent long-term returns as a professional trader without switching strategies every few days? Follow and I’ll show you how! 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #tradinghabits #tradingjournal #riskmanagement #tradingdiscipline #dailytradingchecklist | Raghee Horner",
    "description": "Once a day 📊\n\nWant to learn how to make consistent long-term returns as a professional trader without switching strategies every few days? Follow and I’ll show you how!\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#tradinghabits #tradingjournal #riskmanagement #tradingdiscipline #dailytradingchecklist",
    "transcriptWordCount": 74,
    "transcriptSource": "Facebook 자동 자막",
    "title": "도구·일지·백테스트로 거래를 검증하기",
    "core": "AI 분석과 거래일지 또는 백테스트 화면을 사용해 아이디어를 구조화하지만 자동 제안은 독립 검증이 필요하다.",
    "rules": [
      "원본 차트와 자동 제안의 차이를 기록한다.",
      "API 키·비용·슬리피지와 위험액을 함께 확인한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "tags": [
      "도구 일지 백테스트로 거래를 검증하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "raghee-horner",
    "id": "1662699278556742",
    "date": "2026.09.09",
    "duration": "00:42",
    "originalTitle": "1.9K views · 20 reactions | Returns If You Bought This Major Stock 💰 Struggling to know what a stock is actually worth? Follow to learn how to read the numbers before you buy! #ibmstock #dividendinvesting #dividendstocks #stockmarketeducation #passiveincomestocks | Raghee Horner",
    "description": "Returns If You Bought This Major Stock 💰\n\nStruggling to know what a stock is actually worth? Follow to learn how to read the numbers before you buy!\n\n#ibmstock #dividendinvesting #dividendstocks #stockmarketeducation #passiveincomestocks",
    "transcriptWordCount": 134,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "시장 도구와 상품 구조를 숫자로 비교하기",
    "core": "옵션 그릭·상품 구조·볼륨 구간·배당 수익 등 화면의 핵심 개념을 실제 비용과 위험을 포함해 해석하는 교육이다.",
    "rules": [
      "상품·시간·만기·증거금과 데이터 기준일을 확인한다.",
      "과거 수익률이나 색상 신호를 미래 성과로 가정하지 않는다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "시장 도구와 상품 구조를 숫자로 비교하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "raghee-horner",
    "id": "1708912606861536",
    "date": "2026.09.07",
    "duration": "01:00",
    "originalTitle": "4.8K views · 69 reactions | What's the difference between High Volume Node, Low Volume Node, and Volume Shelf? 📊 Follow for technical analysis basics and simplify trend identification! 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #optionstrading #tradinganalysis #volumeanalysis #technicalanalysis #trading | Raghee Horner",
    "description": "What's the difference between High Volume Node, Low Volume Node, and Volume Shelf? 📊\n\nFollow for technical analysis basics and simplify trend identification!\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#optionstrading #tradinganalysis #volumeanalysis #technicalanalysis #trading",
    "transcriptWordCount": 155,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "raghee-horner",
    "id": "1844430163214860",
    "date": "2026.09.10",
    "duration": "01:32",
    "originalTitle": "4.5K views · 59 reactions | What's the difference between SPY, SPX, and ES Futures? 📈 Follow for more trading insights that help you make smarter, more confident market decisions. 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #optionstradingforbeginners #spytradingstrategy #spxvsspy #esfutures #tradingbasics | Raghee Horner",
    "description": "What's the difference between SPY, SPX, and ES Futures? 📈\n\nFollow for more trading insights that help you make smarter, more confident market decisions.\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#optionstradingforbeginners #spytradingstrategy #spxvsspy #esfutures #tradingbasics",
    "transcriptWordCount": 204,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실 한도와 거래 심리 지키기",
    "core": "손실일·자기대화·규율·교육 홍보를 통해 복구 매매와 과잉 위험을 피하고 규칙을 반복하라는 원칙이다.",
    "rules": [
      "일일 손실 한도에 도달하면 화면을 닫는다.",
      "감정과 규칙 위반을 일지에 남기고 다음 거래의 위험을 늘리지 않는다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "손실 한도와 거래 심리 지키기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "raghee-horner",
    "id": "2192354024826954",
    "date": "2026.09.08",
    "duration": "00:52",
    "originalTitle": "3.9K views · 61 reactions | What's the difference between VWAP, Volume Profile, and Heatmaps? 📊 Follow if you want to learn the simple strategies that I’ve used to make consistent profits for over 30 years in the market. 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #tradingfinance #optionstrading #vwap #volumeprofile #tradingheatmaps | Raghee Horner",
    "description": "What's the difference between VWAP, Volume Profile, and Heatmaps? 📊\n\nFollow if you want to learn the simple strategies that I’ve used to make consistent profits for over 30 years in the market. \n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#tradingfinance #optionstrading #vwap #volumeprofile #tradingheatmaps",
    "transcriptWordCount": 152,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "오더플로우·볼륨 프로파일로 맥락 확인",
    "core": "대표 프레임의 거래량 도구와 전사에서 설명한 유동성 회수·체결 흐름을 함께 보며 단일 신호 추격을 줄이는 방법이다.",
    "rules": [
      "상위 시간봉 방향과 하위 시간봉 체결 흐름을 함께 확인한다.",
      "유동성 스윕·가격 구조·거래량이 같은 방향일 때만 후보로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "오더플로우 볼륨 프로파일로 맥락 확인"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "raghee-horner",
    "id": "27237134709296176",
    "date": "2026.09.08",
    "duration": "00:45",
    "originalTitle": "5.2K views · 57 reactions | Returns If You Bought This Major Stock 💰 Are you a trader who wants consistent profitable account growth? Follow for more trading education! 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #dividendinvesting #jpmorganchase #dividendstocks #passiveincome #stockmarket | Raghee Horner",
    "description": "Returns If You Bought This Major Stock 💰\n\nAre you a trader who wants consistent profitable account growth? Follow for more trading education!\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#dividendinvesting #jpmorganchase #dividendstocks #passiveincome #stockmarket",
    "transcriptWordCount": 136,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "성과 장면보다 거래 원장과 위험 보기",
    "core": "연속 승리·큰 거래·월간 지급금 등 성과 장면을 보여주며 표본·손실·비용을 함께 확인해야 한다.",
    "rules": [
      "연속 승리나 큰 수익만으로 우위를 판단하지 않는다.",
      "실현손익·미실현손익·수수료·최대낙폭을 분리한다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "성과 장면보다 거래 원장과 위험 보기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1064412603044589",
    "date": "2026.09.06",
    "duration": "07:20",
    "originalTitle": "4.2K views · 80 reactions | I Ignored This Indicator for 3 Years | A Trading Lesson I Learned 👆 👆 👆 👆 #Trading #TradingIndicator #TechnicalAnalysis #PriceAction #TradingStrategy #Forex #StockTrading #CryptoTrading #TradingEducation #SMC #DayTrading #Scalping #Trader #TradingTips | Tarzan Trading TT",
    "description": "I Ignored This Indicator for 3 Years | A Trading Lesson I Learned\n👆 👆 👆 👆\n#Trading #TradingIndicator #TechnicalAnalysis #PriceAction #TradingStrategy #Forex #StockTrading #CryptoTrading #TradingEducation #SMC #DayTrading #Scalping #Trader #TradingTips",
    "transcriptWordCount": 1237,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "댓글·팔로우·교육 콘텐츠 참여를 유도한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1389544389266591",
    "date": "2026.09.04",
    "duration": "07:26",
    "originalTitle": "14K views · 166 reactions | This Indicator Finds High-Probability Buy & Sell Setups | Supply & Demand 📈 #SupplyAndDemand #TradingIndicator #BuySellSignals #PriceAction #SMC #Forex #TradingStrategy #TechnicalAnalysis #TradingEducation | Tarzan Trading TT",
    "description": "This Indicator Finds High-Probability Buy & Sell Setups | Supply & Demand 📈\n\n#SupplyAndDemand #TradingIndicator #BuySellSignals #PriceAction #SMC #Forex #TradingStrategy #TechnicalAnalysis #TradingEducation",
    "transcriptWordCount": 1228,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1418596473806463",
    "date": "2026.09.08",
    "duration": "13:40",
    "originalTitle": "16K views · 267 reactions | 3 ICT Trading Strategies Every Trader Should Know 👆 👆 👇 👇 #ICT #ICTTrading #TradingStrategies #SmartMoneyConcepts #SMC #Liquidity #PriceAction #Forex #TechnicalAnalysis #TradingEducation #MarketStructure #DayTrading #Scalping #tradingtips | Tarzan Trading TT",
    "description": "3 ICT Trading Strategies Every Trader Should Know\n👆 👆\n👇 👇\n#ICT #ICTTrading #TradingStrategies #SmartMoneyConcepts #SMC #Liquidity #PriceAction #Forex #TechnicalAnalysis #TradingEducation #MarketStructure #DayTrading #Scalping #tradingtips",
    "transcriptWordCount": 2635,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1667196861644920",
    "date": "2026.09.09",
    "duration": "16:13",
    "originalTitle": "7K views · 63 reactions | Stop Chasing the Holy Grail_ The Trading Mindset That Brings Peace 👆 👆 👆 👆 #TradingMindset #TradingPsychology #Trading #TradingEducation #Forex #StockTrading #CryptoTrading #PriceAction #SMC #ICTTrading #TradingStrategy #RiskManagement #Trader #DayTrading #scalpingstrategy | Tarzan Trading TT",
    "description": "Stop Chasing the Holy Grail_ The Trading Mindset That Brings Peace\n👆 👆 👆 👆\n#TradingMindset #TradingPsychology #Trading #TradingEducation #Forex #StockTrading #CryptoTrading #PriceAction #SMC #ICTTrading #TradingStrategy #RiskManagement #Trader #DayTrading #scalpingstrategy",
    "transcriptWordCount": 2443,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1831463401538244",
    "date": "2026.09.10",
    "duration": "06:44",
    "originalTitle": "11K views · 114 reactions | Scalping Trading Strategy for Beginners | How to Scalp Forex, Stocks & Crypto 👆 👇 #Scalping #ScalpingStrategy #Trading #Forex #StockTrading #CryptoTrading #PriceAction #TechnicalAnalysis #TradingEducation #DayTrading #TradingStrategy #SMC #TradingTips #RiskManagementStrategies | Tarzan Trading TT",
    "description": "Scalping Trading Strategy for Beginners | How to Scalp Forex, Stocks & Crypto\n👆\n👇 \n#Scalping #ScalpingStrategy #Trading #Forex #StockTrading #CryptoTrading #PriceAction #TechnicalAnalysis #TradingEducation #DayTrading #TradingStrategy #SMC #TradingTips #RiskManagementStrategies",
    "transcriptWordCount": 1398,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1839759674061040",
    "date": "2026.09.05",
    "duration": "12:29",
    "originalTitle": "12K views · 221 reactions | How to Identify and Trade Pullbacks | Forex, Stocks & Crypto (Step-by-Step Guide) 👆 👆 👆 👆 👆 👇 👇 👇 👇 👇 #PullbackTrading #PullbackStrategy #PriceAction #Forex #Stocks #Crypto #TradingStrategy #TechnicalAnalysis #TradingEducation #SMC #SmartMoneyConcepts #DayTrading #Scalping #MarketStructure #TradingView | Tarzan Trading TT",
    "description": "How to Identify and Trade Pullbacks | Forex, Stocks & Crypto (Step-by-Step Guide)\n👆 👆 👆 👆 👆\n👇 👇 👇 👇 👇\n#PullbackTrading #PullbackStrategy #PriceAction #Forex #Stocks #Crypto #TradingStrategy #TechnicalAnalysis #TradingEducation #SMC #SmartMoneyConcepts #DayTrading #Scalping #MarketStructure #TradingView",
    "transcriptWordCount": 2305,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1979930152705619",
    "date": "2026.09.12",
    "duration": "13:47",
    "originalTitle": "3.8K views · 47 reactions | How to Time Your Entries & Exits | The Indicator You Already Have but Aren’t Using : #Trading #TradingIndicator #EntryAndExit #PriceAction #TechnicalAnalysis #TradingStrategy #Forex #StockTrading #CryptoTrading #TradingEducation #SMC #DayTrading #Scalping #TradingTips | Tarzan Trading TT",
    "description": "How to Time Your Entries & Exits | The Indicator You Already Have but Aren’t Using\n:\n#Trading #TradingIndicator #EntryAndExit #PriceAction #TechnicalAnalysis #TradingStrategy #Forex #StockTrading #CryptoTrading #TradingEducation #SMC #DayTrading #Scalping #TradingTips",
    "transcriptWordCount": 2169,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "가격 행동과 지표를 분리해 검증하기",
    "core": "추세·지지저항·유동성·지표 반응을 단계별로 설명하며, 한 장면의 성공보다 재현 가능한 진입·무효화 조건을 요구한다.",
    "rules": [
      "시장과 시간봉을 먼저 고정한다.",
      "진입 전에 확인 종가·손절·목표를 적고 전체 표본으로 검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "가격 행동과 지표를 분리해 검증하기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "944681485350722",
    "date": "2026.09.07",
    "duration": "17:38",
    "originalTitle": "13K views · 270 reactions | Order Flow Explained ⭐ 🔥 #SMC #OrderFlow #buy #sell | Tarzan Trading TT",
    "description": "Order Flow Explained ⭐ 🔥\n#SMC #OrderFlow #buy #sell",
    "transcriptWordCount": 4399,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "오더플로우·볼륨 프로파일로 맥락 확인",
    "core": "대표 프레임의 거래량 도구와 전사에서 설명한 유동성 회수·체결 흐름을 함께 보며 단일 신호 추격을 줄이는 방법이다.",
    "rules": [
      "상위 시간봉 방향과 하위 시간봉 체결 흐름을 함께 확인한다.",
      "유동성 스윕·가격 구조·거래량이 같은 방향일 때만 후보로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "오더플로우 볼륨 프로파일로 맥락 확인"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "trade-with-pat",
    "id": "1088020286977109",
    "date": "2026.09.05",
    "duration": "00:19",
    "originalTitle": "2.8K views · 21 reactions | 10 trades in a row but now I have to get a spray tan 😬😂 #trading #tradewithpat #forex #daytrading #forexsignals | Trade with Pat",
    "description": "10 trades in a row but now I have to get a spray tan 😬😂 \n\n#trading #tradewithpat #forex #daytrading #forexsignals",
    "transcriptWordCount": 58,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "성과 장면보다 거래 원장과 위험 보기",
    "core": "연속 승리·큰 거래·월간 지급금 등 성과 장면을 보여주며 표본·손실·비용을 함께 확인해야 한다.",
    "rules": [
      "연속 승리나 큰 수익만으로 우위를 판단하지 않는다.",
      "실현손익·미실현손익·수수료·최대낙폭을 분리한다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "성과 장면보다 거래 원장과 위험 보기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "trade-with-pat",
    "id": "1452535453367828",
    "date": "2026.09.10",
    "duration": "00:59",
    "originalTitle": "1.8K views | 10 wins in a row trading live on stream? #trading #tradewithpat #forex #daytrading | Trade with Pat",
    "description": "10 wins in a row trading live on stream?\n\n#trading #tradewithpat #forex #daytrading",
    "transcriptWordCount": 210,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "성과 장면보다 거래 원장과 위험 보기",
    "core": "연속 승리·큰 거래·월간 지급금 등 성과 장면을 보여주며 표본·손실·비용을 함께 확인해야 한다.",
    "rules": [
      "연속 승리나 큰 수익만으로 우위를 판단하지 않는다.",
      "실현손익·미실현손익·수수료·최대낙폭을 분리한다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "성과 장면보다 거래 원장과 위험 보기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "trade-with-pat",
    "id": "2307855516642061",
    "date": "2026.09.06",
    "duration": "00:39",
    "originalTitle": "2.7K views · 13 reactions | My biggest trade of the YEAR! #trading #forex #tradewithpat #daytrading #finance | Trade with Pat",
    "description": "My biggest trade of the YEAR!\n\n#trading #forex #tradewithpat #daytrading #finance",
    "transcriptWordCount": 113,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "성과 장면보다 거래 원장과 위험 보기",
    "core": "연속 승리·큰 거래·월간 지급금 등 성과 장면을 보여주며 표본·손실·비용을 함께 확인해야 한다.",
    "rules": [
      "연속 승리나 큰 수익만으로 우위를 판단하지 않는다.",
      "실현손익·미실현손익·수수료·최대낙폭을 분리한다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "성과 장면보다 거래 원장과 위험 보기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  },
  {
    "slug": "yostrades",
    "id": "1563702318013796",
    "date": "2026.09.04",
    "duration": "00:36",
    "originalTitle": "I'll take $10 profits on Fridays | yostrades",
    "description": "I'll take $10 profits on Fridays",
    "transcriptWordCount": 105,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "성과 장면보다 거래 원장과 위험 보기",
    "core": "연속 승리·큰 거래·월간 지급금 등 성과 장면을 보여주며 표본·손실·비용을 함께 확인해야 한다.",
    "rules": [
      "연속 승리나 큰 수익만으로 우위를 판단하지 않는다.",
      "실현손익·미실현손익·수수료·최대낙폭을 분리한다."
    ],
    "kind": "psychology",
    "verdict": "핵심 원칙",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "tags": [
      "성과 장면보다 거래 원장과 위험 보기"
    ],
    "cta": "별도 CTA 없이 교육·사례를 전달한다.",
    "caution": "영상의 성과·확률·수익 사례는 전체 거래 원장과 비용을 포함한 독립 검증 전의 주장이다. 손절·청산·포지션 크기·거래비용을 실제 거래 전에 수치화해야 한다.",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임에서 차트·화면 문구·플랫폼 장면을 확인했다."
  }
];
const grouped = {};
for (const item of rows) (grouped[item.slug] ??= []).push(item);
export const reelsUpdate20260913 = new Map(Object.entries(grouped).map(([slug, items]) => [slug, itemsToCards(items)]));
