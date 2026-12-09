export interface CatalogueItem {
  sku: string;
  name: string;
  category: string;
  unitPrice: number;
  stockQty: number;
}

export type StockStatus = "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";

export function getStockStatus(stockQty: number): StockStatus {
  if (stockQty <= 0) return "OUT_OF_STOCK";
  if (stockQty < 5) return "LOW_STOCK";
  return "IN_STOCK";
}

export function filterCatalogue(
  items: CatalogueItem[],
  query: string,
  category: string = "ALL"
): CatalogueItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === "ALL" || item.category.toLowerCase() === category.toLowerCase();
    const matchesQuery =
      normalizedQuery === "" ||
      item.sku.toLowerCase().includes(normalizedQuery) ||
      item.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}

export function validateInternalOrder(
  item: CatalogueItem | undefined,
  requestedQty: number
): { valid: boolean; reason?: string; totalAmount?: number } {
  if (!item) {
    return { valid: false, reason: "SKU not found in catalogue." };
  }
  if (!Number.isInteger(requestedQty) || requestedQty <= 0) {
    return { valid: false, reason: "Requested quantity must be a positive integer." };
  }
  if (requestedQty > item.stockQty) {
    return { valid: false, reason: `Insufficient stock (available: ${item.stockQty}).` };
  }
  return {
    valid: true,
    totalAmount: Number((item.unitPrice * requestedQty).toFixed(2)),
  };
}
