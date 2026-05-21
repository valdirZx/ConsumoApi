import { useState } from "react";

export function useAuth() {
    const [usuario, setUsuario] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("usuario"));
        } catch {
            return null;
        }

    })

    function login(data) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("usuario", JSON.stringify(data.usuario));
        setUsuario(data.usuario);
    }

    function logout(data) {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        setUsuario(null);
    }

    return { usuario, login, logout };
}