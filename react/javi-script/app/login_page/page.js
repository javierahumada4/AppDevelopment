"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "../login_page/page.module.css";

function Input({name, type, text, placeholder="", formData, setFormData}) {
    return (
    <>
        <label htmlFor={name} className={styles.loginLabel}>{text}</label>
        <input type={type} id={name} name={name} placeholder={placeholder} className={styles.loginInput} required value={formData[name]}
                onChange={(e) => setFormData((prevData) => ({...prevData,[name]: e.target.value}))}></input>
    </>
    )
}

export default function Main(){
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.username || !formData.password) {
            setError("Ambos campos son requeridos.");
            return;
        }

        try {
            const response = await fetch("https://jabids-backend-2.onrender.com/api/users/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: formData.username,
                    password: formData.password,
                }),
            });

            const result = await response.json();

            if (response.ok) {
                console.log("Inicio de sesión exitoso:", result);
                Cookies.set("token", result.access, { expires: 7 });
                console.log("Token almacenado:", result.access);
                window.location.href = "/user_page"; 
            } else {
                setError(result.message || "Usuario o Contraseña incorrecto.");
            }
        } catch (error) {
            setError("Hubo un error con la solicitud. Intenta nuevamente.");
        }
    };

    return (
        <main className={styles.loginMain}>
            <div className={styles.loginContainer}>
                <h1 className={styles.loginTitle}>Iniciar Sesión</h1>
                <form className={styles.loginForm} onSubmit={handleSubmit}>
                    <Input name="username" type="text" text="Nombre de Usuario" placeholder="Escriba su nombre de usuario" formData={formData} setFormData={setFormData}/>
                    <Input name="password" type="password" text="Contraseña" placeholder="Ingrese su contraseña" formData={formData} setFormData={setFormData}/>
                    <button className={styles.loginButton}>Iniciar Sesión</button>
                    {error && <p className={styles.errors}>{error}</p>} 
                </form>     
                <p className={styles.loginText}>¿No tienes cuenta?</p> 
                <p className={styles.loginLink} onClick={() => router.push("/register_page")}>Regístrate</p>
            </div>
        </main>
    )
}
