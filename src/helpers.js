// Reusable helpers: used by drills.js (Node) and by the dashboard (browser).
// Rules: array methods only (no for/while/forEach) and never mutate the input.

// ---------- Station 2 helpers ----------

// Total price of one order
export const orderTotal = ({ items }) => items.reduce((sum, { price, qty }) => sum + price * qty, 0)

// New array of new objects, each with a total
export const withTotals = (orders) => orders.map((order) => ({ ...order, total: orderTotal(order) }))

export const deliveredOrders = (orders) => orders.filter(({ status }) => status === "delivered")

export const deliveredRevenue = (orders) =>
  deliveredOrders(orders).reduce((sum, order) => sum + orderTotal(order), 0)

// Average of non-null ratings, rounded to 1 decimal
export const averageRating = (orders) => {
  const ratings = orders.map(({ rating }) => rating).filter((rating) => rating !== null)
  if (ratings.length === 0) return 0
  const average = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
  return Math.round(average * 10) / 10
}

// { delivered: 5, cancelled: 1, pending: 2 }
export const countByStatus = (orders) =>
  orders.reduce((counts, { status }) => ({ ...counts, [status]: (counts[status] ?? 0) + 1 }), {})

// ---------- Station 3 helpers ----------

// { Gasabo: 16000, Kicukiro: 11000, Nyarugenge: 7500 } (delivered orders only)
export const revenueByDistrict = (orders) =>
  deliveredOrders(orders).reduce(
    (totals, order) => ({
      ...totals,
      [order.customer.district]: (totals[order.customer.district] ?? 0) + orderTotal(order),
    }),
    {},
  )

// [{ name, qty }] for every item, highest quantity first
export const itemsByQuantity = (orders) => {
  const quantities = orders
    .flatMap(({ items }) => items)
    .reduce((totals, { name, qty }) => ({ ...totals, [name]: (totals[name] ?? 0) + qty }), {})

  return Object.entries(quantities)
    .map(([name, qty]) => ({ name, qty }))
    .toSorted((a, b) => b.qty - a.qty)
}

export const bestSellingItem = (orders) => itemsByQuantity(orders)[0]

// ---------- Station 4: immutable updates (each returns a NEW array) ----------

export const markDelivered = (orders, id) =>
  orders.map((order) => (order.id === id && order.status === "pending" ? { ...order, status: "delivered" } : order))

export const rateOrder = (orders, id, rating) => {
  const target = orders.find((order) => order.id === id)
  if (!target || target.status !== "delivered") return orders // not allowed: unchanged
  return orders.map((order) => (order.id === id ? { ...order, rating } : order))
}

// Nested update: copy the order AND the customer object
export const changeDistrict = (orders, id, district) =>
  orders.map((order) => (order.id === id ? { ...order, customer: { ...order.customer, district } } : order))

export const addItem = (orders, id, item) =>
  orders.map((order) => (order.id === id ? { ...order, items: [...order.items, item] } : order))

export const removeCancelled = (orders) => orders.filter(({ status }) => status !== "cancelled")

export const applyDiscount = (orders, percent) =>
  orders.map((order) => ({
    ...order,
    items: order.items.map((item) => ({ ...item, price: Math.round(item.price * (1 - percent / 100)) })),
  }))