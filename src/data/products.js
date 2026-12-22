// 가상 상품 데이터 목록 — 상품 정보는 여기 한 곳에만 둔다.
// price 는 숫자로 두고 화면에서 "2,000원" 으로 바꿔 보여 준다.
// image 는 public 폴더 기준 경로 (화면에서 배포 주소 BASE_URL 을 앞에 붙인다)
// isNew: true 인 상품은 메인 화면의 '신상품' 섹션에, 나머지는 '베스트' 섹션에 나온다.
export const products = [
  { id: 1, name: '수납 바구니', category: '수납', price: 2000, image: 'images/products/storage-basket.png' },
  { id: 2, name: '머그컵', category: '주방', price: 3000, image: 'images/products/mug.png' },
  { id: 3, name: '칫솔꽂이', category: '욕실', price: 2000, image: 'images/products/toothbrush-holder.png' },
  { id: 4, name: '스프링 노트', category: '문구', price: 1000, image: 'images/products/spring-note.png' },
  { id: 5, name: '밀폐용기 3종', category: '주방', price: 5000, image: 'images/products/food-container.png' },
  { id: 6, name: '극세사 수건', category: '욕실', price: 3000, image: 'images/products/towel.png' },
  { id: 7, name: '접이식 정리함', category: '수납', price: 3000, image: 'images/products/folding-box.png', isNew: true },
  { id: 8, name: '실리콘 주걱', category: '주방', price: 2000, image: 'images/products/spatula.png', isNew: true },
  { id: 9, name: '비누 받침', category: '욕실', price: 1000, image: 'images/temp/temp-soap-dish.svg', isNew: true },
  { id: 10, name: '젤펜 3색', category: '문구', price: 2000, image: 'images/products/gel-pen.png', isNew: true },
  { id: 11, name: '옷걸이 5개입', category: '수납', price: 2000, image: 'images/products/hangers.png', isNew: true },
  { id: 12, name: '수세미 3개입', category: '주방', price: 1000, image: 'images/products/scrubber.png', isNew: true },
]
