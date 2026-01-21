import { Box, Container, Typography, Link as MuiLink } from "@mui/material";
import { Link } from "@inertiajs/react";

export default function Footer({ variant = "default" }) {
    const currentYear = new Date().getFullYear();

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: "primary.dark",
                color: "white",
                py: 6,
                mt: "auto",
            }}
        >
            <Container maxWidth="lg">
                <Typography variant="h6" gutterBottom>
                    Summit Builders & Construction
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                    Building Tomorrow's Landmarks Today
                </Typography>
                <Typography variant="body2" color="rgba(255, 255, 255, 0.7)">
                    © {currentYear} Summit Builders & Construction. All rights
                    reserved.
                </Typography>
                <Box sx={{ mt: 2 }}>
                    <MuiLink
                        component={Link}
                        href="/"
                        color="inherit"
                        sx={{ mr: 2, "&:hover": { color: "secondary.main" } }}
                    >
                        View Other Designs
                    </MuiLink>
                </Box>
            </Container>
        </Box>
    );
}
