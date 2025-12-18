import Imageupload from '@/components/admin-view/Image-upload'
import ProductTile from '@/components/admin-view/Product-tile'
import CommonForm from '@/components/common/form'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { addProductFormElements } from '@/config'
import { addNewProduct, deleteProduct, editProduct, fetchAllProducts } from '@/store/admin/product-slice'
import { BadgePlus, ClipboardPlus } from 'lucide-react'
import React, { Fragment, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'

const initialFormData = {
  image: null,
  title: '',
  description: '',
  category: '',
  brand: '',
  price: '',
  salePrice: '',
  totalStock: '',
}

const AdminProducts = () => {
  const [openCreateProductsDialog, setOpenCreateProductsDialog] = useState(false)
  const [formData, setFormData] = useState(initialFormData);
  const [imageFile, setImageFile] = useState(null)
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const [currentEditedId, setCurrentEditedId] = useState(null);
  const { productList } = useSelector(state => state.adminProducts)
  const dispatch = useDispatch();

  function onSubmit(e) {

    event.preventDefault();

    currentEditedId !== null
      ? dispatch(
        editProduct({
          id: currentEditedId,
          formData,
        })
      ).then((data) => {
        console.log(data, "edit");

        if (data?.payload?.success) {
          dispatch(fetchAllProducts());
          setFormData(initialFormData);
          setOpenCreateProductsDialog(false);
          setCurrentEditedId(null);
          toast.success("Product Edited Successfully")
        }
      }) :
      dispatch(addNewProduct({
        ...formData,
        image: uploadedImageUrl
      })).then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchAllProducts());
          setImageFile(null);
          setFormData(initialFormData);
          setOpenCreateProductsDialog(false);
          toast.success("Product added Successfully");
        }
      })
  }

  function isFormValid() {
    return Object.keys(formData)
      .filter((currentKey) => currentKey !== "averageReview")
      .map((key) => formData[key] !== "")
      .every((item) => item);
  }

  function handleDelete(getCurrentProductId) {
    dispatch(deleteProduct(getCurrentProductId)).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllProducts());
      }
    });
  }

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  return (
    <Fragment>
      {/* Top Action Bar */}
      <div className="mb-6 w-full flex justify-end">
        <Button
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 shadow-md transition-all rounded-lg"
          onClick={() => setOpenCreateProductsDialog(true)}
        >
          <BadgePlus className="h-4 w-4" /> Add New Product
        </Button>
      </div>
 
      {/* Product Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {productList && productList.length > 0
          ? productList.map((productItem) => (
            <ProductTile key={productItem._id}
              product={productItem}
              setCurrentEditedId={setCurrentEditedId}
              setOpenCreateProductsDialog={setOpenCreateProductsDialog}
              setFormData={setFormData}
              handleDelete={handleDelete}
            />
          ))
          : <p className="text-gray-500 text-center col-span-full mt-10">No products found.</p>
        }

        {/* Add Product Drawer */}
        <Sheet
          open={openCreateProductsDialog}
          onOpenChange={() => {
            setOpenCreateProductsDialog(false)
            setCurrentEditedId(null)
            setFormData(initialFormData)
          }}
        >
          <SheetContent
            side="right"
            className="overflow-auto w-full sm:max-w-md bg-gray-50 p-0 shadow-xl border-l border-gray-200"
          >
            <SheetHeader className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 z-10">
              <SheetTitle className="text-lg flex items-center gap-2 font-semibold text-gray-800">
                {currentEditedId !== null ? 'Edit Product' : ' Add New Product'}   <ClipboardPlus size={18} className="text-indigo-600" />
              </SheetTitle>
            </SheetHeader>

            <div className="px-6 py-5 space-y-6">
              <Imageupload
                imageFile={imageFile}
                setImageFile={setImageFile}
                uploadedImageUrl={uploadedImageUrl}
                setUploadedImageUrl={setUploadedImageUrl}
                setImageLoadingState={setImageLoadingState}
                imageLoadingState={imageLoadingState}
                isEditMode={currentEditedId !== null}
              />

              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <CommonForm
                  formControls={addProductFormElements}
                  formData={formData}
                  setFormData={setFormData}
                  buttonText={currentEditedId !== null ? 'Edit ' : ' Add '}
                  onSubmit={onSubmit}
                  isBtnDisabled={!isFormValid()}
                />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </Fragment>
  )
}

export default AdminProducts
