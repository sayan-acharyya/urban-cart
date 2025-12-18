import React, { useEffect, useRef } from 'react'
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { ClipboardPlus, FileIcon, Ghost, ImagePlus, UploadCloudIcon, XIcon } from 'lucide-react';
import { Button } from '../ui/button';
import axios from 'axios';
import { toast } from 'sonner';
import { Skeleton } from '../ui/skeleton';
const Imageupload = ({ imageFile, setImageFile, uploadedImageUrl, setUploadedImageUrl, setImageLoadingState, imageLoadingState ,isEditMode}) => {

    const inputRef = useRef(null);

    function handleImageFileChange(event) {
        console.log(event.target.files);
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setImageFile(selectedFile);
        }

    }

    function handelDragOver(event) {
        event.preventDefault();

    }

    function handelDrop(event) {
        event.preventDefault();
        const droppedFile = event.dataTransfer.files?.[0];
        if (droppedFile) setImageFile(droppedFile);
    }

    function handelRemoveImage() {
        setImageFile(null);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    }

    async function uploadImageToCloudinary() {
        setImageLoadingState(true);
        const data = new FormData();
        data.append("my_file", imageFile);
        const response = await axios.post(
            "http://localhost:4000/api/admin/products/upload-image",
            data
        );
        console.log(response, "response");

        if (response?.data?.success) {
            setUploadedImageUrl(response.data.result.url);
            setImageLoadingState(false);

        }
    }

    useEffect(() => {
        if (imageFile !== null) uploadImageToCloudinary();
    }, [imageFile])


    return (
        <div className='w-full max-w-md mx-auto'>
            <Label className={"text-lg font-semibold mb-2   ml-5 flex gap-2 "}>Upload Image <ImagePlus size={17} className='mt-1' /></Label>
            <div
                onDragOver={handelDragOver}
                onDrop={handelDrop}
                className={`${isEditMode? "opacity-60":""}border-2 border-dashed rounded-lg p-4 mx-5`}>
                <Input
                    id="image-upload"
                    type={"file"}
                    className={"mx-5 hidden w-[90%]"}
                    ref={inputRef}
                    onChange={handleImageFileChange}
                    disabled={isEditMode}
                />
                {
                    !imageFile ? (
                        <Label htmlFor="image-upload" className={`${isEditMode? 'cursor-not-allowed':''} flexx flex-col items-center justify-center h-32 cursor-pointer`}>
                            <UploadCloudIcon className='w-10 h-10 text-muted-foreground mb-2' />
                            <span>Drag & drop or Click to upload image</span>
                        </Label>
                    ) :

                        imageLoadingState ? (
                            <div className="flex items-center gap-3 p-3 border rounded-xl shadow-sm">
                                <Skeleton className="h-10 w-10 rounded-md bg-gray-200" />
                                <div className="flex-1">
                                    <Skeleton className="h-4 w-3/4 mb-2 bg-gray-200" />
                                    <Skeleton className="h-3 w-1/2 bg-gray-200" />
                                </div>
                                <Skeleton className="h-8 w-20 rounded-md bg-gray-200" />
                            </div>
                        ) : (
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center '>
                                    <FileIcon className='w-8 h-8 text-primary mr-2 ' />
                                </div>
                                <p className='text-sm font-semibold '>{imageFile.name}</p>
                                <Button variant={"ghost"} onClick={handelRemoveImage} >
                                    <XIcon className='w-4 h-4 ' />
                                    <span>Remove File</span>
                                </Button>
                            </div>
                        )
                }
            </div>
        </div>
    )
}

export default Imageupload; 