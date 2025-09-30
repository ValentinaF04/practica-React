import { useState } from "react"
import { useNavigate } from "react"

const { useState } = require("react")

function Login(){
    const navegador = useNavigate()
    const [usuario, setUsuario] = useState()

    const validacion = () => {
        if(usuario === "" || usuario === "")
            localStorage.setItem("user", "")
            localStorage.setItem("mail", "")
            navegador("/perfil")
    }
    else{
        alert("usuario no registrado")
    }

    return(
        <form>
            <label>
                Ingresa tu usuario o correo
            </label>
        </form>
    )

}