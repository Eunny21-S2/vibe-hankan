import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import '../styles/Home.css'

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <CategoryShortcut />
      <ProductList />
      <main className="home">
        <h1>한칸살림 준비 중</h1>
      </main>
    </>
  )
}

export default Home
