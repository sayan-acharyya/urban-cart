import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { capturePayment } from "@/store/shop/order-slice";


function PaypalReturnPage() {
    const dispatch = useDispatch();
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const paymentId = params.get("paymentId");
    const payerId = params.get("PayerID");

    useEffect(() => {
        if (paymentId && payerId) {
            const orderId = JSON.parse(sessionStorage.getItem("currentOrderId"));

            dispatch(capturePayment({ paymentId, payerId, orderId })).then((data) => {
                if (data?.payload?.success) {
                    sessionStorage.removeItem("currentOrderId");
                    window.location.href = "/shop/payment-success";
                }
            });
        }
    }, [paymentId, payerId, dispatch]);

    return (
        <Card className="w-full max-w-md mx-auto mt-10 bg-gradient-to-br from-blue-50 to-indigo-100 shadow-lg rounded-2xl border border-indigo-200 animate-pulse">
            <CardHeader className="text-center">
                <div className="flex flex-col items-center space-y-3">
                    <div className="p-3 bg-indigo-200 rounded-full">
                        <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
                    </div>
                    <CardTitle className="text-2xl font-semibold text-indigo-800">
                        Processing Payment...
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className="text-center text-indigo-700 text-sm mt-2">
                Please wait while we confirm your transaction. This may take a few seconds.
            </CardContent>
        </Card>
    );
}

export default PaypalReturnPage;