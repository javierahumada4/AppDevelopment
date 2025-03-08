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

function Input({name, type, text, placeholder=""}) {
    return (
    <>
        <label for={name} className={styles.registerLabel}>{text}</label>
        <input type={type} id={name} name={name} placeholder={placeholder} className={styles.registerInput} required></input>
    </>
    )
}

function RegisterCard() {
    return (
        <main className={styles.registerMain}>
            <div className={styles.registerContainer}>
                <h1 className={styles.registerTitle}>Registrarse</h1>
                <form className={styles.registerForm}>
                    <Input name="name" type="text" text="Nombre" placeholder="Ingrese su nombre"/>
                    <Input name="surname" type="text" text="Apellidos" placeholder="Ingrese sus apellidos"/>
                    <Input name="dni" type="text" text="DNI/NIE" placeholder="Ingrese su DNI/NIE"/>
                    <Input name="birthdate" type="date" text="Fecha de Nacimiento"/>
                    <Input name="username" type="text" text="Nombre de Usuario" placeholder="Ingrese un nombre de usuario"/>
                    <Input name="email" type="email" text="Correo Electrónico" placeholder="Ingrese un email"/>
                    <Input name="password" type="password" text="Contraseña" placeholder="Ingrese una contraseña"/>
                    <Input name="confirmPassword" type="password" text="Confirmar Contraseña" placeholder="Confirme su contraseña"/>
                    
                    <label for="community" className={styles.registerLabel}>Comunidad</label>
                    <select id="community" name="community" className={styles.registerSelect} required>
                        <option value="">Seleccione su comunidad</option>
                        <option value="andalucia">Andalucía</option>
                        <option value="aragon">Aragón</option>
                        <option value="asturias">Asturias</option>
                        <option value="baleares">Islas Baleares</option>
                        <option value="canarias">Canarias</option>
                        <option value="cantabria">Cantabria</option>
                        <option value="castilla_la_mancha">Castilla-La Mancha</option>
                        <option value="castilla_y_leon">Castilla y León</option>
                        <option value="catalunya">Cataluña</option>
                        <option value="extremadura">Extremadura</option>
                        <option value="galicia">Galicia</option>
                        <option value="madrid">Madrid</option>
                        <option value="murcia">Murcia</option>
                        <option value="navarra">Navarra</option>
                        <option value="la_rioja">La Rioja</option>
                        <option value="pais_vasco">País Vasco</option>
                        <option value="valencia">Comunidad Valenciana</option>
                        <option value="ceuta">Ceuta</option>
                        <option value="melilla">Melilla</option>
                    </select>
                    <label for="city" className={styles.registerLabel}>Ciudad</label>
                    <select id="city" name="city" className={styles.registerSelect} required>
                        <option value="">Seleccione su ciudad</option>
                    </select>
                    <Input name="adress" type="text" text="Dirección" placeholder="Ingrese su dirección"/>
                    <button type="submit" className={styles.registerButton}>Registrarse</button>
                    <p className={styles.registerText}>¿Ya tienes cuenta? <a href="/login_page" className={styles.registerLink}>Inicia Sesión</a></p>
                </form>     
            </div>
        </main>
    )
}