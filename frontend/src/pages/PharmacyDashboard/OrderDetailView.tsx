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
  Download,
  Terminal,
  FileCheck,
  ClipboardCheck,
  Phone
} from "lucide-react";
import { OrderReceipt } from "@/components/PharmacyDashboard/OrderReceipt";
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const OrderDetailView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, checklistStates, updateChecklist, updateOrderStatus, validateOrderRx } = useDashboard();
  
  const order = orders.find(o => o.id === id);
  const [zoom, setZoom] = useState(1);

  if (!order) return (
    <div className="flex flex-col items-center justify-center p-20 text-center animate-in fade-in duration-500">
      <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-2xl flex items-center justify-center mb-6">
        <AlertCircle size={32} />
      </div>
      <h2 className="text-xl font-bold tracking-tight">Order Identification Failure</h2>
      <p className="text-muted-foreground mt-2 font-medium">The requested order reference could not be found in the terminal.</p>
      <Button variant="outline" onClick={() => navigate("/pharmacy-dashboard/orders")} className="mt-8 rounded-xl px-8 font-bold border-border">
        Return to Terminal
      </Button>
    </div>
  );

  const orderChecklist = checklistStates[order.id] || {};
  const isPrescriptionRequired = order.items.some(i => i.requiresPrescription);
  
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 h-full">
      <div className="no-print">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <Button 
              variant="outline"
              onClick={onBack}
              className="w-12 h-12 rounded-2xl bg-card flex items-center justify-center hover:bg-muted transition-all border-border shadow-sm p-0"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight uppercase">#{order.id}</h2>
                <Badge variant="outline" className={cn(
                  "px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border-opacity-30 h-6",
                  order.status === 'New' ? 'bg-blue-100/50 text-blue-600 border-blue-200' :
                  order.status === 'Preparing' ? 'bg-amber-100/50 text-amber-600 border-amber-200' :
                  order.status === 'Ready' ? 'bg-emerald-100/50 text-emerald-600 border-emerald-200' :
                  'bg-muted/50 text-muted-foreground border-border'
                )}>
                  {order.status}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground font-medium mt-1">Ingested via mobile gateway • {order.elapsedTime} ago</p>
            </div>
          </div>
          <div className="flex items-center flex-wrap gap-3 w-full lg:w-auto">
            <Button 
              variant="outline"
              onClick={() => window.print()}
              className="h-11 px-6 bg-card border-border rounded-xl text-xs font-bold transition-all flex items-center gap-2 flex-1 lg:flex-none"
            >
              <Printer size={16} /> Receipt
            </Button>
            {order.status === 'New' && (
              <>
                <Button 
                  onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                  className="h-11 px-6 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl text-xs font-bold hover:bg-destructive/15 flex-1 lg:flex-none"
                >
                  Reject Order
                </Button>
                <Button 
                  onClick={() => updateOrderStatus(order.id, 'Preparing')}
                  className="h-11 px-8 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-card hover:shadow-lg transition-all flex-1 lg:flex-none uppercase tracking-widest"
                >
                  Accept & Process
                </Button>
              </>
            )}
            {order.status === 'Preparing' && (
              <Button 
                disabled={!allItemsChecked || !allProtocolChecked}
                onClick={() => updateOrderStatus(order.id, 'Ready')}
                className="h-11 px-10 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-card flex-1 lg:flex-none uppercase tracking-widest disabled:opacity-50"
              >
                Ready for Dispatch
              </Button>
            )}
            {order.status === 'Ready' && (
              <Button 
                onClick={() => updateOrderStatus(order.id, 'Completed')}
                className="h-11 px-10 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-card flex-1 lg:flex-none uppercase tracking-widest"
              >
                Complete Fulfilment
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          {/* Left Column: Extraction & Manifest */}
          <div className="lg:col-span-7 space-y-8">
            {/* Prescription Viewer */}
            {isPrescriptionRequired && (
              <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card relative group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10" />
                <div className="p-4 border-b border-border flex items-center justify-between bg-muted/20">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-blue-500/10 text-blue-600 rounded-lg">
                      <FileCheck size={16} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-foreground">Prescription Verification</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-card border border-border rounded-xl p-1 shadow-sm">
                    <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))} className="p-1.5 hover:bg-muted rounded-lg transition-colors"><ZoomOut size={16} className="text-muted-foreground" /></button>
                    <div className="w-px h-4 bg-border" />
                    <button onClick={() => setZoom(z => Math.min(z + 0.2, 2))} className="p-1.5 hover:bg-muted rounded-lg transition-colors"><ZoomIn size={16} className="text-muted-foreground" /></button>
                    <button className="p-1.5 hover:bg-muted rounded-lg transition-colors"><Maximize2 size={16} className="text-muted-foreground" /></button>
                  </div>
                </div>
                <div className="relative aspect-[4/3] bg-muted/10 overflow-auto flex items-center justify-center p-8 custom-scrollbar group-hover:bg-muted/20 transition-colors">
                  <img 
                    src={order.prescriptionUrl} 
                    alt="Order Prescription" 
                    className="max-w-none transition-transform duration-500 shadow-2xl rounded-sm border border-border"
                    style={{ transform: `scale(${zoom})` }}
                  />
                </div>
                <div className="p-5 border-t border-border flex gap-4 bg-muted/5">
                   <Button 
                     variant="outline"
                     onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                     className="flex-1 h-12 bg-card text-destructive border-border hover:bg-destructive shadow-sm rounded-xl text-[10px] font-bold uppercase tracking-widest gap-2 transition-all hover:text-white"
                   >
                     <XCircle size={16} /> Invalidate Rx
                   </Button>
                   <Button 
                     onClick={() => validateOrderRx(order.id)}
                     className="flex-1 h-12 bg-primary text-primary-foreground rounded-xl text-[10px] font-bold uppercase tracking-widest gap-2 shadow-card hover:shadow-lg transition-all"
                   >
                     <CheckCircle2 size={16} /> Confirm Authenticity
                   </Button>
                </div>
              </div>
            )}

            {/* Items Manifest */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
               <div className="p-6 border-b border-border bg-muted/5 flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-lg">
                      <ShoppingBag size={18} />
                    </div>
                    Manifest of Contents
                  </h3>
                  <Badge variant="outline" className="text-[9px] font-bold uppercase border-border bg-muted/50">{order.items.length} Units</Badge>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-muted/30 text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-b border-border">
                     <tr>
                       <th className="px-8 py-5">Pick Status</th>
                       <th className="px-8 py-5">Product Identity</th>
                       <th className="px-8 py-5">Classification</th>
                       <th className="px-8 py-5 text-center">Qty</th>
                       <th className="px-8 py-5 text-right">Valuation</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-border">
                      {order.items.map(item => (
                        <tr key={item.id} className="group hover:bg-primary/[0.01] transition-colors">
                          <td className="px-8 py-6">
                            <button 
                              onClick={() => updateChecklist(order.id, item.id, !orderChecklist[item.id])}
                              className={cn(
                                "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all shadow-sm",
                                orderChecklist[item.id] ? "bg-emerald-500 border-emerald-500 text-white" : "bg-card border-border hover:border-primary/50"
                              )}
                            >
                              {orderChecklist[item.id] && <CheckCircle2 size={14} strokeWidth={3} />}
                            </button>
                          </td>
                          <td className="px-8 py-6">
                            <span className="text-sm font-bold text-foreground">{item.name}</span>
                          </td>
                          <td className="px-8 py-6">
                            {item.requiresPrescription ? (
                              <Badge className="bg-amber-100/50 text-amber-600 border-amber-100 text-[9px] font-bold uppercase px-2 py-0.5 rounded-md border-opacity-30">Prescription Required</Badge>
                            ) : (
                              <Badge variant="outline" className="text-muted-foreground border-border text-[9px] font-bold uppercase px-2 py-0.5 rounded-md opacity-60">Over-the-Counter</Badge>
                            )}
                          </td>
                          <td className="px-8 py-6 text-center text-sm font-bold text-muted-foreground">x{item.quantity}</td>
                          <td className="px-8 py-6 text-right text-sm font-bold tracking-tight">{item.price.toLocaleString()} <span className="text-[9px] uppercase ml-1 opacity-50">FCFA</span></td>
                        </tr>
                      ))}
                   </tbody>
                 </table>
               </div>
               <div className="p-8 bg-muted/10 border-t border-border space-y-3">
                  <div className="flex justify-between text-[11px] font-bold text-muted-foreground uppercase tracking-tight">
                    <span>Gross Valuation</span>
                    <span className="text-foreground">{order.totalAmount.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold text-muted-foreground uppercase tracking-tight">
                    <span>Logistics Markup</span>
                    <span className="text-foreground">500 FCFA</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold tracking-tight text-foreground pt-4 border-t border-border">
                    <span className="uppercase text-sm tracking-widest text-muted-foreground mt-1">Total Payload Value</span>
                    <span>{(order.totalAmount + 500).toLocaleString()} FCFA</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Column: Registry & Protocols */}
          <div className="lg:col-span-5 space-y-8">
             {/* Recipient Card */}
             <div className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] -z-10" />
                <div className="flex items-center gap-3 mb-2">
                   <div className="p-1.5 bg-muted rounded-lg text-muted-foreground">
                      <User size={16} />
                   </div>
                   <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Recipient Registry</h3>
                </div>
                <div className="flex items-center gap-5">
                   <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-sm transition-transform hover:scale-105 duration-300">
                      <User size={32} />
                   </div>
                   <div>
                      <p className="text-xl font-bold tracking-tight uppercase leading-none">{order.customerName}</p>
                      <p className="text-xs font-bold text-primary mt-2 flex items-center gap-2 group cursor-pointer hover:bg-primary/5 w-fit px-2 py-1 rounded-lg transition-all">
                         <Phone size={12} fill="currentColor" /> {order.customerPhone}
                      </p>
                   </div>
                </div>
                <div className="space-y-5 pt-6 border-t border-border">
                   <div className="flex items-start gap-4">
                      <div className="p-2 bg-muted/50 rounded-xl text-muted-foreground">
                          <MapPin size={16} />
                      </div>
                      <div>
                         <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1.5 tracking-widest">Target Destination</p>
                         <p className="text-sm font-bold leading-relaxed pr-4 text-foreground/90">{order.address}</p>
                      </div>
                   </div>
                   <div className="flex items-start gap-4">
                      <div className="p-2 bg-muted/50 rounded-xl text-muted-foreground">
                          <CreditCard size={16} />
                      </div>
                      <div>
                         <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1.5 tracking-widest">Settlement Logic</p>
                         <p className="text-sm font-bold text-foreground/90">Currency Transaction • <span className="text-emerald-600">On Delivery</span></p>
                      </div>
                   </div>
                </div>
             </div>

             {/* Packaging Protocol */}
             <div className="bg-primary/[0.03] border border-primary/10 rounded-2xl p-6 shadow-card relative">
                <div className="flex items-center gap-3 mb-8">
                   <div className="p-2 bg-primary text-primary-foreground rounded-lg shadow-sm">
                      <ClipboardCheck size={18} />
                   </div>
                   <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">Packaging Protocol</h3>
                </div>
                <div className="space-y-3">
                   {protocolTasks.map((task, i) => (
                     <label key={i} className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl cursor-pointer hover:border-primary/20 transition-all select-none group shadow-sm">
                       <div className={cn(
                         "w-6 h-6 rounded-lg border-2 relative flex items-center justify-center transition-all duration-300",
                         orderChecklist[task] ? "bg-primary border-primary rotate-0" : "border-border group-hover:border-primary/30 rotate-12 group-hover:rotate-0"
                       )}>
                          <input 
                            type="checkbox" 
                            checked={!!orderChecklist[task]}
                            onChange={() => updateChecklist(order.id, task, !orderChecklist[task])}
                            className="absolute inset-0 opacity-0 cursor-pointer" 
                          />
                          <CheckCircle2 size={14} className={cn("text-white transition-opacity", orderChecklist[task] ? "opacity-100" : "opacity-0")} />
                       </div>
                       <span className={cn("text-[11px] font-bold uppercase tracking-tight transition-colors", orderChecklist[task] ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{task}</span>
                     </label>
                   ))}
                </div>
                <Button 
                  disabled={!allItemsChecked || !allProtocolChecked || (order.status !== 'Preparing' && order.status !== 'New')}
                  onClick={() => updateOrderStatus(order.id, 'Ready')}
                  className="w-full mt-8 h-14 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-card hover:shadow-lg transition-all disabled:opacity-40 disabled:grayscale disabled:shadow-none uppercase tracking-[0.15em]"
                >
                   {order.status === 'New' ? 'Authorization Required First' : 
                    !allItemsChecked ? 'Inventory Pickup Incomplete' :
                    !allProtocolChecked ? 'Awaiting Protocol Finalization' :
                    'Authorize Logicstics Handoff'}
                </Button>
             </div>

             {/* Rider Status */}
             {order.deliveryDriver && (
                <div className="bg-card border border-border rounded-2xl p-6 shadow-card relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-[30px] -z-10 group-hover:blur-[50px] transition-all" />
                   <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-blue-500/10 text-blue-600 rounded-lg">
                          <Truck size={18} />
                      </div>
                      <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">Active Intercept Rider</h3>
                   </div>
                   <div className="flex items-center gap-5">
                      <img src={order.deliveryDriver.photo} alt="Rider Identity" className="w-14 h-14 rounded-2xl border-2 border-primary/20 shadow-md group-hover:scale-105 transition-transform duration-500" />
                      <div className="flex-1">
                         <p className="text-sm font-bold text-foreground leading-tight uppercase tracking-tight">{order.deliveryDriver.name}</p>
                         <p className="text-[10px] text-muted-foreground font-bold uppercase mt-1 tracking-widest opacity-70">{order.deliveryDriver.vehicle}</p>
                      </div>
                      <Button variant="outline" className="h-10 px-4 rounded-xl text-[10px] font-bold uppercase tracking-widest border-border hover:bg-primary hover:text-white transition-all">
                         Pulse Rider
                      </Button>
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
