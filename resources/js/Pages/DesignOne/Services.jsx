import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Stack,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
} from "@mui/material";
import { Link } from "@inertiajs/react";
import { ThemeProvider } from "@mui/material/styles";
import { themeOne } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { SERVICES } from "../../data/companyData";
import CheckIcon from "@mui/icons-material/Check";

export default function Services() {
    return (
        <ThemeProvider theme={themeOne}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: "100vh",
                }}
            >
                <Header showBackToHome={true}>
                    <Stack direction="row" spacing={3}>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one"
                        >
                            Home
                        </Button>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one/about"
                        >
                            About
                        </Button>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one/services"
                        >
                            Services
                        </Button>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one/projects"
                        >
                            Projects
                        </Button>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one/contact"
                        >
                            Contact
                        </Button>
                    </Stack>
                </Header>

                {/* Page Header */}
                <Box sx={{ bgcolor: "primary.main", color: "white", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h2"
                            sx={{ fontWeight: 300, mb: 2 }}
                        >
                            Our Services
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 300, opacity: 0.9 }}
                        >
                            Comprehensive construction and engineering solutions
                        </Typography>
                    </Container>
                </Box>

                {/* Services List */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={4}>
                        {SERVICES.map((service) => (
                            <Grid
                                item
                                size={{ xs: 12, md: 6 }}
                                key={service.id}
                            >
                                <Card sx={{ height: "100%" }}>
                                    <CardContent sx={{ p: 4 }}>
                                        <Typography
                                            variant="h5"
                                            gutterBottom
                                            sx={{ fontWeight: 400 }}
                                        >
                                            {service.name}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            color="text.secondary"
                                            paragraph
                                            sx={{ lineHeight: 1.8 }}
                                        >
                                            {service.description}
                                        </Typography>
                                        <Typography
                                            variant="subtitle2"
                                            gutterBottom
                                            sx={{ mt: 2, fontWeight: 600 }}
                                        >
                                            Key Features:
                                        </Typography>
                                        <List dense>
                                            {service.features.map(
                                                (feature, index) => (
                                                    <ListItem
                                                        key={index}
                                                        disableGutters
                                                    >
                                                        <ListItemIcon
                                                            sx={{
                                                                minWidth: 32,
                                                            }}
                                                        >
                                                            <CheckIcon
                                                                color="primary"
                                                                fontSize="small"
                                                            />
                                                        </ListItemIcon>
                                                        <ListItemText
                                                            primary={feature}
                                                            primaryTypographyProps={{
                                                                variant:
                                                                    "body2",
                                                                color: "text.secondary",
                                                            }}
                                                        />
                                                    </ListItem>
                                                ),
                                            )}
                                        </List>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* CTA Section */}
                <Box sx={{ bgcolor: "background.paper", py: 8 }}>
                    <Container maxWidth="md">
                        <Box sx={{ textAlign: "center" }}>
                            <Typography
                                variant="h4"
                                gutterBottom
                                sx={{ fontWeight: 300 }}
                            >
                                Ready to Start Your Project?
                            </Typography>
                            <Typography
                                variant="body1"
                                color="text.secondary"
                                paragraph
                                sx={{ mb: 4 }}
                            >
                                Contact us today to discuss your construction
                                needs and get a free consultation
                            </Typography>
                            <Button
                                variant="contained"
                                size="large"
                                component={Link}
                                href="/design-one/contact"
                                sx={{ px: 4, py: 1.5 }}
                            >
                                Get in Touch
                            </Button>
                        </Box>
                    </Container>
                </Box>

                <Footer />
            </Box>
        </ThemeProvider>
    );
}
