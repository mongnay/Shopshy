import React from "react";

const ProductsData = [
  {
  id: 1,
  img: Img1,
  tittles: Women Ethnic,
  rating: 5.0,
  color: White,
  autoDelay: 0,
  },
  {
   id: 2,
  img: Img2,
  tittles: Women Eastern,
  rating: 4.5,
  color: Red,
  autoDelay: 200, 
  },
  {
    id: 3,
  img: Img3,
  tittles: Googles,
  rating: 4.7,
  color: Brown,
  autoDelay: 400,
  },
  {
    id: 4,
  img: Img4,
  tittles: Printed-Tshirt,
  rating: 4.4,
  color: Yellow,
  autoDelay: 600,
  },
  {
    id: 5,
  img: Img5,
  tittles: Original-Tshirt,
  rating: 4.5,
  color: Pink,
  autoDelay: 800,
  },
  ];
const Products = () => {
  return (
  <div className="mt-14 mb-12">
    <div className="container">
      {/* Header Section */}
      <div className="text-center mb-10 max-w-[600px] mx-auto">
        <p className="text-sm text-primary ">Top Sell Products For You</p>
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="text-xs texy-gray-400">lorem ipsum</p>
      </div>
      {/* Body Section */}
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
          
          {/* Card Section */}
          {
            ProductsData.map((data) => (
            <div></div>
            ))
          }
          
        </div>
      </div>
    </div>
  </div>
  );
};

export default Products;