import { createContext } from "react";

//Crear una cantidad de Temas para la app
enum Themes{
    chrismas = "chrismas",
    hallowen = "hallowen",
    dark = "dark",
    red = "red",
    default = "default"
}

//Creamos la interfaz o tambien type
export interface ThemeData{
    theme: Themes;
}

//Creamos el contexto de tipo ThemeData
export const AuthContext = createContext<ThemeData>(
    {
        theme:Themes.default
    }
)