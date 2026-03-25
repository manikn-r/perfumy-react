import image1 from "../assets/shirt_01.jpg";
import image2 from "../assets/shirt_02.jpg";
import image3 from "../assets/shirt_03.jpg";

function Products(){
  return (
    <div className="products-dom">
      <div className="product">
        <img src={image1} alt="Product description"></img>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Necessitatibus quisquam ad quaerat, consectetur dicta pariatur eius tempora sapiente ipsum? Cupiditate.</p>
      </div>
      <div className="product">
        <img src={image2} alt="Product description"></img>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Necessitatibus quisquam ad quaerat, consectetur dicta pariatur eius tempora sapiente ipsum? Cupiditate.</p>
      </div>
      <div className="product">
        <img src={image3} alt="Product description"></img>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Necessitatibus quisquam ad quaerat, consectetur dicta pariatur eius tempora sapiente ipsum? Cupiditate.</p>
      </div>
    </div>
  )
}

export default Products;