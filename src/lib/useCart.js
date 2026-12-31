import { useEffect, useState } from 'react'

// 장바구니를 브라우저(local storage)에 기억할 때 쓰는 이름
const CART_KEY = 'hankan-cart'

// 기억해 둔 장바구니를 꺼낸다. 모양은 { 상품 id: 수량 } (예: { mug: 2 }).
// 없거나 값이 깨졌으면 빈 장바구니, 수량이 1 이상의 정수가 아니면 뺀다.
const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) ?? {}
    return Object.fromEntries(Object.entries(saved).filter(([, count]) => Number.isInteger(count) && count > 0))
  } catch {
    return {}
  }
}

// 장바구니. 상품 id 와 수량만 기억하고, 이름·가격·재고·사진은 불러온 상품(products)에서 가져온다.
// App.jsx 에서만 쓰고, 화면들은 App 이 넘겨주는 값을 같이 쓴다.
export function useCart({ products, status }) {
  const [cart, setCart] = useState(loadCart)

  // 바뀔 때마다 기억해서 새로고침해도 남게 한다
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  // 담은 순서대로 { product, quantity, isOver }. 지금 없는 상품은 빼고, 담은 뒤에 재고가 줄었으면 수량은 재고까지만 센다.
  // isOver 는 기억해 둔 수량이 재고보다 많은지 (품절은 빼고). 장바구니 화면이 수량을 줄이고 안내할 때 쓴다
  const cartItems = Object.entries(cart).flatMap(([id, count]) => {
    const product = products.find((item) => item.id === id)
    return product ? [{ product, quantity: Math.min(count, product.stock), isOver: product.stock > 0 && count > product.stock }] : []
  })

  // 헤더 숫자: 전체 수량. 상품을 불러오기 전에는 기억해 둔 수량을 그대로 더한다
  const counts = status === 'ready' ? cartItems.map((item) => item.quantity) : Object.values(cart)
  const cartCount = counts.reduce((sum, count) => sum + count, 0)

  // 수량만큼 담고, 실제로 담은 개수를 돌려준다. 이미 담은 것까지 합쳐 재고보다 많이 담기지는 않는다
  const addToCart = (product, count) => {
    const current = Math.min(cart[product.id] ?? 0, product.stock)
    const added = Math.min(count, product.stock - current)
    if (added > 0) setCart({ ...cart, [product.id]: current + added })
    return added
  }

  // 장바구니 화면에서 수량을 바꾼다 (1 ~ 재고)
  const changeQuantity = (product, count) =>
    setCart((prev) => ({ ...prev, [product.id]: Math.max(1, Math.min(count, product.stock)) }))

  // 장바구니에서 상품 하나를 빼고, 원래 자리에 원래 수량으로 되돌리는 함수를 돌려준다
  const removeFromCart = (id) => {
    const index = Object.keys(cart).indexOf(id)
    const count = cart[id]
    setCart((prev) => Object.fromEntries(Object.entries(prev).filter(([itemId]) => itemId !== id)))

    return () =>
      setCart((prev) => {
        if (id in prev) return prev // 그 사이에 다시 담았으면 그대로 둔다
        const entries = Object.entries(prev)
        entries.splice(index, 0, [id, count])
        return Object.fromEntries(entries)
      })
  }

  return { cartItems, cartCount, addToCart, changeQuantity, removeFromCart }
}
