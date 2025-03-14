import React, { useEffect, useState } from "react";
import styles from "./searchFilters.module.css";
import PriceSlider from "../Components/priceSlider";
import CategorySelector from "../Components/categorySelector";
import PriceInputs from "../Components/priceInputs";

const filterByCategory = (products, selectedCategory) => {
  if (selectedCategory) {
    return products.filter(
      (product) =>
        product.category &&
        product.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }
  return products;
};

const filterByPrice = (products, priceRange) => {
  const [minPrice, upperBound] = priceRange;
  return products.filter((product) => {
    return product.price >= minPrice && product.price <= upperBound;
  });
};

const determineFetchURL = (searchQuery, selectedCategory) => {
  if (searchQuery) {
    return `https://dummyjson.com/products/search?q=${encodeURIComponent(
      searchQuery
    )}`;
  } else if (selectedCategory) {
    return `https://dummyjson.com/products/category/${encodeURIComponent(
      selectedCategory
    )}`;
  }
  return "https://dummyjson.com/products";
};

export function filterProducts(searchQuery, selectedCategory, priceRange, setProducts) {
  const fetchURL = determineFetchURL(searchQuery, selectedCategory);

    fetch(fetchURL)
      .then((response) => response.json())
      .then((data) => {
        let products = data.products || [];

        if (selectedCategory) {
          products = filterByCategory(products, selectedCategory);
        }

        products = filterByPrice(products, priceRange);
        setProducts(products);
      });}

function SearchFilters({ setProducts, searchQuery }) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 20000]);


  useEffect(() => {
      filterProducts(searchQuery, selectedCategory, priceRange, setProducts);
    }
    , [searchQuery, selectedCategory, priceRange]);

  return (
    <div className={styles.filterContainer}>
      <h2>Filters</h2>
      <form className={styles.filterForm}>
        {/* Price Range Slider */}
        <div className={styles.formGroup}>
          <PriceInputs
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
          <PriceSlider
            min={0}
            max={20000}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
        </div>

        {/* Category Dropdown */}
        <div className={styles.formGroup}>
          <CategorySelector
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>
      </form>
    </div>
  );
}

export default SearchFilters;