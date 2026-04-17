
import { useState } from "react";
import { 
  ArrowLeft, 
  Search, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Truck,
  User,
  MapPin,
  ShoppingBag,
  CreditCard,
  Printer,
  Download
} from "lucide-react";
import { OrderReceipt } from "@/components/PharmacyDashboard/OrderReceipt";
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import { useParams, useNavigate } from "react-router-dom";

const OrderDetailView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, checklistStates, updateChecklist, updateOrderStatus, validateOrderRx } = useDashboard();
  
  const order = orders.find(o => o.id === id);
  const [zoom, setZoom] = useState(1);

  if (!order) return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <AlertCircle size={48} className="text-destructive mb-4" />
      <h2 className="text-xl font-black italic">Order Not Found</h2>
      <button onClick={() => navigate("/pharmacy-dashboard/orders")} className="mt-4 text-primary font-bold hover:underline">
        Back to Orders
      </button>
    </div>
  );

  const orderChecklist = checklistStates[order.id] || {};
  const isPrescriptionRequired = order.items.some(i => i.requiresPrescription);
  
  // Calculate if all items are checked
  const allItemsChecked = order.items.every(item => orderChecklist[item.id]);
  const protocolTasks = [
    "Verify medication expiry dates",
    "Include printed invoice/receipt",
    "Ensure prescription is returned to patient",
    "Apply security seal to delivery bag",
    "Verify Cash Advance from Rider"
  ];
  const allProtocolChecked = protocolTasks.every(task => orderChecklist[task]);

  const onBack = () => navigate("/pharmacy-dashboard/orders");

  return (
    <div className="space-y-6">
      <div className="no-print">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center hover:bg-muted/80 transition-all border border-border"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black italic">{order.id}</h1>
                <span className={cn(
                  "px-2 py-0.5 rounded-lg text-[10px] font-black uppercase border",
                  order.status === 'New' ? 'bg-info/10 text-info border-info/20' :
                  order.status === 'Preparing' ? 'bg-warning/10 text-warning border-warning/20' :
                  order.status === 'Ready' ? 'bg-success/10 text-success border-success/20' :
                  'bg-muted text-muted-foreground border-border'
                )}>
                  {order.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-medium">Received {order.elapsedTime}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => window.print()}
              className="h-11 px-4 bg-muted text-foreground border border-border rounded-xl text-xs font-bold hover:bg-muted/80 transition-all flex items-center gap-2"
            >
              <Printer size={16} /> Print Receipt
            </button>
            <button 
              className="h-11 px-4 bg-muted text-foreground border border-border rounded-xl text-xs font-bold hover:bg-muted/80 transition-all flex items-center gap-2"
            >
              <Download size={16} /> Download PDF
            </button>
            {order.status === 'New' && (
              <>
                <button 
                  onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                  className="h-11 px-6 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl text-xs font-bold hover:bg-destructive/15 transition-all"
                >
                  Refuse Order
                </button>
                <button 
                  onClick={() => updateOrderStatus(order.id, 'Preparing')}
                  className="h-11 px-8 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all"
                >
                  Accept & Start Preparation
                </button>
              </>
            )}
            {order.status === 'Ready' && (
              <button 
                onClick={() => updateOrderStatus(order.id, 'Completed')}
                className="h-11 px-8 bg-success text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all"
              >
                Complete Handoff
              </button>
            )}
          </div>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Prescription & Items */}
        <div className="lg:col-span-7 space-y-8">
          {/* Prescription Viewer */}
          {isPrescriptionRequired && (
            <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-card">
              <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30">
                <div className="flex items-center gap-2 text-info">
                  <AlertCircle size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Verify Prescription</span>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))} className="p-1.5 hover:bg-muted rounded-lg"><ZoomOut size={14} /></button>
                  <button onClick={() => setZoom(z => Math.min(z + 0.2, 2))} className="p-1.5 hover:bg-muted rounded-lg"><ZoomIn size={14} /></button>
                  <button className="p-1.5 hover:bg-muted rounded-lg"><Maximize2 size={14} /></button>
                </div>
              </div>
              <div className="relative aspect-[4/3] bg-muted/50 overflow-auto flex items-center justify-center p-4">
                <img 
                  src={order.prescriptionUrl} 
                  alt="Prescription" 
                  className="max-w-none transition-transform duration-200 shadow-elevated"
                  style={{ transform: `scale(${zoom})` }}
                />
              </div>
              <div className="p-4 border-t border-border flex gap-3">
                 <button 
                   onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                   className="flex-1 py-3 bg-destructive/10 text-destructive rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
                 >
                   <XCircle size={14} strokeWidth={3} /> Reject Rx
                 </button>
                 <button 
                   onClick={() => validateOrderRx(order.id)}
                   className="flex-1 py-3 bg-success/10 text-success rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
                 >
                   <CheckCircle2 size={14} strokeWidth={3} /> Validate Rx
                 </button>
              </div>
            </div>
          )}

          {/* Items Table */}
          <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-card">
             <div className="p-6 border-b border-border">
               <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                 <ShoppingBag size={16} className="text-primary" />
                 Ordered Items
               </h3>
             </div>
             <table className="w-full text-left">
               <thead className="bg-muted/30 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
                 <tr>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4">Item Name</th>
                   <th className="px-6 py-4">Type</th>
                   <th className="px-6 py-4">Qty</th>
                   <th className="px-6 py-4 text-right">Price</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-border">
                  {order.items.map(item => (
                    <tr key={item.id} className="group hover:bg-muted/20">
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => updateChecklist(order.id, item.id, !orderChecklist[item.id])}
                          className={cn(
                            "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                            orderChecklist[item.id] ? "bg-success border-success text-white" : "border-border hover:border-primary/50"
                          )}
                        >
                          {orderChecklist[item.id] && <CheckCircle2 size={14} strokeWidth={3} />}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold">{item.name}</span>
                      </td>
                      <td className="px-6 py-4">
                        {item.requiresPrescription ? (
                          <span className="text-[9px] font-black border border-warning/30 bg-warning/10 text-warning px-1.5 py-0.5 rounded">Rx</span>
                        ) : (
                          <span className="text-[9px] font-black border border-border bg-muted text-muted-foreground px-1.5 py-0.5 rounded">OTC</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">x{item.quantity}</td>
                      <td className="px-6 py-4 text-right text-sm font-black italic">{item.price.toLocaleString()}</td>
                    </tr>
                  ))}
               </tbody>
             </table>
             <div className="p-6 bg-muted/30 border-t border-border space-y-2">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-bold">{order.totalAmount.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                  <span>Service Fee</span>
                  <span className="font-bold">500 FCFA</span>
                </div>
                <div className="flex justify-between text-lg font-black italic text-foreground pt-2 border-t border-border">
                  <span>Order Total</span>
                  <span>{(order.totalAmount + 500).toLocaleString()} FCFA</span>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Customer & Action Area */}
        <div className="lg:col-span-5 space-y-8">
           {/* Customer Card */}
           <div className="bg-card border border-border rounded-3xl p-6 shadow-card space-y-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Customer Info</h3>
              <div className="flex items-center gap-4">
                 <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <User size={28} />
                 </div>
                 <div>
                    <p className="text-lg font-black italic">{order.customerName}</p>
                    <p className="text-sm font-bold text-muted-foreground">{order.customerPhone}</p>
                 </div>
              </div>
              <div className="space-y-4 pt-4 border-t border-border">
                 <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                       <p className="text-[10px] font-black uppercase text-muted-foreground mb-1">Delivery Address</p>
                       <p className="text-sm font-bold leading-relaxed">{order.address}</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-3">
                    <CreditCard size={18} className="text-muted-foreground shrink-0 mt-0.5" />
                    <div>
                       <p className="text-[10px] font-black uppercase text-muted-foreground mb-1">Payment Method</p>
                       <p className="text-sm font-bold">Cash on Delivery (COD)</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* Packer's Checklist */}
           <div className="bg-primary/5 border border-primary/10 rounded-3xl p-6 shadow-card">
              <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 mb-6">
                 <CheckCircle2 size={18} className="text-primary" />
                 Packaging Protocol
              </h3>
              <div className="space-y-4">
                 {protocolTasks.map((task, i) => (
                   <label key={i} className="flex items-center gap-4 p-3 bg-card border border-border rounded-2xl cursor-pointer hover:border-primary/30 transition-all select-none group">
                     <div className={cn(
                       "w-5 h-5 rounded-md border-2 relative flex items-center justify-center transition-all",
                       orderChecklist[task] ? "bg-primary border-primary" : "border-border group-hover:border-primary/50"
                     )}>
                        <input 
                          type="checkbox" 
                          checked={!!orderChecklist[task]}
                          onChange={() => updateChecklist(order.id, task, !orderChecklist[task])}
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                        />
                        <CheckCircle2 size={12} className={cn("text-white transition-opacity", orderChecklist[task] ? "opacity-100" : "opacity-0")} />
                     </div>
                     <span className={cn("text-xs font-bold transition-colors", orderChecklist[task] ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{task}</span>
                   </label>
                 ))}
              </div>
              <button 
                disabled={!allItemsChecked || !allProtocolChecked || order.status !== 'Preparing'}
                onClick={() => updateOrderStatus(order.id, 'Ready')}
                className="w-full mt-6 py-4 bg-primary text-primary-foreground rounded-2xl text-sm font-black italic shadow-lg shadow-primary/20 hover:shadow-xl transition-all disabled:opacity-50 disabled:grayscale disabled:shadow-none"
              >
                 {order.status === 'New' ? 'ACCEPT ORDER FIRST' : 
                  !allItemsChecked ? 'FINISH PICKING ITEMS' :
                  !allProtocolChecked ? 'COMPLETE PACKING PROTOCOL' :
                  'MARK AS READY FOR DELIVERY'}
              </button>
           </div>

           {/* Rider Status (When applicable) */}
           {order.deliveryDriver && (
              <div className="bg-card border border-border rounded-3xl p-6 shadow-card">
                 <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 mb-4">
                   <Truck size={18} className="text-info" />
                   Assigned Rider
                 </h3>
                 <div className="flex items-center gap-4">
                    <img src={order.deliveryDriver.photo} alt="Rider" className="w-12 h-12 rounded-full border-2 border-primary/20" />
                    <div className="flex-1">
                       <p className="text-sm font-black">{order.deliveryDriver.name}</p>
                       <p className="text-[10px] text-muted-foreground font-bold">{order.deliveryDriver.vehicle}</p>
                    </div>
                    <button className="px-3 py-1.5 bg-muted text-foreground rounded-xl text-[10px] font-black uppercase tracking-widest">
                       Call Rider
                    </button>
                 </div>
              </div>
           )}
      </div>
      </div>
      </div>

      {/* Printer Optimized Receipt Area */}
      <div className="printable-content fixed inset-0 bg-white z-[9999] overflow-auto hidden print:block">
        <OrderReceipt order={order} />
      </div>
    </div>
  );
};

export default OrderDetailView;

