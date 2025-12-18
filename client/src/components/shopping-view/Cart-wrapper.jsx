
import { ShoppingCart } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import UserCartItemsContent from './Cart-items-content';
import { useNavigate } from 'react-router-dom';



function UserCartWrapper({ cartItems, setOpenCartSheet }) {
    const navigate = useNavigate();

    const totalCartAmount =
        cartItems && cartItems.length > 0
            ? cartItems.reduce(
                (sum, currentItem) =>
                    sum +
                    (currentItem?.salePrice > 0
                        ? currentItem?.salePrice
                        : currentItem?.price) *
                    currentItem?.quantity,
                0
            )
            : 0;

    return (
        <SheetContent className={"sm:max-w-md p-5"}>
            <SheetHeader>
                <SheetTitle className={"flex gap-2"}>Your Cart<ShoppingCart /></SheetTitle>
            </SheetHeader>
            <div className='mt-8  space-y-4'>
                {
                    cartItems && cartItems.length > 0 ?
                        cartItems.map(item => <UserCartItemsContent cartItem={item} />) : null
                }
            </div>
            <div className='mt-8 space-y-4'>
                <div className='flex justify-between '>
                    <span className='font-bold '>Total</span>
                    <span className='font-bold '>${totalCartAmount}</span>
                </div>
            </div>
            <Button

                onClick={() => {
                    setOpenCartSheet(false)
                    navigate("/shop/checkout")
                }}
                className={"w-full  mt-6 bg-green-500 hover:bg-green-700 text-[19px]"}>Checkout</Button>
        </SheetContent>
    );
}

export default UserCartWrapper;