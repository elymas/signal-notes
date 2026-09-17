// 2026-09-17 신규 Facebook Reels: Aside 포화 스크롤·원본 전사·대표 프레임을 대조한 한국어 편집 카드
const itemsToCards = (items) => items.map(({ slug, description, evidencePath, ...item }) => item);
const rows = [
  {
    "slug": "ahmed-on-chart",
    "id": "1020465107713647",
    "date": "2026.09.15",
    "duration": "00:43",
    "originalTitle": "7 comments | Comment \"Orderflow\" and I'll send you my free orderflow masterclass. How i use orderflow and Volume Profile to make $$$ Follow @ahmedonchart for more Trading Education 🔥 | Ahmed On Chart",
    "description": "Comment \"Orderflow\" and I'll send you my free orderflow masterclass.\n\nHow i use orderflow and Volume Profile to make $$$\n\nFollow @ahmedonchart for more Trading Education 🔥",
    "transcriptWordCount": 137,
    "transcriptSource": "Facebook 자동 자막",
    "title": "유동성 스윕 뒤 오더플로우 확인",
    "core": "전일 가치영역 저점을 깨고 되찾은 뒤 CVD·미결제약정·청산 흐름으로 유동성 회수와 추세 재개를 확인한다.",
    "rules": [
      "가치영역 저점 이탈과 재탈환을 먼저 확인한다.",
      "체결 흐름이 맞으면 재탈환 구간에 진입하고 저점 아래 손절, 반대편 영역을 목표로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "오더플로우",
      "가치영역",
      "유동성 스윕"
    ],
    "cta": "댓글에 Orderflow를 남기면 무료 오더플로우 마스터클래스를 보내준다고 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "ahmed-on-chart",
    "id": "1110271944846366",
    "date": "2026.09.14",
    "duration": "00:44",
    "originalTitle": "11 comments | Comment \"VP\" and I'll send you my free Orderflow trading course ! This Orderflow & Volume Profile Trading Setup Literally Makes me 5 figures consistently every month! Follow @ahmedonchart for more Trading Education 🔥 | Ahmed On Chart",
    "description": "Comment \"VP\" and I'll send you my free Orderflow trading course !\n\nThis Orderflow & Volume Profile Trading Setup Literally Makes me 5 figures consistently every month!\n\nFollow @ahmedonchart for more Trading Education 🔥",
    "transcriptWordCount": 145,
    "transcriptSource": "Facebook 자동 자막",
    "title": "볼륨 프로파일 스윕과 재탈환",
    "core": "횡보 범위의 가치영역 고점·저점을 쓸어낸 뒤 미결제약정 감소가 실제 매도보다 손절 청산일 수 있다는 맥락을 설명한다.",
    "rules": [
      "범위 가장자리 스윕과 재탈환을 기다린다.",
      "재탈환 뒤 진입하고 스윕 꼬리 아래·위에 손절, 범위 반대편을 목표로 검토한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "볼륨 프로파일",
      "미결제약정",
      "재탈환"
    ],
    "cta": "댓글에 VP를 남기면 무료 볼륨 프로파일·오더플로우 과정을 보낸다고 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "ahmed-on-chart",
    "id": "1455315343085802",
    "date": "2026.09.13",
    "duration": "00:17",
    "originalTitle": "23K views · 157 reactions | Comment \"FLOW\" to get my free orderflow & Volume profile course 🚀 You only need these Four tools to become a profitable trader in 2026! Follow @ahmedonchart for more Trading Education 🔥 | Ahmed On Chart",
    "description": "Comment \"FLOW\" to get my free orderflow & Volume profile course 🚀\n\nYou only need these Four tools to become a profitable trader in 2026!\n\nFollow @ahmedonchart for more Trading Education 🔥",
    "transcriptWordCount": 52,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "오더플로우에 쓰는 네 가지 도구",
    "core": "화면에서 풋프린트 차트, CVD, 볼륨 프로파일, 앵커드 VWAP만 사용하고 무작위 지표 추가는 경계한다.",
    "rules": [
      "각 도구가 구조·체결·가격 위치 중 무엇을 측정하는지 구분한다.",
      "도구 이름이 아니라 진입·무효화·손절 규칙으로 바꿔 백테스트한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "풋프린트",
      "CVD",
      "앵커드 VWAP"
    ],
    "cta": "댓글에 FLOW를 남기면 무료 과정을 보낸다고 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "ahmed-on-chart",
    "id": "1430709349010981",
    "date": "2026.09.12",
    "duration": "01:34",
    "originalTitle": "How I Trade Against The Breakout Traders using Order Flow? Comment \"VP\" To Get My Free Volume Profile & Orderflow Course! Follow @ahmedonchart for more Trading Education 🔥 | Ahmed On Chart",
    "description": "How I Trade Against The Breakout Traders using Order Flow?\n\nComment \"VP\" To Get My Free Volume Profile & Orderflow Course!\n\nFollow @ahmedonchart for more Trading Education 🔥",
    "transcriptWordCount": 280,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "돌파 추격자를 반대로 거래하기",
    "core": "비트코인 범위에서 돌파가 이전 고점을 유지하지 못하고 오더플로우가 약해질 때 돌파 매수자의 실패를 숏 관점으로 본다.",
    "rules": [
      "상위 범위와 이전 고점·저점을 먼저 표시한다.",
      "돌파 후 유지 실패와 체결 흐름 약화를 확인한 뒤 진입하며, 실패 지점 밖 손절과 범위 목표를 사전에 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "돌파 실패",
      "오더플로우",
      "범위 매매"
    ],
    "cta": "댓글에 VP를 남기면 무료 볼륨 프로파일·오더플로우 과정을 보낸다고 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1440558967976261",
    "date": "2026.09.16",
    "duration": "02:55",
    "originalTitle": "36 reactions · 7 comments | Money might not buy happiness. But it can buy better odds. There’s research showing a massive life expectancy gap between the highest and lowest income earners. And no, that doesn’t mean money magically makes you live longer. Correlation is not causation. But the mechanism is not hard to understand. When you’re broke, your options shrink. You may live near more pollution. You may eat cheaper food. You may take worse jobs, longer hours, longer commutes, more stress, worse sleep, less preventative care, and fewer chances to fix problems early. I’ve been there. When money is tight, health becomes harder to protect. Not because you don’t care, but because survival takes priority. That’s one of the biggest reasons I think making more money matters. Not for flexing. For leverage over your environment. Better food. Better location. Better doctors. More rest. More sunlight. More ability to say no. Money does not guarantee health. But being broke can make health a lot harder. What do you think people underestimate most about money? | Travis Woo",
    "description": "Money might not buy happiness.\n\nBut it can buy better odds.\n\nThere’s research showing a massive life expectancy gap between the highest and lowest income earners. And no, that doesn’t mean money magically makes you live longer.\n\nCorrelation is not causation.\n\nBut the mechanism is not hard to understand.\n\nWhen you’re broke, your options shrink.\n\nYou may live near more pollution. You may eat cheaper food. You may take worse jobs, longer hours, longer commutes, more stress, worse sleep, less preventative care, and fewer chances to fix problems early.\n\nI’ve been there.\n\nWhen money is tight, health becomes harder to protect. Not because you don’t care, but because survival takes priority.\n\nThat’s one of the biggest reasons I think making more money matters.\n\nNot for flexing.\n\nFor leverage over your environment.\n\nBetter food. Better location. Better doctors. More rest. More sunlight. More ability to say no.\n\nMoney does not guarantee health.\n\nBut being broke can make health a lot harder.\n\nWhat do you think people underestimate most about money?",
    "transcriptWordCount": 547,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "돈은 건강을 보장하지 않지만 선택지를 넓힌다",
    "core": "소득과 기대수명의 상관관계를 인과관계로 단정하지 않으면서, 돈이 주거·식사·의료·휴식 선택지를 넓힐 수 있다고 말한다.",
    "rules": [
      "상관관계와 인과관계를 구분한다.",
      "수입 증가를 과시보다 생활 안정·자산·시간 확보로 연결한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "부와 건강",
      "선택지"
    ],
    "cta": "돈을 과소평가하는 지점을 묻고 MTP 검색·바이오 링크를 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1821511745689218",
    "date": "2026.09.16",
    "duration": "02:59",
    "originalTitle": "16 reactions · 9 comments | Most traders are trying to feel their way through a math problem. That’s the issue. Markets are too big, too messy, and too deceptive to rely on vibes. You can’t manually test decades of data, multiple assets, different parameters, and combinations of rules in your head. That’s why research tools matter. Not because a backtest guarantees the future. It doesn’t. But good testing can help you avoid fooling yourself. The goal is not to find the prettiest backtest. That’s usually how people overfit and build something fragile. The goal is to find ranges that keep working. Different assets. Different years. Different conditions. A system that doesn’t only look good because you cherry-picked the perfect settings. That’s the difference between gambling with confidence and researching with humility. Better data does not guarantee better results. But it can lead to better questions, better decisions, and fewer emotional guesses. Would you rather trade your opinion, or test the idea first? Search Travis Woo MTP or dm Travis Woo to get the system | Travis Woo",
    "description": "Most traders are trying to feel their way through a math problem.\n\nThat’s the issue.\n\nMarkets are too big, too messy, and too deceptive to rely on vibes. You can’t manually test decades of data, multiple assets, different parameters, and combinations of rules in your head.\n\nThat’s why research tools matter.\n\nNot because a backtest guarantees the future.\n\nIt doesn’t.\n\nBut good testing can help you avoid fooling yourself.\n\nThe goal is not to find the prettiest backtest. That’s usually how people overfit and build something fragile.\n\nThe goal is to find ranges that keep working. Different assets. Different years. Different conditions. A system that doesn’t only look good because you cherry-picked the perfect settings.\n\nThat’s the difference between gambling with confidence and researching with humility.\n\nBetter data does not guarantee better results.\n\nBut it can lead to better questions, better decisions, and fewer emotional guesses.\n\nWould you rather trade your opinion, or test the idea first?\n\nSearch Travis Woo MTP or dm Travis Woo to get the system",
    "transcriptWordCount": 510,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "감이 아니라 데이터로 트레이딩 가설을 검증하기",
    "core": "수십 년·다중 자산·파라미터를 머리로 판단할 수 없으므로 백테스트는 미래 보장이 아니라 자기기만을 줄이는 연구 도구라고 설명한다.",
    "rules": [
      "서로 다른 자산·연도·시장 조건을 나눠 테스트한다.",
      "가장 예쁜 결과가 아니라 파라미터 범위와 표본 밖 성능을 본다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "백테스트",
      "과적합",
      "데이터"
    ],
    "cta": "아이디어를 먼저 테스트할지 묻고 Travis Woo MTP 검색·DM을 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1106621095130040",
    "date": "2026.09.16",
    "duration": "02:53",
    "originalTitle": "1.2K views · 23 reactions | What if your trading strategy is worse than random? That sounds harsh, but it happens more than people want to admit. Some traders spend years studying the same concepts, blowing accounts, chasing payouts, changing rules, and still never asking the real question: Do I actually have an edge? Because random can get lucky sometimes. But humans can trade worse than random. We cut winners too fast. Let losers get huge. Move stops. Revenge trade. Over-size. Chase validation. And sometimes, even deeper than that, we’re not really trying to win. We’re trying to prove a story. “I always lose.” “The market is against me.” “I’m cursed.” “I just need one more chance.” That’s why trading psychology matters. Not just discipline in the shallow sense. But understanding what you actually want, what you’re rewarded for, and whether your behavior matches the goal you say you have. A bad system loses money. A bad psychology can lose even with a decent system. So before asking how to get funded, ask something harder: Is your process actually built to survive? Search Travis Woo MTP or dm Travis Woo to get the system. | Travis Woo",
    "description": "What if your trading strategy is worse than random?\n\nThat sounds harsh, but it happens more than people want to admit.\n\nSome traders spend years studying the same concepts, blowing accounts, chasing payouts, changing rules, and still never asking the real question:\n\nDo I actually have an edge?\n\nBecause random can get lucky sometimes.\n\nBut humans can trade worse than random.\n\nWe cut winners too fast. Let losers get huge. Move stops. Revenge trade. Over-size. Chase validation. And sometimes, even deeper than that, we’re not really trying to win.\n\nWe’re trying to prove a story.\n\n“I always lose.”\n“The market is against me.”\n“I’m cursed.”\n“I just need one more chance.”\n\nThat’s why trading psychology matters.\n\nNot just discipline in the shallow sense.\n\nBut understanding what you actually want, what you’re rewarded for, and whether your behavior matches the goal you say you have.\n\nA bad system loses money.\n\nA bad psychology can lose even with a decent system.\n\nSo before asking how to get funded, ask something harder:\n\nIs your process actually built to survive?\n\nSearch Travis Woo MTP or dm Travis Woo to get the system.",
    "transcriptWordCount": 514,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "나쁜 심리는 무작위보다 더 나쁜 결과를 만든다",
    "core": "승자를 빨리 자르고 손실을 키우며 손절 이동·복수 매매·과대 포지션을 반복하면 괜찮은 시스템도 무너질 수 있다고 말한다.",
    "rules": [
      "전략의 기대값과 실제 행동의 기대값을 따로 기록한다.",
      "자금 조달보다 과정이 생존 가능한지, 손실 한도·중단 조건이 있는지 먼저 점검한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "트레이딩 심리",
      "기대값",
      "복수 매매"
    ],
    "cta": "자금 조달 전에 프로세스가 생존 가능한지 묻고 MTP 검색·DM을 안내한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "28318917877727402",
    "date": "2026.09.15",
    "duration": "02:58",
    "originalTitle": "1K views · 121 reactions | Creative financing sounds crazy until you understand the game. Most people hear “buying a house without using my own cash” and immediately think: reckless. And sometimes it is. But the deeper question is not “debt bad” or “debt good.” It’s: what is the debt secured by, what is the interest rate, what is the cash flow, and what happens if things go wrong? That’s how I’m thinking about buying a house. I don’t want to drain cash I believe has better uses. I want the house because it gives me more control over my life. Space, freedom, stability, the ability to build the kind of environment I actually want. But that doesn’t mean ignoring risk. A mortgage has structure. A portfolio loan has flexibility, but also margin risk. If markets crash, you need a real plan. Not vibes. Not confidence. A plan. This is why wealth is not just about having money. It’s about understanding tools. Debt can destroy you if you use it for consumption. But used carefully, it can help you keep your capital working while you build the life you want. Would you use debt creatively, or keep it simple? | Travis Woo",
    "description": "Creative financing sounds crazy until you understand the game.\n\nMost people hear “buying a house without using my own cash” and immediately think: reckless.\n\nAnd sometimes it is.\n\nBut the deeper question is not “debt bad” or “debt good.”\n\nIt’s: what is the debt secured by, what is the interest rate, what is the cash flow, and what happens if things go wrong?\n\nThat’s how I’m thinking about buying a house.\n\nI don’t want to drain cash I believe has better uses. I want the house because it gives me more control over my life. Space, freedom, stability, the ability to build the kind of environment I actually want.\n\nBut that doesn’t mean ignoring risk.\n\nA mortgage has structure. A portfolio loan has flexibility, but also margin risk. If markets crash, you need a real plan. Not vibes. Not confidence. A plan.\n\nThis is why wealth is not just about having money.\n\nIt’s about understanding tools.\n\nDebt can destroy you if you use it for consumption.\n\nBut used carefully, it can help you keep your capital working while you build the life you want.\n\nWould you use debt creatively, or keep it simple?",
    "transcriptWordCount": 429,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "주택 자금 조달에서 담보와 마진 위험 보기",
    "core": "현금 대신 주택담보대출·포트폴리오 대출을 활용할 수 있지만 금리·현금흐름·담보와 시장 급락 시 마진 위험을 먼저 보라고 한다.",
    "rules": [
      "대출의 담보·금리·상환 현금흐름을 계산한다.",
      "포트폴리오 대출은 강제 매각·마진콜 시나리오까지 별도로 계획한다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "부채",
      "포트폴리오 대출",
      "마진 위험"
    ],
    "cta": "부채를 활용할지 단순하게 갈지 질문으로 마무리한다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1781775069800642",
    "date": "2026.09.15",
    "duration": "02:56",
    "originalTitle": "2.2K views · 150 reactions | Trading is multiplication. That’s the part most beginners don’t understand. A great system on a tiny account is still a tiny result. If you start with almost nothing, even an incredible return may not change your life. But if the same system is applied to meaningful capital, the outcome changes completely. Same effort. Different base number. That’s why capital matters. Once you believe you have a real edge, the question becomes: how do I get more capital behind it? That could mean building a business. Selling software. Raising money. Creating cash flow. Partnering with people. Doing something valuable enough that money starts moving toward you. This is not just trading. This is business. If your system doesn’t work, more capital only helps you lose faster. But if your system does work, capital becomes fuel. That’s why I don’t think like a guy trying to flip a small account. I think like someone building a machine. Search Travis Woo MTP. | Travis Woo",
    "description": "Trading is multiplication.\n\nThat’s the part most beginners don’t understand.\n\nA great system on a tiny account is still a tiny result.\n\nIf you start with almost nothing, even an incredible return may not change your life. But if the same system is applied to meaningful capital, the outcome changes completely.\n\nSame effort. Different base number.\n\nThat’s why capital matters.\n\nOnce you believe you have a real edge, the question becomes: how do I get more capital behind it?\n\nThat could mean building a business. Selling software. Raising money. Creating cash flow. Partnering with people. Doing something valuable enough that money starts moving toward you.\n\nThis is not just trading.\n\nThis is business.\n\nIf your system doesn’t work, more capital only helps you lose faster.\n\nBut if your system does work, capital becomes fuel.\n\nThat’s why I don’t think like a guy trying to flip a small account.\n\nI think like someone building a machine.\n\nSearch Travis Woo MTP.",
    "transcriptWordCount": 536,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "작은 계좌의 수익률보다 자본 구조를 보기",
    "core": "좋은 시스템도 작은 원금에서는 결과가 작으므로 엣지를 확인한 뒤 사업·소프트웨어·현금흐름·파트너십으로 자본을 키우는 관점을 제시한다.",
    "rules": [
      "자본을 늘리기 전에 시스템의 우위와 손실 분포를 검증한다.",
      "외부 자본을 쓸 때 수익 배분·손실 책임·유동성을 문서화한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "자본",
      "기대값",
      "사업"
    ],
    "cta": "작은 계좌를 키우는 방법으로 Travis Woo MTP 검색을 안내한다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1079007024535070",
    "date": "2026.09.15",
    "duration": "02:55",
    "originalTitle": "2.7K views · 52 reactions | What if Bitcoin has a fatal free-rider problem? That’s the issue I keep coming back to. Bitcoin holders want fixed supply, decentralization, and long-term security. I understand that. That’s the value proposition. But who actually pays for the security? Right now, miners are paid through block rewards and transaction fees. But the block reward keeps shrinking over time. And if holders mostly want to hold, not transact, they are benefiting from security without directly funding much of it. That mismatch matters. For any system to survive long term, the people who benefit from the system probably need to pay for the system. So my thought experiment is simple: What if Bitcoin holders eventually paid a small security fee to miners? Not bigger blocks. Not more Bitcoin issuance. Not changing the fixed supply story. Just aligning the incentive. Maybe holders reject it. Maybe there’s a better solution. Maybe I’m wrong. But if the security budget becomes the problem, what’s the actual answer? Would you pay a small holder fee if it helped Bitcoin survive? Search Travis Woo MTP. | Travis Woo",
    "description": "What if Bitcoin has a fatal free-rider problem?\n\nThat’s the issue I keep coming back to.\n\nBitcoin holders want fixed supply, decentralization, and long-term security. I understand that. That’s the value proposition.\n\nBut who actually pays for the security?\n\nRight now, miners are paid through block rewards and transaction fees. But the block reward keeps shrinking over time. And if holders mostly want to hold, not transact, they are benefiting from security without directly funding much of it.\n\nThat mismatch matters.\n\nFor any system to survive long term, the people who benefit from the system probably need to pay for the system.\n\nSo my thought experiment is simple:\n\nWhat if Bitcoin holders eventually paid a small security fee to miners?\n\nNot bigger blocks.\nNot more Bitcoin issuance.\nNot changing the fixed supply story.\n\nJust aligning the incentive.\n\nMaybe holders reject it. Maybe there’s a better solution. Maybe I’m wrong.\n\nBut if the security budget becomes the problem, what’s the actual answer?\n\nWould you pay a small holder fee if it helped Bitcoin survive?\n\nSearch Travis Woo MTP.",
    "transcriptWordCount": 617,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "비트코인 보안의 무임승차 문제",
    "core": "채굴자 보상이 블록 보상과 수수료에 의존하고 블록 보상이 줄어들 때, 보유자와 보안 비용 부담이 어긋날 수 있다는 사고실험이다.",
    "rules": [
      "보안 비용을 누가 부담하는지와 보상 감소 경로를 따로 확인한다.",
      "보유자 수수료가 고정 공급·탈중앙화와 어떤 교환관계인지 검토한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "비트코인",
      "채굴 보상",
      "보안 예산"
    ],
    "cta": "보안 수수료를 낼지 묻고 Travis Woo MTP 검색을 안내한다.",
    "caution": "비트코인 보안·수수료에 관한 가설은 확정된 예측이 아니다. 기술·경제 모델과 보관·거래소 위험을 별도로 검토해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "2163651844529790",
    "date": "2026.09.14",
    "duration": "02:59",
    "originalTitle": "1.3K views · 202 reactions | Money changes your social life in ways people don’t talk about. Not just because you can buy things. Because money creates imbalance. If you pay for everyone, it can quietly create debt. Not always financial debt, but emotional debt. Status debt. Relationship debt. People may not know how to receive it, repay it, or feel normal around you after. And when money turns into attention, that creates another problem. Optionality. More people. More invitations. More possibilities. More doors opening. That sounds amazing until you realize too much optionality can make commitment harder. It can freeze you. There is always another person to meet, another thing to do, another version of life you could choose. Scarcity forces decisions. Abundance can make decisions more complicated. So yes, money gives freedom. But freedom still needs values, boundaries, and wisdom. Otherwise you don’t become freer. You just become more distracted. What part of success do people not prepare for? | Travis Woo",
    "description": "Money changes your social life in ways people don’t talk about.\n\nNot just because you can buy things.\n\nBecause money creates imbalance.\n\nIf you pay for everyone, it can quietly create debt. Not always financial debt, but emotional debt. Status debt. Relationship debt. People may not know how to receive it, repay it, or feel normal around you after.\n\nAnd when money turns into attention, that creates another problem.\n\nOptionality.\n\nMore people. More invitations. More possibilities. More doors opening.\n\nThat sounds amazing until you realize too much optionality can make commitment harder. It can freeze you. There is always another person to meet, another thing to do, another version of life you could choose.\n\nScarcity forces decisions.\n\nAbundance can make decisions more complicated.\n\nSo yes, money gives freedom.\n\nBut freedom still needs values, boundaries, and wisdom.\n\nOtherwise you don’t become freer.\n\nYou just become more distracted.\n\nWhat part of success do people not prepare for?",
    "transcriptWordCount": 456,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "부가 관계의 선택지는 경계와 가치가 필요하다",
    "core": "돈이 모든 비용을 내면 감정·지위·관계의 빚이 생길 수 있고 선택지가 많아질수록 약속이 어려워질 수 있다고 말한다.",
    "rules": [
      "금전 지원과 관계의 기대를 분리해 합의한다.",
      "선택지가 늘어날수록 자신의 가치·경계·장기 약속을 명시한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "부와 관계",
      "경계"
    ],
    "cta": "성공 뒤 준비하지 못한 부분을 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1494612965808643",
    "date": "2026.09.14",
    "duration": "02:54",
    "originalTitle": "35K views · 105 reactions | Why would I buy high instead of buying the dip? Because “cheap” is not always opportunity. Sometimes cheap is cheap for a reason. That’s the problem with dip buying. You’re looking at survivors and imagining everything comes back. But markets are full of dead stocks, dead coins, failed companies, broken narratives, and assets that never recover. Buying high is not just an entry. It’s a filter. If something is making new highs, at least it has proven demand. It has already separated itself from the graveyard of things still falling. Could you make more if you magically bought the exact bottom? Of course. But that’s the fantasy. The real question is: how do you avoid wasting your money and attention on things that keep going down? I’d rather buy strength with rules than spend my life trying to rescue weakness. Am I wrong? Search Travis Woo MTP or click link in bio for more info. | Travis Woo",
    "description": "Why would I buy high instead of buying the dip?\n\nBecause “cheap” is not always opportunity.\n\nSometimes cheap is cheap for a reason.\n\nThat’s the problem with dip buying. You’re looking at survivors and imagining everything comes back. But markets are full of dead stocks, dead coins, failed companies, broken narratives, and assets that never recover.\n\nBuying high is not just an entry.\n\nIt’s a filter.\n\nIf something is making new highs, at least it has proven demand. It has already separated itself from the graveyard of things still falling.\n\nCould you make more if you magically bought the exact bottom?\n\nOf course.\n\nBut that’s the fantasy.\n\nThe real question is: how do you avoid wasting your money and attention on things that keep going down?\n\nI’d rather buy strength with rules than spend my life trying to rescue weakness.\n\nAm I wrong?\n\nSearch Travis Woo MTP or click link in bio for more info.",
    "transcriptWordCount": 499,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "저점 매수보다 수요가 확인된 강세를 필터로 보기",
    "core": "싼 자산이 회복된다는 생존자 편향을 경계하고 신고가가 적어도 실제 수요가 드러난 자산을 규칙과 함께 보자는 주장이다.",
    "rules": [
      "죽은 주식·코인·서사를 포함한 전체 표본으로 생존자 편향을 점검한다.",
      "강세 매수는 손절·최대 손실·추격 금지 조건과 함께 사용한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "생존자 편향",
      "강세 매수",
      "수요"
    ],
    "cta": "이 관점에 동의하는지 묻고 MTP 검색·바이오 링크를 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1673478297732156",
    "date": "2026.09.14",
    "duration": "02:52",
    "originalTitle": "66 reactions · 50 shares | What if Bitcoin’s survival requires holders to pay for security? That’s the incentive problem I keep coming back to. Bitcoin holders want fixed supply, decentralization, no dilution, and long-term security. I understand why. That is the value proposition. But miners are the ones securing the network. Right now they’re paid through block rewards and transaction fees. Over time, the block reward keeps shrinking. So eventually the question becomes: Who pays for security? If holders want to benefit from the network without transacting, they’re basically asking miners to protect their wealth for free. That incentive mismatch is the problem. So the thought experiment is simple: What if holders paid a small protocol-level security fee to miners? No bigger blocks. No extra Bitcoin issuance. No changing the fixed supply story. Just aligning payment with who actually benefits from the security. Maybe it’s impossible politically. Maybe Bitcoin holders would reject it. Maybe there’s a better answer. But incentives matter. Would you pay a small holder fee if it helped Bitcoin survive long term? | Travis Woo",
    "description": "What if Bitcoin’s survival requires holders to pay for security?\n\nThat’s the incentive problem I keep coming back to.\n\nBitcoin holders want fixed supply, decentralization, no dilution, and long-term security. I understand why. That is the value proposition.\n\nBut miners are the ones securing the network.\n\nRight now they’re paid through block rewards and transaction fees. Over time, the block reward keeps shrinking. So eventually the question becomes:\n\nWho pays for security?\n\nIf holders want to benefit from the network without transacting, they’re basically asking miners to protect their wealth for free.\n\nThat incentive mismatch is the problem.\n\nSo the thought experiment is simple:\n\nWhat if holders paid a small protocol-level security fee to miners?\n\nNo bigger blocks.\nNo extra Bitcoin issuance.\nNo changing the fixed supply story.\n\nJust aligning payment with who actually benefits from the security.\n\nMaybe it’s impossible politically. Maybe Bitcoin holders would reject it. Maybe there’s a better answer.\n\nBut incentives matter.\n\nWould you pay a small holder fee if it helped Bitcoin survive long term?",
    "transcriptWordCount": 491,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "보유자도 네트워크 보안 비용을 부담해야 하는가",
    "core": "보유자는 거래하지 않아도 보안을 누리고 채굴자는 줄어드는 보조금에 의존한다는 비트코인 인센티브 사고실험을 반복한다.",
    "rules": [
      "채굴 보상·거래 수수료·보유자 편익을 분리해 모델링한다.",
      "보유자 수수료가 공급량·정치적 수용성에 미칠 영향을 검토한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "비트코인",
      "인센티브",
      "채굴"
    ],
    "cta": "장기 생존을 위한 소액 보안 수수료에 대한 의견을 묻는다.",
    "caution": "비트코인 보안·수수료에 관한 가설은 확정된 예측이 아니다. 기술·경제 모델과 보관·거래소 위험을 별도로 검토해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1382491170530168",
    "date": "2026.09.13",
    "duration": "02:59",
    "originalTitle": "3.7K views · 276 reactions | Bitcoin’s biggest risk might not be technology. It might be incentives. That’s the argument I keep coming back to. If you hold Bitcoin, you want miners spending real energy to secure the network. But as a holder, you’re mostly free-riding. You want the security, but you don’t really pay for it unless you transact. Right now, miners are paid through block rewards and fees. But the block reward keeps shrinking. Eventually, the network has to rely more on fees. So the question is simple: Will Bitcoin generate enough fee revenue to secure a massive market cap long term? If not, the hash rate becomes harder to justify. And if the network becomes cheaper to attack, the whole value proposition gets weaker. You can’t just print more Bitcoin to pay miners without damaging the fixed-supply story. You can’t easily scale the base layer without changing the decentralization tradeoff. That’s the incentive problem. Maybe I’m wrong. Maybe the market solves it. Maybe Bitcoin goes much higher first. But “you’re dumb” is not an argument. What’s the actual economic answer? Search Travis Woo MTP or dm Travis Woo to get the system. | Travis Woo",
    "description": "Bitcoin’s biggest risk might not be technology.\n\nIt might be incentives.\n\nThat’s the argument I keep coming back to.\n\nIf you hold Bitcoin, you want miners spending real energy to secure the network. But as a holder, you’re mostly free-riding. You want the security, but you don’t really pay for it unless you transact.\n\nRight now, miners are paid through block rewards and fees. But the block reward keeps shrinking. Eventually, the network has to rely more on fees.\n\nSo the question is simple:\n\nWill Bitcoin generate enough fee revenue to secure a massive market cap long term?\n\nIf not, the hash rate becomes harder to justify. And if the network becomes cheaper to attack, the whole value proposition gets weaker.\n\nYou can’t just print more Bitcoin to pay miners without damaging the fixed-supply story.\n\nYou can’t easily scale the base layer without changing the decentralization tradeoff.\n\nThat’s the incentive problem.\n\nMaybe I’m wrong. Maybe the market solves it. Maybe Bitcoin goes much higher first.\n\nBut “you’re dumb” is not an argument.\n\nWhat’s the actual economic answer?\n\nSearch Travis Woo MTP or dm Travis Woo to get the system.",
    "transcriptWordCount": 527,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "비트코인 보안은 기술보다 인센티브가 핵심일 수 있다",
    "core": "수수료 시장이 큰 시가총액의 해시레이트를 지탱할 만큼 커질지, 공급 확대·블록 확대가 어떤 대가를 만드는지 질문한다.",
    "rules": [
      "보조금 감소와 수수료 수익의 대체 가능성을 확인한다.",
      "공급 희석과 중앙화 위험을 함께 비교한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "비트코인",
      "수수료 시장",
      "중앙화"
    ],
    "cta": "경제적 해답을 묻고 MTP 검색·DM을 안내한다.",
    "caution": "비트코인 보안·수수료에 관한 가설은 확정된 예측이 아니다. 기술·경제 모델과 보관·거래소 위험을 별도로 검토해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1036076385856307",
    "date": "2026.09.13",
    "duration": "02:43",
    "originalTitle": "2.7K views · 1.7K reactions | Why do people act like a huge amount of money is “nothing”? I get humility. But at some point, pretending serious money is small just becomes unrelatable. There are people making great money who say, “That’s not rich. Real rich is this bigger number.” Okay, maybe there are levels. But perspective matters. Most people in the world are not anywhere close to those numbers. Most people are trying to pay rent, buy food, build savings, and create some breathing room. So when money finally comes in, I think it’s okay to say: This is a lot. I feel grateful. I feel safer. Now the goal is to turn a good season into long-term stability. That’s how I’m thinking about it. Not spending like it lasts forever. Not pretending it means I’m better than anyone. Just taking momentum and converting it into assets, security, and a life that keeps getting more free. You can want more and still appreciate what is already a lot. What amount would make you feel rich? | Travis Woo",
    "description": "Why do people act like a huge amount of money is “nothing”?\n\nI get humility.\n\nBut at some point, pretending serious money is small just becomes unrelatable.\n\nThere are people making great money who say, “That’s not rich. Real rich is this bigger number.”\n\nOkay, maybe there are levels.\n\nBut perspective matters.\n\nMost people in the world are not anywhere close to those numbers. Most people are trying to pay rent, buy food, build savings, and create some breathing room.\n\nSo when money finally comes in, I think it’s okay to say:\n\nThis is a lot.\n\nI feel grateful.\n\nI feel safer.\n\nNow the goal is to turn a good season into long-term stability.\n\nThat’s how I’m thinking about it.\n\nNot spending like it lasts forever. Not pretending it means I’m better than anyone. Just taking momentum and converting it into assets, security, and a life that keeps getting more free.\n\nYou can want more and still appreciate what is already a lot.\n\nWhat amount would make you feel rich?",
    "transcriptWordCount": 462,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "큰돈을 과소평가하지 말고 안정성으로 전환하기",
    "core": "큰 금액을 아무것도 아닌 것처럼 말하는 태도를 경계하고, 좋은 시기를 소비가 아니라 자산·안정·자유로 바꾸자고 말한다.",
    "rules": [
      "절대 금액과 자신의 생활비·안전망을 함께 본다.",
      "소득 증가분을 자산·현금성 비상금·장기 안정으로 배분한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "자산 형성",
      "생활 안정"
    ],
    "cta": "어느 금액에서 부를 느끼는지 질문한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "2225252394720942",
    "date": "2026.09.12",
    "duration": "02:58",
    "originalTitle": "10K views · 46K reactions | Why do people dream about the car before they dream about the life? I get it. A car is visible. People can point at it and understand the signal immediately. But freedom is harder to see. You can see a Lamborghini. You can’t always see a quiet morning, an empty schedule, a walk with your dog, a swim in the ocean, a simple reliable car, no pressure to impress strangers, and enough space to live how you actually want. That’s the part most people miss. A fancy car can be rented. It can be financed. It can be used as a prop. But a life built around your values is harder to fake. For me, the goal was never to look rich at a stoplight. It was time. Health. Travel. Water. Books. Skills. Relationships. Peace. The ability to choose my day. I’m not against nice things. I just think the dream should be bigger than the object. Because the real flex is not making people believe you have money. It’s building a life you don’t need to escape from. What’s your dream life actually look like? | Travis Woo",
    "description": "Why do people dream about the car before they dream about the life?\n\nI get it.\n\nA car is visible. People can point at it and understand the signal immediately.\n\nBut freedom is harder to see.\n\nYou can see a Lamborghini. You can’t always see a quiet morning, an empty schedule, a walk with your dog, a swim in the ocean, a simple reliable car, no pressure to impress strangers, and enough space to live how you actually want.\n\nThat’s the part most people miss.\n\nA fancy car can be rented. It can be financed. It can be used as a prop.\n\nBut a life built around your values is harder to fake.\n\nFor me, the goal was never to look rich at a stoplight.\n\nIt was time. Health. Travel. Water. Books. Skills. Relationships. Peace. The ability to choose my day.\n\nI’m not against nice things.\n\nI just think the dream should be bigger than the object.\n\nBecause the real flex is not making people believe you have money.\n\nIt’s building a life you don’t need to escape from.\n\nWhat’s your dream life actually look like?",
    "transcriptWordCount": 487,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "차보다 도망칠 필요 없는 삶을 목표로 삼기",
    "core": "람보르기니 같은 눈에 보이는 신호보다 시간·건강·여행·관계·평온과 자신의 하루를 선택할 자유를 부의 목표로 제시한다.",
    "rules": [
      "소비 목표와 시간·건강·관계 목표를 분리해 적는다.",
      "리스·대출·렌탈로 보이는 부와 실제 순자산을 구분한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "부의 목표",
      "시간 자유"
    ],
    "cta": "자신의 꿈의 삶을 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1816489739347910",
    "date": "2026.09.12",
    "duration": "02:57",
    "originalTitle": "13K views · 235 reactions | Could Bitcoin eventually go to zero? I’m not saying tomorrow. I’m not even saying it can’t make new highs first. But “number go up” is not an economic argument. Technology can work for a long time, dominate a cycle, and still not survive forever. Myspace worked. AOL worked. Then the world moved on. My concern with Bitcoin is not just quantum computing or some vague future hack. It’s the security model. Miners secure the network. Miners get paid through block rewards and transaction fees. But the block subsidy keeps shrinking, and the fee market has not proven it can scale enough to replace it. If fees stay too low, what secures the network long term? If Bitcoin inflates supply to keep paying miners, then the fixed monetary policy value proposition changes. If the block size expands to create more fees, then you risk centralization. That’s the trap as I see it. Maybe I’m wrong. Maybe the incentives hold. Maybe the market solves it. But “you’re dumb” is not a counterargument. What’s the actual economic case? Search Travis Woo MTP or dm Travis Woo to get the system. | Travis Woo",
    "description": "Could Bitcoin eventually go to zero?\n\nI’m not saying tomorrow.\n\nI’m not even saying it can’t make new highs first.\n\nBut “number go up” is not an economic argument. Technology can work for a long time, dominate a cycle, and still not survive forever. Myspace worked. AOL worked. Then the world moved on.\n\nMy concern with Bitcoin is not just quantum computing or some vague future hack.\n\nIt’s the security model.\n\nMiners secure the network. Miners get paid through block rewards and transaction fees. But the block subsidy keeps shrinking, and the fee market has not proven it can scale enough to replace it.\n\nIf fees stay too low, what secures the network long term?\n\nIf Bitcoin inflates supply to keep paying miners, then the fixed monetary policy value proposition changes.\n\nIf the block size expands to create more fees, then you risk centralization.\n\nThat’s the trap as I see it.\n\nMaybe I’m wrong. Maybe the incentives hold. Maybe the market solves it.\n\nBut “you’re dumb” is not a counterargument.\n\nWhat’s the actual economic case?\n\nSearch Travis Woo MTP or dm Travis Woo to get the system.",
    "transcriptWordCount": 458,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "비트코인 장기 생존을 고정 공급과 함께 검토하기",
    "core": "보안 비용을 위해 인플레이션을 허용할지, 수수료·블록 크기·중앙화의 대가를 감수할지 선택해야 한다는 비판적 질문이다.",
    "rules": [
      "고정 공급 약속과 채굴자 수익의 충돌을 모델링한다.",
      "가격 전망이 아니라 공격 비용과 수수료 수요를 확인한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "비트코인",
      "고정 공급",
      "공격 비용"
    ],
    "cta": "실제 경제적 사례를 묻고 MTP 검색을 안내한다.",
    "caution": "비트코인 보안·수수료에 관한 가설은 확정된 예측이 아니다. 기술·경제 모델과 보관·거래소 위험을 별도로 검토해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1070922039182005",
    "date": "2026.09.12",
    "duration": "02:56",
    "originalTitle": "1.1K views · 77 reactions | Do trading systems eventually stop working? Yes. That’s the reality people don’t want to talk about. The shorter-term the system, the more fragile the edge usually is. Market structure changes. Competition adapts. What worked beautifully in a backtest can decay in real life. So the goal is not to find the prettiest backtest. The goal is robustness. Does it work across different assets? Does it survive parameter changes? Does it have enough data behind it? Does it hold up out of sample? Does it still make sense when conditions change? You may get a worse-looking backtest when you ask those questions. Good. I’d rather have a system that looks less perfect but has a better chance of surviving than a curve-fit fantasy that dies the moment real money touches it. Some systems should be built to last. Others should be treated like they have a half-life and eventually get replaced. That’s the real trading business. Not finding one magic system forever. Building a process that can survive change. Search Travis Woo MTP. | Travis Woo",
    "description": "Do trading systems eventually stop working?\n\nYes. That’s the reality people don’t want to talk about.\n\nThe shorter-term the system, the more fragile the edge usually is. Market structure changes. Competition adapts. What worked beautifully in a backtest can decay in real life.\n\nSo the goal is not to find the prettiest backtest.\n\nThe goal is robustness.\n\nDoes it work across different assets?\nDoes it survive parameter changes?\nDoes it have enough data behind it?\nDoes it hold up out of sample?\nDoes it still make sense when conditions change?\n\nYou may get a worse-looking backtest when you ask those questions.\n\nGood.\n\nI’d rather have a system that looks less perfect but has a better chance of surviving than a curve-fit fantasy that dies the moment real money touches it.\n\nSome systems should be built to last. Others should be treated like they have a half-life and eventually get replaced.\n\nThat’s the real trading business.\n\nNot finding one magic system forever.\n\nBuilding a process that can survive change.\n\nSearch Travis Woo MTP.",
    "transcriptWordCount": 523,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "트레이딩 시스템의 반감기를 전제로 설계하기",
    "core": "시장 구조와 경쟁이 변하므로 단기 엣지는 약해질 수 있고, 완벽한 백테스트보다 자산·파라미터·표본 밖에서 견디는 강건성을 봐야 한다.",
    "rules": [
      "다른 자산·파라미터·시장 조건에서 재검증한다.",
      "성능 저하와 교체 조건을 사전에 정의해 모니터링한다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "시스템 반감기",
      "강건성",
      "표본 밖 검증"
    ],
    "cta": "Travis Woo MTP 검색을 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1491916282742166",
    "date": "2026.09.11",
    "duration": "02:56",
    "originalTitle": "2K views · 190 reactions | What should a marriage contract actually incentivize? That’s the question people keep missing. If a man already built wealth, a business, a house, and assets before the marriage, I don’t think the default agreement should automatically create a financial upside for leaving. But I also don’t think a woman should be financially punished for staying home, having children, or helping build the family. That work matters. So my view is simple: Reward staying. Reward raising kids. Reward building the family together. Don’t reward breaking the structure apart. That could mean money going into her own savings or investment account every year. More for each child. More for time spent caring for the family. More the longer the marriage lasts. So if she leaves, she walks away with what was intentionally built for her and shared with her. But not half of things that existed before she entered the picture. Nobody should be trapped. But the incentives should point toward commitment, not exit. What would a fair marriage contract look like to you? | Travis Woo",
    "description": "What should a marriage contract actually incentivize?\n\nThat’s the question people keep missing.\n\nIf a man already built wealth, a business, a house, and assets before the marriage, I don’t think the default agreement should automatically create a financial upside for leaving.\n\nBut I also don’t think a woman should be financially punished for staying home, having children, or helping build the family.\n\nThat work matters.\n\nSo my view is simple:\n\nReward staying.\nReward raising kids.\nReward building the family together.\nDon’t reward breaking the structure apart.\n\nThat could mean money going into her own savings or investment account every year. More for each child. More for time spent caring for the family. More the longer the marriage lasts.\n\nSo if she leaves, she walks away with what was intentionally built for her and shared with her.\n\nBut not half of things that existed before she entered the picture.\n\nNobody should be trapped.\n\nBut the incentives should point toward commitment, not exit.\n\nWhat would a fair marriage contract look like to you?",
    "transcriptWordCount": 599,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "결혼 계약은 기여와 장기 약속을 보호해야 한다",
    "core": "혼전 재산을 보호하되 육아·가사·가족을 함께 만든 기여가 배제되지 않도록 저축·자녀·혼인 기간에 따른 보상을 계약에 넣자는 의견이다.",
    "rules": [
      "혼전 재산·공동 재산·돌봄 기여를 구분한다.",
      "계약은 실제 관할의 법률 전문가와 양측이 독립적으로 검토한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "결혼 계약",
      "재산 보호"
    ],
    "cta": "공정한 결혼 계약 구조에 대한 의견을 묻는다.",
    "caution": "결혼·재산·세금에 관한 일반적 의견일 뿐 법률·세무 자문이 아니다. 관할 지역의 전문가와 실제 계약 조건을 검토해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "4608448769379815",
    "date": "2026.09.11",
    "duration": "02:59",
    "originalTitle": "2.1K views · 122 reactions | Marriage is love, but it is also a legal structure. And if you are building wealth, you have to be honest about that. I don’t think marriage should be designed like a war waiting to happen. I think it should protect the family, protect the kids, and reward people for staying committed. That means incentives matter. In business, I think about incentives all the time. How do you structure things so people want to work together, stay aligned, and build long term? I think marriage should be looked at the same way. Not in a cold way. In a realistic way. If one person builds wealth and the relationship ends, the outcome should not destroy everything that was built. But if someone stays, raises children, supports the family, and invests years into the partnership, that should be protected too. That’s why prenups make sense to me. Not as a plan to leave. As a plan to make staying clearer, safer, and more fair. How would you structure marriage so commitment is rewarded? | Travis Woo",
    "description": "Marriage is love, but it is also a legal structure.\n\nAnd if you are building wealth, you have to be honest about that.\n\nI don’t think marriage should be designed like a war waiting to happen. I think it should protect the family, protect the kids, and reward people for staying committed.\n\nThat means incentives matter.\n\nIn business, I think about incentives all the time. How do you structure things so people want to work together, stay aligned, and build long term?\n\nI think marriage should be looked at the same way.\n\nNot in a cold way. In a realistic way.\n\nIf one person builds wealth and the relationship ends, the outcome should not destroy everything that was built. But if someone stays, raises children, supports the family, and invests years into the partnership, that should be protected too.\n\nThat’s why prenups make sense to me.\n\nNot as a plan to leave.\n\nAs a plan to make staying clearer, safer, and more fair.\n\nHow would you structure marriage so commitment is rewarded?",
    "transcriptWordCount": 556,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "프리너프는 이별 계획보다 약속의 구조다",
    "core": "결혼을 사랑이면서 법적 구조로 보고, 자녀·가족 보호와 장기 기여의 공정성을 명확히 하기 위한 프리너프의 역할을 말한다.",
    "rules": [
      "재산·자녀·기여에 관한 기대를 사전에 합의한다.",
      "서명 전 각자 법률 자문을 받고 강요 없는 동의를 확인한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "프리너프",
      "법적 구조"
    ],
    "cta": "헌신을 보상하는 구조를 질문한다.",
    "caution": "결혼·재산·세금에 관한 일반적 의견일 뿐 법률·세무 자문이 아니다. 관할 지역의 전문가와 실제 계약 조건을 검토해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1777315970066164",
    "date": "2026.09.11",
    "duration": "02:57",
    "originalTitle": "127 reactions · 105 shares | Why sell a trading system if trading is just multiplication? | Travis Woo",
    "description": "Why sell a trading system if trading is just multiplication?",
    "transcriptWordCount": 568,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "트레이딩 시스템 판매를 사업의 곱셈으로 보기",
    "core": "검증된 시스템은 작은 계좌를 반복하는 것보다 소프트웨어·구독·자본 조달로 더 많은 자본에 적용하는 사업이 될 수 있다고 주장한다.",
    "rules": [
      "시스템 성능·재현성·사용자 위험을 공개한다.",
      "판매 수익과 트레이딩 수익, 고객 손실 책임을 분리한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "트레이딩 시스템",
      "사업 모델"
    ],
    "cta": "Travis Woo MTP 검색을 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "853430911092597",
    "date": "2026.09.10",
    "duration": "02:58",
    "originalTitle": "27K views · 877 reactions | Not every status symbol is the same. A watch can tell time, but your phone already does that. A supercar can drive, but if it still takes you the same seven minutes to get where you’re going, how much of that purchase is function and how much is theater? I’m not against nice things. But I think the best uses of money should actually improve your life. Living near the ocean is different to me. Yes, it signals wealth. Obviously. But it also changes the experience of your day. The air feels better. The nervous system feels different. You walk more. You swim more. You spend more time outside. You have easier access to the kind of life that makes you healthier, calmer, and more alive. That is not just flexing. That is function. The best spending is not money burned so strangers know you have it. It’s money converted into a better daily life. What status symbol actually improves your life? | Travis Woo",
    "description": "Not every status symbol is the same.\n\nA watch can tell time, but your phone already does that.\n\nA supercar can drive, but if it still takes you the same seven minutes to get where you’re going, how much of that purchase is function and how much is theater?\n\nI’m not against nice things.\n\nBut I think the best uses of money should actually improve your life.\n\nLiving near the ocean is different to me.\n\nYes, it signals wealth. Obviously.\n\nBut it also changes the experience of your day. The air feels better. The nervous system feels different. You walk more. You swim more. You spend more time outside. You have easier access to the kind of life that makes you healthier, calmer, and more alive.\n\nThat is not just flexing.\n\nThat is function.\n\nThe best spending is not money burned so strangers know you have it.\n\nIt’s money converted into a better daily life.\n\nWhat status symbol actually improves your life?",
    "transcriptWordCount": 472,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "상태 과시와 실제 삶의 기능을 구분하기",
    "core": "비싼 물건이 삶을 개선하는 기능인지 타인의 인정을 위한 연출인지 구분하고, 환경·시간·건강에 주는 실질적 효용을 보자고 한다.",
    "rules": [
      "구매 전 실제 사용 빈도·유지비·대체재를 계산한다.",
      "렌탈·대출·과시 비용을 순자산 증가로 착각하지 않는다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "지위 신호",
      "소비"
    ],
    "cta": "기능과 연출을 구분하는 관점을 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1821268045545417",
    "date": "2026.09.10",
    "duration": "02:59",
    "originalTitle": "163 reactions · 94 shares | Can better data make better trading decisions than manual testing? | Travis Woo",
    "description": "Can better data make better trading decisions than manual testing?",
    "transcriptWordCount": 510,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "수작업보다 연구 도구로 가설을 넓게 테스트하기",
    "core": "여러 자산·기간·조건을 손으로 확인하는 것은 한계가 있으므로 연구 도구를 쓰되, 보기 좋은 곡선이 아닌 견고한 범위를 찾으라고 한다.",
    "rules": [
      "표본을 자산·기간·시장 국면으로 나눠 테스트한다.",
      "과적합·선택 편향·표본 밖 성능을 함께 기록한다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "연구 도구",
      "과적합",
      "표본 밖"
    ],
    "cta": "가설을 먼저 테스트할지 묻고 MTP 검색·DM을 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1547189903382548",
    "date": "2026.09.10",
    "duration": "02:57",
    "originalTitle": "2.3K views · 403 reactions | What if you’re not supposed to be surrounded by successful people yet? That’s the part nobody wants to hear. If everyone around you is moving in the same direction, beautiful. Build together. But if they’re not, you may need to isolate before you level up. Not forever. Not because you’re better than anyone. But because your environment quietly decides what feels normal. If the normal thing is parties, video games, weed, TV, gossip, drinking, scrolling, and low-level hangouts, then success will always feel like this extra thing you’re trying to squeeze in. For me, books became the room full of mentors I didn’t have in real life. I skipped a lot. I stayed in. I built skills. I stopped wasting time on things that didn’t move my life forward. And now people ask how I have time to surf, dive, work on boats, fly planes, and run a business. The answer is simple: I stopped spending my life the way most people spend theirs. What habit is quietly stealing your future? | Travis Woo",
    "description": "What if you’re not supposed to be surrounded by successful people yet?\n\nThat’s the part nobody wants to hear.\n\nIf everyone around you is moving in the same direction, beautiful. Build together.\n\nBut if they’re not, you may need to isolate before you level up.\n\nNot forever. Not because you’re better than anyone. But because your environment quietly decides what feels normal.\n\nIf the normal thing is parties, video games, weed, TV, gossip, drinking, scrolling, and low-level hangouts, then success will always feel like this extra thing you’re trying to squeeze in.\n\nFor me, books became the room full of mentors I didn’t have in real life.\n\nI skipped a lot. I stayed in. I built skills. I stopped wasting time on things that didn’t move my life forward.\n\nAnd now people ask how I have time to surf, dive, work on boats, fly planes, and run a business.\n\nThe answer is simple:\n\nI stopped spending my life the way most people spend theirs.\n\nWhat habit is quietly stealing your future?",
    "transcriptWordCount": 551,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "성공한 사람의 환경은 행동 기준을 바꾼다",
    "core": "주변의 사회적 기준과 기대가 부의 상한을 만들 수 있어, 목표가 달라질 때는 환경과 관계도 재설계해야 한다고 주장한다.",
    "rules": [
      "환경의 규범이 자신의 저축·학습·위험 행동에 미치는 영향을 본다.",
      "고립을 성공 공식으로 일반화하지 말고 건강한 지원망을 유지한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "환경",
      "사회적 기준"
    ],
    "cta": "성공한 사람과의 환경 변화에 대한 의견을 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1084175270826415",
    "date": "2026.09.10",
    "duration": "02:54",
    "originalTitle": "1.6K views · 50 reactions | What if working harder is not the thing that changes your life? That’s what I wish I understood earlier. I spent years creating motion. Hustling. Trying things. Building skills. Staying busy. But a lot of it was not pointed clearly enough at anything. I wasn’t always asking the right questions. Who am I helping? How am I helping them? What decision actually moves the whole game forward? That’s the part people miss. You can work incredibly hard in the wrong direction and call it discipline. You can spend years walking north when the thing you want is south. The better move is not always more action. Sometimes it’s deeper thought. One good decision can beat months of random effort. The right partner, the right offer, the right system, the right message, the right skill — that can change everything. So if you have one extra hour, maybe don’t spend the whole hour doing. Spend most of it thinking. Then act. Where are you working hard, but maybe not thinking deeply enough? Search Travis Woo MTP or click link in bio for more info. | Travis Woo",
    "description": "What if working harder is not the thing that changes your life?\n\nThat’s what I wish I understood earlier.\n\nI spent years creating motion. Hustling. Trying things. Building skills. Staying busy. But a lot of it was not pointed clearly enough at anything.\n\nI wasn’t always asking the right questions.\n\nWho am I helping?\nHow am I helping them?\nWhat decision actually moves the whole game forward?\n\nThat’s the part people miss.\n\nYou can work incredibly hard in the wrong direction and call it discipline. You can spend years walking north when the thing you want is south.\n\nThe better move is not always more action.\n\nSometimes it’s deeper thought.\n\nOne good decision can beat months of random effort. The right partner, the right offer, the right system, the right message, the right skill — that can change everything.\n\nSo if you have one extra hour, maybe don’t spend the whole hour doing.\n\nSpend most of it thinking.\n\nThen act.\n\nWhere are you working hard, but maybe not thinking deeply enough?\n\nSearch Travis Woo MTP or click link in bio for more info.",
    "transcriptWordCount": 548,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "열심히보다 방향·기술·결정이 삶을 바꾼다",
    "core": "노력의 양만 늘리는 대신 올바른 방향, 시장 가치가 있는 기술, 반복 가능한 결정을 선택해야 한다고 말한다.",
    "rules": [
      "현재 행동이 원하는 결과와 연결되는지 확인한다.",
      "단기 성과보다 기술 축적과 의사결정 품질을 기록한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "방향",
      "기술",
      "의사결정"
    ],
    "cta": "현재 노력의 방향을 점검하라는 메시지로 마무리한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1077112614682057",
    "date": "2026.09.10",
    "duration": "02:53",
    "originalTitle": "45 reactions · 86 shares | Are you losing because trading secretly gives you what you want? | Travis Woo",
    "description": "Are you losing because trading secretly gives you what you want?",
    "transcriptWordCount": 514,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "손실이 숨은 보상을 주는지 점검하기",
    "core": "손실을 반복하면서도 정체성·관심·도파민·자기서사를 얻고 있는지 묻고, 이익 목표와 실제 강화되는 행동을 비교한다.",
    "rules": [
      "거래 직전·직후 감정과 행동 보상을 기록한다.",
      "손실 뒤 재진입·과대 포지션·검증 없는 규칙 변경을 차단한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "트레이딩 정체성",
      "행동 보상"
    ],
    "cta": "자신이 거래에서 실제로 얻는 보상이 무엇인지 질문한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1709166403505081",
    "date": "2026.09.09",
    "duration": "02:58",
    "originalTitle": "3.3K views · 206 reactions | What if your 20s are not supposed to be for saving the most money? That’s how I thought about it. I knew my income would probably be the lowest it would ever be. So instead of obsessing over saving small amounts from a small income, I focused on becoming harder to kill. Skills. Experiences. Books. Travel. Different industries. Different places. Different people. Different versions of life. I lived in Europe. Moved around the U.S. Worked in food service, security, content, sales, marketing, farming, tourism, and business. I read everything I could. Psychology, sales, biographies, trading, health, survival, movement, whatever made me more adaptable. That became the real investment. Because when the world changed, I had range. I had stories. I had knowledge. I had skills that could combine in unusual ways. Saving matters. But if your income is still low, the bigger opportunity may be increasing who you are. What skill from your 20s still pays you today? | Travis Woo",
    "description": "What if your 20s are not supposed to be for saving the most money?\n\nThat’s how I thought about it.\n\nI knew my income would probably be the lowest it would ever be. So instead of obsessing over saving small amounts from a small income, I focused on becoming harder to kill.\n\nSkills. Experiences. Books. Travel. Different industries. Different places. Different people. Different versions of life.\n\nI lived in Europe. Moved around the U.S. Worked in food service, security, content, sales, marketing, farming, tourism, and business. I read everything I could. Psychology, sales, biographies, trading, health, survival, movement, whatever made me more adaptable.\n\nThat became the real investment.\n\nBecause when the world changed, I had range. I had stories. I had knowledge. I had skills that could combine in unusual ways.\n\nSaving matters.\n\nBut if your income is still low, the bigger opportunity may be increasing who you are.\n\nWhat skill from your 20s still pays you today?",
    "transcriptWordCount": 498,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "20대에는 저축과 자기 투자 사이 균형 잡기",
    "core": "모든 달러를 저축하기보다 기술·경험·건강에 투자해 미래 소득과 선택지를 키우자는 생활 재무 관점을 제시한다.",
    "rules": [
      "비상금·고금리 부채·장기 투자와 경험 지출을 구분한다.",
      "위험 자산 투자는 손실을 감당할 수 있는 범위로 제한한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "20대 재무",
      "기술 투자"
    ],
    "cta": "저축과 경험의 균형에 대한 의견을 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1968660353825885",
    "date": "2026.09.09",
    "duration": "02:49",
    "originalTitle": "1.2K views · 115 reactions | Trading doesn’t reward hustle. It usually punishes it. That took me too long to understand. In most areas of life, more effort can help. Work more, post more, train more, knock on more doors. But in trading, more action often just means more fees, more emotion, more bad decisions, and more ways to sabotage yourself. The best moves I’ve made were not hustle moves. They were thinking moves. Choosing the right people to work with. Studying the right books. Sitting with one idea long enough to know if it made sense. Asking how much risk I was actually willing to take. Building systems instead of trying to force trades. That’s the strange part. You might only take action for a few minutes, but the real work happened before that. Trading rewards patience, judgment, preparation, and the ability to not touch things when touching things makes them worse. Maybe the goal is not to work harder. Maybe it’s to think better. Search Travis Woo MTP. | Travis Woo",
    "description": "Trading doesn’t reward hustle. It usually punishes it.\n\nThat took me too long to understand.\n\nIn most areas of life, more effort can help. Work more, post more, train more, knock on more doors.\n\nBut in trading, more action often just means more fees, more emotion, more bad decisions, and more ways to sabotage yourself.\n\nThe best moves I’ve made were not hustle moves.\n\nThey were thinking moves.\n\nChoosing the right people to work with. Studying the right books. Sitting with one idea long enough to know if it made sense. Asking how much risk I was actually willing to take. Building systems instead of trying to force trades.\n\nThat’s the strange part.\n\nYou might only take action for a few minutes, but the real work happened before that.\n\nTrading rewards patience, judgment, preparation, and the ability to not touch things when touching things makes them worse.\n\nMaybe the goal is not to work harder.\n\nMaybe it’s to think better.\n\nSearch Travis Woo MTP.",
    "transcriptWordCount": 497,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "열심히 매매할수록 비용과 감정이 늘 수 있다",
    "core": "트레이딩에서 더 많은 행동이 더 나은 결과를 뜻하지 않으며 수수료·감정·질 낮은 의사결정이 누적될 수 있다고 경고한다.",
    "rules": [
      "거래 횟수보다 기대값·수수료·슬리피지를 측정한다.",
      "일일 거래 한도와 손실 한도를 넘으면 시장을 떠난다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "과잉 매매",
      "수수료",
      "감정"
    ],
    "cta": "자신의 매매 빈도와 비용을 점검하라는 메시지로 마무리한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1395230498634164",
    "date": "2026.09.09",
    "duration": "02:54",
    "originalTitle": "20K views · 488 reactions | Why would anyone buy high instead of buying low? Because cheap is not always opportunity. That’s the part people miss. In real markets, a lot of things that go down never come back. They keep falling, get forgotten, get delisted, lose volume, lose attention, and eventually disappear from the conversation. But we usually only study the survivors. That creates the illusion that every dip was obvious and every bottom was buyable. Buying high is not just about chasing price. It’s a filter. If something is making new highs, it has already proven demand. It has already separated itself from the graveyard of weak assets. Could you make more if you magically bought the exact bottom? Of course. But that’s not a system. That’s hindsight. I’d rather buy strength with rules than spend my life trying to rescue weakness. Maybe that’s uncomfortable because it goes against human instinct. But markets don’t reward what feels logical at the store. They reward what survives. Would you rather buy cheap, or buy strength? Search Travis Woo MTP. | Travis Woo",
    "description": "Why would anyone buy high instead of buying low?\n\nBecause cheap is not always opportunity.\n\nThat’s the part people miss.\n\nIn real markets, a lot of things that go down never come back. They keep falling, get forgotten, get delisted, lose volume, lose attention, and eventually disappear from the conversation.\n\nBut we usually only study the survivors.\n\nThat creates the illusion that every dip was obvious and every bottom was buyable.\n\nBuying high is not just about chasing price.\n\nIt’s a filter.\n\nIf something is making new highs, it has already proven demand. It has already separated itself from the graveyard of weak assets.\n\nCould you make more if you magically bought the exact bottom?\n\nOf course.\n\nBut that’s not a system. That’s hindsight.\n\nI’d rather buy strength with rules than spend my life trying to rescue weakness.\n\nMaybe that’s uncomfortable because it goes against human instinct.\n\nBut markets don’t reward what feels logical at the store.\n\nThey reward what survives.\n\nWould you rather buy cheap, or buy strength?\n\nSearch Travis Woo MTP.",
    "transcriptWordCount": 499,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "저가 매수의 생존자 편향을 경계하기",
    "core": "하락한 자산이 모두 회복된다는 착각을 피하고, 신고가의 수요 확인을 활용하되 추격이 아닌 규칙 기반 진입을 강조한다.",
    "rules": [
      "상장폐지·파산·회복 실패 자산을 포함해 결과를 본다.",
      "강세 진입의 무효화·손절·최대 손실을 정한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "저가 매수",
      "생존자 편향"
    ],
    "cta": "저점 매수와 강세 매수 중 어느 쪽을 택할지 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1373760274873254",
    "date": "2026.09.08",
    "duration": "02:57",
    "originalTitle": "1.5K views · 107 reactions | The first time I had a massive drawdown, it barely touched me. That sounds strange, but it says a lot about what actually makes a good life. At the time, I was living on a farm. I had just gotten my dog. I was waking up early, taking care of sheep, planting trees, growing food, working outside, and spending my days around people who believed the work mattered. So when the market dropped, I looked at my phone, shrugged, and went back to work. Not because money didn’t matter. Because my life was full. I had purpose. I had community. I had sunlight. I had responsibility. I had something real to do with my hands. That’s the part traders miss. If your entire life is the account, every red day feels existential. But if trading is only one part of a meaningful life, the market has less power over your nervous system. Maybe the real hedge is having a life worth living outside the chart. Am I wrong? | Travis Woo",
    "description": "The first time I had a massive drawdown, it barely touched me.\n\nThat sounds strange, but it says a lot about what actually makes a good life.\n\nAt the time, I was living on a farm. I had just gotten my dog. I was waking up early, taking care of sheep, planting trees, growing food, working outside, and spending my days around people who believed the work mattered.\n\nSo when the market dropped, I looked at my phone, shrugged, and went back to work.\n\nNot because money didn’t matter.\n\nBecause my life was full.\n\nI had purpose. I had community. I had sunlight. I had responsibility. I had something real to do with my hands.\n\nThat’s the part traders miss.\n\nIf your entire life is the account, every red day feels existential.\n\nBut if trading is only one part of a meaningful life, the market has less power over your nervous system.\n\nMaybe the real hedge is having a life worth living outside the chart.\n\nAm I wrong?",
    "transcriptWordCount": 455,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "큰 낙폭보다 삶의 기반이 버팀목이 되다",
    "core": "첫 큰 손실이 삶 전체를 흔들지 않았던 이유로 농장·개·일상과 거래 밖의 의미를 들며, 자아를 한 계좌에 묶지 말라고 말한다.",
    "rules": [
      "거래 자본과 생활비·비상금을 분리한다.",
      "손실 기간에도 유지할 관계·건강·일상의 목록을 만든다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "낙폭",
      "삶의 기반"
    ],
    "cta": "거래 밖의 버팀목을 점검하라는 메시지다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1114393927847532",
    "date": "2026.09.08",
    "duration": "02:52",
    "originalTitle": "118 reactions · 72 shares | Would real wealth make you retire or build even harder? | Travis Woo",
    "description": "Would real wealth make you retire or build even harder?",
    "transcriptWordCount": 471,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "실제 부는 은퇴 또는 더 어려운 일을 선택할 자유다",
    "core": "부를 과시가 아니라 일을 그만둘 수 있거나 의미 있는 더 어려운 일을 선택할 수 있는 선택권으로 정의한다.",
    "rules": [
      "순자산보다 월 지출·현금흐름·비상 기간을 계산한다.",
      "자유를 위해 과도한 레버리지와 상태 소비를 피한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "재정 자유",
      "선택권"
    ],
    "cta": "실제 부의 기준을 질문한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1787208655635155",
    "date": "2026.09.08",
    "duration": "02:57",
    "originalTitle": "1.4K views · 25 reactions | Does money make male friendships more complicated? I think it can. Not because your friends are bad people. Because gifts are not neutral. If you pay for something expensive and the other guy can’t reciprocate, it can create a weird status dynamic. He may feel grateful, but also smaller. Like now there’s a debt he can’t repay. That’s why I think simple things are often better with guy friends. Hike. Surf. Train. Watch the game. Build something. Make money together. With women, the dynamic can be different. Not always, but often. A woman may not feel the need to repay the exact dollar amount. She may reciprocate socially — warmth, affection, connection, making the experience better, bringing good energy, helping you socially. That does not mean money should buy access to people. It means money changes social gravity, and you should be aware of it. Generosity is powerful, but if you ignore status and reciprocity, it can create resentment instead of connection. Am I wrong? | Travis Woo",
    "description": "Does money make male friendships more complicated?\n\nI think it can.\n\nNot because your friends are bad people. Because gifts are not neutral.\n\nIf you pay for something expensive and the other guy can’t reciprocate, it can create a weird status dynamic. He may feel grateful, but also smaller. Like now there’s a debt he can’t repay.\n\nThat’s why I think simple things are often better with guy friends.\n\nHike. Surf. Train. Watch the game. Build something. Make money together.\n\nWith women, the dynamic can be different. Not always, but often. A woman may not feel the need to repay the exact dollar amount. She may reciprocate socially — warmth, affection, connection, making the experience better, bringing good energy, helping you socially.\n\nThat does not mean money should buy access to people.\n\nIt means money changes social gravity, and you should be aware of it.\n\nGenerosity is powerful, but if you ignore status and reciprocity, it can create resentment instead of connection.\n\nAm I wrong?",
    "transcriptWordCount": 574,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "돈은 남성 관계에도 지위와 부채를 만든다",
    "core": "친구 사이의 선물·지불이 감사와 관계를 강화할 수도 있지만 지위·의무·감정적 빚을 만들 수 있다고 설명한다.",
    "rules": [
      "선물과 대여를 구분하고 기대를 명시한다.",
      "지불 능력보다 관계의 상호성·경계를 우선한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "돈과 관계",
      "감정적 부채"
    ],
    "cta": "성공 뒤 관계의 변화를 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1597174992065654",
    "date": "2026.09.08",
    "duration": "02:56",
    "originalTitle": "3.4K views · 445 reactions | Why would I still work a regular job if I don’t technically need to? Because money doesn’t answer the question of what makes a good day. That’s the part people miss. Freedom is amazing, but once you have it, you still have to decide what to do with your time. You can travel, but travel is mostly moving between places. Once you arrive, what are you actually doing? For me, in-person work gives me something remote money doesn’t automatically give me. A social hub. A routine. A reason to sleep early. Friends I see in real life. Sunlight. Ocean. Movement. Jokes on the boat. Plans after work. A body that feels better because I’m outside using it. I don’t think the dream is doing nothing forever. I think the dream is having the freedom to choose work that makes your life better. Part-time work you actually enjoy can be wealth too. What job would you still do even if you didn’t need the money? | Travis Woo",
    "description": "Why would I still work a regular job if I don’t technically need to?\n\nBecause money doesn’t answer the question of what makes a good day.\n\nThat’s the part people miss.\n\nFreedom is amazing, but once you have it, you still have to decide what to do with your time. You can travel, but travel is mostly moving between places. Once you arrive, what are you actually doing?\n\nFor me, in-person work gives me something remote money doesn’t automatically give me.\n\nA social hub. A routine. A reason to sleep early. Friends I see in real life. Sunlight. Ocean. Movement. Jokes on the boat. Plans after work. A body that feels better because I’m outside using it.\n\nI don’t think the dream is doing nothing forever.\n\nI think the dream is having the freedom to choose work that makes your life better.\n\nPart-time work you actually enjoy can be wealth too.\n\nWhat job would you still do even if you didn’t need the money?",
    "transcriptWordCount": 564,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "돈이 필요 없어도 목적 있는 일을 유지하기",
    "core": "정규 직업이 소득 외에도 사회적 연결·일상 구조·목적을 제공할 수 있다고 말한다.",
    "rules": [
      "일을 그만둘 때 잃는 구조와 얻는 자유를 함께 계산한다.",
      "거래 수익을 직업 정체성의 유일한 근거로 삼지 않는다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "목적",
      "일의 의미"
    ],
    "cta": "돈이 필요 없어도 일을 계속할지 질문한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1053823533949412",
    "date": "2026.09.07",
    "duration": "02:59",
    "originalTitle": "2.7K views · 60 reactions | Should a 20-year-old really be saving every extra dollar? Maybe. But I don’t think the answer is as obvious as financial experts make it sound. Saving young is powerful. Good habits matter. Index funds are not stupid. But your 20s are also one of the only seasons where experience, curiosity, travel, risk, skill-building, and self-education can change the entire direction of your life. If saving money means you’re skipping the exact experiences and skills that could massively increase your income later, you might be optimizing the wrong thing. A small nest egg is good. But becoming a more valuable, adaptable, skilled person may be better. That’s how I think about it. Don’t waste money. But don’t worship frugality so much that you miss the chance to build the person who can earn far more later. Would you rather save aggressively in your 20s, or invest more into skills and experiences? | Travis Woo",
    "description": "Should a 20-year-old really be saving every extra dollar?\n\nMaybe.\n\nBut I don’t think the answer is as obvious as financial experts make it sound.\n\nSaving young is powerful. Good habits matter. Index funds are not stupid.\n\nBut your 20s are also one of the only seasons where experience, curiosity, travel, risk, skill-building, and self-education can change the entire direction of your life.\n\nIf saving money means you’re skipping the exact experiences and skills that could massively increase your income later, you might be optimizing the wrong thing.\n\nA small nest egg is good.\n\nBut becoming a more valuable, adaptable, skilled person may be better.\n\nThat’s how I think about it.\n\nDon’t waste money.\n\nBut don’t worship frugality so much that you miss the chance to build the person who can earn far more later.\n\nWould you rather save aggressively in your 20s, or invest more into skills and experiences?",
    "transcriptWordCount": 558,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "20대 자산 형성은 저축만으로 완성되지 않는다",
    "core": "모든 돈을 모으기보다 기술·경험·여행과 미래 소득을 키우는 소비 사이에서 균형을 잡으라고 한다.",
    "rules": [
      "비상금과 장기 자산을 먼저 보호한다.",
      "경험 지출도 목적·예산·기대 효용을 기록한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "자산 형성",
      "경험 투자"
    ],
    "cta": "젊을 때 무엇에 투자할지 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "2451175425373462",
    "date": "2026.09.07",
    "duration": "02:56",
    "originalTitle": "51 reactions · 72 shares | Is freedom your strongest reason to build wealth? | Travis Woo",
    "description": "Is freedom your strongest reason to build wealth?",
    "transcriptWordCount": 483,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "부를 만드는 가장 강한 이유는 자유다",
    "core": "돈을 보여주는 것보다 시간·장소·일의 선택권을 얻는 것이 부를 쌓는 핵심 동기라고 말한다.",
    "rules": [
      "자유를 월 지출·현금흐름·필요 자본으로 구체화한다.",
      "자유 목표를 위해 과도한 위험과 지위 소비를 피한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "부의 목적",
      "자유"
    ],
    "cta": "부를 만드는 이유를 질문한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "2271858370021661",
    "date": "2026.09.07",
    "duration": "02:59",
    "originalTitle": "1.7K views · 58 reactions | What if following all the normal rules is exactly why you get normal results? That’s the question I keep coming back to. Most people are trying to be successful while staying perfectly inside the box that produced everyone else’s life. Dress this way. Talk this way. Work this way. Look this way. Post this way. Trade this way. Don’t make people uncomfortable. But success usually comes from noticing which rules are fake. Not laws. Not ethics. I’m talking about social conventions that don’t actually serve anyone. Eating on camera. Long hair. Weird beard. No shirt. Different lifestyle. Different trading approach. Different way of working. People react because it breaks the pattern. But that’s also why they pay attention. The goal is not to be different just to be different. The goal is to ask: does this actually make sense? If the answer is no, maybe the rule deserves to be broken. What “normal” rule are you done following? Search Travis Woo MTP or click link in bio for more info. | Travis Woo",
    "description": "What if following all the normal rules is exactly why you get normal results?\n\nThat’s the question I keep coming back to.\n\nMost people are trying to be successful while staying perfectly inside the box that produced everyone else’s life.\n\nDress this way. Talk this way. Work this way. Look this way. Post this way. Trade this way. Don’t make people uncomfortable.\n\nBut success usually comes from noticing which rules are fake.\n\nNot laws. Not ethics. I’m talking about social conventions that don’t actually serve anyone.\n\nEating on camera. Long hair. Weird beard. No shirt. Different lifestyle. Different trading approach. Different way of working.\n\nPeople react because it breaks the pattern.\n\nBut that’s also why they pay attention.\n\nThe goal is not to be different just to be different.\n\nThe goal is to ask: does this actually make sense?\n\nIf the answer is no, maybe the rule deserves to be broken.\n\nWhat “normal” rule are you done following?\n\nSearch Travis Woo MTP or click link in bio for more info.",
    "transcriptWordCount": 436,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "사회 규칙은 목적이 있을 때만 깨기",
    "core": "성공한 사람은 통념을 깨기도 하지만 단지 다르게 보이기 위해 규칙을 어기는 것은 혁신이 아니라고 말한다.",
    "rules": [
      "규칙의 목적과 깨뜨릴 때의 비용을 먼저 확인한다.",
      "새 행동은 작은 실험으로 검증하고 타인에게 위험을 전가하지 않는다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "혁신",
      "사회 규칙"
    ],
    "cta": "어떤 규칙을 왜 깨야 하는지 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "2359543131528603",
    "date": "2026.09.07",
    "duration": "02:58",
    "originalTitle": "39 reactions · 64 shares | What would you do if you lost seven trades in a row? Most traders would immediately start questioning everything. Bad signal. Bad system. I should have skipped that trade. Maybe this doesn’t work anymore. But what if nothing is wrong? If you have a system with a real edge, losing streaks are still part of the distribution. A 50% win rate does not mean win, loss, win, loss in a clean pattern. It can absolutely mean ugly streaks that feel broken in real time. That’s why trading without statistics is so stressful. You’re emotionally reacting to every outcome instead of understanding what is normal for the system. The goal is not to find something that never loses. The goal is to follow something through the losses without losing your mind, your time, and your attention to endless discretion. Because your attention is more valuable than one trade. Can you follow the rules when the system looks wrong? Search Travis Woo MTP or click the link in bio for more info. | Travis Woo",
    "description": "What would you do if you lost seven trades in a row?\n\nMost traders would immediately start questioning everything.\n\nBad signal.\nBad system.\nI should have skipped that trade.\nMaybe this doesn’t work anymore.\n\nBut what if nothing is wrong?\n\nIf you have a system with a real edge, losing streaks are still part of the distribution. A 50% win rate does not mean win, loss, win, loss in a clean pattern. It can absolutely mean ugly streaks that feel broken in real time.\n\nThat’s why trading without statistics is so stressful.\n\nYou’re emotionally reacting to every outcome instead of understanding what is normal for the system.\n\nThe goal is not to find something that never loses.\n\nThe goal is to follow something through the losses without losing your mind, your time, and your attention to endless discretion.\n\nBecause your attention is more valuable than one trade.\n\nCan you follow the rules when the system looks wrong?\n\nSearch Travis Woo MTP or click the link in bio for more info.",
    "transcriptWordCount": 469,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "승률 50% 시스템도 연속 손실을 겪는다",
    "core": "양의 기대값 시스템에서도 일곱 번 손실 같은 연속 구간이 생길 수 있으므로 감정 대신 표본과 통계를 따라야 한다고 말한다.",
    "rules": [
      "승률만 아니라 손익비·기대값·최대 연속 손실을 계산한다.",
      "연속 손실 뒤 규칙 변경 대신 사전 정의한 중단·재검증 절차를 따른다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "연속 손실",
      "기대값",
      "승률"
    ],
    "cta": "시스템 통계를 따를 수 있는지 자문하라는 메시지다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "2054331728785526",
    "date": "2026.09.06",
    "duration": "02:56",
    "originalTitle": "2.1K views · 244 reactions | What if success has less to do with talent and more to do with curiosity? That’s what I keep coming back to. I don’t think I got here because I’m the smartest person, the hardest worker, or the most naturally gifted. I think I got here because I actually enjoy learning. Books, courses, questions, conversations, experiments, mistakes — that has been my entertainment for years. Most people are not that curious. They see someone living differently and immediately give advice. A curious person asks why. Why does he live that way? Why does that work? What did he study? What did he stop doing? Who did he partner with? What does he understand that I don’t? That difference compounds. Curiosity teaches you where to work hard, where to work smart, what to ignore, what to study, and what doors are even worth opening. If you want better results, start by becoming harder to satisfy with shallow answers. What are you studying right now? | Travis Woo",
    "description": "What if success has less to do with talent and more to do with curiosity?\n\nThat’s what I keep coming back to.\n\nI don’t think I got here because I’m the smartest person, the hardest worker, or the most naturally gifted.\n\nI think I got here because I actually enjoy learning.\n\nBooks, courses, questions, conversations, experiments, mistakes — that has been my entertainment for years.\n\nMost people are not that curious.\n\nThey see someone living differently and immediately give advice. A curious person asks why.\n\nWhy does he live that way?\nWhy does that work?\nWhat did he study?\nWhat did he stop doing?\nWho did he partner with?\nWhat does he understand that I don’t?\n\nThat difference compounds.\n\nCuriosity teaches you where to work hard, where to work smart, what to ignore, what to study, and what doors are even worth opening.\n\nIf you want better results, start by becoming harder to satisfy with shallow answers.\n\nWhat are you studying right now?",
    "transcriptWordCount": 406,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "성공은 재능보다 호기심의 복리일 수 있다",
    "core": "호기심이 질문·실험·학습을 반복하게 해 장기적으로 재능과 외모·단순한 노력보다 누적될 수 있다고 주장한다.",
    "rules": [
      "질문을 기록하고 작은 실험으로 확인한다.",
      "학습 결과를 수익 보장으로 오해하지 말고 실제 성과를 측정한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "호기심",
      "학습 복리"
    ],
    "cta": "성공에 가장 큰 영향을 준 요소를 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1393404598888823",
    "date": "2026.09.06",
    "duration": "02:54",
    "originalTitle": "1.2K views · 31 reactions | Crypto changes how paranoid you need to be. That’s one of the things people don’t fully understand until the numbers get uncomfortable. With a normal bank account, there may be fraud protection, support, reversals, paperwork, someone to call. With crypto, if someone gets access and drains the account, you may just be done. That changes the whole security model. So when I travel, I think differently. I don’t want too much of my net worth sitting in one crypto exchange. I don’t want the exchange app and the withdrawal authenticator on the same phone. I don’t want passwords floating around in places that make me easy to compromise. Because the risk is not just the market moving against you. It’s losing access. Getting hacked. Getting careless. Having one unlocked phone become the weak point. Crypto rewards personal responsibility, but it also punishes mistakes brutally. If you’re going to hold serious money there, security can’t be an afterthought. What’s your crypto security rule that you never break? | Travis Woo",
    "description": "Crypto changes how paranoid you need to be.\n\nThat’s one of the things people don’t fully understand until the numbers get uncomfortable.\n\nWith a normal bank account, there may be fraud protection, support, reversals, paperwork, someone to call.\n\nWith crypto, if someone gets access and drains the account, you may just be done.\n\nThat changes the whole security model.\n\nSo when I travel, I think differently.\n\nI don’t want too much of my net worth sitting in one crypto exchange. I don’t want the exchange app and the withdrawal authenticator on the same phone. I don’t want passwords floating around in places that make me easy to compromise.\n\nBecause the risk is not just the market moving against you.\n\nIt’s losing access. Getting hacked. Getting careless. Having one unlocked phone become the weak point.\n\nCrypto rewards personal responsibility, but it also punishes mistakes brutally.\n\nIf you’re going to hold serious money there, security can’t be an afterthought.\n\nWhat’s your crypto security rule that you never break?",
    "transcriptWordCount": 451,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "암호자산은 수익보다 보관 구조를 먼저 보기",
    "core": "암호자산을 거래소 한 곳에 몰아두는 위험과 보안에 대한 과도한 불안을 함께 경계하며 분산된 보관 계획을 강조한다.",
    "rules": [
      "거래소·지갑·출금·키 백업 위험을 분리해 점검한다.",
      "순자산 전체를 한 플랫폼·한 자산에 두지 않는다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "암호자산 보안",
      "거래소 위험"
    ],
    "cta": "암호자산 보관에서 무엇을 과소평가하는지 묻는다.",
    "caution": "비트코인 보안·수수료에 관한 가설은 확정된 예측이 아니다. 기술·경제 모델과 보관·거래소 위험을 별도로 검토해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1366756908479062",
    "date": "2026.09.06",
    "duration": "02:58",
    "originalTitle": "2.6K views · 73 reactions | Is generosity always generous? I don’t think so. A gift is not neutral. When you pay for someone, especially another man, it can create a debt he may not be able to repay. And that can get weird. Not because he’s a bad friend. Because status matters. Reciprocity matters. Men often want to return value in kind. If you keep paying for expensive things he can’t match, the dynamic can quietly turn into resentment, shame, or drama. That’s why I think free or simple things are better with guy friends. Hiking. Surfing. Watching the game. Training. Talking. Being outside. But if you’re chartering a plane, booking a private trip, or doing something expensive, you have to think carefully about who can receive that without feeling diminished. Money changes social dynamics. And if you ignore that, generosity can create the exact problem you were trying to avoid. Am I wrong? | Travis Woo",
    "description": "Is generosity always generous?\n\nI don’t think so.\n\nA gift is not neutral. When you pay for someone, especially another man, it can create a debt he may not be able to repay.\n\nAnd that can get weird.\n\nNot because he’s a bad friend. Because status matters. Reciprocity matters. Men often want to return value in kind. If you keep paying for expensive things he can’t match, the dynamic can quietly turn into resentment, shame, or drama.\n\nThat’s why I think free or simple things are better with guy friends.\n\nHiking. Surfing. Watching the game. Training. Talking. Being outside.\n\nBut if you’re chartering a plane, booking a private trip, or doing something expensive, you have to think carefully about who can receive that without feeling diminished.\n\nMoney changes social dynamics.\n\nAnd if you ignore that, generosity can create the exact problem you were trying to avoid.\n\nAm I wrong?",
    "transcriptWordCount": 526,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "관대함은 관계의 빚이 되지 않게 설계하기",
    "core": "선물과 비용 부담이 도움인 동시에 상대의 의무감·지위 차이·관계 부채를 만들 수 있다고 짚는다.",
    "rules": [
      "도움의 의도와 상대의 선택권을 확인한다.",
      "금액보다 함께하는 시간·단순한 활동을 우선한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "관대함",
      "관계 경계"
    ],
    "cta": "돈을 쓰지 않고 관계를 만드는 방법을 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "4788748614672436",
    "date": "2026.09.05",
    "duration": "02:57",
    "originalTitle": "39 reactions · 51 shares | Can networking with wealthy people change the way you build wealth? | Travis Woo",
    "description": "Can networking with wealthy people change the way you build wealth?",
    "transcriptWordCount": 483,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "부자와의 네트워크는 기준을 바꿀 수 있다",
    "core": "부유한 사람들과 같은 방에 있으면 돈을 버는 방식과 문제의 크기를 다르게 보고 기회 접근성이 달라질 수 있다고 주장한다.",
    "rules": [
      "네트워크를 지위가 아니라 학습·협업의 질로 평가한다.",
      "투자·사업 제안은 관계와 분리해 실사한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "네트워크",
      "기회"
    ],
    "cta": "주변 환경이 부의 기준에 미친 영향을 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "3472634362941048",
    "date": "2026.09.05",
    "duration": "02:57",
    "originalTitle": "1.7K views · 67 reactions | What trait matters most for success? High IQ helps. Being attractive helps. Working hard helps. But I think curiosity beats all of them over time. Because curiosity keeps compounding. A beautiful person may get doors opened, but then what? A high IQ person may understand things quickly, but intelligence alone doesn’t tell you what to focus on. A hard worker may put in endless hours, but hard work pointed at the wrong thing can still take you nowhere. Curiosity is different. A curious person keeps learning. They study because they enjoy it. They ask better questions. They eventually learn what matters, who to study, what skills to build, where to work hard, and where to stop wasting time. That’s how a late bloomer can come from behind. Not by being the smartest, best-looking, or most intense person in the room. By staying interested long enough to keep evolving. What trait do you think wins long term? | Travis Woo",
    "description": "What trait matters most for success?\n\nHigh IQ helps. Being attractive helps. Working hard helps.\n\nBut I think curiosity beats all of them over time.\n\nBecause curiosity keeps compounding.\n\nA beautiful person may get doors opened, but then what?\n\nA high IQ person may understand things quickly, but intelligence alone doesn’t tell you what to focus on.\n\nA hard worker may put in endless hours, but hard work pointed at the wrong thing can still take you nowhere.\n\nCuriosity is different.\n\nA curious person keeps learning. They study because they enjoy it. They ask better questions. They eventually learn what matters, who to study, what skills to build, where to work hard, and where to stop wasting time.\n\nThat’s how a late bloomer can come from behind.\n\nNot by being the smartest, best-looking, or most intense person in the room.\n\nBy staying interested long enough to keep evolving.\n\nWhat trait do you think wins long term?",
    "transcriptWordCount": 500,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "호기심은 IQ와 외모보다 오래 누적된다",
    "core": "호기심이 질문하고 배우고 시도하는 행동을 반복하게 해 단순한 재능·외모·노동시간보다 장기 차이를 만든다고 말한다.",
    "rules": [
      "호기심을 실행 가능한 질문으로 바꾼다.",
      "시도 결과를 기록하되 한 번의 성공을 일반화하지 않는다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "호기심",
      "성장"
    ],
    "cta": "호기심을 어떻게 키울지 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1029284539932974",
    "date": "2026.09.05",
    "duration": "02:58",
    "originalTitle": "1K views · 14 reactions | Why do some status symbols make people cringe instead of impressed? I think it’s because status is not the same as attention. A supercar can get attention. So can a watch, a chain, a loud flex, whatever. But sometimes it doesn’t communicate confidence. It communicates, “Please notice me.” And that can feel low status. Not always. Some people genuinely love cars. Some cars are art. Some people just want to drive fast, and that’s fine. But if the goal is to make people respect you, like you, or desire you, brute-forcing status with money can backfire. Real status is more subtle. It’s being useful. Being respected. Having taste. Having access. Creating cool experiences. Hosting people. Being generous. Living a life that already looks interesting without needing the object to speak for you. Money can help create status, but only when it’s paired with social skill, confidence, and a life worth joining. Would you be impressed by the supercar, or suspicious of what it’s trying to prove? | Travis Woo",
    "description": "Why do some status symbols make people cringe instead of impressed?\n\nI think it’s because status is not the same as attention.\n\nA supercar can get attention. So can a watch, a chain, a loud flex, whatever.\n\nBut sometimes it doesn’t communicate confidence. It communicates, “Please notice me.”\n\nAnd that can feel low status.\n\nNot always. Some people genuinely love cars. Some cars are art. Some people just want to drive fast, and that’s fine.\n\nBut if the goal is to make people respect you, like you, or desire you, brute-forcing status with money can backfire.\n\nReal status is more subtle.\n\nIt’s being useful. Being respected. Having taste. Having access. Creating cool experiences. Hosting people. Being generous. Living a life that already looks interesting without needing the object to speak for you.\n\nMoney can help create status, but only when it’s paired with social skill, confidence, and a life worth joining.\n\nWould you be impressed by the supercar, or suspicious of what it’s trying to prove?",
    "transcriptWordCount": 565,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "명품은 자신감보다 보상 심리일 수 있다",
    "core": "럭셔리·지위 표식이 자신감의 표현인지 결핍을 보상하려는 연출인지 질문하며 실제 기능과 비용을 보자고 한다.",
    "rules": [
      "구매 동기와 유지비·기회비용을 적는다.",
      "타인의 인정과 재정 안정성을 분리한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "지위 소비",
      "자신감"
    ],
    "cta": "지위 표식이 주는 실제 가치를 질문한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1051710964148344",
    "date": "2026.09.05",
    "duration": "02:58",
    "originalTitle": "24 reactions · 44 shares | Why do some luxury cars make people cringe instead of impressed? I think it’s because status can’t always be purchased cleanly. A Ferrari or Lamborghini is supposed to say, “I made it.” But sometimes it says something else. It can look like compensation. Like someone is trying to borrow status from an object instead of having it through who they are, what they do, how they move, and how they’re respected in real life. That’s the part people miss. Money can buy attention. But attention is not the same as respect. Real status is more contextual. In my world, an old island car with sand, surfboards, bikes, friends squeezed in, and a life outside makes more sense than a supercar I’d be embarrassed to park at the harbor. I’m not against nice things. I just don’t want the object to communicate insecurity louder than it communicates freedom. Would you be impressed by the supercar, or suspicious of it? | Travis Woo",
    "description": "Why do some luxury cars make people cringe instead of impressed?\n\nI think it’s because status can’t always be purchased cleanly.\n\nA Ferrari or Lamborghini is supposed to say, “I made it.”\n\nBut sometimes it says something else.\n\nIt can look like compensation. Like someone is trying to borrow status from an object instead of having it through who they are, what they do, how they move, and how they’re respected in real life.\n\nThat’s the part people miss.\n\nMoney can buy attention.\n\nBut attention is not the same as respect.\n\nReal status is more contextual. In my world, an old island car with sand, surfboards, bikes, friends squeezed in, and a life outside makes more sense than a supercar I’d be embarrassed to park at the harbor.\n\nI’m not against nice things.\n\nI just don’t want the object to communicate insecurity louder than it communicates freedom.\n\nWould you be impressed by the supercar, or suspicious of it?",
    "transcriptWordCount": 569,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "고급차가 부의 증거가 아니라 보상 연출일 수 있다",
    "core": "비싼 차가 성공의 결과처럼 보여도 대출·렌탈·과시를 위한 보상 행동일 수 있으므로 실제 자산과 현금흐름을 확인해야 한다.",
    "rules": [
      "차량 가격뿐 아니라 금융비용·보험·감가상각을 계산한다.",
      "보이는 소비와 순자산·현금흐름을 구분한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "고급차",
      "현금흐름"
    ],
    "cta": "차가 부의 신호인지 질문한다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1732491554489320",
    "date": "2026.09.04",
    "duration": "02:55",
    "originalTitle": "43 reactions · 41 shares | Can buying a boat turn money into actual freedom? | Travis Woo",
    "description": "Can buying a boat turn money into actual freedom?",
    "transcriptWordCount": 494,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "보트는 자유를 주지만 유지비도 만든다",
    "core": "보트 소유를 자유의 상징으로 보면서도 실제 자유는 비용·관리·사용 빈도까지 포함해 판단해야 한다는 생활 선택의 관점이다.",
    "rules": [
      "구매 전 유지·보관·보험·기회비용을 계산한다.",
      "소유와 임대·공유의 실제 사용 가치를 비교한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "소유",
      "자유",
      "유지비"
    ],
    "cta": "소유가 자유를 늘리는지 묻는다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "989042487539022",
    "date": "2026.09.04",
    "duration": "02:39",
    "originalTitle": "24 reactions · 41 shares | Can owning a plane become freedom instead of just another flex? | Travis Woo",
    "description": "Can owning a plane become freedom instead of just another flex?",
    "transcriptWordCount": 348,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "비행기는 과시보다 이동의 자유로 평가하기",
    "core": "전용기·비행 경험을 지위 과시가 아닌 시간과 장소를 선택하는 자유로 보되, 임대·교육·운영 비용을 구분해야 한다.",
    "rules": [
      "소유·임대·비행 비용과 실제 이용 시간을 비교한다.",
      "자유의 효용과 과시 목적을 분리해 예산을 정한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "이동의 자유",
      "과시 소비"
    ],
    "cta": "비행과 자유의 관계를 질문한다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "3012837415724826",
    "date": "2026.09.04",
    "duration": "02:55",
    "originalTitle": "2.9K views · 63 reactions | What if your 20s are not supposed to be your wealth decade? That’s how it was for me. My net worth in my 20s was basically nothing most of the time. I wasn’t stacking serious money. I was traveling, living in cheap places, staying in hostels, working odd jobs, playing cards, moving around, learning what kind of life actually fit me. Could I have saved more? Maybe. But I also didn’t have much income to multiply. Scraping together a tiny retirement account while giving up the experiences that shaped me would not have changed my life much. What did change my life was collecting skills, stories, perspective, health, confidence, and a clearer sense of where I belonged. Eventually the pieces started connecting. Business. Content. Trading. Relationships. Location. Timing. Then the money started moving differently. So if your net worth is still small, don’t panic. Build the person first. The money can come later, and sometimes it comes faster once the foundation is finally there. What did your 20s teach you? | Travis Woo",
    "description": "What if your 20s are not supposed to be your wealth decade?\n\nThat’s how it was for me.\n\nMy net worth in my 20s was basically nothing most of the time. I wasn’t stacking serious money. I was traveling, living in cheap places, staying in hostels, working odd jobs, playing cards, moving around, learning what kind of life actually fit me.\n\nCould I have saved more?\n\nMaybe.\n\nBut I also didn’t have much income to multiply. Scraping together a tiny retirement account while giving up the experiences that shaped me would not have changed my life much.\n\nWhat did change my life was collecting skills, stories, perspective, health, confidence, and a clearer sense of where I belonged.\n\nEventually the pieces started connecting.\n\nBusiness. Content. Trading. Relationships. Location. Timing.\n\nThen the money started moving differently.\n\nSo if your net worth is still small, don’t panic.\n\nBuild the person first.\n\nThe money can come later, and sometimes it comes faster once the foundation is finally there.\n\nWhat did your 20s teach you?",
    "transcriptWordCount": 454,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "20대의 자산보다 먼저 사람을 만든다",
    "core": "20대는 돈을 모으는 시기이면서 기술·건강·판단력·관계를 길러 미래 소득과 선택지를 만드는 시기라고 말한다.",
    "rules": [
      "생활 안전망과 장기 자산을 지키며 자기 투자를 병행한다.",
      "단기 과시 소비를 장기 역량으로 착각하지 않는다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "20대",
      "자기 투자"
    ],
    "cta": "20대를 무엇에 써야 하는지 묻는다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "travis-woo",
    "id": "1543639020423898",
    "date": "2026.09.04",
    "duration": "02:57",
    "originalTitle": "1.1K views · 25 reactions | What if losing money day trading was not the biggest mistake? What if the bigger mistake would have been making money doing it? Because then it becomes your thing. Your identity. Your routine. Your skill. Your life. And I think one of the worst outcomes is getting good at the wrong thing. That’s how discretionary trading can trap you. Every trade becomes an unfinished loop. You enter, then you watch. You wait. You rethink. You adjust. Even when the trade is over, your brain is already searching for the next setup. It leaks into everything. Your mornings. Your mood. Your attention. Your ability to be present in the real world. That’s not how I want to live. I’d rather use systems, follow rules, and keep trading in a small corner of my life than spend my best hours staring at candles. The goal is not to become great at watching charts. The goal is to build wealth without losing your life to the process. Am I wrong? Search Travis Woo MTP or click link in bio for more info. | Travis Woo",
    "description": "What if losing money day trading was not the biggest mistake?\n\nWhat if the bigger mistake would have been making money doing it?\n\nBecause then it becomes your thing.\n\nYour identity. Your routine. Your skill. Your life.\n\nAnd I think one of the worst outcomes is getting good at the wrong thing.\n\nThat’s how discretionary trading can trap you. Every trade becomes an unfinished loop. You enter, then you watch. You wait. You rethink. You adjust. Even when the trade is over, your brain is already searching for the next setup.\n\nIt leaks into everything.\n\nYour mornings. Your mood. Your attention. Your ability to be present in the real world.\n\nThat’s not how I want to live.\n\nI’d rather use systems, follow rules, and keep trading in a small corner of my life than spend my best hours staring at candles.\n\nThe goal is not to become great at watching charts.\n\nThe goal is to build wealth without losing your life to the process.\n\nAm I wrong?\n\nSearch Travis Woo MTP or click link in bio for more info.",
    "transcriptWordCount": 600,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "잘못된 일에서 번 돈은 정체성을 묶을 수 있다",
    "core": "데이 트레이딩에서 돈을 벌어도 방향이 틀렸다면 오히려 그 정체성에 갇혀 더 큰 전환 비용을 치를 수 있다고 경고한다.",
    "rules": [
      "수익과 장기 목표의 일치 여부를 정기적으로 검토한다.",
      "수익이 난 행동도 위험·기회비용·지속 가능성을 따로 평가한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "트레이딩 정체성",
      "기회비용"
    ],
    "cta": "돈을 벌고도 잘못된 일을 계속한 경험을 묻는다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1069399422513018",
    "date": "2026.09.16",
    "duration": "06:43",
    "originalTitle": "3.7K views · 28 reactions | How I Read Gold Charts (If I Had to Start From Zero) 👆 👆 👆 👆 #GoldTrading #XAUUSD #Gold #Trading #PriceAction #TechnicalAnalysis #TradingStrategy #Forex #StockTrading #CryptoTrading #TradingEducation #SMC #ICTTrading #DayTrading #Scalping | Tarzan Trading TT",
    "description": "How I Read Gold Charts (If I Had to Start From Zero)\n👆 👆 👆 👆\n#GoldTrading #XAUUSD #Gold #Trading #PriceAction #TechnicalAnalysis #TradingStrategy #Forex #StockTrading #CryptoTrading #TradingEducation #SMC #ICTTrading #DayTrading #Scalping",
    "transcriptWordCount": 1048,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "추세 필터와 이평선 되돌림만 거래하기",
    "core": "골드 15분 차트에서 단순 오실레이터 교차는 횡보에서 동전 던지기가 될 수 있어 100 EMA·300 SMA 추세와 되돌림을 함께 본다.",
    "rules": [
      "가격이 두 선 위·아래인지로 방향을 정하고 두 선이 평평하게 교차하면 거래하지 않는다.",
      "100 EMA 되돌림 뒤 추세 신호를 기다리고 거래당 최대 1%, 손절·1.5~2R 목표를 사전에 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "골드",
      "100 EMA",
      "300 SMA",
      "추세 필터"
    ],
    "cta": "차트에서 건너뛸 신호와 모든 조건이 맞는 신호를 세어보라고 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1018495734529277",
    "date": "2026.09.14",
    "duration": "07:57",
    "originalTitle": "5.3K views · 46 reactions | Gold Trading Strategy | How to Identify False Breakouts #GoldTrading #XAUUSD #TradingStrategy #FalseBreakouts #PriceAction #TechnicalAnalysis #Forex #SMC #SmartMoneyConcepts #TradingEducation #DayTrading #Scalping #Gold #TradingTips | Tarzan Trading TT",
    "description": "Gold Trading Strategy | How to Identify False Breakouts\n\n#GoldTrading #XAUUSD #TradingStrategy #FalseBreakouts #PriceAction #TechnicalAnalysis #Forex #SMC #SmartMoneyConcepts #TradingEducation #DayTrading #Scalping #Gold #TradingTips",
    "transcriptWordCount": 1287,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "4시간 돌파선과 MACD로 골드 돌파를 필터링하기",
    "core": "골드 15분 매매에서 4시간 돌파선, MACD 100·200 추세, 최근 스윙 돌파를 겹쳐 가짜 돌파와 노트레이드 구간을 피하는 전략이다.",
    "rules": [
      "MACD가 0 위·아래인지로 방향을 정하고 4시간 선 돌파만 관찰한다.",
      "최근 스윙 고점·저점까지 확인한 뒤 진입하며 손절은 반대 스윙, 목표는 1.5~2R로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "골드",
      "MACD",
      "돌파 확인"
    ],
    "cta": "설정값은 상품·시간봉에 맞춰 독립 검증해야 한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "tarzan-trading-tt",
    "id": "1690575929739687",
    "date": "2026.09.13",
    "duration": "11:34",
    "originalTitle": "15K views · 222 reactions | 4 Fair Value Gap Trading Strategies | Step-by-Step Guide #FairValueGap #FVG #TradingStrategy #SMC #SmartMoneyConcepts #PriceAction #ICT #ICTTrading #Forex #StockTrading #CryptoTrading #TradingEducation #TechnicalAnalysis #Scalping #DayTrading | Tarzan Trading TT",
    "description": "4 Fair Value Gap Trading Strategies | Step-by-Step Guide\n\n#FairValueGap #FVG #TradingStrategy #SMC #SmartMoneyConcepts #PriceAction #ICT #ICTTrading #Forex #StockTrading #CryptoTrading #TradingEducation #TechnicalAnalysis #Scalping #DayTrading",
    "transcriptWordCount": 2323,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "공정가치갭은 신선도·위치·여유로 거르기",
    "core": "공정가치갭의 첫 재시험, 큰 불균형, 할인·프리미엄 위치, 반대 레벨과의 거리, 구조 돌파 여부를 필터로 제시한다.",
    "rules": [
      "첫 세 캔들의 비중첩으로 갭을 정의하고 이미 채워진 갭은 우선순위를 낮춘다.",
      "유동성 스윕·리테스트 거부·구조 돌파를 확인하고 반대 지지·저항에 부딪히면 건너뛴다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "공정가치갭",
      "유동성 스윕",
      "구조 돌파"
    ],
    "cta": "공정가치갭을 단독 신호로 쓰지 말고 표본으로 검증하라고 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "erick-jablonski",
    "id": "1002975586149428",
    "date": "2026.09.15",
    "duration": "00:40",
    "originalTitle": "1.5K views | Private markets, public access. ARK Venture Fund → ark-funds.com/funds/arkvx ARK | Disruptive Innovation Cathie Wood | Erick Jablonski",
    "description": "Private markets, public access. ARK Venture Fund → ark-funds.com/funds/arkvx\n\nARK | Disruptive Innovation Cathie Wood",
    "transcriptWordCount": 115,
    "transcriptSource": "Facebook 자동 자막",
    "title": "ARK 사모펀드 접근성을 상품으로 소개하기",
    "core": "ARK Venture Fund가 OpenAI·Anthropic 같은 비상장 기업에 투자하고 SoFi·Titan에서 500달러부터 접근할 수 있다는 홍보 내용이다.",
    "rules": [
      "펀드의 실제 보유·수수료·환매 제한·적격성 조건을 확인한다.",
      "비상장 평가·유동성·손실 가능성을 일반 주식과 구분한다."
    ],
    "kind": "promotion",
    "verdict": "투자상품 홍보",
    "tags": [
      "ARKV",
      "사모펀드",
      "OpenAI"
    ],
    "cta": "SoFi·Titan 등 접근 경로를 소개한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "erick-jablonski",
    "id": "928191910353448",
    "date": "2026.09.15",
    "duration": "01:01",
    "originalTitle": "4.3K views · 17 reactions | Should I open my own live trading account? #daytrader #tradezella #daytrading #wifimoney | Erick Jablonski",
    "description": "Should I open my own live trading account?\n\n#daytrader #tradezella #daytrading #wifimoney",
    "transcriptWordCount": 286,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "프롭 계정에서 자기 자금 계정으로 옮길 때",
    "core": "7월 이후 거래를 쉬고 프롭 지급을 여섯 번 받은 뒤, 규칙 없는 자기 자금 계정에서 새로운 단계로 나아가려는 개인적 전환을 말한다.",
    "rules": [
      "프롭 수익 이력과 자기 자금의 손실 허용액을 분리한다.",
      "거래 빈도가 줄어든 상태에서 재개 계획·리스크·생활비를 먼저 검토한다."
    ],
    "kind": "psychology",
    "verdict": "개인 경험",
    "tags": [
      "프롭 계정",
      "자기 자금",
      "거래 중단"
    ],
    "cta": "프롭·교육 콘텐츠와 자기 자금 거래의 차이를 보여준다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "erick-jablonski",
    "id": "1318220893609525",
    "date": "2026.09.14",
    "duration": "00:39",
    "originalTitle": "2K views · 41 reactions | Day trading strategy taught in under 60 seconds Comment “fomo” if you want the link to the trading website I’m using this strategy on | Erick Jablonski",
    "description": "Day trading strategy taught in under 60 seconds\n\nComment “fomo” if you want the link to the trading website I’m using this strategy on",
    "transcriptWordCount": 175,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "빨간 캔들 돌파를 1대1 손익비로 시험하기",
    "core": "15분 차트에서 하락 캔들 뒤 고점을 돌파하면 진입하고 최근 스윙 저점 아래 손절, 1대1 목표를 두는 단순 셋업을 말한다.",
    "rules": [
      "상승 추세·돌파 캔들·최근 스윙 저점을 먼저 확인한다.",
      "백테스트 승률 주장보다 표본·슬리피지·수수료를 포함한 기대값을 계산한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "15분 차트",
      "돌파",
      "손익비"
    ],
    "cta": "웹사이트와 토큰 스크리너 이용을 유도하는 CTA가 포함된다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "luxalgo",
    "id": "1826158332077491",
    "date": "2026.09.15",
    "duration": "02:42",
    "originalTitle": "9.2K views · 343 reactions | Trading shouldn’t be a guessing game. LuxAlgo combines an elite AI strategy platformwith the world’s largest library of trading logic to help you build strategies that actually work. Simple, fast, and data-driven. | LuxAlgo",
    "description": "Trading shouldn’t be a guessing game. \n\nLuxAlgo combines an elite AI strategy platformwith the world’s largest library of trading logic to help you build strategies that actually work. \n\nSimple, fast, and data-driven.",
    "transcriptWordCount": 596,
    "transcriptSource": "Facebook 자동 자막",
    "title": "볼륨 프로파일과 구조로 2대1 모델 만들기",
    "core": "스윙 저점·고점 사이 POC를 기준으로 3번의 구조 돌파 뒤 반대 CHoC가 나오면 최근 고점·저점을 그리고, POC 접촉 때 ATR 손절·2대1 목표를 검토한다.",
    "rules": [
      "구조 조건과 POC 위치를 먼저 고정한다.",
      "대시보드의 57% 승률·목표·손절·갭 취소 수치를 전체 표본과 비용으로 재검증한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "볼륨 프로파일",
      "POC",
      "ATR",
      "CHoC"
    ],
    "cta": "무료 QuantCarts 지표와 댓글 참여를 유도한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "luxalgo",
    "id": "28257599953903797",
    "date": "2026.09.14",
    "duration": "00:30",
    "originalTitle": "4K views · 27 reactions | A strategy needs to survive the rules of the challenge. Monte Carlo simulation tests different sequences of wins and losses under the same trading assumptions. Some paths reach the profit target. Others hit a loss limit first. Each curve represents a simulated attempt. Together, they show how risk per trade and challenge rules affect the range of possible outcomes. The analysis goes beyond passing. Net outcome per journey accounts for simulated funded payouts and fees, including paid retries. Choose a challenge, enter your trading assumptions, and test how they hold up against its rules. Understand the drawdown limits, payout conditions, and costs before committing to another fee. Simulated outcomes depend on the inputs and rules used. They are estimates, not guarantees. Know the distribution before you commit. luxalgo.com/p | LuxAlgo",
    "description": "A strategy needs to survive the rules of the challenge.\n\nMonte Carlo simulation tests different sequences of wins and losses under the same trading assumptions. Some paths reach the profit target. Others hit a loss limit first.\n\nEach curve represents a simulated attempt. Together, they show how risk per trade and challenge rules affect the range of possible outcomes.\n\nThe analysis goes beyond passing. Net outcome per journey accounts for simulated funded payouts and fees, including paid retries.\n\nChoose a challenge, enter your trading assumptions, and test how they hold up against its rules. Understand the drawdown limits, payout conditions, and costs before committing to another fee.\n\nSimulated outcomes depend on the inputs and rules used. They are estimates, not guarantees.\n\nKnow the distribution before you commit.\n\nluxalgo.com/p",
    "transcriptWordCount": 4,
    "transcriptSource": "Whisper large-v3-turbo (음성 희소; 게시글·대표 프레임 보완)",
    "title": "몬테카를로로 프롭 도전 경로를 스트레스 테스트하기",
    "core": "800개 시뮬레이션 경로에서 목표 도달·손실 한도·지급금·수수료·재도전 비용을 계산해 프롭 도전의 결과 분포를 보자는 내용이다.",
    "rules": [
      "승률·손익비·손실 한도·수수료를 입력값으로 명시한다.",
      "통과 확률이 아니라 실패 꼬리·총비용·지급 조건까지 비교한다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "몬테카를로",
      "프롭 도전",
      "손실 분포"
    ],
    "cta": "luxalgo.com/p와 프롭 도구 이용을 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "evidencePath": "게시글 설명·대표 프레임 기반 분석; 음성은 4단어로 매우 희소함",
    "fidelity": "게시글 설명·대표 프레임 기반 분석; 음성은 4단어로 매우 희소함",
    "transcriptVerified": true,
    "visualEvidence": "음성이 희소해 게시글 설명과 대표 프레임·콘택트시트를 함께 사용했으며, 이를 완전한 음성 전사로 표시하지 않았다."
  },
  {
    "slug": "trader-note-jason",
    "id": "2231474464097077",
    "date": "2026.09.07",
    "duration": "01:15",
    "originalTitle": "2.1K views · 20 reactions | Every trading method ranked so you stop wasting time on the wrong tools.#stocks #trading #tradingstrategy | TradersNotes Jason",
    "description": "Every trading method ranked so you stop wasting time on the wrong tools.#stocks #trading #tradingstrategy",
    "transcriptWordCount": 250,
    "transcriptSource": "Facebook 자동 자막",
    "title": "매매 기법 순위보다 실제 데이터 보기",
    "core": "엘리엇·ICT·볼린저·MACD·와이코프 등을 등급화하지만, 이야기의 설득력보다 반복 가능한 데이터와 검증 가능한 규칙이 중요하다고 강조한다.",
    "rules": [
      "기법 이름을 진입·무효화·청산 규칙으로 번역한다.",
      "승률·손익비·최대낙폭·비용을 같은 표본에서 비교한다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "기법 비교",
      "데이터 검증"
    ],
    "cta": "팔로우를 유도하며 기법을 실제 데이터로 비교하라고 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "trader-note-jason",
    "id": "1078785401365212",
    "date": "2026.09.04",
    "duration": "00:56",
    "originalTitle": "Volume Profile reveals next day moves.#stocks #trading #tradingstrategy | TradersNotes Jason",
    "description": "Volume Profile reveals next day moves.#stocks #trading #tradingstrategy",
    "transcriptWordCount": 228,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "장 마감 포지션 정리가 다음 날 움직임을 만든다",
    "core": "하락한 ES에서 지지 구간 숏의 이익 실현이 장 마감 급등을 만들고 B형 프로파일로 다음 날 상승 신호를 읽는 사례를 설명한다.",
    "rules": [
      "장 마감 청산과 다음 날 갭·방향을 분리해 기록한다.",
      "프로파일 모양만으로 진입하지 말고 지지·저항과 손절을 함께 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "ES",
      "볼륨 프로파일",
      "장 마감 청산"
    ],
    "cta": "볼륨 프로파일이 다음 날 움직임을 어떻게 보이는지 교육한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2258516298065649",
    "date": "2026.09.16",
    "duration": "01:29",
    "originalTitle": "1.2K views · 19 reactions | \"the prop firm denied me, it's a scam\" — i own one, let me tell you what actually happened 🚨 ⚖️ this isn't a court. it isn't innocent until proven guilty — if you LOOK like you're cheating, you're done 🤖 what looks like cheating: bot-ish behaviour, copy trading, grid trading, layering trades until you're right 🧾 one topstep client bought 104 accounts and got banned before he placed a single trade 🏢 no firm will risk its own capital on someone who might be gaming it. cutting you off is just cheaper ✅ take your one trade a day, risk a normal amount, don't buy 100 accounts \"i've never been denied in my life.\" | Dumb Hunter",
    "description": "\"the prop firm denied me, it's a scam\" — i own one, let me tell you what actually happened 🚨\n\n⚖️ this isn't a court. it isn't innocent until proven guilty — if you LOOK like you're cheating, you're done\n🤖 what looks like cheating: bot-ish behaviour, copy trading, grid trading, layering trades until you're right\n🧾 one topstep client bought 104 accounts and got banned before he placed a single trade\n🏢 no firm will risk its own capital on someone who might be gaming it. cutting you off is just cheaper\n✅ take your one trade a day, risk a normal amount, don't buy 100 accounts\n\n\"i've never been denied in my life.\"",
    "transcriptWordCount": 312,
    "transcriptSource": "Facebook 자동 자막",
    "title": "프롭 계정은 의심스러운 거래 행태도 심사한다",
    "core": "봇처럼 보이는 행동·카피·그리드·레이어링은 실제 거래 전에도 부정행위로 의심받을 수 있어, 104개 계정을 산 사례처럼 계정 수보다 정상적인 단일 계획을 강조한다.",
    "rules": [
      "프롭 회사의 금지 행태·계정 수·거래 일관성을 결제 전에 읽는다.",
      "하루 한 번의 정상적인 거래와 감당 가능한 위험으로 운영한다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "프롭 회사",
      "카피 트레이딩",
      "그리드"
    ],
    "cta": "프롭 계정의 규정을 먼저 읽으라는 메시지다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1421917313211299",
    "date": "2026.09.16",
    "duration": "00:54",
    "originalTitle": "2K views · 28 reactions | \"i'd trade better if i had more money\" — no you wouldn't 💸 🎰 you'd gamble it exactly the same way you're gambling the account you have now 😤 thinking you'd be calmer under MORE stress is insane. that's not how stress works 🏦 the guy trading 100 lots for a firm has his job, his bonus and his family on the line 🧠 he got there because he learned to manage himself first — the stress scales with the size 📈 there are levels to this. trading gets HARDER as you progress, not easier you can't trade a large account if you can't trade a small one. | Dumb Hunter",
    "description": "\"i'd trade better if i had more money\" — no you wouldn't 💸\n\n🎰 you'd gamble it exactly the same way you're gambling the account you have now\n😤 thinking you'd be calmer under MORE stress is insane. that's not how stress works\n🏦 the guy trading 100 lots for a firm has his job, his bonus and his family on the line\n🧠 he got there because he learned to manage himself first — the stress scales with the size\n📈 there are levels to this. trading gets HARDER as you progress, not easier\n\nyou can't trade a large account if you can't trade a small one.",
    "transcriptWordCount": 167,
    "transcriptSource": "Facebook 자동 자막",
    "title": "더 큰 계좌가 도박 습관을 고쳐주지 않는다",
    "core": "작은 계좌에서 통제하지 못한 사람이 더 큰 돈으로도 같은 도박을 반복하며 스트레스만 키울 수 있다고 말한다.",
    "rules": [
      "작은 규모에서 손실 한도·중단·일관된 위험을 먼저 연습한다.",
      "포지션 크기를 늘릴 때 스트레스와 생활비 노출을 다시 평가한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "포지션 크기",
      "스트레스",
      "도박"
    ],
    "cta": "자본을 늘리기 전에 자기 통제를 먼저 만들라고 안내한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1084644084265202",
    "date": "2026.09.15",
    "duration": "02:22",
    "originalTitle": "4K views · 50 reactions | Im turning away from ai because of these reasons | Dumb Hunter",
    "description": "Im turning away from ai because of these reasons",
    "transcriptWordCount": 478,
    "transcriptSource": "Facebook 자동 자막",
    "title": "AI 트레이딩 연구에 기한과 증거를 붙이기",
    "core": "AI가 반복적인 제안과 확신만 주고 실제 증거를 내놓지 못하면 집중력과 토큰을 소모할 수 있어, 한 달 안에 검증 가능한 결과를 내지 못하면 끄겠다고 말한다.",
    "rules": [
      "AI 아이디어마다 데이터·기간·비용·표본 밖 결과를 요구한다.",
      "정한 기한과 삭제·중단 조건을 지키며 반복적인 확신을 성과로 착각하지 않는다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "AI 트레이딩",
      "검증 기한",
      "과적합"
    ],
    "cta": "AI가 실제로 증명할 수 있는지 질문하는 내용이다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1787375599272395",
    "date": "2026.09.13",
    "duration": "01:17",
    "originalTitle": "3.7K views · 28 reactions | Your guru needs you scared. That's the whole product 😱 🎯 \"The market's manipulating you\" — no. The guy selling the course is 🤝 Hand you a common enemy and you're on his side. Oldest sales trick there is 💸 A course is the easiest sale on earth, because what he's really selling is money 🧊 Nobody is hunting your stops. You're not that important, and that's good news Fear sells. The chart doesn't care. | Dumb Hunter",
    "description": "Your guru needs you scared. That's the whole product 😱\n\n🎯 \"The market's manipulating you\" — no. The guy selling the course is\n🤝 Hand you a common enemy and you're on his side. Oldest sales trick there is\n💸 A course is the easiest sale on earth, because what he's really selling is money\n🧊 Nobody is hunting your stops. You're not that important, and that's good news\n\nFear sells. The chart doesn't care.",
    "transcriptWordCount": 250,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "두려움을 파는 구루의 서사를 의심하기",
    "core": "시장이 자신을 조종한다는 공포보다 강좌 판매자가 공통의 적을 만들어 상품을 파는 구조를 경계하라고 말한다.",
    "rules": [
      "시장 가설과 판매자의 인센티브를 분리한다.",
      "스톱 사냥 같은 주장을 데이터로 검증하고 공포 때문에 상품을 결제하지 않는다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "구루 마케팅",
      "공포 판매"
    ],
    "cta": "공포보다 차트와 실제 규칙을 보라는 메시지다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1840805000390798",
    "date": "2026.09.12",
    "duration": "00:48",
    "originalTitle": "7.3K views · 43 reactions | \"Easiest strategy to learn.\" Yeah, that's the problem 🤡 ⏱️ It starts on a timeframe that doesn't matter. Invalidated 📉 Opening range break on its own = random trading 🤖 Code it into Claude and check the profit. It doesn't make money 📍 Want it to work? Take the break with reference to other levels If everyone can learn it in a minute, it doesn't pay, genius. | Dumb Hunter",
    "description": "\"Easiest strategy to learn.\" Yeah, that's the problem 🤡\n\n⏱️ It starts on a timeframe that doesn't matter. Invalidated\n📉 Opening range break on its own = random trading\n🤖 Code it into Claude and check the profit. It doesn't make money\n📍 Want it to work? Take the break with reference to other levels\n\nIf everyone can learn it in a minute, it doesn't pay, genius.",
    "transcriptWordCount": 157,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "ORB 단독 돌파는 기준선 없이는 무작위다",
    "core": "중요하지 않은 시간봉의 개장 범위 돌파만으로는 무작위 매매에 가깝고, 다른 레벨과의 관계가 있어야 한다고 비판한다.",
    "rules": [
      "상위 시간봉의 지지·저항과 개장 범위를 함께 표시한다.",
      "돌파 전후 손절·목표·비용을 정하고 코드 결과를 표본 밖에서 확인한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "ORB",
      "상위 시간봉",
      "기준선"
    ],
    "cta": "쉬운 전략을 코드로 옮겨도 돈이 되지 않을 수 있다고 경고한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2290768528351457",
    "date": "2026.09.12",
    "duration": "00:37",
    "originalTitle": "7.7K views · 36 reactions | Chat asked how he has a $5M prop firm account on his screen 👀 🏦 \"I own Maven. I can do what I want\" 📉 It was never 6 million, before anyone asks 💤 It just sits there. Small trades, only on stream 📺 Honest answer: it's there because big numbers get attention No intention of trading millions. \"It's stupid.\" | Dumb Hunter",
    "description": "Chat asked how he has a $5M prop firm account on his screen 👀\n\n🏦 \"I own Maven. I can do what I want\"\n📉 It was never 6 million, before anyone asks\n💤 It just sits there. Small trades, only on stream\n📺 Honest answer: it's there because big numbers get attention\n\nNo intention of trading millions. \"It's stupid.\"",
    "transcriptWordCount": 107,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "5백만 달러 화면은 실제 거래 규모가 아니다",
    "core": "프롭 회사를 소유해 화면에 큰 계정을 둘 수 있지만 실제로는 작은 거래만 하고 큰 숫자는 관심을 끌기 위한 것이라고 밝힌다.",
    "rules": [
      "화면의 명목 계정과 실제 주문·손실·출금을 구분한다.",
      "큰 숫자나 수익 증거만으로 전략·자본을 추정하지 않는다."
    ],
    "kind": "promotion",
    "verdict": "홍보·반응형 콘텐츠",
    "tags": [
      "프롭 계정",
      "명목 자본"
    ],
    "cta": "큰 숫자를 관심 유도 장치로 볼 수 있다고 말한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1534561008423124",
    "date": "2026.09.11",
    "duration": "00:40",
    "originalTitle": "5.1K views · 40 reactions | You wouldn't go snowboarding in the rain. Why are you trading in it? 🌧️ 🚫 Don't like what the market's doing? Don't trade it. That shouldn't even need saying ❄️ Snowboarding today? No, conditions aren't great 🍖 BBQ at the park? It's raining. Go tomorrow when it's sunny ⏳ Same with the chart. Tight chop on a Friday is rain Wait for conditions to be favorable, dumb money. | Dumb Hunter",
    "description": "You wouldn't go snowboarding in the rain. Why are you trading in it? 🌧️\n\n🚫 Don't like what the market's doing? Don't trade it. That shouldn't even need saying\n❄️ Snowboarding today? No, conditions aren't great\n🍖 BBQ at the park? It's raining. Go tomorrow when it's sunny\n⏳ Same with the chart. Tight chop on a Friday is rain\n\nWait for conditions to be favorable, dumb money.",
    "transcriptWordCount": 120,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "시장 조건이 나쁘면 거래하지 않기",
    "core": "비 오는 날 스노보드나 바비큐를 하지 않듯 금요일의 좁은 횡보처럼 조건이 나쁘면 기회를 기다리는 것이 규칙이라고 말한다.",
    "rules": [
      "거래 가능한 추세·변동성·시간대를 사전에 정의한다.",
      "조건이 맞지 않으면 포지션을 열지 않고 다음 세션으로 넘긴다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "시장 조건",
      "횡보",
      "거래 중단"
    ],
    "cta": "유리한 조건까지 기다리라고 안내하며 디스코드 참여를 유도한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1421515366580609",
    "date": "2026.09.11",
    "duration": "00:45",
    "originalTitle": "5.3K views · 107 reactions | Chat asked how to reset your mind after 3 losses in a row without revenge trading 🙏 🛑 Don't pray to win. Nobody's listening to that one, champ 🧘 Pray for patience and the ability to walk away when you need to 🚪 Recognise when it's not going your way — close it and leave 🧠 He grew up an atheist. Not anymore. It's what manages his emotions The reset happens before the session, not after the loss. | Dumb Hunter",
    "description": "Chat asked how to reset your mind after 3 losses in a row without revenge trading 🙏\n\n🛑 Don't pray to win. Nobody's listening to that one, champ\n🧘 Pray for patience and the ability to walk away when you need to\n🚪 Recognise when it's not going your way — close it and leave\n🧠 He grew up an atheist. Not anymore. It's what manages his emotions\n\nThe reset happens before the session, not after the loss.",
    "transcriptWordCount": 133,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "복수 매매 방지는 세션 전에 시작된다",
    "core": "이긴다고 기도하기보다 인내와 떠날 힘을 구하고, 세 번의 손실 뒤가 아니라 세션 시작 전에 감정 통제 계획을 세우라고 말한다.",
    "rules": [
      "세션 전 최대 손실·거래 횟수·자리 이탈 조건을 적는다.",
      "조건이 무너지면 포지션을 닫고 화면에서 물러난다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "복수 매매",
      "세션 잠금",
      "인내"
    ],
    "cta": "손실 뒤의 리셋보다 세션 전 준비를 강조한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2343789403055095",
    "date": "2026.09.11",
    "duration": "01:31",
    "originalTitle": "6.8K views · 38 reactions | Reacting to the fakest video on your feed 🎬 🖥️ That size of position needs millions in margin — it's a demo account ⏪ You can see replay mode running on his screen 📈 25,000 likes for numbers typed onto a screenshot 😤 And the rage videos are staged for the same reason — you react, it spreads Big number on screen is not a trade, dumb money. | Dumb Hunter",
    "description": "Reacting to the fakest video on your feed 🎬\n\n🖥️ That size of position needs millions in margin — it's a demo account\n⏪ You can see replay mode running on his screen\n📈 25,000 likes for numbers typed onto a screenshot\n😤 And the rage videos are staged for the same reason — you react, it spreads\n\nBig number on screen is not a trade, dumb money.",
    "transcriptWordCount": 200,
    "transcriptSource": "Facebook 자동 자막",
    "title": "화면의 큰 숫자를 실제 거래로 오해하지 않기",
    "core": "수백만 달러 마진이 필요한 포지션은 데모·리플레이일 수 있고, 숫자 스크린샷과 분노 연출이 반응을 얻기 위한 콘텐츠일 수 있다고 지적한다.",
    "rules": [
      "주문 내역·증거금·체결·계정 유형을 확인한다.",
      "좋아요·큰 수익 숫자와 실제 위험·손실을 분리한다."
    ],
    "kind": "risk",
    "verdict": "사례 검증 필요",
    "tags": [
      "데모 계정",
      "리플레이",
      "마케팅"
    ],
    "cta": "반응을 끌기 위한 연출 가능성을 확인하라고 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1112198844492583",
    "date": "2026.09.10",
    "duration": "00:44",
    "originalTitle": "5.8K views · 35 reactions | Someone asked what to do if they can't afford to lose their account 😐 🛑 If you can't afford to lose it, don't put it at risk. That's the whole answer 🎲 Be honest about what this is 💰 He'd love you to spend everything with his firm. He's telling you not to 📉 And if you do trade, not the whole account on one idea You need money to trade. Demo until you have it. | Dumb Hunter",
    "description": "Someone asked what to do if they can't afford to lose their account 😐\n\n🛑 If you can't afford to lose it, don't put it at risk. That's the whole answer\n🎲 Be honest about what this is\n💰 He'd love you to spend everything with his firm. He's telling you not to\n📉 And if you do trade, not the whole account on one idea\n\nYou need money to trade. Demo until you have it.",
    "transcriptWordCount": 174,
    "transcriptSource": "Facebook 자동 자막",
    "title": "잃어도 되는 돈이 아니면 거래하지 않기",
    "core": "계정을 잃으면 생활이 흔들리는 사람은 위험에 넣지 말고, 거래하더라도 전체 계좌를 한 아이디어에 걸지 말며 모의 거래부터 하라고 한다.",
    "rules": [
      "손실 가능액이 생활비·비상금에 영향을 주지 않는지 확인한다.",
      "아이디어별 위험을 나누고 자금이 없으면 데모로 연습한다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "손실 한도",
      "모의 거래",
      "자본 보호"
    ],
    "cta": "프롭 회사의 홍보보다 계좌를 잃지 않는 원칙을 앞세운다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1616450719868269",
    "date": "2026.09.10",
    "duration": "01:29",
    "originalTitle": "14K views · 113 reactions | A prop firm owner explains how he'd pass his own challenge ⏱️ 1️⃣ One trade a day. That's the whole plan 📏 Find an untested high-timeframe level — his example had an hourly and a 24-hour level stacked on the same price 🎯 He wants an obvious rejection, not a trend follow, not a low timeframe ⚡ In and out in seconds Three days of that and the minimum trading days are done. How much you put on it is your call, champ — he's telling you what he does. | Dumb Hunter",
    "description": "A prop firm owner explains how he'd pass his own challenge ⏱️\n\n1️⃣ One trade a day. That's the whole plan\n📏 Find an untested high-timeframe level — his example had an hourly and a 24-hour level stacked on the same price\n🎯 He wants an obvious rejection, not a trend follow, not a low timeframe\n⚡ In and out in seconds\n\nThree days of that and the minimum trading days are done. How much you put on it is your call, champ — he's telling you what he does.",
    "transcriptWordCount": 271,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "프롭 도전은 하루 한 번과 고시간봉 거부로 단순화하기",
    "core": "시간봉·24시간 레벨이 겹치는 미시험 구간에서 명확한 거부가 나오면 한 번 거래하고, 사흘로 최소 거래일을 채우는 개인적 방식이다.",
    "rules": [
      "고시간봉 레벨과 거부 조건을 사전에 정의한다.",
      "계정 위험·목표·최소 거래일·프롭 규정을 확인하고 큰 포지션을 그대로 복사하지 않는다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "프롭 도전",
      "고시간봉",
      "거부 캔들"
    ],
    "cta": "본인의 방식일 뿐 각자 위험을 정하라고 말한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "4496001220543734",
    "date": "2026.09.10",
    "duration": "01:52",
    "originalTitle": "6K views · 41 reactions | He gave the AI a deadline 🤖 🎰 His read: it's built like doom scrolling — keeps giving you hits, keeps you needing more 🔥 Burns a week of tokens running things he never asked for 🔁 Every week it says it found something. Every week the data says it didn't ⏳ So he gave it one month to prove something works, or it gets deleted The machine has a deadline now. | Dumb Hunter",
    "description": "He gave the AI a deadline 🤖\n\n🎰 His read: it's built like doom scrolling — keeps giving you hits, keeps you needing more\n🔥 Burns a week of tokens running things he never asked for\n🔁 Every week it says it found something. Every week the data says it didn't\n⏳ So he gave it one month to prove something works, or it gets deleted\n\nThe machine has a deadline now.",
    "transcriptWordCount": 367,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "AI 연구에 일주일이 아니라 검증 기한을 주기",
    "core": "AI가 요청하지 않은 아이디어를 반복해 토큰을 태우고 매주 발견했다고 말하지만 데이터가 증명하지 못하면 한 달 뒤 삭제하겠다는 규율이다.",
    "rules": [
      "요청·데이터·결과를 매주 비교해 실제 개선을 확인한다.",
      "재현 가능한 성과가 없으면 도구를 중단하고 비용을 기록한다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "AI 검증",
      "토큰 비용",
      "중단 조건"
    ],
    "cta": "도구에 명확한 기한과 증거 기준을 주라고 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1563021351542025",
    "date": "2026.09.09",
    "duration": "01:05",
    "originalTitle": "11K views · 98 reactions | The easiest strategy on the planet, and you're still overcomplicating it 🙄 📏 Find a level on a higher timeframe 🎯 Trade level to level — short one, buy the next 🛑 Stop goes behind the level, not wherever feels nice 🦸 Stop trying to be an ICT hero about it Two trades on the daily today. That's all it took. | Dumb Hunter",
    "description": "The easiest strategy on the planet, and you're still overcomplicating it 🙄\n\n📏 Find a level on a higher timeframe\n🎯 Trade level to level — short one, buy the next\n🛑 Stop goes behind the level, not wherever feels nice\n🦸 Stop trying to be an ICT hero about it\n\nTwo trades on the daily today. That's all it took.",
    "transcriptWordCount": 214,
    "transcriptSource": "Facebook 자동 자막",
    "title": "고시간봉 레벨에서 레벨까지 거래하기",
    "core": "고시간봉 레벨을 찾고 다음 레벨까지 숏·롱을 이어가며 손절은 레벨 뒤에 두고, 하루 두 번 거래한 사례를 단순한 실행으로 제시한다.",
    "rules": [
      "상위 시간봉 레벨·다음 목표·무효화 위치를 먼저 그린다.",
      "레벨 사이 여유가 손익비를 만들지 않으면 거래하지 않는다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "고시간봉 레벨",
      "레벨 투 레벨",
      "손절"
    ],
    "cta": "복잡한 용어보다 레벨과 위험을 보라고 안내하며 DMC 댓글을 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1951479118882764",
    "date": "2026.09.09",
    "duration": "01:11",
    "originalTitle": "9.1K views · 97 reactions | He owns a prop firm, so he sees the gurus' real accounts 👀 📊 They trade the same as everyone else — often worse 🔥 The traits that make a good guru are impatience and hype, which are the traits that lose money 💸 So you paid money to someone who trades worse than you do 📚 No course fixes it — you learn from years of watching someone, or from working with them directly That's why the stream is free, genius. | Dumb Hunter",
    "description": "He owns a prop firm, so he sees the gurus' real accounts 👀\n\n📊 They trade the same as everyone else — often worse\n🔥 The traits that make a good guru are impatience and hype, which are the traits that lose money\n💸 So you paid money to someone who trades worse than you do\n📚 No course fixes it — you learn from years of watching someone, or from working with them directly\n\nThat's why the stream is free, genius.",
    "transcriptWordCount": 213,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "구루의 화면보다 실제 행동과 학습 기간 보기",
    "core": "프롭 회사 운영자로서 본 구루들의 실계좌도 평범하거나 더 나쁠 수 있고, 조급함·과대광고는 손실을 만드는 특성이라고 비판한다.",
    "rules": [
      "강좌 구매 전 검증 가능한 원장·위험·표본을 요구한다.",
      "콘텐츠를 보더라도 수년간 관찰하고 자신의 규칙으로 재검증한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "구루 검증",
      "조급함",
      "강좌"
    ],
    "cta": "무료 스트림과 장기 관찰을 권한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1993792974619371",
    "date": "2026.09.09",
    "duration": "00:25",
    "originalTitle": "3.8K views · 14 reactions | This happens to more funded traders than anyone admits 😬 📋 Plenty of firms tighten the conditions after you pass 🔒 Drawdown gets stricter, rules get added, the target moves 💸 All of it lowers what the firm actually owes you 👀 So the meltdown isn't really about one trade Read the rules before you pay, not after. | Dumb Hunter",
    "description": "This happens to more funded traders than anyone admits 😬\n\n📋 Plenty of firms tighten the conditions after you pass\n🔒 Drawdown gets stricter, rules get added, the target moves\n💸 All of it lowers what the firm actually owes you\n👀 So the meltdown isn't really about one trade\n\nRead the rules before you pay, not after.",
    "transcriptWordCount": 61,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "통과 뒤 바뀌는 프롭 규정을 결제 전에 읽기",
    "core": "일부 회사가 통과 후 낙폭·규칙·목표를 더 엄격하게 바꿔 실제 지급액을 낮출 수 있으므로 결제 전에 약관을 읽으라고 한다.",
    "rules": [
      "평가·통과·지급 단계별 조건과 변경 조항을 저장한다.",
      "수수료·최대낙폭·리셋 비용·지급 제한을 총비용으로 계산한다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "프롭 약관",
      "최대낙폭",
      "지급 조건"
    ],
    "cta": "결제 전 규정을 읽으라는 직접적인 경고다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2349292485878019",
    "date": "2026.09.08",
    "duration": "00:31",
    "originalTitle": "10K views · 67 reactions | He called this one before the bell 🎯 📉 The level was already tested — that part was done before the open 🕓 Four-hour chart said the trend was finished ↩️ So price goes back to where the trend started ✅ Target hit, no drama, no second guessing This is the whole method, dumb money. A level and some patience. Comment DMC to learn it. | Dumb Hunter",
    "description": "He called this one before the bell 🎯\n\n📉 The level was already tested — that part was done before the open\n🕓 Four-hour chart said the trend was finished\n↩️ So price goes back to where the trend started\n✅ Target hit, no drama, no second guessing\n\nThis is the whole method, dumb money. A level and some patience.\n\nComment DMC to learn it.",
    "transcriptWordCount": 90,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "시험된 레벨과 4시간 추세 종료를 기다리기",
    "core": "이미 시험된 레벨과 4시간 추세 종료가 맞물리면 가격이 추세 시작점으로 돌아갈 수 있다는 단순 사례를 보여준다.",
    "rules": [
      "레벨 시험 여부·상위 시간봉 추세·목표 위치를 확인한다.",
      "예측이 아니라 가격 반응과 무효화·손절을 기다린다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "레벨 매매",
      "4시간 추세",
      "인내"
    ],
    "cta": "DMC 댓글과 교육 참여를 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2116038195965910",
    "date": "2026.09.08",
    "duration": "00:10",
    "originalTitle": "3K views · 3 comments | 20 छोटी-छोटी बातें जो आपकी ट्रेडिंग बदल सकती हैं 📋 📍 अपने लेवल का इंतज़ार करो, कैंडल के पीछे मत भागो 🎯 एंट्री, स्टॉप और टारगेट ट्रेड से पहले तय करो ⚖️ हर ट्रेड में एक जैसा रिस्क लो 📓 हर सेटअप का स्क्रीनशॉट लो और हर ट्रेड जर्नल करो 🛡️ प्रॉफिट का पीछा करने से पहले कैपिटल बचाओ First one in Hindi — tell me if you want more. | Dumb Hunter",
    "description": "20 छोटी-छोटी बातें जो आपकी ट्रेडिंग बदल सकती हैं 📋\n\n📍 अपने लेवल का इंतज़ार करो, कैंडल के पीछे मत भागो\n🎯 एंट्री, स्टॉप और टारगेट ट्रेड से पहले तय करो\n⚖️ हर ट्रेड में एक जैसा रिस्क लो\n📓 हर सेटअप का स्क्रीनशॉट लो और हर ट्रेड जर्नल करो\n🛡️ प्रॉफिट का पीछा करने से पहले कैपिटल बचाओ\n\nFirst one in Hindi — tell me if you want more.",
    "transcriptWordCount": 2,
    "transcriptSource": "Whisper large-v3-turbo (음성 희소; 게시글·대표 프레임 보완)",
    "title": "거래를 바꾸는 작은 원칙을 힌디어로 반복하기",
    "core": "자기 레벨을 기다리고 진입·손절·목표를 미리 정하며 같은 위험·스크린샷·저널·자본 보호를 강조한 짧은 힌디어 버전이다.",
    "rules": [
      "캔들을 쫓지 않고 레벨을 기다린다.",
      "거래 전 계획·동일 위험·저널을 지키고 이익보다 자본을 먼저 보호한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "자본 보호",
      "저널",
      "거래 규율"
    ],
    "cta": "다음 힌디어 콘텐츠 수요를 묻는다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "evidencePath": "게시글 설명·대표 프레임 기반 분석; 음성은 의미 없는 짧은 발화",
    "fidelity": "게시글 설명·대표 프레임 기반 분석; 음성은 의미 없는 짧은 발화",
    "transcriptVerified": true,
    "visualEvidence": "음성이 희소해 게시글 설명과 대표 프레임·콘택트시트를 함께 사용했으며, 이를 완전한 음성 전사로 표시하지 않았다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1096494119487280",
    "date": "2026.09.08",
    "duration": "00:11",
    "originalTitle": "5.9K views · 48 reactions | \"You don't really look like you're worth $100M\" 😐 🚇 That's the point 👕 Standing in a crowd with a phone, same as anybody 🚫 Nothing to prove to a stranger 🎭 The ones who look rich need you to believe it — that IS their business Looking the part is the product. It's not the result. | Dumb Hunter",
    "description": "\"You don't really look like you're worth $100M\" 😐\n\n🚇 That's the point\n👕 Standing in a crowd with a phone, same as anybody\n🚫 Nothing to prove to a stranger\n🎭 The ones who look rich need you to believe it — that IS their business\n\nLooking the part is the product. It's not the result.",
    "transcriptWordCount": 9,
    "transcriptSource": "Whisper large-v3-turbo (음성 희소; 게시글·대표 프레임 보완)",
    "title": "부자는 꼭 부자처럼 보여야 하지 않는다",
    "core": "군중 속에서 평범한 옷과 휴대폰을 쓰며 증명할 것이 없다고 말하고, 부자처럼 보이는 사람이 믿음을 파는 경우를 경계한다.",
    "rules": [
      "외모·차·사무실보다 검증 가능한 자산·현금흐름을 본다.",
      "지위 신호를 투자나 거래 실력의 증거로 사용하지 않는다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "부의 신호",
      "마케팅"
    ],
    "cta": "보이는 부와 실제 결과를 구분하라고 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "evidencePath": "게시글 설명·대표 프레임 기반 분석; 음성은 음악성 짧은 발화",
    "fidelity": "게시글 설명·대표 프레임 기반 분석; 음성은 음악성 짧은 발화",
    "transcriptVerified": true,
    "visualEvidence": "음성이 희소해 게시글 설명과 대표 프레임·콘택트시트를 함께 사용했으며, 이를 완전한 음성 전사로 표시하지 않았다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2098829428185726",
    "date": "2026.09.07",
    "duration": "00:11",
    "originalTitle": "78K views · 1.8K reactions | \"But you don't look like a profitable trader\" 😐 ☕ That's the point 🚫 No suit, no rented supercar, no glass office 🎭 The ones who look the part are usually the ones selling something 🧠 Nobody profitable is dressing for a stranger's approval If I looked like a guru, that would be the red flag. | Dumb Hunter",
    "description": "\"But you don't look like a profitable trader\" 😐\n\n☕ That's the point\n🚫 No suit, no rented supercar, no glass office\n🎭 The ones who look the part are usually the ones selling something\n🧠 Nobody profitable is dressing for a stranger's approval\n\nIf I looked like a guru, that would be the red flag.",
    "transcriptWordCount": 9,
    "transcriptSource": "Whisper large-v3-turbo (음성 희소; 게시글·대표 프레임 보완)",
    "title": "수익 트레이더의 외모를 증거로 삼지 않기",
    "core": "정장·슈퍼카·유리 사무실이 없다는 점을 들어, 구루처럼 보이려는 외형이 오히려 판매 신호일 수 있다고 말한다.",
    "rules": [
      "수익 주장보다 거래 원장·위험·비용을 확인한다.",
      "팔로워를 모으는 연출과 실제 트레이딩을 분리한다."
    ],
    "kind": "commentary",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "수익 증거",
      "구루 마케팅"
    ],
    "cta": "외형이 아닌 실질 증거를 보라고 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "evidencePath": "게시글 설명·대표 프레임 기반 분석; 음성은 음악성 짧은 발화",
    "fidelity": "게시글 설명·대표 프레임 기반 분석; 음성은 음악성 짧은 발화",
    "transcriptVerified": true,
    "visualEvidence": "음성이 희소해 게시글 설명과 대표 프레임·콘택트시트를 함께 사용했으며, 이를 완전한 음성 전사로 표시하지 않았다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1116002954105814",
    "date": "2026.09.07",
    "duration": "00:12",
    "originalTitle": "17K views · 257 reactions | Eight years ago against eight hours ago ⏳ 📉 The first screenshot is a couple of grand 📈 The second one is this morning 🐢 Eight years is the bit that never makes the highlight reel 🧠 The rules didn't change. The account did A lot can change. It just doesn't happen in a month. | Dumb Hunter",
    "description": "Eight years ago against eight hours ago ⏳\n\n📉 The first screenshot is a couple of grand\n📈 The second one is this morning\n🐢 Eight years is the bit that never makes the highlight reel\n🧠 The rules didn't change. The account did\n\nA lot can change. It just doesn't happen in a month.",
    "transcriptWordCount": 7,
    "transcriptSource": "Whisper large-v3-turbo (음성 희소; 게시글·대표 프레임 보완)",
    "title": "8년의 누적을 8시간의 결과와 비교하지 않기",
    "core": "규칙이 바뀐 것이 아니라 계정과 시간이 바뀐 것이라며, 보이지 않는 장기 누적을 한 달의 결과와 비교하지 말라고 한다.",
    "rules": [
      "현재 결과와 누적 기간을 함께 기록한다.",
      "짧은 수익·손실로 시스템을 즉시 바꾸지 않고 장기 표본을 본다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "복리",
      "장기 누적",
      "기대 관리"
    ],
    "cta": "하루 성과보다 누적 과정을 보라고 안내한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "evidencePath": "게시글 설명·대표 프레임 기반 분석; 음성은 의미 없는 짧은 발화",
    "fidelity": "게시글 설명·대표 프레임 기반 분석; 음성은 의미 없는 짧은 발화",
    "transcriptVerified": true,
    "visualEvidence": "음성이 희소해 게시글 설명과 대표 프레임·콘택트시트를 함께 사용했으며, 이를 완전한 음성 전사로 표시하지 않았다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1049967544503185",
    "date": "2026.09.07",
    "duration": "00:10",
    "originalTitle": "42K views · 462 reactions | 20 small things that can change your trading 📋 📍 Wait for price to come to your level instead of chasing candles 🎯 Know your entry, stop and target before you click ⚖️ Risk the same every trade, and never move the stop just to stay alive 📓 Screenshot every setup, journal every trade, review the mistakes weekly 🛡️ Protect capital before you chase profit Not one of these is a strategy. That's the point. | Dumb Hunter",
    "description": "20 small things that can change your trading 📋\n\n📍 Wait for price to come to your level instead of chasing candles\n🎯 Know your entry, stop and target before you click\n⚖️ Risk the same every trade, and never move the stop just to stay alive\n📓 Screenshot every setup, journal every trade, review the mistakes weekly\n🛡️ Protect capital before you chase profit\n\nNot one of these is a strategy. That's the point.",
    "transcriptWordCount": 2,
    "transcriptSource": "Whisper large-v3-turbo (음성 희소; 게시글·대표 프레임 보완)",
    "title": "전략보다 먼저 지켜야 할 20가지 습관",
    "core": "레벨을 기다리고 진입·손절·목표를 정하며 같은 위험·스크린샷·저널·주간 복기·자본 보호를 강조한 20개 습관 목록이다.",
    "rules": [
      "캔들을 쫓지 않고 계획된 레벨에서만 진입한다.",
      "손절을 살리기 위해 옮기지 않고 매주 실수를 복기한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "거래 습관",
      "저널",
      "자본 보호"
    ],
    "cta": "전략이 아니라 실행 습관의 목록임을 강조한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "evidencePath": "게시글 설명·대표 프레임 기반 분석; 음성은 의미 없는 짧은 발화",
    "fidelity": "게시글 설명·대표 프레임 기반 분석; 음성은 의미 없는 짧은 발화",
    "transcriptVerified": true,
    "visualEvidence": "음성이 희소해 게시글 설명과 대표 프레임·콘택트시트를 함께 사용했으며, 이를 완전한 음성 전사로 표시하지 않았다."
  },
  {
    "slug": "dumb-hunter",
    "id": "28094008083581972",
    "date": "2026.09.06",
    "duration": "01:12",
    "originalTitle": "5.3K views · 26 reactions | No, prop firm kid doesn't use trend progression. I know him well 🤝 🤝 He's a good friend and I like him 💰 He makes a lot of money on prop firms and I've seen the numbers 🏢 His system works on prop firms. It doesn't work in the real market. 🎲 Many traders find profitability on props and never in the market — they're not beating the market, they just have a slight edge 🧠 If every trader clicked buy at a random time, prop firms would close The thing stopping you isn't the strategy. | Dumb Hunter",
    "description": "No, prop firm kid doesn't use trend progression. I know him well 🤝\n\n🤝 He's a good friend and I like him\n💰 He makes a lot of money on prop firms and I've seen the numbers\n🏢 His system works on prop firms. It doesn't work in the real market.\n🎲 Many traders find profitability on props and never in the market — they're not beating the market, they just have a slight edge\n🧠 If every trader clicked buy at a random time, prop firms would close\n\nThe thing stopping you isn't the strategy.",
    "transcriptWordCount": 249,
    "transcriptSource": "Facebook 자동 자막",
    "title": "프롭에서 통하는 엣지와 시장의 엣지를 구분하기",
    "core": "프롭 회사의 조건에서 수익을 내는 시스템이 실제 시장을 이긴다는 뜻은 아니며, 약한 엣지와 규칙 구조의 차이를 보라고 한다.",
    "rules": [
      "프롭 규칙 효과와 시장 자체의 기대값을 분리해 테스트한다.",
      "무작위 진입도 회사가 왜 닫히는지와 연결해 수수료·제약을 검토한다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "프롭 시스템",
      "시장 엣지",
      "기대값"
    ],
    "cta": "전략보다 어떤 게임에서 엣지가 생겼는지 확인하라고 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1055799600661544",
    "date": "2026.09.06",
    "duration": "01:41",
    "originalTitle": "10K views · 78 reactions | Moving averages are not trend progression. That's just following the trend 📊 📈 High, come back, touch the level, bounce, attempt a new high 🔁 Second touch fails, then price goes to the opposite side of the level 🎯 From there it targets the start of the trend and a new trend begins 🔄 That's why you see the same pattern back and forth forever 🔍 Zoomed in too far is the usual reason people misread it This is what the breakout sellers are actually looking at without knowing it. | Dumb Hunter",
    "description": "Moving averages are not trend progression. That's just following the trend 📊\n\n📈 High, come back, touch the level, bounce, attempt a new high\n🔁 Second touch fails, then price goes to the opposite side of the level\n🎯 From there it targets the start of the trend and a new trend begins\n🔄 That's why you see the same pattern back and forth forever\n🔍 Zoomed in too far is the usual reason people misread it\n\nThis is what the breakout sellers are actually looking at without knowing it.",
    "transcriptWordCount": 309,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "이평선이 아니라 추세 진행의 구조 보기",
    "core": "고점 형성·레벨 되돌림·재돌파 시도·두 번째 실패 뒤 반대편 이동과 추세 시작점 회귀를 반복 구조로 설명한다.",
    "rules": [
      "확대 화면에서 벗어나 상위 구조와 레벨을 함께 본다.",
      "두 번째 터치 실패와 반대편 목표를 확인한 뒤 돌파 매도와 구분한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "추세 진행",
      "레벨 재시험",
      "구조"
    ],
    "cta": "돌파 매도자가 실제로 보는 구조를 확인하라고 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2568832673562801",
    "date": "2026.09.05",
    "duration": "00:40",
    "originalTitle": "12K views · 98 reactions | I shorted the NASDAQ and the QQQ on my personal account 📉 🐻 It shouldn't be a surprise to anybody that I'm a bear 📍 We lost the origin of the move that brought us to the high 🚪 What you're seeing now is people exiting, nothing more 🤔 I don't like being super bearish. I'm net short anyway. Position's on the table. Do what you want with it. | Dumb Hunter",
    "description": "I shorted the NASDAQ and the QQQ on my personal account 📉\n\n🐻 It shouldn't be a surprise to anybody that I'm a bear\n📍 We lost the origin of the move that brought us to the high\n🚪 What you're seeing now is people exiting, nothing more\n🤔 I don't like being super bearish. I'm net short anyway.\n\nPosition's on the table. Do what you want with it.",
    "transcriptWordCount": 88,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "나스닥·QQQ 숏 관점도 포지션 위험으로 읽기",
    "core": "이동의 시작점이 무너지고 고점에서 이탈하는 흐름을 근거로 개인 계정의 순숏 포지션을 공개하지만, 방향 의견과 거래 신호를 구분해야 한다.",
    "rules": [
      "하락 가설·무효화·손절·노출 규모를 별도로 적는다.",
      "개인의 순숏 공개를 그대로 복사하지 않고 자신의 계좌 위험으로 환산한다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "나스닥",
      "QQQ",
      "순숏"
    ],
    "cta": "포지션은 각자 판단하라는 문구로 마무리한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "1550745323003836",
    "date": "2026.09.05",
    "duration": "00:50",
    "originalTitle": "11K views · 105 reactions | We told you to buy Bitcoin at 60k. Now there's nothing to do ₿ 🧘 Price went up. So now you do nothing. 😬 You always want to know what to do when it's too late 📉 Everyone's still waiting on a 50k print that never came 🐂 I'm still bullish here Riding it is a skill. Fiddling with it isn't. | Dumb Hunter",
    "description": "We told you to buy Bitcoin at 60k. Now there's nothing to do ₿\n\n🧘 Price went up. So now you do nothing.\n😬 You always want to know what to do when it's too late\n📉 Everyone's still waiting on a 50k print that never came\n🐂 I'm still bullish here\n\nRiding it is a skill. Fiddling with it isn't.",
    "transcriptWordCount": 178,
    "transcriptSource": "Facebook 자동 자막",
    "title": "오른 뒤에는 아무것도 하지 않는 것도 실행이다",
    "core": "6만 달러 매수 이후 가격이 올라 늦은 추격보다 보유를 유지하고, 아직 오지 않은 5만 달러를 기다리며 불필요하게 만지지 말라고 한다.",
    "rules": [
      "이미 진입한 포지션의 목표·무효화·보유 기간을 사전에 정한다.",
      "늦은 추격과 재조정을 구분하고 손절·수익 보호 기준을 지킨다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "비트코인",
      "보유",
      "추격 금지"
    ],
    "cta": "보유와 불필요한 조작을 구분하라고 안내한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2279125852848345",
    "date": "2026.09.04",
    "duration": "01:19",
    "originalTitle": "6.7K views · 67 reactions | I'm good at this. I'm still telling you not to copy me. 🚫 🥇 I'm one of the best traders you will ever meet. That's not the point. 📖 Learn from me, adapt it, build your own thing. 💥 Blindly copying me will not make you money. ⏳ You'll fuck it up on your own time later, when I'm not there. You need your own control and your own read. Nothing else survives. | Dumb Hunter",
    "description": "I'm good at this. I'm still telling you not to copy me. 🚫\n\n🥇 I'm one of the best traders you will ever meet. That's not the point.\n📖 Learn from me, adapt it, build your own thing.\n💥 Blindly copying me will not make you money.\n⏳ You'll fuck it up on your own time later, when I'm not there.\n\nYou need your own control and your own read. Nothing else survives.",
    "transcriptWordCount": 297,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "잘하는 사람도 맹목적 복사를 말리는 이유",
    "core": "좋은 트레이더의 거래를 그대로 복사하면 자신의 통제·판독 없이 늦게 따라가 무너질 수 있으니 배우고 적응해 자기 시스템을 만들라고 한다.",
    "rules": [
      "타인의 진입을 복사하기보다 가설·조건·무효화를 학습한다.",
      "자기 계좌의 위험·실행 속도·심리를 기준으로 재검증한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "복사 매매",
      "자기 시스템"
    ],
    "cta": "학습과 맹목적 복사를 구분하라고 안내한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "dumb-hunter",
    "id": "2022889948413649",
    "date": "2026.09.04",
    "duration": "00:49",
    "originalTitle": "4.8K views · 36 reactions | Honest answer: if you trade for the money, you'll fuck it up. 💀 🎰 I trade because I enjoy it. That's the only reason it lasts. 💼 If you only want the reward, go sell a course. 🚩 If you only want the money, go scam people. I'm being serious. 🏎️ The car, the girlfriend, none of it holds if you don't care about the thing itself. Want the money? There are faster, worse ways. Pick one. | Dumb Hunter",
    "description": "Honest answer: if you trade for the money, you'll fuck it up. 💀\n\n🎰 I trade because I enjoy it. That's the only reason it lasts.\n💼 If you only want the reward, go sell a course.\n🚩 If you only want the money, go scam people. I'm being serious.\n🏎️ The car, the girlfriend, none of it holds if you don't care about the thing itself.\n\nWant the money? There are faster, worse ways. Pick one.",
    "transcriptWordCount": 212,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "돈만을 목표로 삼으면 거래를 망칠 수 있다",
    "core": "돈 자체보다 과정과 거래를 즐기지 못하면 자동차·관계 같은 보상도 오래가지 않는다고 말하며 빠른 돈을 좇는 사기를 경계한다.",
    "rules": [
      "수익 목표와 과정 목표를 분리한다.",
      "돈을 위해 감당할 수 없는 레버리지·빈도·상품을 선택하지 않는다."
    ],
    "kind": "psychology",
    "verdict": "트레이딩 전략 아님",
    "tags": [
      "동기",
      "과정",
      "빠른 돈"
    ],
    "cta": "거래의 동기를 점검하라고 안내한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "2042490729717615",
    "date": "2026.09.16",
    "duration": "01:24",
    "originalTitle": "12K views · 262 reactions | This trader admits that day trading is better then swing trading! | Max Anthony",
    "description": "This trader admits that day trading is better then swing trading!",
    "transcriptWordCount": 305,
    "transcriptSource": "Facebook 자동 자막",
    "title": "데이 트레이딩과 스윙의 보유 시간 비교하기",
    "core": "스윙 트레이더가 두 달 동안 포지션을 보유하며 같은 상위 움직임 안의 데이 기회를 놓쳤다고 말하지만, 승자도 오래 보유하는 점을 장점으로 든다.",
    "rules": [
      "전략별 평균 보유 시간·기회비용·손실 구간을 비교한다.",
      "승자 보유와 손실 방치를 구분하고 이동 손절·목표를 사전에 정한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "데이 트레이딩",
      "스윙 트레이딩",
      "보유 시간"
    ],
    "cta": "교육·DM 참여를 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "1373815221621677",
    "date": "2026.09.12",
    "duration": "00:27",
    "originalTitle": "16K views · 91 reactions | Nothing gets a trader ready for the morning better than a good ole headphone check. | Max Anthony",
    "description": "Nothing gets a trader ready for the morning better than a good ole headphone check.",
    "transcriptWordCount": 54,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "아침 루틴을 거래 전 준비로 쓰기",
    "core": "헤드폰 체크라는 반복적인 아침 방송 루틴을 보여주는 짧은 반응형 영상으로, 구체적인 매매 규칙은 제시하지 않는다.",
    "rules": [
      "루틴을 신호나 수익 보장으로 해석하지 않는다.",
      "실제 세션 전에는 시장·위험·중단 기준을 별도로 확인한다."
    ],
    "kind": "commentary",
    "verdict": "전략 아님",
    "tags": [
      "아침 루틴",
      "반응형 콘텐츠"
    ],
    "cta": "아침 방송·커뮤니티 참여를 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "evidencePath": "원본 발화·대표 프레임 확인; 구체적 매매 규칙 없음",
    "fidelity": "원본 발화·대표 프레임 확인; 구체적 매매 규칙 없음",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "2560064014465865",
    "date": "2026.09.11",
    "duration": "00:55",
    "originalTitle": "19K views · 288 reactions | Whatever you do, just keep doing it. Never Quit. | Max Anthony",
    "description": "Whatever you do, just keep doing it. Never Quit.",
    "transcriptWordCount": 135,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "그만두지 않는 태도와 낮은 승률을 구분하기",
    "core": "트레이딩은 어렵지만 포기하지 않는 태도가 중요하다고 격려하면서도, 낮은 승률의 프롭 성공 사례를 일반적인 증거처럼 제시한다.",
    "rules": [
      "포기하지 않는 것과 같은 실수를 반복하는 것을 구분한다.",
      "승률보다 손익비·기대값·최대낙폭을 전체 표본으로 확인한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "지속성",
      "승률",
      "프롭 지급"
    ],
    "cta": "동기 부여와 프롭 지급 사례를 함께 보여준다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "1056459460606537",
    "date": "2026.09.10",
    "duration": "01:18",
    "originalTitle": "30K views · 542 reactions | This trader made it out of the construction streets and in to the streets of Dubai. | Max Anthony",
    "description": "This trader made it out of the construction streets and in to the streets of Dubai.",
    "transcriptWordCount": 155,
    "transcriptSource": "Facebook 자동 자막",
    "title": "직장 중 거래와 거래 성공 서사를 분리하기",
    "core": "근무 시간에 휴대폰으로 거래하는 장면을 비판하고, 건설 노동에서 두바이 휴가로 이동한 사례가 실제 거래 수익인지 그리프트인지 확인해야 한다고 말한다.",
    "rules": [
      "고용주의 시간·규정과 개인 거래를 분리한다.",
      "휴가·외형보다 검증 가능한 수익 원장과 비용을 확인한다."
    ],
    "kind": "psychology",
    "verdict": "사례·논평",
    "tags": [
      "근무 시간 거래",
      "성공 서사"
    ],
    "cta": "거래 성공 사례의 출처를 확인하라는 논평이다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "2351271352275927",
    "date": "2026.09.09",
    "duration": "01:03",
    "originalTitle": "11K views · 170 reactions | Imagine this going south at this Trading Event.... | Max Anthony",
    "description": "Imagine this going south at this Trading Event....",
    "transcriptWordCount": 146,
    "transcriptSource": "Facebook 자동 자막",
    "title": "거래 이벤트와 CPI 도박을 교육과 구분하기",
    "core": "대규모 하우스에서 CPI를 실시간 매매하는 행사를 예로 들며, 교육 없이 라이브 도박과 구경거리만 남는 이벤트를 비판한다.",
    "rules": [
      "경제지표 발표 전 변동성·슬리피지·손실 한도를 정한다.",
      "라이브 쇼·교육·실제 원장을 서로 다른 증거로 구분한다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "CPI",
      "라이브 매매",
      "이벤트"
    ],
    "cta": "트레이딩 이벤트의 교육적 실질을 확인하라고 말한다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "1804110080761880",
    "date": "2026.09.08",
    "duration": "01:33",
    "originalTitle": "32K views · 443 reactions | This Trader is extremely professional unlike his coworkers there. | Max Anthony",
    "description": "This Trader is extremely professional unlike his coworkers there.",
    "transcriptWordCount": 301,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "한 시장·한 셋업·정해진 시간의 실행",
    "core": "인터뷰 속 트레이더는 한 시장을 오전 8~11시 사이 보고, 뱅크 레벨을 강한 ATR 모멘텀으로 떠나는 셋업에서 부분익절·본절 이동·추적손절을 사용한다고 답한다.",
    "rules": [
      "뱅크 레벨·ATR보다 큰 이탈 캔들·뉴스 조건을 사전에 정의한다.",
      "하루 목표·거래 시간·손익을 정하고 P&L을 보지 않는 방식은 개인 검증이 필요하다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "뱅크 레벨",
      "ATR",
      "추적손절"
    ],
    "cta": "전문가 인터뷰와 프롭 계정 장면을 반응형으로 소개한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "29314875748114657",
    "date": "2026.09.07",
    "duration": "01:30",
    "originalTitle": "16K views · 206 reactions | Happy Labor Day, Traders & Haters! | Max Anthony",
    "description": "Happy Labor Day, Traders & Haters!",
    "transcriptWordCount": 250,
    "transcriptSource": "Facebook 자동 자막",
    "title": "음성 입력으로 소형주 주문을 보조하기",
    "core": "스캐너에서 움직이는 소형주를 찾고 미리 지정한 50·100주 버튼이나 음성 입력으로 매수·매도·수량을 넣는 접근성 사례를 보여준다.",
    "rules": [
      "스캐너 신호와 실제 진입·손절·청산 전략을 분리한다.",
      "음성 주문은 오입력·체결·유동성 위험을 확인하고 모의 환경에서 시험한다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "소형주",
      "접근성",
      "음성 주문"
    ],
    "cta": "노동절 인사와 다음 시장 오픈 참여를 유도한다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "1788091928890321",
    "date": "2026.09.06",
    "duration": "00:45",
    "originalTitle": "20K views · 221 reactions | The greatest trading testimony of all time and it's pure. | Max Anthony",
    "description": "The greatest trading testimony of all time and it's pure.",
    "transcriptWordCount": 134,
    "transcriptSource": "Facebook 자동 자막",
    "title": "프롭 계정 반복 손실 밈을 실력 증거로 삼지 않기",
    "core": "여덟 계정을 잃고 열다섯 평가를 날린 밈 증언을 인용하며, 반복 손실의 충격과 자기 과시를 반응형 콘텐츠로 다룬다.",
    "rules": [
      "평가 통과·지급보다 반복 손실과 계정 수를 함께 기록한다.",
      "밈·증언은 전략 검증 자료가 아니므로 복사 매매를 하지 않는다."
    ],
    "kind": "psychology",
    "verdict": "밈·전략 아님",
    "tags": [
      "프롭 계정",
      "반복 손실",
      "밈"
    ],
    "cta": "유사 밈을 보고 싶다는 반응을 유도한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "2101784470713943",
    "date": "2026.09.05",
    "duration": "01:30",
    "originalTitle": "16K views · 138 reactions | This is my favorite female trader in the industry. | Max Anthony",
    "description": "This is my favorite female trader in the industry.",
    "transcriptWordCount": 382,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "트레이더 추천은 실제 거래 화면으로 검증하기",
    "core": "좋아하는 여성 트레이더를 소개하며 라이브 차트에서 수익 거래를 확인했다고 말하지만, 추천과 독립된 거래 원장 검증은 구분해야 한다.",
    "rules": [
      "추천인의 실시간 화면·거래 원장·손실 표본을 함께 확인한다.",
      "스캘핑 수익 사례를 복사하지 않고 자신의 위험·비용으로 재검증한다."
    ],
    "kind": "commentary",
    "verdict": "검증 필요",
    "tags": [
      "트레이더 추천",
      "라이브 거래",
      "스캘핑"
    ],
    "cta": "Tradeify TV·팟캐스트 시청을 유도한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "max-anthony",
    "id": "2557410808022295",
    "date": "2026.09.04",
    "duration": "00:48",
    "originalTitle": "22K views · 110 reactions | I couldn't imagine paying this much just to still blow my accounts. | Max Anthony",
    "description": "I couldn't imagine paying this much just to still blow my accounts.",
    "transcriptWordCount": 162,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "고위험 뉴스 발언 중에는 거래를 멈추기",
    "core": "유가 관련 정치 발언이 빠른 움직임을 만들 수 있어 블룸버그 지연이나 해석에 의존하지 않고 발언이 끝날 때까지 기다리겠다는 개인 규칙이다.",
    "rules": [
      "예정 뉴스와 거래 금지 시간대를 캘린더에 둔다.",
      "뉴스 직후 스프레드·슬리피지·변동성을 확인하고 재개한다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "뉴스 거래",
      "유가",
      "슬리피지"
    ],
    "cta": "뉴스 중 거래하지 않는 개인 원칙을 보여준다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "trade-with-pat",
    "id": "1052698054312671",
    "date": "2026.09.15",
    "duration": "00:32",
    "originalTitle": "1.9K views · 20 reactions | SIMPLE Trading strategies work in 2026. The gurus want to over complicate things to sell courses. #trading #tradewithpat #forex #daytrading | Trade with Pat",
    "description": "SIMPLE Trading strategies work in 2026. The gurus want to over complicate things to sell courses.\n\n#trading #tradewithpat #forex #daytrading",
    "transcriptWordCount": 95,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "지지·저항 전환 구간에서 짧게 진입하기",
    "core": "골드가 지지를 뚫어 플립존을 만든 뒤 재시험에서 두 번의 빠른 스캘프를 했다는 라이브 사례를 보여준다.",
    "rules": [
      "지지의 하향 이탈과 저항 전환·재시험을 확인한다.",
      "짧은 진입일수록 손절·목표·슬리피지·뉴스 위험을 주문 전에 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "골드",
      "플립존",
      "스캘핑"
    ],
    "cta": "라이브 스트림과 거래 교육 참여를 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "novo-legacy",
    "id": "1009836598782592",
    "date": "2026.09.16",
    "duration": "01:57",
    "originalTitle": "The Journal that journals you #liquidity #daytrading #ictconcepts #candlerangetheory #futurestrading | Novo Legacy",
    "description": "The Journal that journals you #liquidity #daytrading #ictconcepts #candlerangetheory #futurestrading",
    "transcriptWordCount": 464,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "차트보다 행동을 기록하는 AI 저널",
    "core": "진입·손절·목표보다 왜 일찍 들어갔는지, 클릭 순간 감정과 계획 이탈을 기록해야 반복되는 행동을 고칠 수 있다고 말하고 Session Buddy를 시연한다.",
    "rules": [
      "세션 전 음성·화면을 기록하고 실제 계획과 행동을 비교한다.",
      "AI의 평가를 정답으로 보지 말고 거래 원장·감정·손실 패턴과 교차 검토한다."
    ],
    "kind": "research",
    "verdict": "검증 필요",
    "tags": [
      "트레이딩 저널",
      "행동 데이터",
      "AI"
    ],
    "cta": "Session Buddy·Nova AI 접근을 위해 댓글 OS를 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "2692510584500245",
    "date": "2026.09.16",
    "duration": "00:35",
    "originalTitle": "Untitled Video",
    "description": "#discipline #fyp",
    "transcriptWordCount": 95,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "일일 손실 잠금 기준을 숫자로 정하기",
    "core": "모호한 규율 대신 가능한 상황별 if-then 계획과, 얼마를 잃으면 세션을 종료할지 정하는 일일 잠금 한도가 중요하다고 말한다.",
    "rules": [
      "손실 한도를 거래 전에 금액으로 정한다.",
      "한도에 도달하면 재진입하지 않고 다음 세션까지 잠근다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "일일 손실 한도",
      "트레이딩 규율"
    ],
    "cta": "규율과 트레이더 심리 교육을 소개한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1845936706785217",
    "date": "2026.09.16",
    "duration": "01:10",
    "originalTitle": "clip42_Losing days.mp4",
    "description": "Your proudest day shouldn't be a green one.\n\nMost people build the wrong muscle. They chase the feeling of being right. The actual skill is taking a loss, following your rule, and closing the laptop while your brain is screaming at you to make it back.\n\nThat's uncomfortable and that's the point. Soreness is what builds strength.\n\nMeasure yourself on how well you followed your system, not on today's number.\n\nComment CLASS to learn more.\n\n#trading #tradingpsychology #discipline #beginnertrader #20minutetrader",
    "transcriptWordCount": 243,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "지는 날에 규칙을 지키는 것이 실력이다",
    "core": "30일 중 5~9일의 손실은 정상일 수 있으며, 손실 뒤 멈추고 시스템을 지킨 날을 승리보다 자랑스러워해야 한다고 설명한다.",
    "rules": [
      "손실일에는 정한 규칙대로 거래를 종료한다.",
      "수익 금액보다 시스템 준수율과 장기 기대값을 측정한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "손실일",
      "거래 중단",
      "규율"
    ],
    "cta": "교육 목적의 거래 심리 메시지다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1730311378246614",
    "date": "2026.09.15",
    "duration": "01:21",
    "originalTitle": "25K views · 45 reactions | Comment CLASS to learn more #fyp | 20-Minute Trader",
    "description": "Comment CLASS to learn more \n\n#fyp",
    "transcriptWordCount": 254,
    "transcriptSource": "Facebook 자동 자막",
    "title": "S&P와 다우의 1초 선 차이로 골드 패턴 찾기",
    "core": "S&P 500 파란선과 다우존스 주황선의 방향 분리, 1초 선 차트의 U형 바닥과 독립 움직임을 진입 단서로 삼는 20분 내 패턴을 설명한다.",
    "rules": [
      "두 지수의 발산과 파란선 방향을 먼저 확인한다.",
      "1초 차트 진입 전 5초 차트 추세·손실 한도·거래 중단 기준을 확인한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "S&P 500",
      "다우존스",
      "1초 차트"
    ],
    "cta": "CLASS 댓글을 통해 커뮤니티·무료 패턴 등록을 유도한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "2472521683259923",
    "date": "2026.09.15",
    "duration": "01:11",
    "originalTitle": "Untitled Video",
    "description": "This is a boring but necessary habit\n\n#fyp #trading",
    "transcriptWordCount": 230,
    "transcriptSource": "Facebook 자동 자막",
    "title": "감당 가능한 금액을 미리 정해 마음을 비우기",
    "core": "잃어도 생활에 문제가 없을 정도로 사전 위험을 낮추면 두려움이 줄고 차트를 왜곡해 보지 않게 된다는 프리트레이드 습관이다.",
    "rules": [
      "한 거래 손실액을 생활비와 분리해 금액으로 정한다.",
      "그 숫자에 맞춰 포지션·손절·목표를 맞추고 초과하지 않는다."
    ],
    "kind": "risk",
    "verdict": "검증 필요",
    "tags": [
      "사전 위험",
      "프리트레이드 체크리스트"
    ],
    "cta": "20-Minute Trader의 체크리스트와 교육 참여를 유도한다.",
    "caution": "마진·대출·프롭 계정은 손실과 비용이 확대될 수 있다. 담보, 강제청산, 변동금리, 일일 손실 한도를 확인하고 감당 가능한 금액만 사용해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1750521959523882",
    "date": "2026.09.15",
    "duration": "39:59",
    "originalTitle": "20 MTV Live Trading",
    "description": "Join 20-Minute Trader for free and receive a free pattern: https://20mt.link/4ml7psD",
    "transcriptWordCount": 5197,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "실시간 매매에서 RSI·발산과 손실 한도 사용하기",
    "core": "장시간 라이브에서 S&P·다우의 발산과 RSI 방향으로 1초·5초 차트의 롱·숏을 판단하고, 예시 거래는 60달러 손절·익절과 연속 손실 중단을 사용한다.",
    "rules": [
      "파란선·주황선 발산, RSI의 의미 있는 반대 움직임, 상위 추세를 순서대로 확인한다.",
      "예시처럼 손절을 두고 2~3회 연속 손실이면 시장 조건을 재평가하며, 프롭 비용·지급 조건·커뮤니티 홍보를 거래 결과와 분리한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "RSI",
      "발산",
      "라이브 매매"
    ],
    "cta": "라이브 스트림을 커뮤니티 전용으로 전환하고 무료 패턴 등록을 유도한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1756235422319689",
    "date": "2026.09.14",
    "duration": "00:54",
    "originalTitle": "Untitled Video",
    "description": "Is making money the goal? Yes, but...\n\nComment CLASS to learn more\n\n#fyp",
    "transcriptWordCount": 176,
    "transcriptSource": "Facebook 자동 자막",
    "title": "돈이 아니라 과정에 집중하는 매매",
    "core": "수익을 목표로 삼되 매매 중 초점을 돈에 두면 감정이 개입하므로 정확한 진입·위험·일일 손실 한도 같은 과정에 집중하라고 한다.",
    "rules": [
      "진입·위험·일일 잠금 조건을 거래 전에 체크한다.",
      "손실 한도에 도달하면 손실일을 받아들이고 다음 날 재개한다."
    ],
    "kind": "psychology",
    "verdict": "검증 필요",
    "tags": [
      "과정 중심",
      "일일 손실 한도"
    ],
    "cta": "20-Minute Trader 교육·커뮤니티 참여를 유도한다.",
    "caution": "심리 원칙만으로 수익이 보장되지 않는다. 손실 한도와 거래 중단 기준을 먼저 정하고 기록으로 검증해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "official-20-minute-trader",
    "id": "1071422885774529",
    "date": "2026.09.14",
    "duration": "49:52",
    "originalTitle": "20 MTV Live Trading",
    "description": "Join 20-Minute Trader for free here:  https://20mt.link/4aPQhHi \n\nAs part of joining, you get a free pattern and a ton of great resources to help you including an awesome community of traders that help each other.",
    "transcriptWordCount": 6159,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "1초 차트 발산 패턴의 라이브 실행과 홍보",
    "core": "장시간 라이브에서 S&P 파란선·다우 주황선 발산과 RSI 반대 움직임을 진입 단서로 삼고, 예시로 100달러 손실·100달러 목표를 둔 뒤 커뮤니티 가입을 안내한다.",
    "rules": [
      "5초 상위 추세와 1초 발산·RSI를 구분해 확인한다.",
      "1초 진입의 슬리피지와 빠른 체결 위험, 손실 한도·프롭 평가비용·지급 조건을 먼저 계산한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "1초 차트",
      "RSI",
      "프롭 홍보"
    ],
    "cta": "댓글 learn과 커뮤니티 가입·무료 패턴을 반복 안내한다.",
    "caution": "무료 강의·플랫폼·프롭 계정·수익 사례의 홍보가 포함된다. 전체 원장, 최대낙폭, 수수료·평가비용·지급 조건을 확인해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "raghee-horner",
    "id": "27755849800755212",
    "date": "2026.09.16",
    "duration": "01:01",
    "originalTitle": "13 reactions | Market 101 For Traders 📊 Follow for more tips to make consistent profits with simple systems that you can use everyday! 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #marketstructure #optionstrading #tradereducation #technicalanalysis #priceaction | Raghee Horner",
    "description": "Market 101 For Traders 📊\n\nFollow for more tips to make consistent profits with simple systems that you can use everyday!\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#marketstructure #optionstrading #tradereducation #technicalanalysis #priceaction",
    "transcriptWordCount": 182,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "캔들·구조 불일치에서 기다리고 일치에서 행동하기",
    "core": "캔들과 다중 구조가 녹색이면 상승 지속을, 약세 캔들과 중립 구조가 만나면 방향 불일치로 보고 매매 또는 관망을 구분한다.",
    "rules": [
      "캔들 방향·구조·지지의 일치 여부로 편향을 정한다.",
      "불일치가 유지되면 거래하지 않고 명확한 방향이 확인될 때만 후보로 둔다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "시장 구조",
      "가격 행동",
      "방향성"
    ],
    "cta": "팔로우와 일상용 단순 시스템 교육을 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "raghee-horner",
    "id": "1878080780265892",
    "date": "2026.09.15",
    "duration": "01:19",
    "originalTitle": "2.7K views · 40 reactions | Analyzing Any Stock With The Order Block Strategy 📈 I help traders go from emotional buying to making profitable trades consistently using simple strategies! Hit follow and I’ll show you how! 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #optionstrading #orderblock #stockanalysis #technicalanalysis #tradingstrategy | Raghee Horner",
    "description": "Analyzing Any Stock With The Order Block Strategy 📈\n\nI help traders go from emotional buying to making profitable trades consistently using simple strategies! Hit follow and I’ll show you how!\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#optionstrading #orderblock #stockanalysis #technicalanalysis #tradingstrategy",
    "transcriptWordCount": 234,
    "transcriptSource": "Facebook 자동 자막",
    "title": "오더블록과 공정가치갭의 지속 추세 셋업",
    "core": "상위 시간봉 방향을 정한 뒤 강한 일방 움직임, 마지막 반대 캔들, 비중첩 공정가치갭을 찾고 재진입과 거부 캔들을 기다린다.",
    "rules": [
      "명확한 방향이 없으면 종목을 건너뛴다.",
      "갭·오더블록 재시험과 거부 캔들 뒤 추세가 유지될 때만 진입하고 손절·목표를 정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "오더블록",
      "공정가치갭",
      "추세 지속"
    ],
    "cta": "팔로우로 단순하고 위험 관리된 전략 교육을 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "raghee-horner",
    "id": "2567575730388302",
    "date": "2026.09.15",
    "duration": "00:54",
    "originalTitle": "3.1K views · 39 reactions | Liquidation Heatmaps For Beginners 📊 Do you want consistent profits and growing accounts? Follow for more trading education! 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #optionstrading #liquidationheatmap #tradingforbeginners #financialeducation | Raghee Horner",
    "description": "Liquidation Heatmaps For Beginners 📊\n\nDo you want consistent profits and growing accounts? Follow for more trading education!\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#optionstrading #liquidationheatmap #tradingforbeginners #financialeducation",
    "transcriptWordCount": 154,
    "transcriptSource": "Whisper large-v3-turbo",
    "title": "청산 히트맵을 유동성 맥락으로 쓰기",
    "core": "밝은 영역을 스톱·청산 군집, 어두운 영역을 낮은 유동성으로 보고 주요 영역을 지지·저항·추세와 겹쳐 진입·청산 후보로 삼는다.",
    "rules": [
      "히트맵 하나의 색상 의미와 기준을 먼저 학습한다.",
      "군집이 이동하거나 사라지는 스푸핑을 경계하고 얇은 구간 돌파를 피하며 손절을 조정한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "청산 히트맵",
      "유동성",
      "스푸핑"
    ],
    "cta": "팔로우를 통해 교육 콘텐츠를 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Whisper large-v3-turbo·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  },
  {
    "slug": "raghee-horner",
    "id": "2283789312421794",
    "date": "2026.09.14",
    "duration": "00:55",
    "originalTitle": "4.3K views · 65 reactions | Anchored VWAP is so simple, I can explain it to you while making my morning coffee. 📈 Are you a trader who wants consistent profitable account growth? Follow for more trading education! 👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions. #optionstrading #tradingforbeginners #vwaptradingstrategy #technicalanalysis #daytrader | Raghee Horner",
    "description": "Anchored VWAP is so simple, I can explain it to you while making my morning coffee. 📈\n\nAre you a trader who wants consistent profitable account growth? Follow for more trading education!\n\n👉 Disclaimer: This content is for educational purposes only and is not financial, investment, or trading advice. Past performance does not guarantee future results, and all trading involves risk. Please do your own research or consult a licensed financial professional before making trading decisions.\n\n#optionstrading #tradingforbeginners #vwaptradingstrategy #technicalanalysis #daytrader",
    "transcriptWordCount": 148,
    "transcriptSource": "Facebook 자동 자막",
    "title": "앵커드 VWAP을 방향 필터로 쓰기",
    "core": "실적·주요 뉴스·FOMC·항복 저점 같은 사건에 VWAP을 고정하고 거래량과 가격의 심리를 읽되, 단독 진입 신호가 아닌 필터로 사용한다.",
    "rules": [
      "의미 있는 사건과 앵커를 명시하고 거래량을 확인한다.",
      "가격이 VWAP 위·아래에서 누가 유리한지 본 뒤 다른 조건과 결합해 진입한다."
    ],
    "kind": "setup",
    "verdict": "검증 필요",
    "tags": [
      "앵커드 VWAP",
      "거래량",
      "시장 심리"
    ],
    "cta": "팔로우를 통해 단순한 위험 관리 교육을 유도한다.",
    "caution": "영상의 규칙은 교육용 주장이다. 실거래 전 독립 표본으로 검증하고 손절·청산·포지션 크기·거래비용을 수치화해야 한다.",
    "fidelity": "원본 영상·Facebook 자동 자막·대표 프레임·콘택트시트 확인",
    "transcriptVerified": true,
    "visualEvidence": "대표 프레임과 콘택트시트의 차트·화면 문구·인물 장면을 전사와 대조했다."
  }
];
const grouped = {};
for (const item of rows) (grouped[item.slug] ??= []).push(item);
export const reelsUpdate20260917 = new Map(Object.entries(grouped).map(([slug, items]) => [slug, itemsToCards(items)]));
