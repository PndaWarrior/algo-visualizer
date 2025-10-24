import { createTheme } from "@mui/material";

export const theme = createTheme({
    typography: {
        fontFamily: [
            'Roboto',
            'sans-serif',
        ].join((',')),
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                html: {
                    height: "100%",
                    overflowY: 'hidden',
                },
                body: {
                    height: '100%',
                    overflowY: 'hidden',
                },
                '#root': {
                    height: '100%',
                    overflowY:'hidden',
                    display:'flex',
                    flexDirection:'column',
                    alignItems:'center',
                }
            }
        }
    }
})
