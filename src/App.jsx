
import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './components/Products'

const App = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)
  useEffect(function () {
    fetchProducts()
  }, [])

  //filter the products you get from the api by what they typed in search box
  const filteredProducts = products.filter(function(pro){
      return pro.title.includes(search) || pro.description.includes(search)
  });
  //logic the function that send request to the server
  const fetchProducts = ()=> {
    fetch("https://dummyjson.com/products")
    .then(function(response) {
      return response.json()
    })
    .then(function(data){
      setProducts(data.products)
      setError(false)
      setLoading(false)
    })
    .catch(function(error) {
      setError(true);
      setProducts([])
      setLoading(false)
    })
  }

  fetchProducts()
  return (
    <>
      <Header />
      <main>
        <Hero setSearch={setSearch}/>
        <Products products = {filteredProducts} error = {error} loading={loading} />
      </main>
        <Footer />
    </>
  )
}

export default App