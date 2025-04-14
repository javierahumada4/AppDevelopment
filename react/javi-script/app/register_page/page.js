"use client";
import React, { useState } from "react";
import { useRouter } from 'next/navigation'; 
import styles from "../register_page/page.module.css";

function validateDNI({formData, setErrors}) 
{
    const dniValue= formData.dni.toUpperCase();
    const dniRegex = /^[XYZ]?\d{7,8}[A-Z]$/;

    if (!dniRegex.test(dniValue)) 
    {
        setErrors((prevErrors) => ({...prevErrors, dni: "El DNI/NIE tiene un formato incorrecto. Ejemplo: DNI: 12345678Z, NIE: X1234567L"}));
        return false;
    }

    let number = dniValue.slice(0, -1);
    let letter = dniValue.slice(-1);

    number = number.replace("X", "0").replace("Y", "1").replace("Z", "2");

    const validLetters = "TRWAGMYFPDXBNJZSQVHLCKE";
    const calculatedLetter = validLetters[parseInt(number, 10) % 23];

    if (letter !== calculatedLetter) 
    {
        setErrors((prevErrors) => ({...prevErrors, dni: `La letra del DNI/NIE no es correcta. Debe ser: ${calculatedLetter}`}));
        return false;
    } 
    else 
    {
        setErrors((prevErrors) => ({...prevErrors, dni: ""}));
        return true;
    }
}

function validateEmail({formData, setErrors}) 
{
    const emailValue = formData.email;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(emailValue)) 
    {
        setErrors((prevErrors) => ({...prevErrors, email: "El email debe tener un formato válido (ejemplo: usuario@dominio.com)"}));
        return false;
    } 
    else 
    {
        setErrors((prevErrors) => ({...prevErrors, email: ""}));
        return true;
    }
}

function validatePassword({formData, setErrors}) 
{
    const passwordValue = formData.password;
    const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

    if (!passwordPattern.test(passwordValue)) 
    {
        setErrors((prevErrors) => ({...prevErrors, password: "La contraseña debe tener al menos 8 caracteres, una letra mayúscula, una minúscula, un número y un símbolo"}));
        return false;
    } 
    else 
    {
        setErrors((prevErrors) => ({...prevErrors, password: ""}));
        return true;
    }
}

function validatePasswordMatch({formData, setErrors}) 
{
    const passwordValue = formData.password;
    const confirmPasswordValue = formData.confirmPassword;

    if (passwordValue !== confirmPasswordValue) 
    {
        setErrors((prevErrors) => ({...prevErrors, confirmPassword: "Las contraseñas no coinciden."}));
        return false;
    } 
    else 
    {
        setErrors((prevErrors) => ({...prevErrors, confirmPassword: ""}));
        return true;
    }
}

async function registerBackend({formData, router}) {
    const response = await fetch('https://jabids-backend-2.onrender.com/api/users/register/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            password: formData.password,
            first_name: formData.name,
            last_name: formData.surname,
            birth_date: formData.birthdate,
            locality: formData.address,
            municipality: formData.city
        }),
    });

    const result = await response.json();

    if (response.ok) {
        console.log('Usuario registrado:', result);
        router.push('/login_page');
    } else {
        console.error('Error en el registro:', result);
    }
}

function Input({name, type, text, placeholder="", formData, setFormData}) {
    return (
    <>
        <label htmlFor={name} className={styles.registerLabel}>{text}</label>
        <input type={type} id={name} name={name} placeholder={placeholder} className={styles.registerInput} required value={formData[name]}
                onChange={(e) => setFormData((prevData) => ({...prevData,[name]: e.target.value}))}></input>
    </>
    )
}

