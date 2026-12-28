import '../styles/PageNotice.css'

// 제목과 짧은 문구만 있는 화면의 틀. 준비 중인 화면과 없는 주소 화면이 함께 쓴다.
// children 은 문구 아래에 넣을 것 (예: 메인으로 가는 버튼)
function PageNotice({ title, text, children }) {
  return (
    <main className="page-notice">
      <h1 className="page-notice-title">{title}</h1>
      {text && <p className="page-notice-text">{text}</p>}
      {children}
    </main>
  )
}

export default PageNotice
