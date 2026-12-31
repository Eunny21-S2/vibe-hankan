import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageNotice from '../components/PageNotice.jsx'
import QuantitySelect from '../components/QuantitySelect.jsx'
import Toast from '../components/Toast.jsx'
import { getSalePrice } from '../data/sortOptions.js'
import { getStockText, isLowStock } from '../data/stock.js'
import '../styles/Cart.css'

// 배송비 안내: 메인의 이용 안내(data/guide.js)와 같은 말. 기획은 docs/brief.md 의 장바구니 줄
const SHIPPING_TEXT = '첫 주문은 배송비가 무료예요. 다음부터는 3,000원이에요.'

const formatPrice = (value) => value.toLocaleString('ko-KR')

// 장바구니 화면 (#/cart): 담은 상품 목록 → 상품 금액 합계 → 배송비 안내 → 주문하기
// items 는 담은 상품 목록 { product, quantity, isOver }. status 와 onRetry 는 상품 불러오기 상태와 다시 시도
// onChangeQuantity 는 상품과 새 수량을 받는다. onRemove 는 뺄 상품의 id 를 받고, 되돌리는 함수를 돌려준다.
// onSelect 는 상품명을 눌렀을 때 실행된다. 상품 id 와 누른 버튼을 넘긴다. (상세 창은 App.jsx 가 연다)
function Cart({ items, status, onRetry, onChangeQuantity, onRemove, onSelect }) {
  const [toast, setToast] = useState(null)
  // 재고보다 많이 담겨 있어서 수량을 줄인 상품의 id. 손님이 수량을 바꾸면 안내를 지운다
  const [reducedIds, setReducedIds] = useState([])

  // 담아 둔 뒤에 재고가 줄어 수량이 재고보다 많으면, 안내할 상품으로 적어 두고 수량을 재고까지로 줄여서 기억한다
  const overItems = items.filter((item) => item.isOver)
  const newIds = overItems.map((item) => item.product.id).filter((id) => !reducedIds.includes(id))
  if (newIds.length > 0) setReducedIds([...reducedIds, ...newIds])

  useEffect(() => {
    overItems.forEach(({ product }) => onChangeQuantity(product, product.stock))
  }, [overItems, onChangeQuantity])

  const changeQuantity = (product, count) => {
    setReducedIds((ids) => ids.filter((id) => id !== product.id))
    onChangeQuantity(product, count)
  }

  const removeItem = (id) => {
    const undo = onRemove(id)
    setToast({
      text: '삭제했어요',
      action: {
        label: '되돌리기',
        onClick: () => {
          undo()
          setToast(null)
        },
      },
    })
  }

  // 품절된 상품은 수량이 0이라 합계에 더해지지 않는다
  const totalPrice = items.reduce((sum, { product, quantity }) => sum + getSalePrice(product) * quantity, 0)

  let content
  if (status === 'loading') {
    content = <PageNotice title="장바구니" text="상품을 불러오는 중이에요" />
  } else if (status === 'error') {
    content = (
      <PageNotice title="장바구니" text="상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요">
        <button type="button" className="page-notice-button cart-retry" onClick={onRetry}>
          다시 시도
        </button>
      </PageNotice>
    )
  } else if (items.length === 0) {
    content = (
      <PageNotice title="장바구니" text="장바구니가 비어 있어요">
        <Link to="/products" className="page-notice-button">
          상품 보러 가기
        </Link>
      </PageNotice>
    )
  } else {
    content = (
      <main className="cart">
        <h1 className="cart-title">장바구니</h1>
        <ul className="cart-list">
          {items.map((item) => (
            <CartItem
              key={item.product.id}
              product={item.product}
              quantity={item.quantity}
              reduced={reducedIds.includes(item.product.id)}
              onChangeQuantity={changeQuantity}
              onRemove={removeItem}
              onSelect={onSelect}
            />
          ))}
        </ul>

        <section className="cart-summary" aria-label="주문 금액">
          <p className="cart-total">
            상품 금액 합계 <strong>{formatPrice(totalPrice)}원</strong>
          </p>
          <p className="cart-shipping">{SHIPPING_TEXT}</p>
          {/* 휴대폰에서는 화면 아래에 고정된다. 담은 상품이 모두 품절이면 누를 수 없다 */}
          <div className="cart-order">
            {totalPrice > 0 ? (
              <Link to="/checkout" className="cart-order-button">
                주문하기
              </Link>
            ) : (
              <button type="button" className="cart-order-button" disabled>
                주문하기
              </button>
            )}
          </div>
        </section>
      </main>
    )
  }

  // 마지막 상품을 삭제해도 '되돌리기'를 누를 수 있게 toast 는 내용 밖에 둔다
  return (
    <div className="cart-page">
      {content}
      <Toast message={toast} onClose={() => setToast(null)} />
    </div>
  )
}

// 담은 상품 하나. reduced 는 재고에 맞춰 수량을 줄였는지
function CartItem({ product, quantity, reduced, onChangeQuantity, onRemove, onSelect }) {
  const { id, name, price, salePrice, stock, image } = product
  const soldOut = stock === 0
  let stockText = getStockText(stock)
  if (reduced && !soldOut) stockText = `재고가 ${stock}개라 ${stock}개로 줄였어요`

  return (
    <li className="cart-item">
      <div className="cart-item-media">
        <img src={`${import.meta.env.BASE_URL}${image}`} alt="" width="96" height="96" />
        {soldOut && <span className="cart-item-sold-out">품절</span>}
      </div>

      <div className="cart-item-body">
        <h2 className="cart-item-name">
          <button type="button" aria-haspopup="dialog" onClick={(event) => onSelect(id, event.currentTarget)}>
            {name}
          </button>
        </h2>
        <p className="cart-item-price">
          {salePrice && <del>{formatPrice(price)}원</del>}
          {formatPrice(getSalePrice(product))}원
        </p>
        <p className={`cart-item-stock${isLowStock(stock) || reduced ? ' is-low' : ''}`}>{stockText}</p>
      </div>

      <button type="button" className="cart-item-remove" aria-label={`${name} 삭제`} onClick={() => onRemove(id)}>
        삭제
      </button>

      {/* 품절이면 수량과 금액 대신 품절 안내만 보인다 */}
      {!soldOut && (
        <div className="cart-item-bottom">
          <QuantitySelect
            label={`${name} 수량`}
            value={quantity}
            max={stock}
            onChange={(count) => onChangeQuantity(product, count)}
          />
          <strong className="cart-item-amount">{formatPrice(getSalePrice(product) * quantity)}원</strong>
        </div>
      )}
    </li>
  )
}

export default Cart
