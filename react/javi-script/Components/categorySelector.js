import React, { useEffect, useState } from "react";
import styles from "./searchFilters.module.css";

function getCategories(setCategories){
    useEffect(() => {
      fetch("https://dummyjson.com/products/category-list")
        .then((response) => response.json())
        .then((data) => setCategories(data))
        .catch((error) => console.error("Error fetching categories:", error));
    }, []);
  }  
  
export default function CategorySelector({selectedCategory, setSelectedCategory}){
      const [categories, setCategories] = useState([]);
  
      // Fetch categories when the component mounts
      getCategories(setCategories);
      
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
                  {categories.map((category) => (
                      <option key={category} value={category}>
                          {category}
                      </option>
                  ))}
              </select>
          </div>
      );
  }