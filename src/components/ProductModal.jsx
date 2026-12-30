import { useEffect, useRef } from 'react'
import '../styles/ProductModal.css'

const formatPrice = (value) => value.toLocaleString('ko-KR')

// 상품 상세 창(modal): 상품 card 를 누르면 화면 가운데에 뜬다.
// X, 바깥 어두운 곳, Esc 키로 닫는다. 닫히면 onClose 로 알려 준다.
function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const { name, category, price, salePrice, stock, image, desc, isNew, isBest } = product

  // 화면에 나타나면 바로 열고, X 버튼에 키보드 초점을 준다
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    closeButtonRef.current.focus()
  }, [])

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      className="product-modal"
      aria-labelledby="product-modal-name"
      onClose={onClose}
      // 창 안쪽이 아니라 바깥 어두운 곳을 눌렀을 때만 닫는다
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      {/* 내용을 스크롤해도 X 버튼은 제자리에 있도록 스크롤 영역 밖에 둔다 */}
      <button
        ref={closeButtonRef}
        type="button"
        className="product-modal-close"
        aria-label="상세 정보 닫기"
        onClick={close}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>

      <div className="product-modal-inner">
        <img
          className="product-modal-image"
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={name}
          width="400"
          height="400"
        />

        <div className="product-modal-body">
          <div className="product-modal-tags">
            {isNew && <span className="product-modal-badge is-new">NEW</span>}
            {isBest && <span className="product-modal-badge is-best">BEST</span>}
            <span className="product-modal-category">{category}</span>
          </div>
          <h2 id="product-modal-name" className="product-modal-name">
            {name}
          </h2>
          {/* 할인가가 있으면 정가에 취소선을 긋고 할인가를 크게 보여 준다 */}
          <p className="product-modal-price">
            {salePrice && <del>{formatPrice(price)}원</del>}
            <strong>{formatPrice(salePrice ?? price)}원</strong>
            {/* 품절은 휴대폰에서도 바로 보이게 가격 옆에 */}
            {stock === 0 && <span className="product-modal-sold-out">품절</span>}
          </p>
          <p className="product-modal-desc">{desc}</p>
          {stock > 0 && <p className="product-modal-stock">{stock}개 남았어요</p>}
        </div>
      </div>
    </dialog>
  )
}

export default ProductModal
