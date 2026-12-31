// 재고가 이 수 이하면 얼마 안 남았다고 눈에 띄게 알려 준다
const LOW_STOCK = 5

export const isLowStock = (stock) => stock <= LOW_STOCK

// 재고 안내 문구 (상품 상세와 장바구니가 함께 쓴다)
export const getStockText = (stock) => {
  if (stock === 0) return '품절된 상품이에요'
  return isLowStock(stock) ? `남은 수량 ${stock}개` : `${stock}개 남았어요`
}
