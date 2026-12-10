// Week 5 · Workshop 1 · Array & Object Manipulation Drills
// Run with: node drills.js
import { orders } from "./src/data.js"
import {
  addItem,
  applyDiscount,
  averageRating,
  changeDistrict,
  countByStatus,
  deliveredOrders,
  deliveredRevenue,
  itemsByQuantity,
  markDelivered,
  orderTotal,
  rateOrder,
  removeCancelled,
  revenueByDistrict,
  withTotals,
} from "./src/helpers.js"

const ORIGINAL = JSON.stringify(orders)
const show = (label, value) => console.log(label, JSON.stringify(value))
const checkImmutable = () => console.log("Original unchanged:", JSON.stringify(orders) === ORIGINAL)

// ===================== Station 1 · Warm-up =====================
console.log("\n=== Station 1 · Warm-up ===")

// 1.1 Array of all order ids
show("1.1 ids:", orders.map(({ id }) => id))

// 1.2 Array of customer names (duplicates allowed)
show("1.2 names:", orders.map(({ customer: { name } }) => name))

// 1.3 All delivered orders
show("1.3 delivered ids:", deliveredOrders(orders).map(({ id }) => id))

// 1.4 All orders from Gasabo
show("1.4 Gasabo ids:", orders.filter(({ customer: { district } }) => district === "Gasabo").map(({ id }) => id))

// 1.5 The order with id 106
show("1.5 order 106:", orders.find(({ id }) => id === 106))

// 1.6 Does any order have a rating of 3 or lower? (null <= 3 is true in JS, so skip null first)
show("1.6 any rating <= 3:", orders.some(({ rating }) => rating !== null && rating <= 3))

// 1.7 Are all pending orders unrated?
show("1.7 pending all unrated:", orders.filter(({ status }) => status === "pending").every(({ rating }) => rating === null))

// 1.8 Unique customer names
show("1.8 unique names:", [...new Set(orders.map(({ customer: { name } }) => name))])

checkImmutable()

// ===================== Station 2 · reduce =====================
console.log("\n=== Station 2 · Calculations with reduce ===")

// 2.0 Helper: orderTotal({ items }) (see src/helpers.js)
show("2.0 total of order 101:", orderTotal(orders[0]))

// 2.1 Add a total to every order (new array of new objects)
show("2.1 totals:", withTotals(orders).map(({ id, total }) => ({ id, total })))

// 2.2 Total revenue from delivered orders only
show("2.2 delivered revenue:", deliveredRevenue(orders))

// 2.3 Average rating (ignore null), 1 decimal
show("2.3 average rating:", averageRating(orders))

// 2.4 Total quantity of Brochettes sold (flatMap)
show(
  "2.4 brochettes sold:",
  orders
    .flatMap(({ items }) => items)
    .filter(({ name }) => name === "Brochette")
    .reduce((sum, { qty }) => sum + qty, 0),
)

// 2.5 The single most expensive order
const mostExpensive = withTotals(orders).reduce((best, order) => (order.total > best.total ? order : best))
show("2.5 most expensive:", { id: mostExpensive.id, total: mostExpensive.total })

// 2.6 Number of orders per status
show("2.6 per status:", countByStatus(orders))

checkImmutable()

// ===================== Station 3 · Grouping & ranking =====================
console.log("\n=== Station 3 · Grouping & ranking ===")

// 3.1 Revenue per district (delivered orders)
show("3.1 revenue per district:", revenueByDistrict(orders))

// 3.2 Group by date with Object.groupBy, then [{ date, count, revenue }]
const byDate = Object.entries(Object.groupBy(orders, ({ date }) => date)).map(([date, group]) => ({
  date,
  count: group.length,
  revenue: group.reduce((sum, order) => sum + orderTotal(order), 0),
}))
show("3.2 by date:", byDate)

// 3.3 Top 3 best-selling items by quantity (toSorted inside itemsByQuantity)
show("3.3 top 3 items:", itemsByQuantity(orders).slice(0, 3))

// 3.4 Each customer's orders and total spent, sorted by spent (highest first)
const customers = Object.entries(Object.groupBy(orders, ({ customer: { name } }) => name))
  .map(([name, group]) => ({
    name,
    orders: group.length,
    spent: group.reduce((sum, order) => sum + orderTotal(order), 0),
  }))
  .toSorted((a, b) => b.spent - a.spent)
show("3.4 customers:", customers)

// 3.5 Menu price list with Object.fromEntries
const menu = Object.fromEntries(orders.flatMap(({ items }) => items).map(({ name, price }) => [name, price]))
show("3.5 menu:", menu)

checkImmutable()

// ===================== Station 4 · Immutable updates =====================
console.log("\n=== Station 4 · Immutable updates ===")

// 4.1 markDelivered
show("4.1 105 after markDelivered:", markDelivered(orders, 105).find(({ id }) => id === 105).status)

// 4.2 rateOrder (only delivered orders)
show("4.2 rate 102 -> 5:", rateOrder(orders, 102, 5).find(({ id }) => id === 102).rating)
show("4.2 rate pending 105 (refused, same array):", rateOrder(orders, 105, 5) === orders)

// 4.3 changeDistrict (nested)
show("4.3 101 district:", changeDistrict(orders, 101, "Kicukiro").find(({ id }) => id === 101).customer)

// 4.4 addItem
show("4.4 102 items:", addItem(orders, 102, { name: "Juice", price: 1500, qty: 1 }).find(({ id }) => id === 102).items)

// 4.5 removeCancelled
show("4.5 ids without cancelled:", removeCancelled(orders).map(({ id }) => id))

// 4.6 applyDiscount (10%)
show("4.6 101 items after 10% off:", applyDiscount(orders, 10)[0].items)

// Proof of immutability
checkImmutable()