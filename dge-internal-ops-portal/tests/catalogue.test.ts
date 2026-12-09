import test from "node:test";
import assert from "node:assert/strict";
import { CatalogueItem, filterCatalogue, getStockStatus, validateInternalOrder } from "../src/catalogue";

const SAMPLE_ITEMS: CatalogueItem[] = [
  { sku: "DGE-101", name: "Industrial Router", category: "Networking", unitPrice: 149.5, stockQty: 12 },
  { sku: "DGE-202", name: "Barcode Scanner", category: "Hardware", unitPrice: 89.0, stockQty: 3 },
  { sku: "DGE-303", name: "Thermal Label Roll", category: "Supplies", unitPrice: 12.0, stockQty: 0 },
];

test("getStockStatus classifies stock thresholds accurately", () => {
  assert.equal(getStockStatus(12), "IN_STOCK");
  assert.equal(getStockStatus(3), "LOW_STOCK");
  assert.equal(getStockStatus(0), "OUT_OF_STOCK");
});

test("filterCatalogue filters by category and search term", () => {
  const byCat = filterCatalogue(SAMPLE_ITEMS, "", "Hardware");
  assert.equal(byCat.length, 1);
  assert.equal(byCat[0].sku, "DGE-202");

  const byText = filterCatalogue(SAMPLE_ITEMS, "router", "ALL");
  assert.equal(byText.length, 1);
  assert.equal(byText[0].sku, "DGE-101");
});

test("validateInternalOrder enforces stock and positive quantity rules", () => {
  const ok = validateInternalOrder(SAMPLE_ITEMS[0], 2);
  assert.equal(ok.valid, true);
  assert.equal(ok.totalAmount, 299.0);

  const over = validateInternalOrder(SAMPLE_ITEMS[1], 5);
  assert.equal(over.valid, false);
  assert.match(over.reason ?? "", /Insufficient stock/);
});
