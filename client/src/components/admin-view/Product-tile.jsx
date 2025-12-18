import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "../ui/button";

const ProductTile = ({
  product,
  setFormData,
  setOpenCreateProductsDialog,
  setCurrentEditedId,
  handleDelete
}) => {
  return (
    <Card className="group w-full max-w-xs mx-auto border border-gray-100 rounded-xl shadow-sm hover:shadow-lg hover:border-gray-200 transition-all duration-300 bg-white">
      <div className="relative">
        {/* Product Image */}
        <img
          src={product?.image}
          alt={product?.title}
          className="w-full h-[200px] object-cover rounded-t-xl transition-transform duration-300 group-hover:scale-105"
        />

        {/* Sale Badge */}
        {product?.salePrice > 0 && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-semibold px-2 py-0.5 rounded-md shadow-sm">
            SALE
          </span>
        )}
      </div>

      <CardContent className="p-3">
        {/* Product Title */}
        <h2 className="text-sm font-semibold text-gray-800 mb-1 truncate">
          {product?.title}
        </h2>

        {/* Price Section */}
        <div className="flex justify-between items-center">
          <span
            className={`${product?.salePrice > 0
                ? "line-through text-gray-400"
                : "text-gray-800"
              } text-sm font-semibold`}
          >
            ${product?.price}
          </span>

          {product?.salePrice > 0 && (
            <span className="text-sm font-bold text-green-600">
              ${product?.salePrice}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex justify-between items-center p-3 border-t border-gray-100 bg-gray-50/50">
        <Button
          onClick={() => {
            setOpenCreateProductsDialog(true);
            setCurrentEditedId(product?._id);
            setFormData(product);
          }}
          className="h-8 text-xs px-3 bg-blue-600 hover:bg-blue-700 transition-all"
        >
          Edit
        </Button>
        <Button
          onClick={() => handleDelete(product?._id)}
          variant="destructive"
          className="h-8 text-xs px-3 bg-red-500 hover:bg-red-600 transition-all"
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductTile;
