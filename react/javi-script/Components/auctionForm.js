"use client";
import React, { useState, useEffect } from "react";
import styles from "../Components/auctionForm.module.css";
import handleRedirect from "@/Components/router";
import CategorySelector from "./categorySelector";
import Cookies from "js-cookie";
import { useRouter } from 'next/navigation'; 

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

  const [user, setUser] = useState(null);
  const token = Cookies.get("token");
  const router = useRouter();
  
  useEffect(() => {
    if (!token) {
        router.push("/login_page");
        return;
    }

    const getUser = async () => {
        console.log("Token almacenado:", Cookies.get("token"));
        try {
            const response = await fetch("https://jabids-backend-2.onrender.com/api/users/profile/", {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                router.push("/login_page");
                return;
            }

            const userData = await response.json();
            console.log("Datos de usuario:", userData);
            setUser(userData);
        } catch (error) {
            console.error("Error obteniendo los datos del usuario:", error);
            router.push("/login_page");
        }
    }

    getUser();
  }, [token, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = "POST";
    const url = `https://jabids-backend-2.onrender.com/api/auctions/`;

    const payload = JSON.stringify({
        ...formData,
        category: selectedCategory,
        creator: user.id,
      })

    console.log("Sent payload:", payload);

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${Cookies.get("token")}`,
      },
      body: payload,
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Failed to save auction", response.statusText, errorData);
      return;
    }

    const result = await response.json();
    console.log("Success:", result);
    router.push("/");

  };

  return (
    <div className={styles.formContainer}>
      <h2>{"Create Auction"}</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>Title</label>
          <input
            name="title"
            className={styles.input}
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Description</label>
          <textarea
            name="description"
            className={styles.textarea}
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Thumbnail URL</label>
          <input
            name="thumbnail"
            className={styles.input}
            value={formData.thumbnail}
            onChange={handleChange}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Starting Price</label>
          <input
            name="starting_price"
            type="number"
            className={styles.input}
            value={formData.starting_price}
            onChange={handleChange}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Closing Date</label>
          <input
            name="closing_date"
            type="datetime-local"
            className={styles.input}
            value={formData.closing_date}
            onChange={handleChange}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Category</label>
          <CategorySelector
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Stock</label>
          <input
            name="stock"
            type="number"
            className={styles.input}
            value={formData.stock}
            onChange={handleChange}
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Brand</label>
          <input
            name="brand"
            className={styles.input}
            value={formData.brand}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className={styles.submitButton}>
          Create Auction
        </button>
      </form>
    </div>
  );
}
