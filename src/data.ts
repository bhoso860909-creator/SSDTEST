/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavLink, BreadItem, Milestone, HistoryCard } from "./types";

// Dynamic generated images paths
const HERO_IMAGE = "/src/assets/images/hero_soboro_bread_1779344090978.png";
const VINTAGE_IMAGE = "/src/assets/images/vintage_bakery_1779344119879.png";
const BUCHU_IMAGE = "/src/assets/images/buchu_bread_1779344153623.png";
const MAP_IMAGE = "/src/assets/images/retro_map_1779344178267.png";

export const NAV_LINKS: NavLink[] = [
  { label: "Our Story", href: "#our-story" },
  { label: "Best Bread", href: "#best-bread" },
  { label: "Visit Us", href: "#visit-us" },
];

export const BREAD_ITEMS: BreadItem[] = [
  {
    id: "soboro",
    name: "튀김소보로",
    englishName: "Fried Soboro Bread",
    price: 1700,
    badge: "BEST NO.1",
    isBest: true,
    description: "1980년 탄생한 성심당의 상징, 고소한 소보로와 달콤한 팥앙금의 조화, 그리고 튀김의 바삭함이 어우러진 '마성의 빵'입니다.",
    image: HERO_IMAGE,
    tags: ["겉바속촉", "특허등록", "대전명물"],
    history: "성심당의 임영진 대표와 제빵사들이 수개월간의 연구 개발 끝에 선보인 시그니처 메뉴입니다. 소보로빵에 달콤한 팥앙금을 가득 채운 뒤 뜨거운 기름에 고온으로 바삭하게 튀겨내어, 기존 소보로의 퍽퍽함을 날려버리고 폭발적인 바삭함을 제공하며 특허 등록(제 011319호)을 마친 고유의 헤리티지 빵입니다.",
    pairing: "시원하게 칠링된 흰 우유와 만났을 때 크럼블의 기름진 고소함과 팥앙금의 아련한 단맛이 완벽한 시너지를 누립니다.",
    ingredients: ["강력밀가루(국산/수입산 혼합)", "특급 수제 팥앙금(팥: 100% 국산)", "성심당 전용 소보로 토핑", "식물성 대두박유(튀김용)", "정제 천일염"],
    launchYear: 1980
  },
  {
    id: "buchu",
    name: "판타롱 부추빵",
    englishName: "Pantaron Chive Bun",
    price: 2000,
    badge: "CLASSIC",
    isBest: false,
    description: "부드러운 만두 같은 식감에 신선한 부추향이 가득. 어르신들의 추억과 젊은이들의 입맛을 모두 사로잡은 1986년의 걸작입니다.",
    image: BUCHU_IMAGE,
    tags: ["담백함", "부추가득", "한끼식사"],
    history: "1986년 봄철 입맛을 돋우기 위해 옛 여학생들의 판타롱 바지와 미니스커트 휘날리며 음악다방에서 추억을 만들던 통기타 시절의 아날로그 감성을 투영하여 만든 영양 가득 빵입니다. 갓 수확한 신선한 부추를 듬뿍 다져 넣고 고소한 가니쉬 계란과 계란 마요가 부드럽게 감돌아, 영양과 든든한 식사 한 끼를 거뜬히 대신해줍니다.",
    pairing: "구수한 따뜻한 현미차나 깊은 에스프레소 아메리카노와 즐기면 빵 내부의 신선한 채소 향과 놀랍게 긴 여운을 남깁니다.",
    ingredients: ["밀가루(밀: 100% 수입)", "산지 직송 명품 전라도 부추", "수제 완숙 달걀 퓨레", "고급 국산 슬라이스 덴마크 햄", "흑후추 가루", "천연 버터"],
    launchYear: 1986
  },
  {
    id: "bomunsan",
    name: "보문산 메아리",
    englishName: "Bomunsan Echo Mont Blanc",
    price: 6000,
    badge: "GOLD CLASS",
    isBest: false,
    description: "대전 보문산의 아름다운 숲길 메아리를 형상화한, 유기농 결을 한 올 한 올 결대로 부드럽게 찢어 먹는 달콤촉촉 몽블랑 페이스트리입니다.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
    tags: ["결이살아있는", "달콤촉촉", "보문산"],
    history: "대전 시민들의 마음의 안식처인 '보문산'을 테마로 제작되었습니다. 성심당 명장이 겹겹이 고품격 프랑스산 레스큐어 골든 버터를 풍부하게 믹싱하여 접고 접어 오븐에서 바삭하게 구워내었으며, 구워진 즉시 비법 럼 시럽과 달달한 골든 허니 시럽을 코팅하여 말 그대로 보문산에 퍼지는 맑은 메아리처럼 가슴속 달콤함을 선사합니다.",
    pairing: "마리아쥬 프레르 홍차, 아삼 브랙퍼스트 홍차, 그리고 살짝 데운 카페라떼와의 궁합이 환상적입니다.",
    ingredients: ["유기농 강력분", "AOP 프랑스 발효 버터", "유기농 메이플 시럽", "골든 골드 럼(시럽용)", "바닐라 익스트랙"],
    launchYear: 2012
  },
  {
    id: "myeongran",
    name: "명란바게트",
    englishName: "Pollack Roe Baguette",
    price: 3800,
    badge: "STEADY SELLER",
    isBest: false,
    description: "바삭한 바게트 속에 짭조름한 최고급 저염 명란젓을 듬뿍 채우고, 고소한 전통 김과 참기름 향이 가득 맴도는 강력 추천 중독적인 맛입니다.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=600&auto=format&fit=crop",
    tags: ["단짠고소", "바삭바게트", "맥주완벽안주"],
    history: "빵집의 편견을 뒤엎은 파격적이고 혁신적인 퓨전 베이커리의 대명사입니다. 겉은 와일드하게 거칠고 바삭하고 속은 촉촉한 바게트를 컷팅하여 명품 저염 명란 믹스를 골고루 도포한 뒤 참기름과 함께 바싹 달구듯이 재차 구워내어, 비린내를 일절 잡고 참기름의 원초적인 고소함과 바게트 크러스트의 맛으로 매스컴과 입소문을 석권했습니다.",
    pairing: "아사히/테라 등 얼음처럼 차가운 필스너, 라거 캔맥주와 함께 다가올 여름 저녁 마시면 최고의 로컬 주전부리가 됩니다.",
    ingredients: ["프랑스 전통 밀가루(T55 브랜드)", "국산 명장 저염 백명란젓", "의성 전통 참기름", "바다향 구운 참김", "화이트 와인 에센스"],
    launchYear: 2015
  }
];

