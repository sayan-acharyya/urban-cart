import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart, StarIcon } from "lucide-react";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Input } from "../ui/input";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { toast, Toaster } from "sonner";
import { setProductDetails } from "@/store/shop/product-slice";
import { Label } from "../ui/label";
import StarRattingComponent from "../common/star-ratting";
import { addReview, getReviews } from "@/store/shop/review-slice";

const Productdetails = ({ open, setOpen, productDetails }) => {
    const [reviewMsg, setReviewMsg] = useState("");
    const [rating, setRating] = useState(0);
    const [liked, setLiked] = useState(false);
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);
    const { cartItems } = useSelector((state) => state.shopCart);
    const { reviews } = useSelector((state) => state.shopReview);

    function handleRatingChange(getRating) {
        console.log(getRating, "getRating");

        setRating(getRating);
    }




    function handleAddtoCart(getCurrentProductId) {
        dispatch(addToCart({
            userId: user?.id,
            productId: getCurrentProductId,
            quantity: 1
        })).then((data) => {
            if (data?.payload?.success) {
                dispatch(fetchCartItems(user?.id));
                toast.success("Product is added to cart")
            }
        })

    }


    function handleDialogClose() {
        setOpen(false);
        dispatch(setProductDetails());
    }
    function handleAddReview() {
        dispatch(
            addReview({
                productId: productDetails?._id,
                userId: user?.id,
                userName: user?.userName,
                reviewMessage: reviewMsg,
                reviewValue: rating,
            })
        )
            .then((data) => {
                const res = data?.payload;

                if (res?.success) {
                    setRating(0);
                    setReviewMsg("");
                    dispatch(getReviews(productDetails?._id));
                    toast.success("Review added successfully!");
                } else {
                    toast.error(res?.message || "You need to buy the product for review");
                }
            })
            .catch(() => {
                toast.error("Network error! Please try again.");
            });
    }



    useEffect(() => {
        if (productDetails !== null) dispatch(getReviews(productDetails?._id));
    }, [productDetails]);

    const averageReview =
        reviews && reviews.length > 0
            ? reviews.reduce((sum, reviewItem) => sum + reviewItem.reviewValue, 0) /
            reviews.length
            : 0;


    console.log(reviews, "reviews");

    return (
        <Dialog open={open} onOpenChange={handleDialogClose}>
            <DialogContent
                className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 p-6 md:p-10 lg:p-12 
        max-w-[95vw] sm:max-w-[85vw] lg:max-w-[70vw] rounded-3xl 
        bg-gradient-to-br from-white via-gray-50 to-green-50 shadow-2xl"
            >
                {/* Left Image Section */}
                <div className="relative flex justify-center items-center rounded-3xl overflow-hidden group">
                    <img
                        src={productDetails?.image}
                        alt={productDetails?.title}
                        className="aspect-square w-full object-cover rounded-3xl transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Floating Badge */}
                    {productDetails?.salePrice > 0 && (
                        <Badge className="absolute top-4 left-4 bg-red-500 text-white text-sm px-3 py-1 rounded-full shadow-md">
                            Sale
                        </Badge>
                    )}
                </div>

                {/* Right Details Section */}
                <div className="flex flex-col justify-between">
                    <div>
                        <DialogHeader>
                            <DialogTitle className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                                {productDetails?.title}
                            </DialogTitle>
                        </DialogHeader>

                        <p className="text-gray-600 text-base leading-relaxed mb-6">
                            {productDetails?.description}
                        </p>

                        {/* Category & Brand */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 mb-6">
                            <p className="text-gray-800 text-sm bg-gray-100 px-4 py-2 rounded-full font-medium">
                                Category: {productDetails?.category}
                            </p>
                            <p className="text-gray-800 text-sm bg-gray-100 px-4 py-2 rounded-full font-medium">
                                Brand: {productDetails?.brand}
                            </p>
                        </div>

                        {/* Pricing */}
                        <div className="flex items-center gap-4 mt-4">
                            <p
                                className={`text-3xl font-bold ${productDetails?.salePrice > 0
                                    ? "text-gray-400 line-through"
                                    : "text-gray-900"
                                    }`}
                            >
                                ${productDetails?.price}
                            </p>

                            {productDetails?.salePrice > 0 && (
                                <p className="text-4xl font-extrabold text-green-600">
                                    ${productDetails.salePrice}
                                </p>

                            )}

                        </div>
                        <div className="flex items-center gap-0.5 mt-5">
                            <StarRattingComponent rating={averageReview} />
                            <span className="text-muted-foreground">
                                ({averageReview.toFixed(1)})
                            </span>
                        </div>

                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 mt-10">

                        {/* Gradient Add to Cart Button */}
                        {productDetails?.totalStock === 0 ? (
                            <Button className="w-full opacity-60 cursor-not-allowed">
                                Out of Stock
                            </Button>
                        ) : (
                            <Button
                                className="w-full bg-green-500"
                                onClick={() =>
                                    handleAddtoCart(
                                        productDetails?._id,
                                        productDetails?.totalStock
                                    )
                                }
                            >
                                Add to Cart
                            </Button>
                        )}



                    </div>
                    <Separator className={"mt-4"} />
                    <div className="max-h-[300px] overflow-auto">
                        <h2 className="text-xl font-bold mb-4 p-2">Reviews</h2>
                        <div className="grid gap-6">
                            {reviews && reviews.length > 0 ? (
                                reviews.map((reviewItem) => (
                                    <div className="flex gap-4">
                                        <Avatar className="w-10 h-10 border">
                                            <AvatarFallback className={"bg-pink-600 text-white"}>
                                                {reviewItem?.userName[0].toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="grid gap-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-bold">{reviewItem?.userName}</h3>
                                            </div>
                                            <div className="flex items-center gap-0.5">
                                                <StarRattingComponent rating={reviewItem?.reviewValue} />
                                            </div>
                                            <p className="text-muted-foreground">
                                                {reviewItem.reviewMessage}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <h1>No Reviews</h1>
                            )}
                        </div>

                        <div className="mt-6 flex  flex-col gap-2">
                            <Label>Write a Review</Label>
                            <div className="flex gap-2">
                                <StarRattingComponent rating={rating}
                                    handleRatingChange={handleRatingChange} />
                            </div>
                            <Input
                                name="reviewMsg"
                                value={reviewMsg}
                                onChange={(event) => setReviewMsg(event.target.value)}
                                placeholder="Write a review..."
                                className={"rounded-2xl"}

                            />
                            <Button
                                onClick={handleAddReview}
                                disabled={reviewMsg.trim() === ""}
                                className="text-lg bg-gradient-to-r from-green-500 to-yellow-500 hover:from-green-500 hover:to-yellow-600 
                                text-white font-semibold px-6 rounded-xl shadow-md hover:shadow-lg transition-all">
                                submit
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default Productdetails;
