/* 캐릭터 추가 방법: 아래 배열에 항목을 복사해 추가하세요.
   image에는 직접 사용할 수 있는 이미지 주소(https://...)를 넣으면 카드에 표시됩니다.
   wiki에는 해당 나무위키 문서의 정확한 주소를 넣는 것을 권장합니다. */
const CHARACTERS = [
  {
    "work": "원신",
    "name": "페이몬",
    "type": "게임",
    "wiki": "https://namu.wiki/w/페이몬",
    "image": ""
  },
  {
    "work": "원신",
    "name": "여행자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/여행자",
    "image": ""
  },
  {
    "work": "원신",
    "name": "벤티",
    "type": "게임",
    "wiki": "https://namu.wiki/w/벤티",
    "image": ""
  },
  {
    "work": "원신",
    "name": "종려",
    "type": "게임",
    "wiki": "https://namu.wiki/w/종려",
    "image": ""
  },
  {
    "work": "원신",
    "name": "라이덴 쇼군",
    "type": "게임",
    "wiki": "https://namu.wiki/w/라이덴%20쇼군",
    "image": ""
  },
  {
    "work": "원신",
    "name": "나히다",
    "type": "게임",
    "wiki": "https://namu.wiki/w/나히다",
    "image": ""
  },
  {
    "work": "원신",
    "name": "푸리나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/푸리나",
    "image": ""
  },
  {
    "work": "원신",
    "name": "느비예트",
    "type": "게임",
    "wiki": "https://namu.wiki/w/느비예트",
    "image": ""
  },
  {
    "work": "원신",
    "name": "아를레키노",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아를레키노",
    "image": ""
  },
  {
    "work": "원신",
    "name": "방랑자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/방랑자",
    "image": ""
  },
  {
    "work": "붕괴: 스타레일",
    "name": "개척자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/개척자",
    "image": ""
  },
  {
    "work": "붕괴: 스타레일",
    "name": "단항",
    "type": "게임",
    "wiki": "https://namu.wiki/w/단항",
    "image": ""
  },
  {
    "work": "붕괴: 스타레일",
    "name": "카프카",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카프카",
    "image": ""
  },
  {
    "work": "붕괴: 스타레일",
    "name": "경류",
    "type": "게임",
    "wiki": "https://namu.wiki/w/경류",
    "image": ""
  },
  {
    "work": "붕괴: 스타레일",
    "name": "아케론",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아케론",
    "image": ""
  },
  {
    "work": "붕괴: 스타레일",
    "name": "반디",
    "type": "게임",
    "wiki": "https://namu.wiki/w/반디",
    "image": ""
  },
  {
    "work": "붕괴: 스타레일",
    "name": "카스토리스",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카스토리스",
    "image": ""
  },
  {
    "work": "붕괴3rd",
    "name": "키아나 카스라나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/키아나%20카스라나",
    "image": ""
  },
  {
    "work": "붕괴3rd",
    "name": "라이덴 메이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/라이덴%20메이",
    "image": ""
  },
  {
    "work": "붕괴3rd",
    "name": "브로냐 자이칙",
    "type": "게임",
    "wiki": "https://namu.wiki/w/브로냐%20자이칙",
    "image": ""
  },
  {
    "work": "붕괴3rd",
    "name": "엘리시아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/엘리시아",
    "image": ""
  },
  {
    "work": "젠레스 존 제로",
    "name": "미야비",
    "type": "게임",
    "wiki": "https://namu.wiki/w/미야비",
    "image": ""
  },
  {
    "work": "젠레스 존 제로",
    "name": "엘렌 조",
    "type": "게임",
    "wiki": "https://namu.wiki/w/엘렌%20조",
    "image": ""
  },
  {
    "work": "젠레스 존 제로",
    "name": "니콜 데마라",
    "type": "게임",
    "wiki": "https://namu.wiki/w/니콜%20데마라",
    "image": ""
  },
  {
    "work": "젠레스 존 제로",
    "name": "주연",
    "type": "게임",
    "wiki": "https://namu.wiki/w/주연",
    "image": ""
  },
  {
    "work": "승리의 여신: 니케",
    "name": "라피",
    "type": "게임",
    "wiki": "https://namu.wiki/w/라피",
    "image": ""
  },
  {
    "work": "승리의 여신: 니케",
    "name": "아니스",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아니스",
    "image": ""
  },
  {
    "work": "승리의 여신: 니케",
    "name": "모더니아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/모더니아",
    "image": ""
  },
  {
    "work": "승리의 여신: 니케",
    "name": "홍련",
    "type": "게임",
    "wiki": "https://namu.wiki/w/홍련",
    "image": ""
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "방랑자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/방랑자",
    "image": ""
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "금희",
    "type": "게임",
    "wiki": "https://namu.wiki/w/금희",
    "image": ""
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "음림",
    "type": "게임",
    "wiki": "https://namu.wiki/w/음림",
    "image": ""
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "카멜리아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카멜리아",
    "image": ""
  },
  {
    "work": "소녀전선",
    "name": "UMP45",
    "type": "게임",
    "wiki": "https://namu.wiki/w/UMP45",
    "image": ""
  },
  {
    "work": "소녀전선",
    "name": "HK416",
    "type": "게임",
    "wiki": "https://namu.wiki/w/HK416",
    "image": ""
  },
  {
    "work": "소녀전선",
    "name": "M4A1",
    "type": "게임",
    "wiki": "https://namu.wiki/w/M4A1",
    "image": ""
  },
  {
    "work": "소녀전선",
    "name": "WA2000",
    "type": "게임",
    "wiki": "https://namu.wiki/w/WA2000",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "아마기 린네",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아마기%20린네",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "사쿠마 레이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/사쿠마%20레이",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "스오우 츠카사",
    "type": "게임",
    "wiki": "https://namu.wiki/w/스오우%20츠카사",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "모리사와 치아키",
    "type": "게임",
    "wiki": "https://namu.wiki/w/모리사와%20치아키",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "니토 나즈나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/니토%20나즈나",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "키류 쿠로",
    "type": "게임",
    "wiki": "https://namu.wiki/w/키류%20쿠로",
    "image": ""
  },
  {
    "work": "프로젝트 세카이",
    "name": "하츠네 미쿠",
    "type": "게임",
    "wiki": "https://namu.wiki/w/하츠네%20미쿠",
    "image": ""
  },
  {
    "work": "프로젝트 세카이",
    "name": "아즈사와 코하네",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아즈사와%20코하네",
    "image": ""
  },
  {
    "work": "프로젝트 세카이",
    "name": "시노노메 에나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/시노노메%20에나",
    "image": ""
  },
  {
    "work": "프로젝트 세카이",
    "name": "카미시로 루이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카미시로%20루이",
    "image": ""
  },
  {
    "work": "뱅드림!",
    "name": "토야마 카스미",
    "type": "게임",
    "wiki": "https://namu.wiki/w/토야마%20카스미",
    "image": ""
  },
  {
    "work": "뱅드림!",
    "name": "미나토 유키나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/미나토%20유키나",
    "image": ""
  },
  {
    "work": "뱅드림!",
    "name": "와카미야 이브",
    "type": "게임",
    "wiki": "https://namu.wiki/w/와카미야%20이브",
    "image": ""
  },
  {
    "work": "뱅드림!",
    "name": "치하야 아논",
    "type": "게임",
    "wiki": "https://namu.wiki/w/치하야%20아논",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "키즈나 아이",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/키즈나%20아이",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "미라이 아카리",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/미라이%20아카리",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "시라카미 후부키",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/시라카미%20후부키",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "호쇼 마린",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/호쇼%20마린",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "우사다 페코라",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/우사다%20페코라",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "가우르 구라",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/가우르%20구라",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "모리 칼리오페",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/모리%20칼리오페",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "아마미야 코코로",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/아마미야%20코코로",
    "image": ""
  }
];
