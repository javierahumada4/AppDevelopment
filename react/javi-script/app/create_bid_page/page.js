"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "../user_page/page.module.css";

function Field({ name, type, text, value, onChange, disabled }) {
    return (
        <div className={styles.formGroup}>
            <label htmlFor={name}>{text}</label>
            <input type={type} name={name} value={value || ''} className={styles.profileInput} onChange={onChange} disabled={disabled} />
        </div>
    );
}

function CategorySelect({ categories, value, onChange, disabled }) {
    return (
        <div className={styles.formGroup}>
            <label htmlFor="category">Categoría:</label>
            <select id="category" name="category" value={value || ''} onChange={onChange} disabled={disabled}>
                <option value="">Select Category</option>
                {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                ))}
            </select>
        </div>
    );
}

function BidButtons({ isEditing, exists, setIsEditing, handleUpdate }) {
    return (
        <div className={styles.buttonContainer}>
            {isEditing ? (
                <>
                    <button className={styles.editButton} onClick={() => setIsEditing(false)}>Dejar de Editar</button>
                    <button className={styles.editButton} onClick={handleUpdate}>Limpiar</button>
                </>
            ) : (
                <>
                    <button className={styles.editButton} onClick={() => setIsEditing(true)}>Editar</button>
                    {exists ? (
                        <>
                            <button className={styles.editButton} onClick={handleUpdate}>Salir y Guardar Cambios</button>
                            <button className={styles.editButton} onClick={handleUpdate}>Salir Sin Guardar Cambios</button>
                            <button className={styles.editButton} onClick={handleUpdate}>Borrar Subasta</button>
                        </>
                    ) : (
                        <button className={styles.editButton} onClick={handleUpdate}>Crear Subasta</button>
                    )}
                </>
            )}
        </div>
    );
}

export default function Bid() {
    const token = Cookies.get("token");
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [bid, setBid] = useState({
        title: "",
        description: "",
        limit_date: "",
        image: "",
        initial_price: "",
        instant_price: "",
        category: "",
        seller: "",
    });
    const [categories, setCategories] = useState([]);
    const [exists, setExists] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch("https://das-p2-backend.onrender.com/api/users/profile", {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });
                if (response.ok) {
                    const userData = await response.json();
                    setBid(prevBid => ({ ...prevBid, seller: userData.seller }));
                }
            } catch (error) {
                console.error("Error obteniendo los datos del usuario:", error);
            }
        };
        fetchUser();
    }, [token]);

    useEffect(() => {
        fetch("https://dummyjson.com/products/category-list")
            .then(response => response.json())
            .then(data => setCategories(data))
            .catch(error => console.error("Error fetching categories:", error));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBid(prevBid => ({ ...prevBid, [name]: value }));
    };

    return (
        <main className={styles.profileMain}>
            <div className={styles.profileContainer}>
                <h1 className={styles.profileTitle}>Perfil de Usuario</h1>
                <div className={styles.profileInfo}>
                    <Field name="title" type="text" text="Título:" value={bid.title} onChange={handleChange} disabled={!isEditing} />
                    <Field name="description" type="text" text="Descripción:" value={bid.description} onChange={handleChange} disabled={!isEditing} />
                    <Field name="limit_date" type="date" text="Fecha Límite:" value={bid.limit_date} onChange={handleChange} disabled={!isEditing} />
                    <Field name="initial_price" type="number" text="Precio de subasta inicial:" value={bid.initial_price} onChange={handleChange} disabled={!isEditing} />
                    <Field name="instant_price" type="number" text="Precio de compra inmediata:" value={bid.instant_price} onChange={handleChange} disabled={!isEditing} />
                    <CategorySelect categories={categories} value={bid.category} onChange={handleChange} disabled={!isEditing} />
                    <BidButtons isEditing={isEditing} exists={exists} setIsEditing={setIsEditing} handleUpdate={() => console.log("Updating bid...")} />
                </div>
            </div>
        </main>
    );
}