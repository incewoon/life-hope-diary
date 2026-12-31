/**
 * LH 업무수첩 고정 콘텐츠 (관리자 갱신 지점)
 * ------------------------------------------------------------------
 * 경영전략 체계도 / 8대 경영목표 / 부패방지 방침 / 지역본부 정보 등
 * 앱 내에서 편집하지 않는 모든 고정 텍스트는 이 파일에만 존재합니다.
 * 매년 내용이 바뀌면 이 파일만 수정한 뒤 앱을 재배포하세요.
 */

export const BRAND = {
  slogan: "Life with Hope",
  orgKo: "한국토지주택공사",
  orgEn: "KOREA LAND & HOUSING CORPORATION",
  bookTitle: "work plan",
  mainTel: "1600-1004",
} as const;

export interface StrategyValue {
  ko: string;
  en: string;
}

export interface StrategyGoal {
  title: string;
  tasks: string[];
}

export const STRATEGY = {
  mission:
    "국민주거안정의 실현과 국토의 효율적 이용으로 삶의 질 향상과 국민경제 발전 선도",
  vision: "살고 싶은 집과 도시로 국민의 희망을 가꾸는 기업",
  slogan: "민생 안정의 최전방에서 공급은 더 빠르게 물량은 더 많이",
  values: [
    { ko: "국민중심", en: "Together" },
    { ko: "미래혁신", en: "Revolution" },
    { ko: "소통화합", en: "Unification" },
    { ko: "안전품질", en: "Safety & Quality" },
    { ko: "청렴공정", en: "Transparency" },
  ] as StrategyValue[],
  goals: [
    {
      title: "국민 주거기본권 강화",
      tasks: [
        "국민주거 안정을 위한 주택착공 확대",
        "누구나 살고 싶은 보편형 공공주택 공급",
        "두텁고 촘촘한 주거안전망 구축",
      ],
    },
    {
      title: "국토 균형성장 선도",
      tasks: [
        "균형발전 성장거점 조성으로 국가경쟁력 강화",
        "유휴지 활용 및 정비사업을 통한 도시 재구조화",
        "교통과 생활이 편리한 자족도시 구현",
      ],
    },
    {
      title: "AI 기반 혁신성장 견인",
      tasks: [
        "AI 기반 대국민 서비스 혁신",
        "AI 기반 설계 시공 및 관리 기술 혁신",
        "AI 기반 근로자 등 사회적 약자 권리보호",
      ],
    },
    {
      title: "지속가능경영체계 확립",
      tasks: [
        "구조개혁 및 사업관리 강화를 통한 경영개선",
        "조직문화 개선과 임직원 역량 강화로 생산성 제고",
        "공정하고 투명한 열린 경영으로 고객만족 강화",
      ],
    },
  ] as StrategyGoal[],
} as const;

export interface ManagementGoal {
  label: string;
  value: string;
  details: string[];
}

export const MANAGEMENT_INTRO =
  "LH는 정책목표와 일치된 중기 경영목표를 수립하고, 이를 단계별로 추진하고 있습니다. 국민의 주거안정과 국토 및 도시공간의 효율화, 미래 기술·환경 변화에 선제적으로 대응함과 동시에 지속가능경영을 추구하고 있습니다.";

export const MANAGEMENT_GOALS: ManagementGoal[] = [
  {
    label: "고품질 주택 신속 공급",
    value: "120만호",
    details: ["공공주택 착공 호수(누적 120만호)", "중형평형 임대주택 공급 비율 확대"],
  },
  {
    label: "균형발전 성장거점 조성",
    value: "28곳",
    details: [
      "세종 국가상징구역 조성",
      "반도체 클러스터 등 국가 산업단지 착공",
      "공공기관 2차 이전 혁신도시 개발 참여",
    ],
  },
  {
    label: "고유사업 AI 적용",
    value: "전 분야",
    details: ["대국민 주거서비스 전 분야 AI 전환", "설계·시공·유지관리 전 단계 AI 전환"],
  },
  {
    label: "청렴하고 공정한 경영체계 인증",
    value: "청렴 인증",
    details: ["종합청렴도 평가 1등급", "동반성장평가 1등급", "ESG 수준진단 최고 등급"],
  },
  {
    label: "공공주택 국민 만족도",
    value: "90% 이상",
    details: [
      "공공임대 입주민 주거 만족도 90점 이상",
      "공적주택 품질 평가(POE) '만족' 이상 90% 달성",
    ],
  },
  {
    label: "국민이 선호하는 도심 공급",
    value: "150곳",
    details: ["도심정비 120곳 착공", "노후시설·유휴지 30곳"],
  },
  {
    label: "AI 활용 재해율 감축 등 약자 보호",
    value: "50%",
    details: ["AI 기반 재해율 50% 감축", "건설현장 역평가 95점 이상", "근로자 임금 체불 ZERO"],
  },
  {
    label: "경영 효율성 개선",
    value: "재무구조 개선",
    details: ["(정책부채 제외)"],
  },
];

