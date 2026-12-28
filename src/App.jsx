import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import TopBanner from './components/TopBanner.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      {/* 모든 화면 맨 위(GNB 위)에 나온다 */}
      <TopBanner />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      {/* 모든 화면 맨 아래에 나온다 */}
      <Footer />
    </>
  )
}

export default App
