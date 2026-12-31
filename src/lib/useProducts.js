import { useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// 이 시간(밀리초) 안에 답이 없으면 실패로 본다
const TIMEOUT = 15000

// DB 칸 이름(sale_price 등)을 화면 코드가 쓰는 이름(salePrice 등)으로 바꾼다
const toProduct = (row) => ({
  id: row.id,
  name: row.name,
  category: row.category,
  price: row.price,
  salePrice: row.sale_price,
  stock: row.stock,
  image: row.image,
  desc: row.description,
  isNew: row.is_new,
  isBest: row.is_best,
})

// products 표의 상품을 sort_order 순서로 모두 불러온다
const fetchProducts = async () => {
  if (!supabase) throw new Error('Supabase 접속 정보가 없습니다')
  const { data, error } = await supabase
    .from('products')
    .select('id, name, category, price, sale_price, stock, image, description, is_new, is_best')
    .order('sort_order')
    .abortSignal(AbortSignal.timeout(TIMEOUT))
  if (error) throw error
  return data.map(toProduct)
}

// 사이트가 열릴 때 상품을 한 번 불러온다. App.jsx 에서만 쓰고, 화면들은 App 이 넘겨주는 상품을 같이 쓴다.
// status 는 'loading'(불러오는 중) / 'ready'(다 불러옴) / 'error'(실패), retry 는 다시 시도할 때 실행한다.
export function useProducts() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  // 다시 시도를 누른 횟수. 바뀌면 다시 불러온다.
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false
    fetchProducts()
      .then((items) => {
        if (ignore) return
        setProducts(items)
        setStatus('ready')
      })
      .catch((error) => {
        if (ignore) return
        console.error('상품을 불러오지 못했습니다:', error.message)
        setStatus('error')
      })
    return () => {
      ignore = true
    }
  }, [attempt])

  const retry = () => {
    setStatus('loading')
    setAttempt((count) => count + 1)
  }

  return { products, status, retry }
}
