import Navbar from "./components/Navbar";
import SearchDom from "./components/SearchDom";
import Products from "./components/Products";
import About from "./components/About";
import Footer from "./components/Footer";

function App(){
  return(
    <>
       <Navbar></Navbar>
      <SearchDom></SearchDom>
      <Products></Products>
      <About></About>
      <Footer></Footer>
      </>
    
  )
}

export default App;