export const STORIES: Milestone[] = [
  {
    year: "1956",
    title: "성심당의 첫 발걸음",
    description: "피난길 끝자락, 대전역 앞에서 무일푼이었던 창업주 임길순·한순덕 부부가 '죽을 때까지 이웃과 빵을 나누겠다'는 맹세와 함께 미군에게서 배포 받은 밀가루 단 2봉지를 유일한 밑천으로 작은 찐빵 오븐을 구웠습니다."
  },
  {
    year: "1980",
    title: "독창적인 명물, 튀김소보로 발명",
    description: "성심당의 독자적인 제품 기술을 총집합하여 단팥빵, 소보로, 도넛이라는 국민 선호 요소를 하나로 병합한 '튀김소보로'를 완성, 전국 식음 매니아들의 성전으로 등극하였습니다."
  },
  {
    year: "1986",
    title: "향수와 영양을 구운 '부추빵'의 탄생",
    description: "판타롱 복고 바지 시기, 만두 피처럼 담백하며 향긋한 천연 부추 감각을 빵틀 속에 가두어 추억과 든든함을 한 번에 보전한 두 번째 불후의 명작을 탄생시켰습니다."
  },
  {
    year: "1992",
    title: "나눔을 위한 원칙과 무지개 회의",
    description: "성심당은 단지 기업의 비즈니스적 팽창에 함몰되지 않고 '당일 판매되지 못한 모든 빵은 이웃의 어려운 시설에 고스란히 무료 전달한다'는 기업의 기틀을 완성하고 실천하고 있습니다."
  },
  {
    year: "현재",
    title: "로컬의 상징, 오직 대전에서만",
    description: "글로벌 거대 외식 자본의 전국적인 프랜차이즈 권유를 정중히 모두 고사하고, 성심당은 자신들의 요람인 '대전 지역'만을 굳건히 고수하며, 빵 한 조각을 매개로 지역 문화와 자부심을 공유하는 대전의 수호기업입니다."
  }
];

export const HISTORY_CARDS: HistoryCard[] = [
  {
    id: "intro-card",
    title: "성심당의 시작, 그 따뜻한 기록",
    subtitle: "EST. 1956",
    description: "전쟁의 상흔이 가시지 않은 1956년, 대전역 앞 작은 찐빵집으로 시작했습니다. 함경도에서 피난 내려온 창업주 임길순·한순덕 부부는 미군에게서 받은 밀가루 두 봉지로 찐빵을 굽기 시작했습니다. '우리 가족이 먹고 남은 것은 이웃과 나누자'는 창업주의 고결한 마음이 성심당의 뿌리가 되었습니다.",
    iconType: "history"
  },
  {
    id: "quote-card",
    title: "희망",
    quote: "밀가루 두 봉지가\n희망이 되었습니다",
    description: "창업 이래 60여 년간 하루도 변하지 않고 어려운 이웃을 위해 빵을 전해온 따뜻한 고집입니다.",
    iconType: "quote"
  },
  {
    id: "pride-card",
    title: "대전의 자부심",
    description: "대전 시민들의 따사로운 신뢰와 애착 아래 동고동락하며 성장한 성심당은 이제 단순한 제과 브랜드를 뛰어넘어, 대전 지역 전체를 가치 있게 견인하는 대표적인 하나의 문화 사회 경제적 아이콘이자 자긍심 그 자체입니다.",
    iconType: "pride"
  },
  {
    id: "sharing-card",
    title: "나눔의 미학",
    description: "성심당만의 고유한 절대 생명 수칙: 당일에 정성 들여 성심껏 생산해 낸 모든 보석 같은 빵 제품들은 무조건 당일에 모두 완판 소진시키는 것을 원칙으로 합니다. 영업 종료 후 정갈하게 남은 프리미엄 빵들은 우리 대전 사회 속 도움이 촉박한 고아원, 보육원 및 취약계층 이웃들에게 여과 없이 투명하게 무료 전달되고 있습니다.",
    iconType: "sharing"
  },
  {
    id: "photo-card",
    title: "추억이 보존되는 공간",
    description: "수많은 세월 대종로 본점 문턱을 오가던 어머니 세대부터 그 손자 세대까지, 변함없는 향기로 추억을 선사하는 아카이브 스토어.",
    iconType: "photo",
    image: VINTAGE_IMAGE
  }
];

export { HERO_IMAGE, VINTAGE_IMAGE, BUCHU_IMAGE, MAP_IMAGE };
