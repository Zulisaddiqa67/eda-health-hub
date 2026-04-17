
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  DashboardOrder, 
  DashboardInventoryItem, 
  mockDashboardOrders, 
  mockDashboardInventory,
  DashboardOrderStatus
} from '@/lib/dashboardData';

interface DashboardContextType {
  orders: DashboardOrder[];
  inventory: DashboardInventoryItem[];
  checklistStates: Record<string, Record<string, boolean>>;
  updateOrderStatus: (orderId: string, status: DashboardOrderStatus) => void;
  updateChecklist: (orderId: string, itemId: string, completed: boolean) => void;
  addProduct: (product: Omit<DashboardInventoryItem, 'id' | 'status'>) => void;
  updateProduct: (product: DashboardInventoryItem) => void;
  toggleProductStatus: (productId: string) => void;
  deleteProduct: (productId: string) => void;
  validateOrderRx: (orderId: string) => void;
  dashboardMetrics: {
    newOrders: number;
    pendingPreparation: number;
    dailyRevenue: number;
    lowStockItems: number;
  };
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<DashboardOrder[]>(() => {
    const saved = localStorage.getItem('pharma_orders');
    return saved ? JSON.parse(saved) : mockDashboardOrders;
  });

  const [inventory, setInventory] = useState<DashboardInventoryItem[]>(() => {
    const saved = localStorage.getItem('pharma_inventory');
    return saved ? JSON.parse(saved) : mockDashboardInventory;
  });

  const [checklistStates, setChecklistStates] = useState<Record<string, Record<string, boolean>>>(() => {
    const saved = localStorage.getItem('pharma_checklists');
    return saved ? JSON.parse(saved) : {};
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('pharma_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('pharma_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('pharma_checklists', JSON.stringify(checklistStates));
  }, [checklistStates]);

  const updateOrderStatus = (orderId: string, status: DashboardOrderStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const updateChecklist = (orderId: string, itemId: string, completed: boolean) => {
    setChecklistStates(prev => ({
      ...prev,
      [orderId]: {
        ...(prev[orderId] || {}),
        [itemId]: completed
      }
    }));
  };

  const addProduct = (product: Omit<DashboardInventoryItem, 'id' | 'status'>) => {
    const newProduct: DashboardInventoryItem = {
      ...product,
      id: `INV-${Math.floor(Math.random() * 900) + 100}`,
      status: product.stockQuantity > 0 ? 'Available' : 'Out of Stock',
      rating: product.rating || 0,
      reviews: product.reviews || 0,
    } as DashboardInventoryItem;
    setInventory(prev => [newProduct, ...prev]);
  };

  const updateProduct = (product: DashboardInventoryItem) => {
    setInventory(prev => prev.map(item => 
      item.id === product.id ? product : item
    ));
  };

  const toggleProductStatus = (productId: string) => {
    setInventory(prev => prev.map(item => 
      item.id === productId 
        ? { ...item, status: item.status === 'Available' ? 'Out of Stock' : 'Available' } 
        : item
    ));
  };

  const deleteProduct = (productId: string) => {
    setInventory(prev => prev.filter(item => item.id !== productId));
  };

  const validateOrderRx = (orderId: string) => {
    updateOrderStatus(orderId, 'Preparing');
  };

  const metrics = {
    newOrders: orders.filter(o => o.status === 'New').length,
    pendingPreparation: orders.filter(o => o.status === 'Preparing').length,
    dailyRevenue: orders
      .filter(o => o.status === 'Completed')
      .reduce((sum, o) => sum + o.totalAmount, 0),
    lowStockItems: inventory.filter(i => i.stockQuantity < 20).length,
  };

  return (
    <DashboardContext.Provider value={{
      orders,
      inventory,
      checklistStates,
      updateOrderStatus,
      updateChecklist,
      addProduct,
      updateProduct,
      toggleProductStatus,
      deleteProduct,
      validateOrderRx,
      dashboardMetrics: metrics
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) throw new Error('useDashboard must be used within a DashboardProvider');
  return context;
};
