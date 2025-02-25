"use client";
import { useRouter } from "next/navigation";
import styles from "../login_page/page.module.css";
// import handleRedirect from "@/Components/router";

export default function Main(){
    const router = useRouter();


    function handleRedirect( {target} )
    {
        router.push(target);
    }
    return (
        <main className={styles.loginMain}>
            <div className={styles.loginContainer}>
                <h1 className={styles.loginTitle}>Iniciar Sesión</h1>
                <form className={styles.loginForm}>
                    <label htmlFor="username" className={styles.loginLabel}>Nombre de Usuario</label>
                    <input type="text" 
                        id="username" 
                        className={styles.loginInput}
                        placeholder="Escriba su nombre de usuario"
                        required
                        ></input>
                    <label htmlFor="password" className={styles.loginLabel}>Contraseña</label>
                    <input type="password" 
                        id="password" 
                        className={styles.loginInput}
                        placeholder="Ingrese su contraseña"
                        required
                        ></input>
                    <div className={styles.loginButtonContainer}>
                        <button className={styles.loginButton}>Iniciar Sesión</button>
                        <button className={styles.loginButton}>Volver a Inicio</button>
                    </div>
                </form>
                <p className={styles.loginText}>¿No tienes cuenta?</p> <p className={styles.loginLink} onClick={() => handleRedirect({target: "/register_page"})}>Regístrate</p>
            </div>
        </main>
    )
}
