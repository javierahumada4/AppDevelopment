import RootLayout from "../layout";
import styles from "../register_page/page.module.css";

export default function Register() {
    return (
        <RootLayout>
        <Main/>
        </RootLayout>
    );
    }

function Main(){
    return (
        <>
        <RegisterCard/>
        </>
    )
}

function RegisterCard() {
    return (
        <main className={styles.registerMain}>
            <div className={styles.registerContainer}>
                <h1 className={styles.registerTitle}>Registrarse</h1>
                <form className={styles.registerForm}>
                    <label for="username" className={styles.registerLabel}>Nombre de Usuario</label>
                    <input type="text" id="username" className={styles.registerInput}></input>
                    <label for="email" className={styles.registerLabel}>Correo Electrónico</label>
                    <input type="email" id="email" className={styles.registerInput}></input>
                    <label for="password" className={styles.registerLabel}>Contraseña</label>
                    <input type="password" id="password" className={styles.registerInput}></input>
                    <label for="password" className={styles.registerLabel}>Confirmar Contraseña</label>
                    <input type="password" id="password" className={styles.registerInput}></input>
                    <button className={styles.registerButton}>Registrarse</button>
                </form>
                <p className={styles.registerText}>¿Ya tienes cuenta? <a href="/login_page" className={styles.registerLink}>Inicia Sesión</a></p>
            </div>
        </main>
    )
}