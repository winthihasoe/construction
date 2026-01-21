import { createTheme } from "@mui/material/styles";

// Design One - Modern Minimalist Theme
// Clean, contemporary design with subtle colors and plenty of white space
export const themeOne = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#2C3E50", // Dark blue-gray
            light: "#34495E",
            dark: "#1A252F",
            contrastText: "#ffffff",
        },
        secondary: {
            main: "#95A5A6", // Light gray
            light: "#BDC3C7",
            dark: "#7F8C8D",
            contrastText: "#ffffff",
        },
        background: {
            default: "#FFFFFF",
            paper: "#F8F9FA",
        },
        text: {
            primary: "#2C3E50",
            secondary: "#7F8C8D",
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: "3.5rem",
            fontWeight: 300,
            letterSpacing: "-0.01562em",
        },
        h2: {
            fontSize: "2.5rem",
            fontWeight: 300,
            letterSpacing: "-0.00833em",
        },
        h3: {
            fontSize: "2rem",
            fontWeight: 400,
        },
        h4: {
            fontSize: "1.5rem",
            fontWeight: 400,
        },
        h5: {
            fontSize: "1.25rem",
            fontWeight: 400,
        },
        h6: {
            fontSize: "1rem",
            fontWeight: 500,
        },
        body1: {
            fontSize: "1rem",
            lineHeight: 1.7,
        },
    },
    shape: {
        borderRadius: 4,
    },
    shadows: [
        "none",
        "0px 2px 4px rgba(0,0,0,0.05)",
        "0px 4px 8px rgba(0,0,0,0.05)",
        "0px 8px 16px rgba(0,0,0,0.05)",
        "0px 12px 24px rgba(0,0,0,0.05)",
        "0px 16px 32px rgba(0,0,0,0.05)",
        ...Array(19).fill("0px 20px 40px rgba(0,0,0,0.05)"),
    ],
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    fontWeight: 500,
                    borderRadius: 4,
                },
                contained: {
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 2px 8px rgba(0,0,0,0.05)",
                    "&:hover": {
                        boxShadow: "0px 4px 16px rgba(0,0,0,0.1)",
                    },
                },
            },
        },
    },
});

// Design Two - Professional Classic Theme
// Professional design with construction-themed colors (blues and oranges)
export const themeTwo = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1976D2", // Professional blue
            light: "#42A5F5",
            dark: "#1565C0",
            contrastText: "#ffffff",
        },
        secondary: {
            main: "#FF6F00", // Construction orange
            light: "#FF8F00",
            dark: "#E65100",
            contrastText: "#ffffff",
        },
        background: {
            default: "#F5F5F5",
            paper: "#FFFFFF",
        },
        text: {
            primary: "#212121",
            secondary: "#616161",
        },
        info: {
            main: "#0288D1",
        },
        success: {
            main: "#388E3C",
        },
    },
    typography: {
        fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: "3.75rem",
            fontWeight: 600,
            letterSpacing: "-0.01562em",
        },
        h2: {
            fontSize: "3rem",
            fontWeight: 600,
            letterSpacing: "-0.00833em",
        },
        h3: {
            fontSize: "2.25rem",
            fontWeight: 600,
        },
        h4: {
            fontSize: "1.75rem",
            fontWeight: 500,
        },
        h5: {
            fontSize: "1.5rem",
            fontWeight: 500,
        },
        h6: {
            fontSize: "1.25rem",
            fontWeight: 600,
        },
        body1: {
            fontSize: "1rem",
            lineHeight: 1.75,
        },
        button: {
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 8,
    },
    shadows: [
        "none",
        "0px 2px 4px rgba(0,0,0,0.08)",
        "0px 4px 8px rgba(0,0,0,0.08)",
        "0px 6px 12px rgba(0,0,0,0.08)",
        "0px 8px 16px rgba(0,0,0,0.08)",
        "0px 10px 20px rgba(0,0,0,0.1)",
        "0px 12px 24px rgba(0,0,0,0.1)",
        "0px 14px 28px rgba(0,0,0,0.1)",
        ...Array(17).fill("0px 16px 32px rgba(0,0,0,0.12)"),
    ],
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "uppercase",
                    fontWeight: 600,
                    borderRadius: 8,
                    padding: "10px 24px",
                },
                contained: {
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                    "&:hover": {
                        boxShadow: "0px 6px 16px rgba(0,0,0,0.2)",
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
                    borderRadius: 12,
                    "&:hover": {
                        boxShadow: "0px 8px 24px rgba(0,0,0,0.15)",
                        transform: "translateY(-4px)",
                        transition: "all 0.3s ease",
                    },
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
                },
            },
        },
    },
});

