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

    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (!token) {
            router.push("/login_page");
            return;
        }

        const getUser = async () => {
            console.log("Token almacenado:", Cookies.get("token"));
            try {
                const response = await fetch("https://jabids-backend-2.onrender.com/api/users/profile", {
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

    const handleLogout = () => {
        Cookies.remove("token");
        window.location.href = "/login_page"; 
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const handleUpdate = async () => {
        console.log('Usuario a guardar:', user);

        const formattedBirthDate = user.birth_date
            ? new Date(user.birth_date).toISOString().split("T")[0]
            : null;

        const dataToUpdate = {
            first_name:  user.first_name,
            last_name:   user.last_name,
            username:    user.username,
            birth_date:  formattedBirthDate,
            municipality:user.municipality,
            locality:    user.locality,
        };

        try {
            const response = await fetch("https://jabids-backend-2.onrender.com/api/users/profile", {
                method: "PATCH",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(dataToUpdate),
            });

            if (!response.ok) {
                throw new Error("Error al actualizar el perfil");
            }

            const updatedUser = await response.json();
            setUser(updatedUser);
            setIsEditing(false);
        } catch (error) {
            console.error("Error actualizando los datos del usuario:", error);
        }
    };

    if (!user) {
        return null;
    }

    return (
        <main className={styles.profileMain}>
            <div className={styles.profileContainer}>
                <h1 className={styles.profileTitle}>Perfil de Usuario</h1>
                {user ? (
                    <div className={styles.profileInfo}>
                        <Field name="first_name" type="text" text="Nombre:" value={user.first_name} onChange={handleChange} disabled={!isEditing}/>
                        <Field name="last_name" type="text" text="Apellidos:" value={user.last_name} onChange={handleChange} disabled={!isEditing}/>
                        <Field name="username" type="text" text="Nombre de Usuario:" value={user.username} onChange={handleChange} disabled={!isEditing}/>
                        <Field name="email" type="email" text="Email:" value={user.email} onChange={handleChange} disabled={!isEditing}/>
                        <Field name="birth_date" type="date" text="Fecha de Nacimiento:" value={user.birth_date} onChange={handleChange} disabled={!isEditing}/>
                        <Field name="municipality" type="text" text="Ciudad:" value={user.municipality} onChange={handleChange} disabled={!isEditing}/>
                        <Field name="locality" type="text" text="Dirección:" value={user.locality} onChange={handleChange} disabled={!isEditing}/>

                        <div className={styles.buttonContainer}>
                            {isEditing ? (
                                    <button className={styles.editButton} onClick={handleUpdate}>Guardar</button>
                                ) : (
                                    <button className={styles.editButton} onClick={() => setIsEditing(true)}>Editar</button>
                                )}
                            <button className={styles.logoutButton} onClick={handleLogout}>Cerrar Sesión</button>
                        </div>
                    </div>
                ) : (
                    <p className={styles.errorText}>No se encontraron datos de usuario.</p>
                )}
                
            </div>
        </main>
    );
}