import { PRODUCT_LIST_ID } from './sections.js'

// hero 슬라이드 3장의 배경 사진과 문구
// image 는 public 폴더 기준 경로 (화면에서 배포 주소 BASE_URL 을 앞에 붙인다)
// imageY 는 사진에서 보여 줄 세로 위치 (0% 맨 위, 50% 가운데, 100% 맨 아래 / 없으면 가운데)
// 제목은 두 줄로 보여 준다: 첫 줄 titleTop / 둘째 줄 titleBefore + titleStrong(강조) + titleAfter
// tab 은 버튼을 누르면 열 상품 목록 화면의 tab (data/menu.js 의 id)
// target 은 tab 이 없을 때 버튼을 누르면 이동할 메인 화면의 섹션
export const heroSlides = [
  {
    id: 1,
    image: 'images/hero/hero-1.png',
    titleTop: '떨어진 살림,',
    titleBefore: '',
    titleStrong: '한 칸씩',
    titleAfter: ' 빠르게 채워요',
    desc: '1,000~5,000원 생활잡화를 휴대폰으로 골라 담는 동네 생활잡화점',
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
    desc: '지하철에서 1분, 새로 온 생활잡화를 확인해보세요',
    button: '신상품 보러가기',
    tab: 'new',
  },
  {
    id: 3,
    image: 'images/hero/hero-3.png',
    imageY: '63%', // 책상 위 물건이 배너 아래쪽에 오게
    titleTop: '천 원으로',
    titleBefore: '채우는 ',
    titleStrong: '한 칸',
    titleAfter: '',
    desc: '떨어진 생활용품 채워줄 1,000원짜리만 모아봤어요',
    button: '1,000원 코너 보러가기',
    target: PRODUCT_LIST_ID, // 이동할 곳은 나중에 정한다. 그때까지 베스트로 이동
  },
]

// 다음 장으로 넘어가는 시간 (밀리초)
export const HERO_INTERVAL = 4000
