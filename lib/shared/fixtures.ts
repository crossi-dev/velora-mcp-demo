// lib/shared/fixtures.ts — fictional demo dataset shared by every "read"-level
// tool. Nothing here is a real Velora customer, product, or business — the
// name "Almacén Demo SRL" and every id/amount below is made up for this demo.

export const DEMO_BUSINESS = {
  id: "demo-business-001",
  name: "Almacén Demo SRL",
  cuit: "30-71606999-4",
};

export const DEMO_PRODUCTS = [
  { id: "demo-prod-001", name: "Alfajor de maicena (docena)", price: 4500, costPrice: 2800, sku: "ALF-DOC", stock: 42, weightGrams: 480 },
  { id: "demo-prod-002", name: "Yerba mate 1kg", price: 3200, costPrice: 2100, sku: "YER-1K", stock: 18, weightGrams: 1000 },
  { id: "demo-prod-003", name: "Dulce de leche 500g", price: 2100, costPrice: 1300, sku: "DDL-500", stock: 30, weightGrams: 520 },
];

export const DEMO_CUSTOMERS = [
  { id: "demo-cust-001", name: "Cliente Demo Uno", phone: "+541151234567", email: "demo1@example.com", address: "Av. Siempreviva 742", postalCode: "1414", city: "CABA" },
  { id: "demo-cust-002", name: "Cliente Demo Dos", phone: "+541159876543", email: "demo2@example.com", address: "Calle Falsa 123", postalCode: "5000", city: "Córdoba" },
];

export const DEMO_SUPPLIERS = [
  { id: "demo-supp-001", name: "Distribuidora Demo ABC", phone: "+541144445555", contactName: "Juan Demo", leadTimeDays: 5 },
];

export const DEMO_CAJA_SESSION = {
  state: "OPEN",
  sessionId: "demo-caja-001",
  openedAt: "2026-08-07T09:00:00.000Z",
  openedCashAmount: 10000,
  totalInflows: 45000,
  totalOutflows: 8000,
  expectedCashAmount: 47000,
  movementCount: 6,
};

export const DEMO_SALES_METRICS = {
  ventas_periodo: { totalRevenue: 187500, saleCount: 23, period: "mes" },
  ranking_productos: [
    { rank: 1, product: "Alfajor de maicena (docena)", unitsSold: 58 },
    { rank: 2, product: "Yerba mate 1kg", unitsSold: 34 },
  ],
};

export const DEMO_PENDING_ORDER = {
  paymentIntentId: "demo-pi-001",
  status: "pending",
  customerName: DEMO_CUSTOMERS[0].name,
  items: [{ product: DEMO_PRODUCTS[0].name, qty: 2 }],
  totalARS: 9000,
  createdAt: "2026-08-06T18:30:00.000Z",
};

export const DEMO_SHIPPING_OPTIONS = [
  { provider: "andreani", service: "domicilio", serviceLabel: "Andreani a domicilio", priceARS: 3450, estimatedDays: 3 },
  { provider: "oca", service: "sucursal", serviceLabel: "OCA a sucursal", priceARS: 2100, estimatedDays: 4 },
];

export const DEMO_INTEGRATIONS = [
  { key: "fiscal", label: "Facturación (ARCA)", connected: true, missing: [], connectMethod: "form" },
  { key: "payments", label: "Pagos (MercadoPago)", connected: true, missing: [], connectMethod: "oauth" },
  { key: "shipping", label: "Envíos (Andreani/OCA)", connected: false, missing: ["Credenciales Andreani"], connectMethod: "form" },
  { key: "whatsapp", label: "WhatsApp", connected: false, missing: ["Conexión Meta WABA"], connectMethod: "oauth" },
];