export default function RegisterCard() {
    const [formData, setFormData] = useState({
        name: "",
        surname: "",
        dni: "",
        birthdate: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        community: "",
        city: "",
        address: "",
    });

    const [errors, setErrors] = useState({
        dni: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const citiesByCommunity = {
        andalucia: ["Sevilla", "Málaga", "Granada", "Córdoba", "Jaén", "Almería", "Cádiz", "Huelva"],
        aragon: ["Zaragoza", "Huesca", "Teruel"],
        asturias: ["Oviedo", "Gijón", "Avilés"],
        baleares: ["Palma", "Ibiza", "Marratxí", "Calvià"],
        canarias: ["Las Palmas de Gran Canaria", "Santa Cruz de Tenerife", "Lanzarote", "Fuerteventura", "La Palma"],
        cantabria: ["Santander", "Torrelavega", "Castro Urdiales", "Laredo"],
        castilla_la_mancha: ["Toledo", "Albacete", "Ciudad Real", "Guadalajara", "Cuenca"],
        castilla_y_leon: ["Valladolid", "Burgos", "Salamanca", "León", "Palencia", "Segovia", "Ávila", "Zamora", "Soria"],
        catalunya: ["Barcelona", "Girona", "Tarragona", "Lleida"],
        extremadura: ["Badajoz", "Cáceres", "Mérida"],
        galicia: ["A Coruña", "Vigo", "Lugo", "Ourense"],
        madrid: ["Madrid"],
        murcia: ["Murcia", "Cartagena", "Lorca"],
        navarra: ["Pamplona", "Tudela", "Estella"],
        la_rioja: ["Logroño", "Calahorra", "Arnedo"],
        pais_vasco: ["Bilbao", "San Sebastián", "Vitoria-Gasteiz"],
        valencia: ["Valencia", "Alicante", "Castellón"],
        ceuta: ["Ceuta"],
        melilla: ["Melilla"]
    };

    const [cities, setCities] = useState([]);

    const router = useRouter();

    const handleCommunityChange = (e) => {
        const selectedCommunity = e.target.value
        setFormData((prevData) => ({...prevData, community: selectedCommunity}));
        const selectedCities = citiesByCommunity[selectedCommunity] || [];
        setCities(selectedCities);
    };

    const validateSubmit = async (e) => {
        e.preventDefault();
        console.log(formData); 

        let isDNIValid = validateDNI({formData, setErrors});
        let isEmailValid = validateEmail({formData, setErrors});
        let isPasswordValid = validatePassword({formData, setErrors});
        let isPasswordMathValid = validatePasswordMatch({formData, setErrors});

        if (isPasswordValid && isPasswordMathValid && isDNIValid && isEmailValid) {
            await registerBackend({formData, router});
        }
    };

    return (
        <main className={styles.registerMain}>
            <div className={styles.registerContainer}>
                <h1 className={styles.registerTitle}>Registrarse</h1>
                <form className={styles.registerForm} onSubmit={validateSubmit}>
                    <Input name="name" type="text" text="Nombre" placeholder="Ingrese su nombre" formData={formData} setFormData={setFormData}/>
                    <Input name="surname" type="text" text="Apellidos" placeholder="Ingrese sus apellidos" formData={formData} setFormData={setFormData}/>
                    <Input name="dni" type="text" text="DNI/NIE" placeholder="Ingrese su DNI/NIE" formData={formData} setFormData={setFormData}/>
                    <Input name="birthdate" type="date" text="Fecha de Nacimiento" formData={formData} setFormData={setFormData}/>
                    <Input name="username" type="text" text="Nombre de Usuario" placeholder="Ingrese un nombre de usuario" formData={formData} setFormData={setFormData}/>
                    <Input name="email" type="email" text="Correo Electrónico" placeholder="Ingrese un email" formData={formData} setFormData={setFormData}/>
                    <Input name="password" type="password" text="Contraseña" placeholder="Ingrese una contraseña" formData={formData} setFormData={setFormData}/>
                    <Input name="confirmPassword" type="password" text="Confirmar Contraseña" placeholder="Confirme su contraseña" formData={formData} setFormData={setFormData}/>
                    
                    <label htmlFor="community" className={styles.registerLabel}>Comunidad</label>
                    <select id="community" name="community" className={styles.registerSelect} required value={formData.community} onChange={handleCommunityChange}>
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
                    <label htmlFor="city" className={styles.registerLabel}>Ciudad</label>
                    <select id="city" name="city" className={styles.registerSelect} required value={formData.city}
                        onChange={(e) => setFormData((prevData) => ({...prevData,city: e.target.value,}))}>
                            <option value="">Seleccione su ciudad</option>
                        {cities.map((city, index) => (<option key={index} value={city}>{city}</option>))}
                    </select>
                    
                    <Input name="address" type="text" text="Dirección" placeholder="Ingrese su dirección" formData={formData} setFormData={setFormData}/>
                    <button type="submit" className={styles.registerButton}>Registrarse</button>

                    <div className={styles.errors}>{Object.keys(errors).map((key) => {return errors[key] && <p key={key}>{errors[key]}</p>;})}</div>

                    <p className={styles.registerText}>¿Ya tienes cuenta? <a href="/login_page" className={styles.registerLink}>Inicia Sesión</a></p>
                </form>     
            </div>
        </main>
    );
}