// Design Three - Enterprise Bold Theme
// Bold, dynamic design with strong colors and modern aesthetics
export const themeThree = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#D84315", // Bold construction orange
            light: "#FF6E40",
            dark: "#BF360C",
            contrastText: "#ffffff",
        },
        secondary: {
            main: "#37474F", // Steel gray
            light: "#546E7A",
            dark: "#263238",
            contrastText: "#ffffff",
        },
        background: {
            default: "#FAFAFA",
            paper: "#FFFFFF",
        },
        text: {
            primary: "#212121",
            secondary: "#424242",
        },
        info: {
            main: "#0277BD",
        },
        success: {
            main: "#2E7D32",
        },
        warning: {
            main: "#F57C00",
        },
        error: {
            main: "#C62828",
        },
    },
    typography: {
        fontFamily: '"Montserrat", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: "4rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
        },
        h2: {
            fontSize: "3.25rem",
            fontWeight: 700,
            letterSpacing: "-0.01em",
        },
        h3: {
            fontSize: "2.5rem",
            fontWeight: 700,
        },
        h4: {
            fontSize: "2rem",
            fontWeight: 600,
        },
        h5: {
            fontSize: "1.5rem",
            fontWeight: 600,
        },
        h6: {
            fontSize: "1.25rem",
            fontWeight: 700,
        },
        body1: {
            fontSize: "1.0625rem",
            lineHeight: 1.8,
        },
        body2: {
            fontSize: "0.9375rem",
            lineHeight: 1.7,
        },
        button: {
            fontWeight: 700,
            letterSpacing: "0.02em",
        },
    },
    shape: {
        borderRadius: 12,
    },
    shadows: [
        "none",
        "0px 3px 6px rgba(0,0,0,0.1)",
        "0px 6px 12px rgba(0,0,0,0.1)",
        "0px 9px 18px rgba(0,0,0,0.12)",
        "0px 12px 24px rgba(0,0,0,0.12)",
        "0px 15px 30px rgba(0,0,0,0.14)",
        "0px 18px 36px rgba(0,0,0,0.14)",
        "0px 21px 42px rgba(0,0,0,0.16)",
        ...Array(17).fill("0px 24px 48px rgba(0,0,0,0.18)"),
    ],
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "uppercase",
                    fontWeight: 700,
                    borderRadius: 12,
                    padding: "12px 32px",
                    fontSize: "1rem",
                    letterSpacing: "0.05em",
                },
                contained: {
                    boxShadow: "0px 6px 16px rgba(0,0,0,0.2)",
                    "&:hover": {
                        boxShadow: "0px 8px 20px rgba(0,0,0,0.25)",
                        transform: "translateY(-2px)",
                    },
                },
                outlined: {
                    borderWidth: 2,
                    "&:hover": {
                        borderWidth: 2,
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 8px 24px rgba(0,0,0,0.12)",
                    borderRadius: 16,
                    overflow: "hidden",
                    "&:hover": {
                        boxShadow: "0px 12px 32px rgba(0,0,0,0.18)",
                        transform: "translateY(-6px)",
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    },
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    fontWeight: 600,
                },
            },
        },
    },
});
