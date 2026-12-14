const categoryLabels: Record<string, string> = {
  "men's clothing": "Men's clothing",
  "women's clothing": "Women's clothing",
  jewelery: "Jewelry",
  electronics: "Electronics",
};

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(price: number): string {
  return priceFormatter.format(price);
}

export function formatCategory(category: string): string {
  return categoryLabels[category] ?? category;
}
