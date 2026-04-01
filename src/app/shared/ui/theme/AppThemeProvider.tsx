'use client';

import { createTheme, ThemeProvider } from "@mui/material";
import { ReactNode } from "react";

const theme = createTheme({
    palette: {
        primary: {
            main: '#A100FF',    //Accenture-style purple
        }
    }
});

export function AppThemeProvider( {children} : { children: ReactNode })
{
   return <ThemeProvider theme={theme}>{children}</ThemeProvider> 
}