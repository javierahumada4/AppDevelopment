"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "../user_page/page.module.css";

export default function User() {

    const token = Cookies.get("token");
    const router = useRouter();
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (!token) {
            router.push("/login_page");
            return;
        }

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
        router.push("/main_page");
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
                        <p><strong>Nombre:</strong> {user.first_name}</p>
                        <p><strong>Apellidos:</strong> {user.last_name}</p>
                        <p><strong>Nombre de Usuario:</strong> {user.username}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Fecha de Nacimiento:</strong> {user.birth_date}</p>
                        <p><strong>Ciudad:</strong> {user.municipality}</p>
                        <p><strong>Dirección:</strong> {user.locality}</p>
                        <button className={styles.logoutButton} onClick={handleLogout}>Cerrar Sesión</button>
                    </div>
                ) : (
                    <p className={styles.errorText}>No se encontraron datos de usuario.</p>
                )}
                
            </div>
        </main>
    );
}