import initialProducts from "../data/products";

const STORAGE_KEY = "shoeAuraProducts";
const UPDATE_EVENT = "shoeAuraProductsUpdated";

export const getProducts = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved !== null) {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : initialProducts;
    }

    // First time: load existing products
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialProducts)
    );

    return initialProducts;
  } catch (error) {
    console.error("Product loading error:", error);
    return initialProducts;
  }
};

export const saveProducts = (products) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));

    // Notify other components in the same browser tab
    window.dispatchEvent(new Event(UPDATE_EVENT));
  } catch (error) {
    console.error("Product saving error:", error);
    alert("Unable to save products. Please check browser storage.");
  }
};

export const PRODUCT_UPDATE_EVENT = UPDATE_EVENT;