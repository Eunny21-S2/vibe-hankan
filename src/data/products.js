// 가상 상품 데이터 목록 — 상품 정보는 여기 한 곳에만 둔다.
// id 는 영문 소문자이고 사진 파일 이름과 같다: id 가 'mug' 이면 사진은 public/images/products/mug.png
// price 는 정가. 숫자로 두고 화면에서 "2,000원" 으로 바꿔 보여 준다.
// salePrice 는 할인가. 없으면 null 로 비워 두고, 화면에는 정가(price)를 보여 준다.
// stock 은 재고 수. 0 이면 상세 창에 "품절" 로 나온다.
// desc 는 상품 상세 창(modal)에 나오는 설명 한 줄
// isNew(신상품), isBest(베스트)는 true(예) / false(아니오). true 인 상품만 메인 화면의 해당 섹션에 나온다.
const productList = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, salePrice: null, stock: 24, isNew: false, isBest: false, desc: '흩어진 살림을 한곳에 모아 두기 좋은 바구니예요' },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, salePrice: null, stock: 18, isNew: false, isBest: true, desc: '서랍 속 작은 물건을 칸칸이 나눠 담아요' },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 7000, salePrice: 5000, stock: 12, isNew: false, isBest: false, desc: '안 쓸 때는 접어서 좁은 방에도 부담 없어요' },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, salePrice: 2000, stock: 30, isNew: false, isBest: false, desc: '옷장을 가지런하게 맞춰 주는 기본 옷걸이예요' },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 1000, salePrice: null, stock: 15, isNew: false, isBest: false, desc: '가방 속 자잘한 물건을 깔끔하게 모아 담아요' },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, salePrice: null, stock: 27, isNew: true, isBest: false, desc: '책상 위 충전 케이블이 엉키지 않게 잡아 줘요' },

  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, salePrice: null, stock: 20, isNew: false, isBest: false, desc: '아침 커피부터 밤에 마시는 차까지 매일 쓰기 좋아요' },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, salePrice: null, stock: 7, isNew: false, isBest: false, desc: '볶고 덜어 낼 때 두루 쓰는 주걱이에요' },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 6000, salePrice: 5000, stock: 8, isNew: false, isBest: true, desc: '남은 반찬과 식재료를 나눠 담기 좋아요' },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, salePrice: null, stock: 29, isNew: false, isBest: false, desc: '설거지할 때 하나씩 꺼내 쓰는 수세미예요' },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, salePrice: null, stock: 22, isNew: true, isBest: false, desc: '요리가 처음이어도 양념을 맞추기 쉬워요' },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 3000, salePrice: null, stock: 13, isNew: false, isBest: false, desc: '혼자 쓸 때도, 친구가 놀러 왔을 때도 좋아요' },

  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, salePrice: null, stock: 14, isNew: false, isBest: false, desc: '세면대 위 칫솔을 깔끔하게 세워 둬요' },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, salePrice: null, stock: 25, isNew: false, isBest: false, desc: '퇴근 후 샤워 시간에 풍성한 거품을 내 줘요' },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 4000, salePrice: 3000, stock: 26, isNew: false, isBest: true, desc: '세수와 샤워 후에 쓰기 좋은 부드러운 수건이에요' },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, salePrice: null, stock: 0, isNew: false, isBest: false, desc: '욕실 앞에 두고 젖은 발을 디디는 매트예요' },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, salePrice: null, stock: 19, isNew: false, isBest: false, desc: '샴푸나 세제를 덜어 욕실을 깔끔하게 맞춰요' },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000, salePrice: null, stock: 3, isNew: false, isBest: false, desc: '물기 있는 욕실 바닥에 깔아 두는 매트예요' },

  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, salePrice: null, stock: 28, isNew: false, isBest: false, desc: '할 일과 가계부를 가볍게 적기 좋은 노트예요' },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, salePrice: null, stock: 16, isNew: false, isBest: false, desc: '세 가지 색으로 메모를 나눠 적어요' },
  { id: 'sticky-notes', name: '포스트잇 세트', category: '문구', price: 1000, salePrice: null, stock: 23, isNew: false, isBest: false, desc: '잊기 쉬운 일을 적어 눈에 띄는 곳에 붙여요' },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 4000, salePrice: 3000, stock: 9, isNew: false, isBest: false, desc: '책상 위에 두고 한 달 일정을 한눈에 봐요' },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, salePrice: null, stock: 17, isNew: false, isBest: false, desc: '굴러다니는 펜을 한곳에 꽂아 둬요' },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, salePrice: null, stock: 21, isNew: true, isBest: false, desc: '라벨을 붙이거나 다이어리를 꾸밀 때 써요' },
]

// 사진 경로는 id 로 만든다 (public 폴더 기준, 화면에서 배포 주소 BASE_URL 을 앞에 붙인다)
export const products = productList.map((item) => ({
  ...item,
  image: `images/products/${item.id}.png`,
}))
