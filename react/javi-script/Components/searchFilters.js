import React, { useEffect, useState } from "react";
import styles from "./searchFilters.module.css";
import PriceSlider from "../Components/priceSlider";
import CategorySelector from "../Components/categorySelector";
import PriceInputs from "../Components/priceInputs";

/**
 * Constructs the backend API URL with query parameters.
 *
 * @param {string} searchQuery - Search term entered by the user.
 * @param {string} selectedCategory - Selected category.
 * @param {[number, number]} priceRange - Price range [min, max].
 * @returns {string} - The complete URL to fetch auctions from.
 */
const determineFetchURL = (searchQuery, selectedCategory, priceRange) => {
  const baseURL = "https://jabids-backend-2.onrender.com/api/auctions/"; // Replace with your actual backend URL
  const params = new URLSearchParams();

  if (searchQuery) params.append("text", searchQuery);
  if (selectedCategory) params.append("category", selectedCategory);

  if (priceRange?.length === 2) {
    const [minPrice, maxPrice] = priceRange;
    if (minPrice !== null && minPrice !== undefined)
      params.append("min_price", minPrice);
    if (maxPrice !== null && maxPrice !== undefined)
      params.append("max_price", maxPrice);
  }

  return `${baseURL}?${params.toString()}`;
};

/**
 * Fetches auctions based on search and filters.
 *
 * @param {string} searchQuery
 * @param {string} selectedCategory
 * @param {[number, number]} priceRange
 * @param {function} setAuctions
 */
function fetchAuctions(searchQuery, selectedCategory, priceRange, setAuctions) {
  const fetchURL = determineFetchURL(searchQuery, selectedCategory, priceRange);

  fetch(fetchURL)
    .then((response) => {
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      return response.json();
    })
    .then((data) => setAuctions(data.results))
    .catch((error) => console.error("Error fetching auctions:", error));
}

/**
 * Filter panel component for auction listings.
 *
 * Renders filter UI elements (price inputs, slider, category selector) and
 * triggers auction fetching when filters change.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {function} props.setAuctions - State setter to update the auctions in the parent component.
 * @param {string} props.searchQuery - Current search query used for filtering.
 */
function SearchFilters({ setAuctions, searchQuery }) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 20000]);


  useEffect(() => {
      fetchAuctions(searchQuery, selectedCategory, priceRange, setAuctions);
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