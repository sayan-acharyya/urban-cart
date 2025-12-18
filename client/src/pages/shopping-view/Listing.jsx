import Filter from '@/components/shopping-view/Filter'
import { Footer } from '@/components/shopping-view/Footer'
import ShoppingProductTile from '@/components/shopping-view/Product-Tile'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { sortOptions } from '@/config'
import { fetchAllFilteredProducts, fetchProductDetails } from '@/store/shop/product-slice'
import { ArrowUpDownIcon, Search } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Input } from '@/components/ui/input'
import { useSearchParams } from 'react-router-dom'
import Productdetails from '@/components/shopping-view/product-details'
import { addToCart, fetchCartItems } from '@/store/shop/cart-slice'
import { toast } from 'sonner'

function createSearchParamsHelper(filterParams) {
  const queryParams = [];

  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      const paramValue = value.join(',')

      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`)
    }
  }
  return queryParams.join('&');
}


const Listing = () => {

  const dispatch = useDispatch();
  const { productList, productDetails } = useSelector(state => state.shopProducts);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(null);
  const [searchQuery, setSearchQuery] = useState(''); // 🔍 new state for search
  const { cartItems } = useSelector((state) => state.shopCart);
  const [searchParams, setSearchParams] = useSearchParams();
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const { user } = useSelector(state => state.auth);

  const categorySearchParam = searchParams.get("category");

  function handleSort(value) {
    setSort(value);
  }

  useEffect(() => {
    if (filters !== null && sort !== null)
      dispatch(
        fetchAllFilteredProducts({ filterParams: filters, sortParams: sort })
      );
  }, [dispatch, sort, filters]);


  // 🔍 Filter products based on search
  const filteredProducts = productList?.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleFilter(getSectionId, getCurrentOptions) {

    let copyFilters = { ...filters };
    const indexofCurrentSection = Object.keys(copyFilters).indexOf(getSectionId);

    if (indexofCurrentSection === -1) {
      copyFilters = {
        ...copyFilters,
        [getSectionId]: [getCurrentOptions]
      }
    } else {
      const indexOfCurrentOption = copyFilters[getSectionId].indexOf(getCurrentOptions);

      if (indexOfCurrentOption === -1) {
        copyFilters[getSectionId].push(getCurrentOptions);
      } else {
        copyFilters[getSectionId].splice(indexOfCurrentOption, 1);
      }
    }

    setFilters(copyFilters)
    sessionStorage.setItem('filters', JSON.stringify(copyFilters));

  }

  useEffect(() => {
    setSort("price-lowtohigh");
    setFilters(JSON.parse(sessionStorage.getItem('filters')) || {})
  }, [categorySearchParam]);


  useEffect(() => {
    if (filters && Object.keys(filters).length > 0) {
      const createQueryString = createSearchParamsHelper(filters)
      setSearchParams(new URLSearchParams(createQueryString))
    }
  }, [filters])



  function handleGetProductDetails(getCurrentProductId) {

    dispatch(fetchProductDetails(getCurrentProductId))
  }

  useEffect(() => {

    if (productDetails !== null) setOpenDetailsDialog(true)
  }, [productDetails]);


  function handleAddtoCart(getCurrentProductId) {
    let getCartItems = cartItems.items || [];

    if (getCartItems.length) {
      const indexOfCurrentItem = getCartItems.findIndex(
        (item) => item.productId === getCurrentProductId
      );
      if (indexOfCurrentItem > -1) {
        const getQuantity = getCartItems[indexOfCurrentItem].quantity;
        if (getQuantity + 1 > getTotalStock) {
             toast.error(`Only ${getQuantity} quantity can be added for this item`);

          return;
        }
      }
    }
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






  return (
    <>
      <div className='grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 p-4 md:p-6'>
        <Filter filters={filters} handleFilter={handleFilter} />
        <div className='bg-background w-full rounded-lg shadow-sm'>
          <div className='p-4 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
            <div className='flex flex-col md:flex-row md:items-center gap-3 w-full'>
              <h2 className='text-lg font-bold'>
                All Products
              </h2>

              {/* 🔍 Search Bar */}
              <div className="relative w-full md:w-1/2">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by title or category..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className='flex items-center gap-3 justify-between md:justify-end'>
              <span className='text-muted-foreground  '>
                {filteredProducts?.length} <span>Products</span>
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant={"outline"} size={"sm"} className={"flex items-center gap-1"}>
                    <ArrowUpDownIcon className='h-4 w-4' />
                    <span>Sort by</span>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className={"w-[200px]"}>
                  <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                    {sortOptions.map((sortItem) => (
                      <DropdownMenuRadioItem value={sortItem.id} key={sortItem.id}>
                        {sortItem.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4'>
            {
              filteredProducts && filteredProducts.length > 0 ?
                filteredProducts.map((productItem) => (
                  <ShoppingProductTile
                    product={productItem}
                    key={productItem._id}
                    handleGetProductDetails={handleGetProductDetails}
                    handleAddtoCart={handleAddtoCart}
                  />
                )) :
                <p className="text-center text-muted-foreground col-span-full py-10">
                  No products found.
                </p>
            }
          </div>
        </div>
        <Productdetails open={openDetailsDialog} setOpen={setOpenDetailsDialog} productDetails={productDetails} />
      </div>
      <Footer />
    </>
  )
}

export default Listing