export const COMPLIANCE_INTRO =
  "국민주거안정의 실현과 국토의 효율적 이용으로 삶의 질 향상과 국민경제 발전을 선도하는 미션과 살고 싶은 집과 도시로 국민의 희망을 가꾸는 기업이라는 비전을 달성하기 위해 높은 청렴·윤리 의식을 가지고 청렴윤리경영을 실행하는 한국토지주택공사, LH는 아래와 같이 부패방지 및 규범준수 방침을 정하고 이를 실천합니다.";

export const COMPLIANCE_ITEMS: string[] = [
  "LH는 임직원의 부패행위에 대하여 무관용의 원칙을 적용하며, 금품·향응·편의 등 부정청탁, 뇌물수수, 공금횡령, 이해충돌 등을 포함한 모든 부패행위를 금지한다.",
  "LH와 임직원은 국내외의 부패방지 관련 법령을 포함하여 적용 가능한 모든 규범준수 의무사항과 내부 규정 등을 준수하고, 이에 위반되거나 위반되는 것으로 의심받는 행위에 관여하지 않는다.",
  "LH의 임직원은 부패를 포함한 규범 위반이나 윤리 위반행위를 인지할 경우 즉시 청렴윤리경영 책임자에게 알릴 의무가 있다.",
  "LH는 신고 접수되거나 파악된 모든 위반행위를 관련 법령이나 내부 규정을 준수하여 처리하고 제보자에게 어떠한 불이익이 없도록 철저히 보호한다.",
  "LH는 청렴윤리경영의 목표를 달성하기 위해서 부패방지 및 규범준수 경영시스템을 포함한 청렴윤리경영 체계를 구축·운영하고 지속적으로 개선한다.",
  "LH는 청렴윤리경영 책임자에게 청렴윤리경영에 필요한 권한을 부여하고 독립성을 보장한다.",
  "LH는 임직원이 본 방침을 위반하는 경우, 관련 법령과 내부 규정에 따라 적절한 조치를 한다.",
];

export interface LinkItem {
  group: string;
  items: { name: string; note: string }[];
}

/** 오프라인 앱이므로 실제 링크는 연결하지 않고 안내만 표시합니다. */
export const LINK_GROUPS: LinkItem[] = [
  {
    group: "한국토지주택공사의 다양한 소식",
    items: [
      { name: "LH 공식 홈페이지", note: "www.lh.or.kr" },
      { name: "LH 블로그", note: "blog.naver.com/bloglh" },
      { name: "LH 유튜브", note: "youtube.com/@LHkorea" },
      { name: "LH 인스타그램", note: "@lh_love_house" },
    ],
  },
  {
    group: "토지·주택 분양 및 주거복지 정보",
    items: [
      { name: "LH청약플러스", note: "apply.lh.or.kr" },
      { name: "LH 온통청약", note: "모바일 앱" },
      { name: "마이홈 포털", note: "www.myhome.go.kr" },
      { name: "토지청약시스템", note: "분양·임대 공고" },
    ],
  },
  {
    group: "업무 수행에 필요한 정보",
    items: [
      { name: "국가법령정보센터", note: "law.go.kr" },
      { name: "나라장터", note: "g2b.go.kr" },
      { name: "온나라 문서", note: "행정업무 시스템" },
      { name: "LH 인트라넷", note: "사내망 전용" },
    ],
  },
];

export interface RegionalOffice {
  name: string;
  address: string;
}

export const REGIONAL_OFFICES: RegionalOffice[] = [
  { name: "서울지역본부", address: "서울시 강남구 선릉로 121길 12" },
  { name: "인천지역본부", address: "인천시 남동구 논현로 46번길 23" },
  { name: "경기남부지역본부", address: "경기도 성남시 분당구 성남대로54번길 3" },
  { name: "경기북부지역본부", address: "경기도 고양시 일산동구 중앙로 1206" },
  { name: "강원지역본부", address: "강원도 춘천시 중앙로 74" },
  { name: "세종지역본부", address: "세종시 가름로 238-3" },
  { name: "대전충남지역본부", address: "대전시 서구 청사로 189" },
  { name: "충북지역본부", address: "충청북도 청주시 흥덕구 풍산로 50" },
  { name: "전북지역본부", address: "전라북도 전주시 완산구 홍산로 158" },
  { name: "광주전남지역본부", address: "광주시 서구 상무중앙로 84" },
  { name: "대구경북지역본부", address: "대구시 동구 첨단로 53" },
  { name: "부산울산지역본부", address: "부산시 부산진구 신천대로 156" },
  { name: "경남지역본부", address: "경상남도 창원시 의창구 원이대로 450" },
  { name: "제주지역본부", address: "제주시 연북로 33" },
];
