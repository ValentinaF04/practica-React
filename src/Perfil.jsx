import { useEffect } from "react";
import { useNavigate } from "react";

function perfil(){
    const usuario = localStorage.getItem("usuario") 
    const navegador = useNavigate()

    useEffect(() => {
        if(usuario){
            const timer = setTimeout(() => {
                navegador("/")
            }, 3000)

            return () => clearTimeout(timer)
        }
    }, [usuario])

    const logout = () => {
        localStorage.removeItem("user")
        setUsuario = null
    }

    if(usuario){
        const correo = localStorage.getItem("mail")
        return(
            <>
                <h3> Hola, {usuario} </h3>
                <p>Nombre: {usuario} </p>
                <p>Correo: {mail}</p>
                <button onClick={logout}> Cerrar sesión </button>
            </>
        )
    }
    else{
        return(
            <h1>No existe un usuario registrado</h1>
        )
    }
}