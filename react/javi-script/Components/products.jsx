"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import styles from "../Components/products.module.css";
import style_slider from "@/Components/slider.module.css";
import handleRedirect from "@/Components/router";

// Custom dual-range slider component
function DualRangeSlider({ min, max, onChange }) {
  const [minVal, setMinVal] = useState(min);
  const [maxVal, setMaxVal] = useState(max);
  const minValRef = useRef(min);
  const maxValRef = useRef(max);
  const rangeRef = useRef(null);

  // Convert a value to a percentage of the total range
  const getPercent = useCallback(
    (val) => Math.round(((val - min) / (max - min)) * 100),
    [min, max]
  );

  // Update the slider track style based on current values
  // Left side
  useEffect(() => {
    if (!rangeRef.current) return;

    const leftOffsetPercent = getPercent(minVal);
    const leftWidthPercent = getPercent(maxValRef.current) - leftOffsetPercent;

    rangeRef.current.style.left = `${leftOffsetPercent}%`;
    rangeRef.current.style.width = `${leftWidthPercent}%`;
    
  }, [minVal, maxVal, getPercent]);

  // Use the onChange callback to notify parent component of value changes
  // This is called whenever the min or max value changes
  // and updates the parent component with the new range
  useEffect(() => {
    onChange([minVal, maxVal+5]);
  }
  , [minVal, maxVal, onChange]);

  const handleChange = (type, value) => {
    const num = Number(value);
    if (type === "min") {
      const newMin = Math.min(num, maxVal - 1);
      setMinVal(newMin);
      minValRef.current = newMin;
    } else {
      const newMax = Math.max(num, minVal + 1);
      setMaxVal(newMax);
      maxValRef.current = newMax;
    }
  };

  return (
    <div className={style_slider.container}>
      <input
        type="range"
        min={min}
        max={max}
        value={minVal}
        onChange={(e) => handleChange("min", e.target.value)}
        className={style_slider.thumbLeft}
      />
      <input
        type="range"
        min={min}
        max={max}
        value={maxVal}
        onChange={(e) => handleChange("max", e.target.value)}
        className={style_slider.thumbRight}
      />
      <div className={style_slider.slider}>
        <div className={style_slider.sliderTrack} />
        <div ref={rangeRef} className={style_slider.sliderRange} />
        <div className={style_slider.sliderValueLeft}></div>
        <div className={style_slider.sliderValueRight}>
        </div>
      </div>
    </div>
  );
}

export default function Products({ searchQuery }) {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  // sliderMax is determined dynamically (defaulting to 500 until products are fetched)
  const [sliderMax, setSliderMax] = useState(15000);
  // priceRange uses sliderMax as its upper bound if "unlimited" is desired
  const [priceRange, setPriceRange] = useState([0, 50000]);

  // Fetch products when filters change
  useEffect(() => {
    fetchProducts();
  }, [searchQuery, selectedCategory, priceRange]);

  const fetchProducts = () => {
    let fetchURL = determineFetchURL();
    fetch(fetchURL)
      .then((response) => response.json())
      .then((data) => {
        // Compute the dynamic maximum price from the fetched products
        if (data.products && data.products.length > 0) {
          const computedMax = Math.max(...data.products.map((p) => p.price));
          setSliderMax(computedMax);
          // If the current priceRange upper bound equals the previous sliderMax,
          // update it to the newly computed maximum.
          setPriceRange((prevRange) =>
            prevRange[1] === sliderMax ? [prevRange[0], computedMax] : prevRange
          );
        }
        let filteredProducts = data.products;
        filteredProducts = filterByCategory(filteredProducts);
        filteredProducts = filterByPrice(filteredProducts);
        setProducts(filteredProducts);
      })
      .catch((error) => console.error("Error fetching products:", error));
  };

  const determineFetchURL = () => {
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

  const filterByCategory = (products) => {
    if (searchQuery && selectedCategory) {
      return products.filter(
        (product) =>
          product.category &&
          product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    return products;
  };

  const filterByPrice = (products) => {
    const [minPrice, upperBound] = priceRange;
    return products.filter((product) => {
      // If the upper bound equals sliderMax, treat it as unlimited
      if (upperBound === sliderMax) {
        return product.price >= minPrice;
      }
      return product.price >= minPrice && product.price <= upperBound;
    });
  };

  return (
    <div>
      <SearchFilters
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        sliderMax={sliderMax}
      />
      <ProductList products={products} />
    </div>
  );
}

function SearchFilters({
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  sliderMax,
}) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  return (
    <div className={styles.filterContainer}>
      <h2>Filters</h2>
      <form className={styles.filterForm}>
        {/* Price Range Slider */}
        <div className={styles.formGroup}>
          <label>
            Price Range: ${priceRange[0]} - ${priceRange[1]}
          </label>
          <DualRangeSlider
            min={0}
            max={sliderMax}
            value={priceRange}
            onChange={setPriceRange}
          />
        </div>

        {/* Category Dropdown */}
        <div className={styles.formGroup}>
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            onChange={(e) => setSelectedCategory(e.target.value)}
            value={selectedCategory}
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </form>
    </div>
  );
}

function ProductList({ products }) {
  return (
    <ul>
      {products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </ul>
  );
}

function Product({ product }) {
  const redirect = handleRedirect();
  const handleClick = (e) => {
    e.preventDefault();
    redirect(`/detalle/${product.id}`);
  };

  return (
    <li className={styles.productItem}>
      <img src={product.thumbnail} alt={product.title} className={styles.productImage} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <button onClick={handleClick}>View Details</button>
    </li>
  );
}
