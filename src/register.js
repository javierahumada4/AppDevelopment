document.addEventListener("DOMContentLoaded", function () 
{
    // Validación del formulario

    // Obtener campos del formulario que vamos a validar
    const form = document.getElementById("registrationForm");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const dni = document.getElementById("dni");
    const email = document.getElementById("email");

    // Mensaje de error
    function showErrorMessage(input, message) 
    {
        input.setCustomValidity(message);
        input.reportValidity();
    }

    function clearErrorMessage(input) 
    {
        input.setCustomValidity("");
        input.reportValidity();
    }

    // Validar DNI, teniendo en cuenta letra correcta
    function validateDNI() 
    {
        const dniValue = dni.value.toUpperCase();
        const dniRegex = /^[XYZ]?\d{7,8}[A-Z]$/;

        if (!dniRegex.test(dniValue)) 
        {
            showErrorMessage(dni, "Formato incorrecto. Ejemplo: 12345678Z, X1234567L");
            return false;
        }

        // Comprobar que la letra es la correcta
        let number = dniValue.slice(0, -1);
        let letter = dniValue.slice(-1);

        number = number.replace("X", "0").replace("Y", "1").replace("Z", "2");

        const validLetters = "TRWAGMYFPDXBNJZSQVHLCKE";
        const calculatedLetter = validLetters[parseInt(number, 10) % 23];

        if (letter !== calculatedLetter) 
        {
            showErrorMessage(dni, `La letra no es correcta. Debe ser: ${calculatedLetter}`);
            return false;
        } 
        else 
        {
            clearErrorMessage(dni);
            return true;
        }
    }

    // Validar Email
    function validateEmail() 
    {
        const emailPattern = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(email.value)) 
        {
            showErrorMessage(email, "Ingrese un email válido.");
            return false;
        } 
        else 
        {
            clearErrorMessage(email);
            return true;
        }
    }

    // Validar contraseña
    function validatePassword() 
    {
        const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

        if (!passwordPattern.test(password.value)) 
        {
            showErrorMessage(password, "Debe tener al menos 8 caracteres, una letra mayúscula, una minúscula, un número y un símbolo");
            return false;
        } 
        else 
        {
            clearErrorMessage(password);
            return true;
        }
    }

    // Validar la confirmación de contraseña
    function validatePasswordMatch() 
    {
        if (password.value !== confirmPassword.value) 
        {
            showErrorMessage(confirmPassword, "Las contraseñas no coinciden.");
            return false;
        } 
        else 
        {
            clearErrorMessage(confirmPassword);
            return true;
        }
    }

    // Asignar cada función a cada campo
    password.addEventListener("input", validatePassword);
    confirmPassword.addEventListener("input", validatePasswordMatch);
    dni.addEventListener("input", validateDNI);
    email.addEventListener("input", validateEmail);

    // Evitar que se envíe el formulario si alguna de las validaciones no se cumple
    // o si algún campo no ha sido completado
    form.addEventListener("submit", function (event) 
    {
        let isPasswordValid = validatePassword();
        let isPasswordMathValid = validatePasswordMatch();
        let isDNIValid = validateDNI();
        let isEmailValid = validateEmail();

        if (!isPasswordValid || !isPasswordMathValid || !isDNIValid || !isEmailValid || !form.checkValidity()) 
        {
            event.preventDefault();
        }
    });

    // ---------------------------------------------------------------------------------------------------------

    // Selector de ciudad según la comunidad autónoma elegida

    const communitySelect = document.getElementById("community");
    const citySelect = document.getElementById("city");

    // Ciudades para cada comunidad autónoma (solo las principales)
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

    // Función para actualizar las ciudades al cambiar de comunidad
    function updateCities() 
    {
        const selectedCommunity = communitySelect.value;
        const cities = citiesByCommunity[selectedCommunity] || [];

        citySelect.innerHTML = '<option value="">Seleccione su ciudad</option>';

        cities.forEach(city => {
            const option = document.createElement("option");
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        });
    }

    communitySelect.addEventListener("change", updateCities);
    updateCities();
});

