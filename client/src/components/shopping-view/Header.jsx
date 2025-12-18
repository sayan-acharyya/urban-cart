import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { HousePlug, LogOut, Menu, ShoppingCart, UserCog } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Button } from '../ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { shoppingViewHeaderMenuItems } from '@/config';
import { Label } from '../ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { logoutUser } from '@/store/auth-slice';
import { toast } from 'sonner';
import UserCartWrapper from './Cart-wrapper';
import { fetchCartItems } from '@/store/shop/cart-slice';

function MenuItems() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  function handleNavigate(getCurrentMenuItem) {
    sessionStorage.removeItem("filters");
    const currentFilter =
      getCurrentMenuItem.id !== "home" &&
        getCurrentMenuItem.id !== "products" &&
        getCurrentMenuItem.id !== "search"
        ? {
          category: [getCurrentMenuItem.id],
        }
        : null;

    sessionStorage.setItem("filters", JSON.stringify(currentFilter));

    location.pathname.includes("listing") && currentFilter !== null
      ? setSearchParams(
        new URLSearchParams(`?category=${getCurrentMenuItem.id}`)
      )
      : navigate(getCurrentMenuItem.path);
  }

  return <nav className="flex flex-col mb-3 lg:mb-0 lg:items-center gap-6 lg:flex-row">
    {shoppingViewHeaderMenuItems.map((menuItem) => (
      <Link to={menuItem.path}
        onClick={() => handleNavigate(menuItem)}
        className="text-sm font-medium cursor-pointer "
        key={menuItem.id}
      >
        <h1 className='lg:hover:border-b-4 lg:border-yellow-300'>  {menuItem.label}</h1>
      </Link>
    ))}
  </nav>
}

function HeaderRightContent() {
  const { user } = useSelector((state) => state.auth);
  const [openCartSheet, setOpenCartSheet] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems } = useSelector(state => state.shopCart);

  function handleLogout() {
    dispatch(logoutUser());
    toast.success("Logout Successfully")
  }

  useEffect(() => {
    dispatch(fetchCartItems(user?.id));
  }, [dispatch])



  return (
    <div className=" flex  items-center gap-5">
      {/* Cart Button */}
      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)}>
        <Button
          onClick={() => setOpenCartSheet(true)}
          variant="ghost"
          size="icon"
          className="relative rounded-full bg-white/90 hover:bg-white shadow-md transition-all duration-200"
        >
          <ShoppingCart className="w-6 h-6 text-gray-800" />
          {cartItems?.items?.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center shadow">
              {cartItems.items.length}
            </span>
          )}
          <span className="sr-only">User cart</span>
        </Button>

        <UserCartWrapper
          setOpenCartSheet={setOpenCartSheet}
          cartItems={cartItems && cartItems.items && cartItems?.items.length > 0 ? cartItems?.items : []} />
      </Sheet>

      {/* Profile Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="focus:outline-none">
            <Avatar className="h-11 w-11 border-2 border-gray-300 hover:border-yellow-400 transition-all duration-200">
              <AvatarFallback className="bg-gradient-to-br from-pink-500 to-yellow-400 text-white font-bold">
                {user?.userName?.[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side="right"
          className="w-56 rounded-xl shadow-lg border border-gray-200"
        >
          <DropdownMenuLabel className="text-gray-600">
            Logged in as <span className="font-semibold text-gray-900">{user?.userName}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => navigate("/shop/account")}
            className="cursor-pointer hover:text-green-600"
          >
            <UserCog className="mr-2 h-4 w-4" />
            Account
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 hover:text-red-700">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}



const ShoppingHeader = () => {

  const { isAuthenticated } = useSelector(state => state.auth);


  return (
    <header className='sticky top-0 z-40 w-full border-b bg-background'>
      <div className='flex h-16 items-center justify-between px-4 md:px-6'>
        <Link to="/shop/home" className="flex items-center text-green-600 gap-1.5">
          <ShoppingCart className="h-7 w-7  " />
          <span className="font-bold text-2xl">
            <span className="text-green-400">Urban</span>
            <span className="text-yellow-400">Cart</span>
          </span>
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant={"outline"} size={"icon"} className={"lg:hidden"}>
              <Menu className='h-6 w-6' />
              <span className='sr-only'>Toggle header menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side='left' className={"w-full max-w-xs p-5 "}>
            <MenuItems />
            <HeaderRightContent />
          </SheetContent>
        </Sheet>

        <div className='hidden lg:block'>
          <MenuItems />
        </div>
        <div className='hidden lg:block'>
          <HeaderRightContent />
        </div>

      </div>
    </header>
  )
}

export default ShoppingHeader