"use client";
import React, { useState, useEffect } from "react";
import styles from "../Components/products.module.css";
import handleRedirect from "@/Components/router";
import SearchFilters from "./searchFilters";

export default function Products({ searchQuery }) {
  const [products, setProducts] = useState([]);

  return (
    <div className={styles.productsContainer}>
      <SearchFilters
        searchQuery={searchQuery}
        setProducts={setProducts}
      />
      <ProductList products={products} />
    </div>
  );
}

function ProductList({ products }) {
  return (
    <ul className={styles.productList}>
      {products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </ul>
  );
}

export function Product({ product }) {
  const redirect = handleRedirect();
  const handleClick = (e) => {
    e.preventDefault();
    redirect(`/detalle/${product.id}`);
  };

  return (
    <li className={styles.productItem}>
      <img src={product.thumbnail} alt={product.title} className={styles.productImage} />
      <h2 className={styles.productTitle}>{product.title}</h2>
      <p className={styles.productDescription}>{product.description}</p>
      <p className={styles.productPrice}>Price: ${product.price}</p>
      <button className={styles.productButton} onClick={handleClick}>View Details</button>
    </li>
  );
}
