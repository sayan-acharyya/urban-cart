
import { Pencil, Trash } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Label } from "../ui/label";

function AddressCard({
    addressInfo,
    handleDeleteAddress,
    handleEditAddress,
    setCurrentSelectedAddress,
    selectedId,
}) {
    return (
        <Card
            onClick={
                setCurrentSelectedAddress
                    ? () => setCurrentSelectedAddress(addressInfo)
                    : undefined
            }
            className={`bg-gray-100 cursor-pointer transition-all duration-200 ${selectedId?._id === addressInfo?._id
                    ? "border-2 border-red-600 shadow-md"
                    : "border border-gray-300 hover:border-red-400"
                }`}
        >

            <CardContent className="grid p-4 gap-4">
                <Label>Address: {addressInfo?.address}</Label>
                <Label>City: {addressInfo?.city}</Label>
                <Label>pincode: {addressInfo?.pincode}</Label>
                <Label>Phone: {addressInfo?.phone}</Label>
                <Label>Notes: {addressInfo?.notes}</Label>
            </CardContent>
            <CardFooter className="p-3 flex justify-between">
                <Button className={"bg-blue-500 hover:bg-blue-600 rounded-lg"} onClick={() => handleEditAddress(addressInfo)}><Pencil />Edit</Button>
                <Button className={"bg-red-500 hover:bg-red-600 rounded-lg"} onClick={() => handleDeleteAddress(addressInfo)}><Trash />Delete</Button>
            </CardFooter>
        </Card>
    );
}

export default AddressCard;
