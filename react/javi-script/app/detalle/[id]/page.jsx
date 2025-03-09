"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import styles from "./page.module.css";

function DetailPage() {
  const { id } = useParams(); // Extracts the id from the URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (!id) return; // Ensure id is available before fetching
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
      });
  }, [id]);

  if (!product) {
    return <div>Cargando...</div>;
  }

  return (
    <main className={styles.detailMain}>
      <div className={styles.detailContainer}>
        <h1 className={styles.detailTitle}>{product.title}</h1>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.detailImage}
        />
        <p className={styles.detailDescription}>{product.description}</p>
      </div>
    </main>
  );
}

export default DetailPage;
