import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Toast.css'

// 보여 주는 시간(밀리초)
const DURATION = 4000

// 화면 아래에 잠깐 나왔다 사라지는 짧은 안내.
// message 는 { text: '문구' }, 없으면 null. link: { to: '주소', label: '글자' } 를 함께 넣으면 문구 옆에 링크가,
// action: { label: '글자', onClick } 을 넣으면 버튼이 나온다. 시간이 지나면 onClose 가 실행된다.
// 같은 문구라도 새 message 를 넣으면 시간을 처음부터 다시 센다.
function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return undefined
    const timer = setTimeout(onClose, DURATION)
    return () => clearTimeout(timer)
    // onClose 는 화면이 다시 그려질 때마다 새로 만들어질 수 있어서 넣지 않는다 (시간이 계속 늘어나지 않게)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message])

  // 바깥 상자는 늘 두어야 화면 읽기 프로그램이 새 문구를 읽어 준다
  return (
    <div className="toast" role="status">
      {message && (
        <p>
          <span>{message.text}</span>
          {message.link && <Link to={message.link.to}>{message.link.label}</Link>}
          {message.action && (
            <button type="button" onClick={message.action.onClick}>
              {message.action.label}
            </button>
          )}
        </p>
      )}
    </div>
  )
}

export default Toast
