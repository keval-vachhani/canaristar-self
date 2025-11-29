import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";

const Search = () => {
  const { product, loading } = useSelector((state) => state.products);
  console.log(product);

  if (loading) {
    return<NotFound></NotFound>;
  }
  if (!product) {
    return <NotFound></NotFound>;
  }
  if (product == null) {
    return <NotFound></NotFound>;
  }
  return (
    

    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-6">
      <ProductCard product={product}></ProductCard>
    </div>
    
  );
};

export default Search;
