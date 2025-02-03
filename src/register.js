document.getElementById("registrationForm").addEventListener("submit", 
    function(event)
    {
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;
        
        if (password !== confirmPassword) 
        {
            document.getElementById("confirmPassword").style.border = "2px solid red";
            document.getElementById("confirmPassword").setCustomValidity("Las contraseñas no coinciden.");
            event.preventDefault(); // Evita el envío del formulario    
        } 
    }
);
