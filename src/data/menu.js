// GNB 메뉴 목록 (docs/brief.md 7번 GNB 기획 기준)
// 관리자 메뉴는 나중에 footer 에 넣는다.

// 위 작은 줄: 유틸 메뉴 (화면이 아직 없어서 이동 주소가 없다. 화면을 만들 때 추가한다)
export const utilMenu = ['로그인', '회원가입', '마이페이지', '고객센터']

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

// tab, 정렬, 가격대의 id 로 상품 목록 화면의 주소를 만든다
// (처음 상태인 '전체'와 '기본순'은 주소에 쓰지 않는다)
export const getProductsPath = (id, { sortId = 'default', priceId = 'all' } = {}) => {
  const params = new URLSearchParams()
  if (id !== 'all') params.set('tab', id)
  if (sortId !== 'default') params.set('sort', sortId)
  if (priceId !== 'all') params.set('price', priceId)
  return params.size > 0 ? `/products?${params}` : '/products'
}
