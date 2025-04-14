import React, { useEffect, useState } from "react";
import styles from "./searchFilters.module.css";

/**
 * CategorySelector component renders a dropdown for selecting categories.
 *
 * @component
 * @param {Object} props
 * @param {string} props.selectedCategory - Currently selected category.
 * @param {Function} props.setSelectedCategory - Function to update selected category.
 */
export default function CategorySelector({ selectedCategory, setSelectedCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://jabids-backend-2.onrender.com/api/auctions/categories/")
      .then((response) => response.json())
      .then((data) => {
        // Expecting backend to return a list of category objects like { name: "Electronics" }
        const categoryNames = data.results.map((category) => category.name);
        setCategories(categoryNames);
      })
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  return (
    <div className={styles.formGroup}>
      <label htmlFor="category" className={styles.label}>Category:</label>
      <select
        id="category"
        onChange={(e) => setSelectedCategory(e.target.value)}
        value={selectedCategory}
        className={styles.dropdown}
      >
        <option value="">Select Category</option>
        {categories.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
