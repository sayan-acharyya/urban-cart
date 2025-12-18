import React, { useState } from 'react';
import img from "../../assets/CheckoutBg.png";
import Address from '@/components/shopping-view/Address';
import { useDispatch, useSelector } from 'react-redux';
import UserCartItemsContent from '@/components/shopping-view/Cart-items-content';
import { CircleCheckBig, ListCheck, ListChecks } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { FaPaypal } from "react-icons/fa";
import { toast } from 'sonner';
import { createNewOrder } from '@/store/shop/order-slice';
const CheckoutPage = () => {
  const { cartItems } = useSelector(state => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const { approvalURL } = useSelector((state) => state.shopOrder);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isPaymentStart, setIsPaymemntStart] = useState(false);
  const dispatch = useDispatch();


  const totalCartAmount =
    cartItems && cartItems.items && cartItems.items.length > 0
      ? cartItems.items.reduce(
        (sum, currentItem) =>
          sum +
          (currentItem?.salePrice > 0
            ? currentItem?.salePrice
            : currentItem?.price) *
          currentItem?.quantity,
        0
      )
      : 0;



  function handleInitiatePaypalPayment() {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty. Please add items to proceed");

      return;
    }
    if (currentSelectedAddress === null) {
      toast.error("Please select one address to proceed.")

      return;
    }

    const orderData = {
      userId: user?.id,
      cartId: cartItems?._id,
      cartItems: cartItems.items.map((singleCartItem) => ({
        productId: singleCartItem?.productId,
        title: singleCartItem?.title,
        image: singleCartItem?.image,
        price:
          singleCartItem?.salePrice > 0
            ? singleCartItem?.salePrice
            : singleCartItem?.price,
        quantity: singleCartItem?.quantity,
      })),
      addressInfo: {
        addressId: currentSelectedAddress?._id,
        address: currentSelectedAddress?.address,
        city: currentSelectedAddress?.city,
        pincode: currentSelectedAddress?.pincode,
        phone: currentSelectedAddress?.phone,
        notes: currentSelectedAddress?.notes,
      },
      orderStatus: "pending",
      paymentMethod: "paypal",
      paymentStatus: "pending",
      totalAmount: totalCartAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
      paymentId: "",
      payerId: "",
    };
     
    dispatch(createNewOrder(orderData)).then((data) => {
      console.log(data, "sangam");
      if (data?.payload?.success) {
        setIsPaymemntStart(true);
      } else {
        setIsPaymemntStart(false);
      }
    });
  }


  if (approvalURL) {
    window.location.href = approvalURL;
  }

  return (
    <div className="flex flex-col min-h-screen">

      <div className="relative w-full h-[350px]">
        <img
          src={img}
          alt="Checkout Background"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Optional heading on top of background */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <h1 className="text-white flex items-center justify-center gap-3 text-4xl font-semibold drop-shadow-lg">
            Checkout  <MdOutlineShoppingCartCheckout size={30} className='mt-2 text-xl' />
          </h1>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 p-5'>
        <Address setCurrentSelectedAddress={setCurrentSelectedAddress} />
        <div className='flex flex-col gap-4'>
          {
            cartItems && cartItems.items && cartItems.items.length > 0 ? (
              cartItems.items.map((item) => <UserCartItemsContent cartItem={item} />)
            ) : null
          } <div className="mt-8 space-y-6">
            <div className="flex justify-between">
              <span className="font-bold text-2xl">Total</span>
              <span className="font-bold text-2xl ">${totalCartAmount}</span>
            </div>
          </div>
          <div className="mt-4 w-full">
            <Button
              onClick={handleInitiatePaypalPayment}
              className="w-full py-6 text-lg">
              {isPaymentStart
                ? "Processing Paypal Payment..."
                :  " Checkout with Paypal"}
              <FaPaypal />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
