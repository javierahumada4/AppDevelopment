document.getElementById("registrationForm").addEventListener("submit", 
    function(event)
    {
        console.log("Script cargado y evento de submit detectado");
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;
        
        if (password !== confirmPassword) 
        {
            document.getElementById("confirmPassword").style.border = "red";
            alert("Las contraseñas no coinciden");
            event.preventDefault(); // Evita el envío del formulario    
        } 
    }
);
