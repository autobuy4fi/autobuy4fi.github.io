// 도서 목록은 이 파일 하나만 고치면 첫 화면과 레주메에 함께 반영됩니다.
// 새 책은 맨 아래에 한 줄 추가하고, 표지는 covers 폴더에 "id.jpg"로 넣으세요.
// id 는 예스24 상품번호이며, 표지 파일 이름과 구매 링크에 함께 쓰입니다.
// field 는 아래 FIELDS 의 키 가운데 하나입니다.

const FIELDS = {
  ai: "생성형 AI",
  office: "오피스·업무",
  marketing: "블로그·마케팅",
  creative: "맥·영상·디자인",
  dev: "기획·개발·데이터",
};

const BOOKS = [
  { id: "66992518", date: "2018.11", series: "된다!", title: "맥북&아이맥", note: "맥OS 모하비", field: "creative" },
  { id: "69666012", date: "2019.02", series: "된다!", title: "네이버 블로그&포스트", note: "개정 2판", field: "marketing" },
  { id: "76182394", date: "2019.07", series: "된다!", title: "7일 실무 엑셀", field: "office" },
  { id: "80926758", date: "2019.10", series: "된다!", title: "맥북&아이맥", note: "맥OS 카탈리나", field: "creative" },
  { id: "84937604", date: "2019.12", series: "", title: "기계는 어떻게 생각하는가?", award: "2020 세종도서 선정", field: "dev" },
  { id: "89593210", date: "2020.03", series: "된다!", title: "네이버 블로그&포스트", note: "개정 3판", field: "marketing" },
  { id: "90925620", date: "2020.06", series: "된다!", title: "7일 유튜브 영상 편집 with 베가스 프로", field: "creative" },
  { id: "95164048", date: "2020.11", series: "된다!", title: "일러스트레이터", field: "creative" },
  { id: "95751581", date: "2020.11", series: "된다!", title: "맥북&아이맥", note: "맥OS 빅 서", field: "creative" },
  { id: "96556673", date: "2021.01", series: "된다!", title: "스마트 워크를 위한 구글 업무 활용법", field: "office" },
  { id: "101864117", date: "2021.05", series: "된다!", title: "네이버 블로그&포스트", note: "개정 4판", field: "marketing" },
  { id: "103308060", date: "2021.08", series: "", title: "데이터는 어떻게 자산이 되는가?", field: "dev" },
  { id: "105248153", date: "2021.11", series: "된다!", title: "맥북&아이맥", note: "맥OS 몬터레이", field: "creative" },
  { id: "107473572", date: "2022.02", series: "된다!", title: "최반장의 실무 엑셀 with 피벗 테이블", field: "office" },
  { id: "110328879", date: "2022.06", series: "된다!", title: "네이버 블로그 상위 노출", field: "marketing" },
  { id: "111719275", date: "2022.08", series: "된다!", title: "뚝딱뚝딱 내 컴퓨터 문제 해결", field: "office" },
  { id: "114627204", date: "2022.10", series: "된다!", title: "실무 엑셀 파워포인트 워드&한글", field: "office" },
  { id: "116071239", date: "2022.12", series: "된다!", title: "맥북&아이맥", note: "맥OS 벤투라", field: "creative" },
  { id: "118700994", date: "2023.05", series: "된다!", title: "엑셀 수식&함수", field: "office" },
  { id: "119184789", date: "2023.06", series: "된다!", title: "하루 만에 끝내는 챗GPT 활용법", field: "ai" },
  { id: "119866818", date: "2023.07", series: "된다!", title: "업무 자동화를 위한 구글 앱스 스크립트", field: "office" },
  { id: "122598455", date: "2023.10", series: "된다!", title: "7일 실무 한글", field: "office" },
  { id: "122896147", date: "2023.10", series: "된다!", title: "생성형 AI 사진&이미지 만들기", field: "ai" },
  { id: "124260639", date: "2024.01", series: "된다!", title: "맥북&아이맥", note: "맥OS 소노마", field: "creative" },
  { id: "124439550", date: "2024.01", series: "Do it!", title: "웹 사이트 기획 입문", note: "전면 개정판", field: "dev" },
  { id: "125318563", date: "2024.03", series: "된다!", title: "네이버 블로그 상위 노출", note: "전면 개정판", field: "marketing" },
  { id: "125692594", date: "2024.04", series: "", title: "일 잘하는 팀장", field: "dev" },
  { id: "126012074", date: "2024.05", series: "", title: "나, 개발자로 100명 취업시켰다", award: "2024 세종도서 선정", field: "dev" },
  { id: "134029109", date: "2024.10", series: "된다!", title: "블로그 10분 작성법", field: "marketing" },
  { id: "140407763", date: "2025.01", series: "된다!", title: "7일 구글 스프레드시트", field: "office" },
  { id: "144253147", date: "2025.04", series: "된다!", title: "업무에 바로 쓰는 구글 활용법", field: "office" },
  { id: "151780100", date: "2025.08", series: "된다!", title: "하루 만에 만드는 AI 사진&이미지", field: "ai" },
  { id: "170504548", date: "2026.01", series: "된다!", title: "네이버 스마트플레이스", field: "marketing" },
  { id: "181117854", date: "2026.03", series: "된다!", title: "AI 상위 노출", field: "marketing" },
  { id: "178728770", date: "2026.03", series: "된다!", title: "링크드인 활용법", field: "marketing" },
  { id: "189520507", date: "2026.06", series: "된다!", title: "스레드 활용법", field: "marketing" },
  { id: "194513646", date: "2026.08", series: "된다!", title: "교사를 위한 에듀테크 바이브 코딩 수업 활용법", field: "ai" },
  { id: "194919963", date: "2026.09", series: "된다!", title: "7일 실무 엑셀", note: "전면 개정판", field: "office" },
  { id: "197212617", date: "2026.10", series: "된다!", title: "하루 만에 끝내는 클로드 활용법", field: "ai" },
  { id: "198982743", date: "2026.10", series: "된다!", title: "AI 법률 상담", field: "ai" },
];

const fullTitle = (b) => [b.series, b.title].filter(Boolean).join(" ") + (b.note ? ` - ${b.note}` : "");
const bookUrl = (b) => `https://www.yes24.com/product/goods/${b.id}`;
