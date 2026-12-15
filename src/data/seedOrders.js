import { initialProducts } from './products';

const productById = (id) => initialProducts.find((product) => product.id === id);

const makeItem = (id, qty) => {
  const product = productById(id);
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    qty,
    image: product.image
  };
};

const buildOrder = ({
  id,
  daysAgo,
  hour,
  minute,
  cashierName,
  orderType,
  tableNumber = '',
  customerName = '',
  items,
  discount = 0,
  paymentMethod,
  paidAmount,
  status = 'Selesai'
}) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hour, minute, 0, 0);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = Math.max(0, subtotal - discount);

  return {
    id,
    createdAt: date.toISOString(),
    cashierName,
    orderType,
    tableNumber,
    customerName,
    items,
    subtotal,
    discount,
    total,
    paymentMethod,
    paidAmount,
    change: paymentMethod === 'Tunai' ? Math.max(0, paidAmount - total) : 0,
    status
  };
};

export function createSeedOrders() {
  return [
    buildOrder({
      id: 'TRX-000001',
      daysAgo: 0,
      hour: 9,
      minute: 42,
      cashierName: 'Kasir Ulu',
      orderType: 'dine-in',
      tableNumber: '04',
      customerName: 'Rina',
      items: [makeItem(3, 2), makeItem(1, 1)],
      discount: 0,
      paymentMethod: 'Tunai',
      paidAmount: 100000,
      status: 'Selesai'
    }),
    buildOrder({
      id: 'TRX-000002',
      daysAgo: 0,
      hour: 10,
      minute: 15,
      cashierName: 'Aditiya Pratama',
      orderType: 'takeaway',
      customerName: 'Bima',
      items: [makeItem(2, 1), makeItem(12, 1)],
      discount: 4000,
      paymentMethod: 'QRIS',
      paidAmount: 36000,
      status: 'Selesai'
    }),
    buildOrder({
      id: 'TRX-000003',
      daysAgo: 1,
      hour: 14,
      minute: 20,
      cashierName: 'Kasir Ulu',
      orderType: 'dine-in',
      tableNumber: '02',
      items: [makeItem(5, 1), makeItem(9, 1)],
      discount: 0,
      paymentMethod: 'Debit',
      paidAmount: 58000,
      status: 'Selesai'
    }),
    buildOrder({
      id: 'TRX-000004',
      daysAgo: 2,
      hour: 16,
      minute: 5,
      cashierName: 'Kasir Ulu',
      orderType: 'takeaway',
      customerName: 'Dewi',
      items: [makeItem(6, 3), makeItem(11, 2), makeItem(13, 1)],
      discount: 0,
      paymentMethod: 'Tunai',
      paidAmount: 80000,
      status: 'Selesai'
    }),
    buildOrder({
      id: 'TRX-000005',
      daysAgo: 4,
      hour: 11,
      minute: 30,
      cashierName: 'Aditiya Pratama',
      orderType: 'dine-in',
      tableNumber: '07',
      items: [makeItem(4, 1), makeItem(14, 1), makeItem(11, 1)],
      discount: 0,
      paymentMethod: 'QRIS',
      paidAmount: 73000,
      status: 'Selesai'
    }),
    buildOrder({
      id: 'TRX-000006',
      daysAgo: 5,
      hour: 13,
      minute: 10,
      cashierName: 'Kasir Ulu',
      orderType: 'takeaway',
      items: [makeItem(7, 1), makeItem(6, 1)],
      discount: 0,
      paymentMethod: 'Tunai',
      paidAmount: 30000,
      status: 'Dibatalkan'
    })
  ];
}
