// 실제로 내는 값: 할인가가 있으면 할인가, 없으면 정가
export const getSalePrice = (item) => item.salePrice ?? item.price

// 할인율 (할인하지 않으면 0)
const getDiscountRate = (item) => 1 - getSalePrice(item) / item.price

// 처음 상태의 정렬: 천 원대 상품이 먼저 보이게 낮은 가격순
export const DEFAULT_SORT_ID = 'low'

// 상품 목록 화면의 정렬 기준. 처음 상태는 위의 DEFAULT_SORT_ID
// id 는 주소에 들어가는 이름 (예: /products?sort=high)
// compare 는 두 상품의 앞뒤를 정한다. 값이 같으면 불러온 순서(DB 의 sort_order)를 따른다.
export const sortOptions = [
  { id: 'low', label: '낮은 가격순', compare: (a, b) => getSalePrice(a) - getSalePrice(b) },
  { id: 'high', label: '높은 가격순', compare: (a, b) => getSalePrice(b) - getSalePrice(a) },
  { id: 'discount', label: '할인율순', compare: (a, b) => getDiscountRate(b) - getDiscountRate(a) },
]
