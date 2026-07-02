import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#B8860B",
      light: "#D4A72C",
      dark: "#8B6508",
      contrastText: "#fff",
    },
    secondary: {
      main: "#2C2A26",
    },
    background: {
      default: "#FAF7F0",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#2C2A26",
      secondary: "#6B6455",
    },
  },
  typography: {
    fontFamily: "'Poppins', 'Segoe UI', 'Roboto', sans-serif",
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, paddingTop: 10, paddingBottom: 10 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "outlined" },
    },
  },
});

export default theme;
