import { useState, useEffect, useMemo } from 'react';
import { OrderContext } from './orderContextDef';
import { loadOrders, saveOrders, resetToDefaultOrders } from '../utils/orderStorage';

const initialFilters = {
  startDate: '',
  endDate: '',
  category: 'All',
  status: 'All',
  searchTerm: '',
};

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(loadOrders);
  const [filters, setFilters] = useState(initialFilters);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Sync to storage on any orders modification
  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder((prev) => ({ ...prev, status: newStatus }));
    }
  };

  const addOrder = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((ord) => ord.id !== orderId));
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(null);
    }
  };

  const resetData = () => {
    const defaultData = resetToDefaultOrders();
    setOrders(defaultData);
    resetFilters();
  };

  // Filter orders based on active filters
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // Date Range Filter
      if (filters.startDate && order.date < filters.startDate) return false;
      if (filters.endDate && order.date > filters.endDate) return false;

      // Category Filter
      if (filters.category !== 'All' && order.category !== filters.category) return false;

      // Status Filter
      if (filters.status !== 'All' && order.status !== filters.status) return false;

      // Search Filter (ID, Customer Name, Email)
      if (filters.searchTerm) {
        const query = filters.searchTerm.toLowerCase();
        const idMatch = order.id.toLowerCase().includes(query);
        const nameMatch = order.customer.name.toLowerCase().includes(query);
        const emailMatch = order.customer.email.toLowerCase().includes(query);
        if (!idMatch && !nameMatch && !emailMatch) return false;
      }

      return true;
    });
  }, [orders, filters]);

  // Aggregate Metrics & KPI Widgets
  const metrics = useMemo(() => {
    // Only non-cancelled orders contribute to revenue and sales
    const validOrders = filteredOrders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = validOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const totalSales = validOrders.reduce((sum, o) => sum + (Number(o.salesUnits) || 0), 0);
    const totalOrdersCount = filteredOrders.length;

    // Unique customer emails
    const uniqueCustomers = new Set(filteredOrders.map((o) => o.customer.email)).size;
    const avgOrderValue = validOrders.length > 0 ? totalRevenue / validOrders.length : 0;

    return {
      revenue: totalRevenue,
      sales: totalSales,
      orders: totalOrdersCount,
      customers: uniqueCustomers,
      avgOrderValue,
    };
  }, [filteredOrders]);

  // Daily Trend Data for Line Chart (Revenue & Sales)
  const trendData = useMemo(() => {
    const map = new Map();

    filteredOrders.forEach((o) => {
      const dateKey = o.date;
      if (!map.has(dateKey)) {
        map.set(dateKey, { date: dateKey, revenue: 0, sales: 0, count: 0 });
      }
      const entry = map.get(dateKey);
      entry.count += 1;
      if (o.status !== 'Cancelled') {
        entry.revenue += Number(o.total) || 0;
        entry.sales += Number(o.salesUnits) || 0;
      }
    });

    return Array.from(map.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((item) => ({
        ...item,
        formattedDate: new Date(`${item.date}T00:00:00`).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
        revenue: parseFloat(item.revenue.toFixed(2)),
      }));
  }, [filteredOrders]);

  // Status Distribution for Pie Chart
  const statusDistribution = useMemo(() => {
    const counts = {
      Completed: 0,
      Processing: 0,
      Pending: 0,
      Cancelled: 0,
    };

    filteredOrders.forEach((o) => {
      if (counts[o.status] !== undefined) {
        counts[o.status] += 1;
      }
    });

    const total = filteredOrders.length;
    return Object.entries(counts).map(([status, value]) => ({
      name: status,
      value,
      percentage: total > 0 ? ((value / total) * 100).toFixed(1) : '0',
    }));
  }, [filteredOrders]);

  return (
    <OrderContext.Provider
      value={{
        orders,
        filteredOrders,
        filters,
        metrics,
        trendData,
        statusDistribution,
        selectedOrder,
        setSelectedOrder,
        updateFilters,
        resetFilters,
        updateOrderStatus,
        addOrder,
        deleteOrder,
        resetData,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

