"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation"; // or useRouter().query if using pages/
import styles from "../Components/auctionForm.module.css";
import handleRedirect from "@/Components/router";
import CategorySelector from "./categorySelector";
import Cookies from "js-cookie";


/**
 * AuctionForm handles both creation and editing of an auction.
 */
export default function AuctionForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    thumbnail: "",
    starting_price: 0,
    closing_date: "", 
    stock: 1,
    rating: 1,
    brand: "",
  });
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = "POST";
    const url = `https://jabids-backend-2.onrender.com/api/auctions/`;

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`, // or Cookies
      },
      body: JSON.stringify({
        ...formData,
        category: selectedCategory, // Send the selected category
      }),
    });

    if (!response.ok) {
      console.error("Failed to save auction");
      return;
    }

    const result = await response.json();
    console.log("Success:", result);
    handleRedirect()("/auctions"); // Redirect to the auctions page

  };

  return (
    <div className={styles.formContainer}>
      <h2>{"Create Auction"}</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          name="thumbnail"
          placeholder="Thumbnail URL"
          value={formData.thumbnail}
          onChange={handleChange}
        />
        <input
          name="starting_price"
          type="number"
          placeholder="Starting Price"
          value={formData.starting_price}
          onChange={handleChange}
        />
        <input
          name="closing_date"
          type="datetime-local"
          placeholder="Closing Date"
          value={formData.closing_date}
          onChange={handleChange}
        />
        <div className={styles.formGroup}>
          <label className={styles.label}>Category</label>
          <CategorySelector
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>
        <input
          name="stock"
          type="number"
          placeholder="Stock"
          value={formData.stock}
          onChange={handleChange}
        />
        <input
          name="rating"
          type="number"
          step="0.1"
          placeholder="Rating (1-5)"
          value={formData.rating}
          onChange={handleChange}
        />
        <input
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
        />
        <button type="submit">
          {"Create Auction"}
        </button>
      </form>
    </div>
  );
}
