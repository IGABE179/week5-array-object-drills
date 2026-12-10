import "./style.css"
import { orders } from "./data.js"
import { averageRating, bestSellingItem, deliveredOrders, deliveredRevenue, revenueByDistrict, withTotals } from "./helpers.js"

// Full Tailwind class names in a lookup object (Tailwind can only find classes written in full)
const statusClasses = {
  delivered: "bg-green-100 text-green-800",
  pending: "bg-amber-100 text-amber-800",
  cancelled: "bg-red-100 text-red-800",
}

const FILTERS = ["all", "delivered", "pending", "cancelled"]

// State (Week 4 pattern: state -> render)
const state = { filter: "all" }

const formatRWF = (value) => value.toLocaleString("en-US")
const capitalize = (text) => text[0].toUpperCase() + text.slice(1)

// Note: the data below is our own (not user input), so building HTML strings with
// innerHTML is acceptable here. Never do this with text typed by users.

function renderStats() {
  const best = bestSellingItem(orders)
  const stats = [
    { label: "Total revenue", value: `${formatRWF(deliveredRevenue(orders))} RWF` },
    { label: "Delivered orders", value: deliveredOrders(orders).length },
    { label: "Average rating", value: `${averageRating(orders)} ★` },
    { label: "Best-selling item", value: `${best.name} (${best.qty})` },
  ]

  document.querySelector("#stats").innerHTML = stats
    .map(
      ({ label, value }) => `
        <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm text-slate-500">${label}</p>
          <p class="mt-1 text-2xl font-bold">${value}</p>
        </article>`,
    )
    .join("")
}

function renderChart() {
  const entries = Object.entries(revenueByDistrict(orders)).toSorted(([, a], [, b]) => b - a)
  const max = Math.max(...entries.map(([, value]) => value))

  document.querySelector("#chart").innerHTML = entries
    .map(
      ([district, value]) => `
        <div>
          <div class="mb-1 flex justify-between text-sm">
            <span class="font-medium">${district}</span>
            <span class="text-slate-600">${formatRWF(value)} RWF</span>
          </div>
          <div class="h-4 rounded-full bg-slate-100">
            <div class="h-4 rounded-full bg-indigo-600" style="width: ${(value / max) * 100}%"></div>
          </div>
        </div>`,
    )
    .join("")
}

function renderFilters() {
  document.querySelector("#filters").innerHTML = FILTERS.map((filter) => {
    const active = filter === state.filter
    return `<button type="button" data-filter="${filter}" aria-pressed="${active}"
      class="rounded-full px-3 py-1 text-sm ${active ? "bg-indigo-600 text-white" : "border border-slate-300 hover:bg-slate-50"}">
      ${capitalize(filter)}</button>`
  }).join("")
}

function renderTable() {
  const visible = withTotals(orders).filter(({ status }) => state.filter === "all" || status === state.filter)

  document.querySelector("#orders-body").innerHTML =
    visible.length === 0
      ? `<tr><td colspan="5" class="py-4 text-center text-slate-500">No orders.</td></tr>`
      : visible
          .map(
            ({ id, customer: { name, district }, total, status }) => `
              <tr class="border-b border-slate-100">
                <td class="py-2 pr-4">#${id}</td>
                <td class="py-2 pr-4">${name}</td>
                <td class="py-2 pr-4">${district}</td>
                <td class="py-2 pr-4 text-right tabular-nums">${formatRWF(total)}</td>
                <td class="py-2"><span class="rounded-full px-2 py-0.5 text-xs font-medium ${statusClasses[status]}">${status}</span></td>
              </tr>`,
          )
          .join("")
}

function render() {
  renderFilters()
  renderTable()
}

// One listener on the parent (event delegation) handles every filter button
document.querySelector("#filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]")
  if (!button) return
  state.filter = button.dataset.filter
  render()
})

renderStats()
renderChart()
render()