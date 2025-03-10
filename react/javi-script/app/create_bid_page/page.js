"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "../user_page/page.module.css";

function Field({name, type, text, value, onChange, disabled}) {
    return (
        <>
            <label htmlFor={name}>{text}</label>
            <input type={type} name={name} value={value} className={styles.profileInput} onChange={onChange} disabled={disabled} />
        </>
    )
}

export default function User() {

    const token = Cookies.get("token");
    const router = useRouter();

    const [isEditing, setIsEditing] = useState(false);

    const [bid, setBid] = useState({
        title: null,
        description: null,
        limit_date: null,
        image: null,
        initial_price: null,
        instant_price: null,
        category: null,
        seller: null,
    });

    useEffect(() => {
        const getUser = async () => {
            console.log("Token almacenado:", Cookies.get("token"));
            try {
                const response = await fetch("https://das-p2-backend.onrender.com/api/users/profile", {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) {
                    return;
                }

                const userData = await response.json();
                console.log("Datos de usuario:", userData);
                setBid((prevBid) => ({...prevBid, seller: e.target.value}));
            } catch (error) {
                console.error("Error obteniendo los datos del usuario:", error);
            }
        }

        getUser();
    }, [token]);

    const [categories, setCategories] = useState([]);
    useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
        .then((response) => response.json())
        .then((data) => setCategories(data))
        .catch((error) => console.error("Error fetching categories:", error));
    }, []);

    const [exists, setExists] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBid({ ...bid, [name]: value });
        console.log("Datos de subasta:", bid);
    };

    return (
        <main className={styles.profileMain}>
            <div className={styles.profileContainer}>
                <h1 className={styles.profileTitle}>Perfil de Usuario</h1>

                <div className={styles.profileInfo}>
                    <Field name="title" type="text" text="Título:" value={bid.first_name} onChange={handleChange} disabled={!isEditing}/>
                    <Field name="description" type="text" text="Descripción:" value={bid.last_name} onChange={handleChange} disabled={!isEditing}/>
                    <Field name="limit_date" type="date" text="Fecha Límite:" value={bid.username} onChange={handleChange} disabled={!isEditing}/>
                    <Field name="initial_price" type="number" text="Precio de subasta inicial:" value={bid.birth_date} onChange={handleChange} disabled={!isEditing}/>
                    <Field name="instant_price" type="number" text="Precio de compra inmediata:" value={bid.municipality} onChange={handleChange} disabled={!isEditing}/>
                    <Field name="category" type="text" text="Dirección:" value={bid.locality} onChange={handleChange} disabled={!isEditing}/>

                    <div className={styles.formGroup}>
                        <label htmlFor="category">Categoría:</label>
                        <select id="category" name="category" value={bid.category} onChange={handleChange} disabled={!isEditing}>
                            <option value="">Select Category</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.buttonContainer}>
                        {isEditing ? (
                                <div className = {styles.buttonContainer}>
                                    <button className={styles.editButton} onClick={handleUpdate}>Dejar de Editar</button>
                                    <button className={styles.editButton} onClick={handleUpdate}>Limpiar</button>
                                </div>
                            ) : (
                                <>
                                    <button className={styles.editButton} onClick={() => setIsEditing(true)}>Editar</button>
                                    {exists ? (
                                            <div className = {styles.buttonContainer}>
                                                <button className={styles.editButton} onClick={handleUpdate}>Guardar Cambios</button>
                                                <button className={styles.editButton} onClick={handleUpdate}>Salir Sin Guardar Cambios</button>
                                                <button className={styles.editButton} onClick={handleUpdate}>Borrar Subasta</button>
                                            </div>
                                        ) : (
                                            <button className={styles.editButton} onClick={handleUpdate}>Crear Subasta</button>
                                    )}   
                                </>                
                            )}
                    </div>
                </div>       
            </div>
        </main>
    );
}