import { createContext } from "react";
import { useState } from "react";

export const LoginContext = createContext()

export function LoginProvider( { children }){ //Es quien va a proveer las variables
    const [usuario, setUsuario] = useState()

    const login = (user) => {
        localStorage.setItem("user", user)
        setUsuario(user)
    }

    const logout = () => {
        localStorage.removeItem("user")
        setUsuario(null)
    }

    return (
        <LoginContext.Provider value={usuario, login, logout}>
            {children}
        </LoginContext.Provider>
    )
}