import React from "react";
import { DashboardOrder } from "@/lib/dashboardData";

interface OrderReceiptProps {
  order: DashboardOrder;
}

export const OrderReceipt: React.FC<OrderReceiptProps> = ({ order }) => {
  const printDate = new Date().toLocaleString();
  const subtotal = order.totalAmount;
  const deliveryFee = 500;
  const grandTotal = subtotal + deliveryFee;

  return (
    <div className="bg-white text-black p-8 font-mono text-[12px] leading-tight max-w-[800px] mx-auto border border-gray-200">
      {/* Header */}
      <div className="text-center mb-6 border-b border-black pb-4">
        <h1 className="text-2xl font-bold tracking-tighter uppercase mb-1">EDAH-PHARMA</h1>
        <p className="font-bold">Pharmacie Riviera</p>
        <p>Cocody, Riviera 3, Abidjan</p>
        <p>Contact: +225 27 22 23 24 25</p>
      </div>

      {/* Order Meta */}
      <div className="grid grid-cols-2 gap-4 mb-6 text-[10px] uppercase font-bold">
        <div>
          <p>Order Number: <span className="text-sm">#{order.id}</span></p>
          <p>Print Date: {printDate}</p>
        </div>
        <div className="text-right">
          <p>Customer: {order.customerName}</p>
          <p>Phone: {order.customerPhone}</p>
        </div>
      </div>

      {/* Itemized List */}
      <table className="w-full mb-6 border-collapse">
        <thead>
          <tr className="border-b-2 border-black text-left uppercase text-[10px]">
            <th className="py-2 px-1 w-12">Qty</th>
            <th className="py-2 px-1">Item Description</th>
            <th className="py-2 px-1 text-right">Unit Price</th>
            <th className="py-2 px-1 text-right">Line Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.id} className="border-b border-gray-300">
              <td className="py-2 px-1">{item.quantity}</td>
              <td className="py-2 px-1">
                {item.name} {item.requiresPrescription && <span className="font-black">[Rx]</span>}
              </td>
              <td className="py-2 px-1 text-right">{item.price.toLocaleString()}</td>
              <td className="py-2 px-1 text-right">{(item.quantity * item.price).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="ml-auto w-1/2 space-y-1 text-sm font-bold uppercase">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>{subtotal.toLocaleString()} FCFA</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery Fee:</span>
          <span>{deliveryFee.toLocaleString()} FCFA</span>
        </div>
        <div className="flex justify-between border-t-2 border-black pt-1 text-base">
          <span>Grand Total:</span>
          <span>{grandTotal.toLocaleString()} FCFA</span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-black text-center">
        <div className="flex justify-center mb-4">
          {/* QR Code Placeholder */}
          <div className="w-20 h-20 border-2 border-black p-1">
             <div className="w-full h-full bg-black flex flex-col items-center justify-center p-1">
                <div className="grid grid-cols-4 gap-0.5 w-full h-full">
                   {[...Array(16)].map((_, i) => (
                      <div key={i} className={`w-full h-full ${Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'}`} />
                   ))}
                </div>
             </div>
          </div>
        </div>
        
        <p className="font-bold mb-6 italic">"Thank you for trusting EDAH-PHARMA - Your health, our priority."</p>
        
        <div className="flex justify-between items-end mt-12 mx-8">
           <div className="text-left">
              <p className="text-[10px] opacity-70 mb-1 font-bold">Digital ID: {order.id.split('-')[1] || order.id}</p>
              <div className="w-32 h-0.5 bg-black/20" />
           </div>
           <div className="text-right">
              <p className="mb-2 uppercase">Pharmacist Signature</p>
              <div className="w-48 border-b-2 border-black" />
           </div>
        </div>
      </div>

      {/* Print-only CSS style */}
      <style>{`
        @media screen {
          .printable-only { display: none; }
        }
        @media print {
          body * { visibility: hidden; }
          .printable-content, .printable-content * { visibility: visible; }
          .printable-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            margin: 0;
            padding: 20px;
            background: white !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>
    </div>
  );
};
