// 상품 목록 화면의 가격대 버튼. 맨 위가 처음 상태다.
// id 는 주소에 들어가는 이름 (예: /products?price=2000)
// price 와 값이 같은 상품만 보여 준다. 실제로 내는 값(할인가가 있으면 할인가) 기준이고, price 가 없으면 모두 보여 준다.
export const priceRanges = [
  { id: 'all', label: '전체' },
  { id: '1000', label: '1,000원', price: 1000 },
  { id: '2000', label: '2,000원', price: 2000 },
  { id: '3000', label: '3,000원', price: 3000 },
  { id: '5000', label: '5,000원', price: 5000 },
]
