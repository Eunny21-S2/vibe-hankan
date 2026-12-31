// Supabase(데이터베이스)에 접속하는 부품은 여기 한 곳에서만 만든다.
// 주소와 키는 코드에 쓰지 않고 .env.local 파일에서 읽어 온다.
import { createClient } from '@supabase/supabase-js'

// 접속 정보가 없거나 잘못되면 null 로 둔다. (사이트 전체가 하얗게 멈추지 않고, 상품 자리에 실패 문구가 나오게)
const connect = () => {
  try {
    return createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY)
  } catch (error) {
    console.error('Supabase 접속 정보를 확인해 주세요 (.env.local):', error.message)
    return null
  }
}

export const supabase = connect()
