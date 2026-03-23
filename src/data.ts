export interface KeywordData {
  word: string;
  score: number;
}

export interface ProductAnalysis {
  id: string;
  name: string;
  keywords: KeywordData[];
  insights: string;
  categories: { name: string; value: number }[];
  radarData: { subject: string; A: number; fullMark: number }[];
}

export const PRODUCT_DATA: ProductAnalysis[] = [
  {
    id: "omega3",
    name: "오메가3",
    keywords: [
      { word: "좋아요", score: 101.971 },
      { word: "항상", score: 46.5745 },
      { word: "꾸준히", score: 46.1958 },
      { word: "먹고", score: 45.6338 },
      { word: "배송", score: 43.9542 },
      { word: "배송도", score: 41.3421 },
      { word: "빠르고", score: 40.2559 },
      { word: "감사합니다", score: 39.555 },
      { word: "오메가3", score: 36.7179 },
      { word: "저렴하게", score: 31.5303 },
      { word: "먹는", score: 30.2092 },
      { word: "있어요", score: 29.8248 },
      { word: "만족합니다", score: 29.7115 },
      { word: "너무", score: 25.9701 },
      { word: "배송이", score: 25.2616 },
      { word: "좋습니다", score: 23.2972 },
      { word: "있습니다", score: 22.7206 },
      { word: "받았습니다", score: 22.2605 },
      { word: "구매했어요", score: 22.2124 },
      { word: "생각보다", score: 22.0581 },
      { word: "제품", score: 21.5818 },
      { word: "아주", score: 20.8528 },
      { word: "좋네요", score: 20.0029 },
      { word: "계속", score: 19.9825 },
      { word: "같아요", score: 19.2923 },
      { word: "유통기한도", score: 18.7026 },
      { word: "빠르게", score: 18.0403 },
      { word: "좋은", score: 16.9695 }
    ],
    categories: [
      { name: "효능/섭취", value: 45 },
      { name: "배송/서비스", value: 30 },
      { name: "가격/가성비", value: 15 },
      { name: "기타/만족도", value: 10 }
    ],
    radarData: [
      { subject: "재구매의사", A: 95, fullMark: 100 },
      { subject: "배송속도", A: 88, fullMark: 100 },
      { subject: "가격만족", A: 75, fullMark: 100 },
      { subject: "제품품질", A: 92, fullMark: 100 },
      { subject: "신뢰도", A: 90, fullMark: 100 }
    ],
    insights: "오메가3 제품의 TF-IDF 분석 결과, 소비자들은 '꾸준히', '항상', '먹고'와 같은 키워드를 통해 장기적인 섭취 습관을 중요하게 여기고 있음을 알 수 있습니다. 특히 '좋아요'와 '만족합니다'라는 긍정적인 감성 키워드가 상위권을 차지하고 있어 전반적인 제품 신뢰도가 높습니다. 비즈니스 측면에서 주목할 점은 '배송', '빠르고', '빠르게'와 같은 물류 관련 키워드의 점수가 매우 높다는 것입니다. 이는 건강기능식품 시장에서도 빠른 배송 서비스가 구매 결정의 핵심 요소로 작용하고 있음을 시사합니다. 또한 '저렴하게', '유통기한도' 키워드는 소비자들이 가격 경쟁력뿐만 아니라 제품의 신선도(유통기한)를 꼼꼼히 체크하고 있음을 보여줍니다. 향후 마케팅 전략 수립 시, '정기 구독 서비스'를 통한 꾸준한 섭취 유도와 '신선 배송 보장' 메시지를 강조하는 것이 매출 증대에 효과적일 것으로 판단됩니다."
  },
  {
    id: "wipes",
    name: "물티슈",
    keywords: [
      { word: "좋아요", score: 91.446 },
      { word: "너무", score: 52.4891 },
      { word: "물티슈", score: 50.5427 },
      { word: "항상", score: 42.4593 },
      { word: "두께도", score: 41.1317 },
      { word: "가성비", score: 35.6704 },
      { word: "가격도", score: 34.1213 },
      { word: "가격대비", score: 33.0751 },
      { word: "미엘", score: 33.0395 },
      { word: "좋고", score: 31.4858 },
      { word: "있어요", score: 30.1359 },
      { word: "쓰고", score: 28.6545 },
      { word: "만족합니다", score: 28.5591 },
      { word: "감사합니다", score: 28.2108 },
      { word: "많이", score: 26.9503 },
      { word: "배송도", score: 26.8315 },
      { word: "좋네요", score: 25.4801 },
      { word: "적당하고", score: 25.3891 },
      { word: "좋습니다", score: 24.9773 },
      { word: "계속", score: 24.4562 },
      { word: "물티슈는", score: 23.8759 },
      { word: "같아요", score: 22.2552 },
      { word: "빠르고", score: 21.8732 },
      { word: "두껍고", score: 21.7607 },
      { word: "사용하기", score: 21.4266 },
      { word: "물티슈가", score: 20.6088 },
      { word: "좋은", score: 20.3012 },
      { word: "사용하고", score: 20.2697 }
    ],
    categories: [
      { name: "가격/가성비", value: 40 },
      { name: "제품품질(두께)", value: 35 },
      { name: "사용편의성", value: 15 },
      { name: "배송/기타", value: 10 }
    ],
    radarData: [
      { subject: "가성비", A: 98, fullMark: 100 },
      { subject: "두께감", A: 85, fullMark: 100 },
      { subject: "수분감", A: 80, fullMark: 100 },
      { subject: "가격경쟁력", A: 95, fullMark: 100 },
      { subject: "브랜드인지", A: 70, fullMark: 100 }
    ],
    insights: "물티슈 제품군에서는 '가성비', '가격도', '가격대비'와 같은 가격 관련 키워드가 압도적인 비중을 차지하고 있습니다. 이는 물티슈가 소모성 생필품으로서 소비자들이 가격 민감도가 매우 높은 품목임을 입증합니다. 흥미로운 점은 '두께도', '두껍고', '적당하고'와 같은 품질 키워드가 상위에 랭크되어 있다는 것입니다. 소비자들은 단순히 싼 제품을 찾는 것이 아니라, 일정 수준 이상의 '두께감'을 갖춘 가성비 제품을 선호하는 경향이 뚜렷합니다. '미엘'이라는 특정 브랜드 키워드가 노출되는 것으로 보아 특정 브랜드에 대한 충성도나 인지도가 형성되고 있음을 알 수 있습니다. 비즈니스 인사이트 측면에서, 저가 경쟁보다는 '도톰한 두께'를 강조한 프리미엄 가성비 라인업 구축이 유효할 것입니다. 또한 대용량 묶음 판매 시 '장당 가격'을 강조하는 마케팅 소구점이 소비자들에게 강력하게 어필할 수 있을 것으로 분석됩니다."
  },
  {
    id: "sunscreen",
    name: "달바선크림",
    keywords: [
      { word: "좋아요", score: 143.788 },
      { word: "너무", score: 53.7854 },
      { word: "좋고", score: 51.6657 },
      { word: "발림성도", score: 44.4954 },
      { word: "촉촉하고", score: 40.7362 },
      { word: "달바", score: 35.0051 },
      { word: "발림성", score: 34.7764 },
      { word: "톤업", score: 33.3734 },
      { word: "좋네요", score: 32.49 },
      { word: "톤업도", score: 29.3128 },
      { word: "발림성이", score: 28.1599 },
      { word: "부드럽게", score: 27.725 },
      { word: "좋아서", score: 27.6249 },
      { word: "만족합니다", score: 26.1409 },
      { word: "저렴하게", score: 25.2268 },
      { word: "자연스럽게", score: 25.031 },
      { word: "톤업이", score: 24.4214 },
      { word: "발리고", score: 23.1014 },
      { word: "바르고", score: 23.071 },
      { word: "같아요", score: 22.9705 },
      { word: "되고", score: 22.4007 },
      { word: "감사합니다", score: 21.8372 },
      { word: "선크림", score: 21.6819 },
      { word: "없고", score: 21.2105 },
      { word: "톤업되고", score: 20.2893 },
      { word: "구매했어요", score: 20.1621 },
      { word: "있어요", score: 19.9067 },
      { word: "피부가", score: 19.3353 }
    ],
    categories: [
      { name: "발림성/제형", value: 35 },
      { name: "톤업효과", value: 30 },
      { name: "보습/촉촉", value: 20 },
      { name: "브랜드/가격", value: 15 }
    ],
    radarData: [
      { subject: "발림성", A: 96, fullMark: 100 },
      { subject: "톤업효과", A: 92, fullMark: 100 },
      { subject: "보습력", A: 88, fullMark: 100 },
      { subject: "자연스러움", A: 94, fullMark: 100 },
      { subject: "가성비", A: 78, fullMark: 100 }
    ],
    insights: "달바 선크림의 키워드 분석 결과는 화장품 카테고리의 전형적인 고관여 특성을 잘 보여줍니다. '발림성', '촉촉하고', '부드럽게', '발리고'와 같은 제형 및 사용감 관련 키워드가 매우 높은 비중을 차지하고 있습니다. 특히 '톤업', '자연스럽게', '톤업되고' 키워드는 이 제품이 단순 자외선 차단을 넘어 메이크업 베이스 대용으로서의 가치를 인정받고 있음을 시사합니다. 소비자들은 '백탁 현상'이 아닌 '자연스러운 톤업'을 선호하며, 이를 위해 달바 제품을 선택하고 있습니다. 비즈니스 전략 측면에서, '수분 에센스 같은 선크림' 또는 '파데프리(Foundation-free) 메이크업 필수템'이라는 포지셔닝을 더욱 강화할 필요가 있습니다. 또한 '저렴하게' 키워드가 상위에 있는 것으로 보아, 올리브영 세일이나 기획 세트 구성 시 구매 전환율이 급격히 상승하는 패턴을 보일 것으로 예상되므로, 시즌별 프로모션 전략이 매우 중요합니다."
  },
  {
    id: "airpods",
    name: "에어팟프로2세대",
    keywords: [
      { word: "좋아요", score: 93.7408 },
      { word: "너무", score: 78.1169 },
      { word: "에어팟", score: 57.9357 },
      { word: "만족합니다", score: 48.4936 },
      { word: "감사합니다", score: 45.3408 },
      { word: "좋네요", score: 40.724 },
      { word: "배송", score: 38.1889 },
      { word: "배송도", score: 35.1812 },
      { word: "저렴하게", score: 32.9295 },
      { word: "프로", score: 32.6918 },
      { word: "좋습니다", score: 32.4343 },
      { word: "빠르고", score: 30.8056 },
      { word: "역시", score: 29.3 },
      { word: "노이즈캔슬링", score: 29.2806 },
      { word: "정말", score: 27.8338 },
      { word: "좋고", score: 27.6448 },
      { word: "아주", score: 26.7876 },
      { word: "노이즈", score: 25.7178 },
      { word: "노캔", score: 24.6265 },
      { word: "진짜", score: 21.0611 },
      { word: "음질", score: 20.9711 },
      { word: "빠른", score: 19.8573 },
      { word: "음질도", score: 19.7532 },
      { word: "좋은", score: 19.6741 },
      { word: "최고예요", score: 19.5719 },
      { word: "바로", score: 18.4115 },
      { word: "캔슬링", score: 18.2264 },
      { word: "잘쓸게요", score: 17.9065 }
    ],
    categories: [
      { name: "기능(노캔/음질)", value: 40 },
      { name: "배송/서비스", value: 25 },
      { name: "가격/할인", value: 20 },
      { name: "브랜드경험", value: 15 }
    ],
    radarData: [
      { subject: "노이즈캔슬링", A: 99, fullMark: 100 },
      { subject: "음질", A: 90, fullMark: 100 },
      { subject: "연동성", A: 95, fullMark: 100 },
      { subject: "착용감", A: 85, fullMark: 100 },
      { subject: "가격", A: 60, fullMark: 100 }
    ],
    insights: "에어팟 프로 2세대의 키워드 분석에서 가장 눈에 띄는 것은 '노이즈캔슬링', '노캔', '캔슬링'과 같은 핵심 기능 키워드입니다. 이는 소비자들이 이 제품을 구매하는 가장 결정적인 이유가 압도적인 노이즈 캔슬링 성능에 있음을 보여줍니다. 또한 '역시'라는 키워드는 애플 브랜드에 대한 기대치와 이를 충족시켰을 때의 만족감을 동시에 나타냅니다. 고가의 가전 제품임에도 불구하고 '저렴하게', '배송' 키워드가 상위에 포진한 것은 소비자들이 정가 구매보다는 오픈마켓의 할인 혜택과 빠른 배송(로켓배송 등)을 적극적으로 활용하고 있음을 의미합니다. 비즈니스 관점에서, 에어팟 프로는 단순한 이어폰을 넘어 '집중력 도구'로서의 가치를 지닙니다. 따라서 마케팅 시 '소음 차단을 통한 업무/학습 효율 증대'를 테마로 한 콘텐츠가 효과적일 것입니다. 또한 가품 우려가 있는 품목인 만큼 '공식 인증 판매처'와 '빠른 정품 배송'을 강조하는 신뢰 마케팅이 필수적입니다."
  }
];
