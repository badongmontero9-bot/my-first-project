import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function OrderConfirmation() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-12 text-center">
          <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-xl text-gray-600 mb-4">
            Thank you for your purchase
          </p>
          <p className="text-gray-600 mb-8">
            Your order has been successfully placed. We've sent a confirmation
            email with your order details.
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-sm text-gray-600 mb-1">Order Number</p>
                <p className="font-semibold">
                  #{Math.floor(Math.random() * 1000000)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Estimated Delivery</p>
                <p className="font-semibold">5-7 business days</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => navigate('/')}>
              Continue Shopping
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/')}>
              Track Order
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
