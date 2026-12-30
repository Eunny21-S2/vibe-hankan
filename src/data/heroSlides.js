// hero 슬라이드 3장의 배경 사진과 문구 (말투는 docs/brief.md 의 컨셉 기준: 짧은 '~해요'체, 가격 먼저)
// image 는 public 폴더 기준 경로 (화면에서 배포 주소 BASE_URL 을 앞에 붙인다)
// imageY 는 사진에서 보여 줄 세로 위치 (0% 맨 위, 50% 가운데, 100% 맨 아래 / 없으면 가운데)
// 제목은 두 줄로 보여 준다: 첫 줄 titleTop / 둘째 줄 titleBefore + titleStrong(강조) + titleAfter
// tab 은 버튼을 누르면 열 상품 목록 화면의 tab (data/menu.js 의 id)
// priceId 는 같이 고를 가격대 (data/priceRanges.js 의 id, 없으면 전체)
export const heroSlides = [
  {
    id: 1,
    image: 'images/hero/hero-1.png',
    titleTop: '떨어진 생활용품,',
    titleBefore: '',
    titleStrong: '1,000원',
    titleAfter: '부터 담아요',
    desc: '1,000~5,000원 생활잡화를 파는 동네 가게예요',
    button: '상품 보러가기',
    tab: 'all',
  },
  {
    id: 2,
    image: 'images/hero/hero-2.png',
    titleTop: '이번 주',
    titleBefore: '',
    titleStrong: '새 살림',
    titleAfter: '이 들어왔어요',
    desc: '1,000원부터 있어요. 가볍게 둘러보세요.',
    button: '신상품 보러가기',
    tab: 'new',
  },
  {
    id: 3,
    image: 'images/hero/hero-3.png',
    imageY: '63%', // 책상 위 물건이 배너 아래쪽에 오게
    titleTop: '수세미도',
    titleBefore: '',
    titleStrong: '1,000원',
    titleAfter: '이에요',
    desc: '1,000원 상품만 한곳에 모았어요.',
    button: '1,000원짜리 고르기',
    tab: 'all',
    priceId: '1000',
  },
]

// 다음 장으로 넘어가는 시간 (밀리초)
export const HERO_INTERVAL = 4000
