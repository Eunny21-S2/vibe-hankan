// 실제로 내는 값: 할인가가 있으면 할인가, 없으면 정가
export const getSalePrice = (item) => item.salePrice ?? item.price

// 할인율 (할인하지 않으면 0)
const getDiscountRate = (item) => 1 - getSalePrice(item) / item.price

// 상품 목록 화면의 정렬 기준. 맨 위가 처음 상태다.
// id 는 주소에 들어가는 이름 (예: /products?sort=low)
// compare 는 두 상품의 앞뒤를 정한다. 없으면 products.js 에 적힌 순서 그대로, 값이 같을 때도 그 순서를 따른다.
export const sortOptions = [
  { id: 'default', label: '기본순' },
  { id: 'low', label: '낮은 가격순', compare: (a, b) => getSalePrice(a) - getSalePrice(b) },
  { id: 'high', label: '높은 가격순', compare: (a, b) => getSalePrice(b) - getSalePrice(a) },
  { id: 'discount', label: '할인율순', compare: (a, b) => getDiscountRate(b) - getDiscountRate(a) },
]
