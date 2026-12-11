import initialOrders from '../data/orders.json';

const STORAGE_KEY = 'order_management_dashboard_data';

export const loadOrders = () => {
  if (typeof localStorage === 'undefined') return initialOrders;
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Could not read from localStorage, using file system data', e);
  }
  return initialOrders;
};

export const saveOrders = (orders) => {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch (e) {
    console.error('Failed to save orders to storage', e);
  }
};

export const resetToDefaultOrders = () => {
  if (typeof localStorage === 'undefined') return initialOrders;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to reset storage', e);
  }
  return initialOrders;
};

