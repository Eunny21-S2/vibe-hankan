import { DEFAULT_SORT_ID } from './sortOptions.js'

// GNB 메뉴 목록 (docs/brief.md 7번 GNB 기획 기준)
// 관리자 메뉴는 footer 에 있다.

// footer 고객센터 제목의 id (고객센터 메뉴를 누르면 여기로 내려간다)
export const CUSTOMER_CENTER_ID = 'customer-center'

// 위 작은 줄: 유틸 메뉴. path 가 없는 고객센터는 지금 화면의 footer 고객센터로 내려간다
export const utilMenu = [
  { label: '로그인', path: '/login' },
  { label: '회원가입', path: '/signup' },
  { label: '마이페이지', path: '/mypage' },
  { label: '고객센터' },
]

// 상품 목록 화면의 카테고리 tab
// id 는 주소에 들어가는 이름 (예: /products?tab=kitchen)
export const productTabs = [
  { id: 'all', label: '전체' },
  { id: 'storage', label: '수납' },
  { id: 'kitchen', label: '주방' },
  { id: 'bath', label: '욕실' },
  { id: 'stationery', label: '문구' },
  { id: 'best', label: '베스트' },
  { id: 'new', label: '신상품' },
]

// 메인 줄 가운데와 휴대폰 서랍 메뉴: 카테고리 메뉴 (누르면 상품 목록 화면의 그 tab 으로 이동)
// '1,000원 코너'는 전체 tab 에서 가격대 1,000원을 고른 화면이다. priceId 는 data/priceRanges.js 의 id
export const categoryMenu = [...productTabs, { id: 'all', label: '1,000원 코너', priceId: '1000' }]

// tab, 정렬, 가격대의 id 와 페이지 번호로 상품 목록 화면의 주소를 만든다
// (처음 상태인 '전체', '낮은 가격순', 1페이지는 주소에 쓰지 않는다)
export const getProductsPath = (id, { sortId = DEFAULT_SORT_ID, priceId = 'all', page = 1 } = {}) => {
  const params = new URLSearchParams()
  if (id !== 'all') params.set('tab', id)
  if (sortId !== DEFAULT_SORT_ID) params.set('sort', sortId)
  if (priceId !== 'all') params.set('price', priceId)
  if (page > 1) params.set('page', page)
  return params.size > 0 ? `/products?${params}` : '/products'
}

// 지금 주소와 같은 카테고리 메뉴를 찾는다 (GNB 에 주 색으로 표시). 상품 목록 화면이 아니면 없음
// '전체' tab 에서 가격대 1,000원을 고르면 '전체' 대신 '1,000원 코너'
export const getCurrentCategoryMenu = ({ pathname, search }) => {
  if (pathname !== '/products') return undefined
  const params = new URLSearchParams(search)
  const tab = productTabs.find((item) => item.id === params.get('tab')) ?? productTabs[0]
  return (
    categoryMenu.find((menu) => menu.id === tab.id && menu.priceId && menu.priceId === params.get('price')) ??
    categoryMenu.find((menu) => menu.id === tab.id)
  )
}
