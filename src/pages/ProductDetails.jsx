import { useParams } from "react-router-dom";
import { ProductsContext } from "../context/productsContext";
import { useContext, useState, useEffect } from "react";

export default function ProductDetails() {
  const { products } = useContext(ProductsContext);
  const { id } = useParams();

  const Product = products.find((item) => item.id === Number(id));

  const [currentImage, setCurrentImage] = useState(null);

  useEffect(() => {
    if (Product) {
      setCurrentImage(Product.thumbnail);
    }
  }, [Product]);

  if (!Product) {
    return <h1 className="py-24">Loading...</h1>;
  }

  return (
    <>
      <h1 className="py-24">{Product.title}</h1>

      <div>
        <img src={currentImage} alt={Product.title} />
      </div>

      <div>
        {Product.images.map((image, index) => (
          <img key={index} src={image} alt={Product.title} />
        ))}
      </div>
    </>
  );
}
