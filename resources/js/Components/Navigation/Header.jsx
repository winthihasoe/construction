import { AppBar, Toolbar, Button, Box, IconButton } from "@mui/material";
import { Link } from "@inertiajs/react";
import HomeIcon from "@mui/icons-material/Home";

export default function Header({ showBackToHome = false, children }) {
    return (
        <AppBar position="sticky" color="primary" elevation={2}>
            <Toolbar>
                {showBackToHome && (
                    <Button
                        component={Link}
                        href="/"
                        startIcon={<HomeIcon />}
                        color="inherit"
                        sx={{
                            mr: 2,
                            "&:hover": {
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                            },
                        }}
                    >
                        Back to Showcase
                    </Button>
                )}
                <Box sx={{ flexGrow: 1 }}>{children}</Box>
            </Toolbar>
        </AppBar>
    );
}
