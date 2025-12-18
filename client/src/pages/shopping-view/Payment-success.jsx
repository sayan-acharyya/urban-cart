import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PaymentSuccessCard = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gradient-to-br from-green-50 to-emerald-100">
      <Card className="p-10 shadow-xl border border-green-200 rounded-2xl bg-white/90 backdrop-blur-md transition-transform duration-300 hover:scale-[1.02]">
        <CardHeader className="p-0 flex flex-col items-center space-y-4">
          <div className="bg-green-100 p-4 rounded-full">
            <CheckCircle2 className="h-12 w-12 text-green-600 animate-bounce" />
          </div>
          <CardTitle className="text-3xl font-bold text-green-700 text-center">
            Payment Successful!
          </CardTitle>
        </CardHeader>

        <CardContent className="text-center mt-3 text-green-700">
          <p>Your payment has been completed successfully. You can now view your orders.</p>

          <Button
            className="mt-6 bg-green-600 hover:bg-green-700 text-white rounded-full px-6 py-2 text-base shadow-md transition-transform hover:scale-105"
            onClick={() => navigate("/shop/account")}
          >
            View Orders
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentSuccessCard;
