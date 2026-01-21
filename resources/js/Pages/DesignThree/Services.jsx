import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Tabs,
    Tab,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { SERVICES } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StarIcon from "@mui/icons-material/Star";

const Services = () => {
    const [activeTab, setActiveTab] = useState(0);

    const pricingTiers = [
        {
            name: "Essential",
            price: "Custom Quote",
            description: "Perfect for small to medium projects",
            features: [
                "Basic Planning",
                "Standard Materials",
                "Project Management",
                "Safety Compliance",
                "6 Month Warranty",
            ],
            highlighted: false,
        },
        {
            name: "Professional",
            price: "Custom Quote",
            description: "Our most popular package",
            features: [
                "Advanced Planning",
                "Premium Materials",
                "Dedicated PM",
                "Enhanced Safety",
                "BIM Integration",
                "2 Year Warranty",
            ],
            highlighted: true,
        },
        {
            name: "Enterprise",
            price: "Custom Quote",
            description: "For large-scale projects",
            features: [
                "Full Service",
                "Luxury Materials",
                "Executive Team",
                "Zero Accident Goal",
                "Digital Twin",
                "AI Analytics",
                "5 Year Warranty",
            ],
            highlighted: false,
        },
    ];

    const serviceComparison = [
        {
            feature: "Project Planning",
            essential: "✓",
            professional: "✓✓",
            enterprise: "✓✓✓",
        },
        {
            feature: "Material Quality",
            essential: "Standard",
            professional: "Premium",
            enterprise: "Luxury",
        },
        {
            feature: "Project Manager",
            essential: "Shared",
            professional: "Dedicated",
            enterprise: "Executive",
        },
        {
            feature: "BIM Integration",
            essential: "—",
            professional: "✓",
            enterprise: "✓✓",
        },
        {
            feature: "Digital Twin",
            essential: "—",
            professional: "—",
            enterprise: "✓",
        },
        {
            feature: "AI Analytics",
            essential: "—",
            professional: "Basic",
            enterprise: "Advanced",
        },
        {
            feature: "Warranty Period",
            essential: "6 Months",
            professional: "2 Years",
            enterprise: "5 Years",
        },
        {
            feature: "Support",
            essential: "Email",
            professional: "24/7 Phone",
            enterprise: "VIP Concierge",
        },
    ];

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const categorizedServices = {
        Building: SERVICES.filter((s) =>
            [
                "Commercial Construction",
                "Residential Construction",
                "Renovation",
            ].some((cat) => s.title.includes(cat.split(" ")[0])),
        ),
        Infrastructure: SERVICES.filter((s) =>
            ["Infrastructure", "Civil"].some((cat) => s.title.includes(cat)),
        ),
        Specialty: SERVICES.filter((s) =>
            ["Project Management", "Consulting", "Design"].some((cat) =>
                s.title.includes(cat),
            ),
        ),
    };

    const tabCategories = Object.keys(categorizedServices);

    return (
        <ThemeProvider theme={themeThree}>
            <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
                <Header showBackToHome={true} />

                {/* Hero Section */}
                <Box
                    sx={{
                        position: "relative",
                        height: "60vh",
                        display: "flex",
                        alignItems: "center",
                        backgroundImage: `linear-gradient(rgba(216, 67, 21, 0.8), rgba(191, 54, 12, 0.8)), url(${IMAGES.hero3})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundAttachment: "fixed",
                    }}
                >
                    <Container maxWidth="lg">
                        <Typography
                            variant="h1"
                            sx={{
                                color: "white",
                                fontWeight: 800,
                                mb: 2,
                                fontSize: { xs: "3rem", md: "4.5rem" },
                            }}
                        >
                            Our{" "}
                            <Box component="span" sx={{ color: "#FFF3E0" }}>
                                Services
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Comprehensive construction solutions tailored to
                            your needs
                        </Typography>
                    </Container>
                </Box>

                {/* Services with Tabs */}
                <Container maxWidth="lg" sx={{ py: 10 }}>
                    <Typography
                        variant="h2"
                        sx={{
                            textAlign: "center",
                            fontWeight: 700,
                            mb: 6,
                            position: "relative",
                            "&::after": {
                                content: '""',
                                position: "absolute",
                                bottom: -16,
                                left: "50%",
                                transform: "translateX(-50%)",
                                width: 80,
                                height: 4,
                                bgcolor: "primary.main",
                            },
                        }}
                    >
                        Service Categories
                    </Typography>

                    <Tabs
                        value={activeTab}
                        onChange={handleTabChange}
                        centered
                        sx={{
                            mb: 6,
                            "& .MuiTab-root": {
                                fontSize: "1.1rem",
                                fontWeight: 600,
                                transition:
                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                "&:hover": {
                                    transform: "translateY(-4px)",
                                    color: "primary.main",
                                },
                            },
                        }}
                    >
                        {tabCategories.map((category, index) => (
                            <Tab key={index} label={category} />
                        ))}
                    </Tabs>

                    <Grid container spacing={4}>
                        {categorizedServices[tabCategories[activeTab]].map(
                            (service, index) => (
                                <Grid item size={{ xs: 12, md: 6 }} key={index}>
                                    <Card
                                        sx={{
                                            height: "100%",
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-12px)",
                                                boxShadow:
                                                    "0 20px 40px rgba(0,0,0,0.2)",
                                                "& .service-icon": {
                                                    transform:
                                                        "scale(1.2) rotate(5deg)",
                                                    color: "primary.main",
                                                },
                                            },
                                        }}
                                    >
                                        <CardContent sx={{ p: 4 }}>
                                            <Box
                                                className="service-icon"
                                                sx={{
                                                    fontSize: 60,
                                                    color: "secondary.main",
                                                    mb: 2,
                                                    transition:
                                                        "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                }}
                                            >
                                                {service.icon}
                                            </Box>
                                            <Typography
                                                variant="h4"
                                                sx={{ fontWeight: 700, mb: 2 }}
                                            >
                                                {service.title}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                color="text.secondary"
                                                sx={{ mb: 3 }}
                                            >
                                                {service.description}
                                            </Typography>
                                            <List dense>
                                                {service.features
                                                    .slice(0, 4)
                                                    .map((feature, idx) => (
                                                        <ListItem
                                                            key={idx}
                                                            sx={{ px: 0 }}
                                                        >
                                                            <ListItemIcon
                                                                sx={{
                                                                    minWidth: 36,
                                                                }}
                                                            >
                                                                <CheckCircleIcon
                                                                    sx={{
                                                                        color: "primary.main",
                                                                    }}
                                                                />
                                                            </ListItemIcon>
                                                            <ListItemText
                                                                primary={
                                                                    feature
                                                                }
                                                            />
                                                        </ListItem>
                                                    ))}
                                            </List>
                                            <Button
                                                variant="contained"
                                                endIcon={<ArrowForwardIcon />}
                                                sx={{
                                                    mt: 2,
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    "&:hover": {
                                                        transform:
                                                            "translateX(8px)",
                                                    },
                                                }}
                                            >
                                                Learn More
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ),
                        )}
                    </Grid>
                </Container>

                {/* Pricing Tiers */}
                <Box sx={{ py: 10, bgcolor: "grey.50" }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h2"
                            sx={{
                                textAlign: "center",
                                fontWeight: 700,
                                mb: 2,
                                position: "relative",
                            }}
                        >
                            Service Packages
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                textAlign: "center",
                                color: "text.secondary",
                                mb: 6,
                            }}
                        >
                            Choose the perfect package for your project
                        </Typography>
                        <Grid container spacing={4} alignItems="stretch">
                            {pricingTiers.map((tier, index) => (
                                <Grid item size={{ xs: 12, md: 4 }} key={index}>
                                    <Card
                                        sx={{
                                            height: "100%",
                                            position: "relative",
                                            border: tier.highlighted
                                                ? "3px solid"
                                                : "1px solid",
                                            borderColor: tier.highlighted
                                                ? "primary.main"
                                                : "divider",
                                            transform: tier.highlighted
                                                ? "scale(1.05)"
                                                : "scale(1)",
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: tier.highlighted
                                                    ? "scale(1.08)"
                                                    : "scale(1.03)",
                                                boxShadow:
                                                    "0 20px 40px rgba(0,0,0,0.2)",
                                            },
                                        }}
                                    >
                                        {tier.highlighted && (
                                            <Chip
                                                label="MOST POPULAR"
                                                color="primary"
                                                icon={<StarIcon />}
                                                sx={{
                                                    position: "absolute",
                                                    top: -16,
                                                    left: "50%",
                                                    transform:
                                                        "translateX(-50%)",
                                                    fontWeight: 700,
                                                }}
                                            />
                                        )}
                                        <CardContent
                                            sx={{ p: 4, textAlign: "center" }}
                                        >
                                            <Typography
                                                variant="h4"
                                                sx={{ fontWeight: 700, mb: 1 }}
                                            >
                                                {tier.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ mb: 3 }}
                                            >
                                                {tier.description}
                                            </Typography>
                                            <Typography
                                                variant="h3"
                                                sx={{
                                                    fontWeight: 700,
                                                    color: "primary.main",
                                                    mb: 4,
                                                }}
                                            >
                                                {tier.price}
                                            </Typography>
                                            <List>
                                                {tier.features.map(
                                                    (feature, idx) => (
                                                        <ListItem
                                                            key={idx}
                                                            sx={{ py: 1 }}
                                                        >
                                                            <ListItemIcon
                                                                sx={{
                                                                    minWidth: 36,
                                                                }}
                                                            >
                                                                <CheckCircleIcon
                                                                    sx={{
                                                                        color: "primary.main",
                                                                    }}
                                                                />
                                                            </ListItemIcon>
                                                            <ListItemText
                                                                primary={
                                                                    feature
                                                                }
                                                            />
                                                        </ListItem>
                                                    ),
                                                )}
                                            </List>
                                            <Button
                                                variant={
                                                    tier.highlighted
                                                        ? "contained"
                                                        : "outlined"
                                                }
                                                fullWidth
                                                size="large"
                                                sx={{
                                                    mt: 3,
                                                    py: 1.5,
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    "&:hover": {
                                                        transform:
                                                            "translateY(-4px)",
                                                    },
                                                }}
                                            >
                                                Get Quote
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Service Comparison Table */}
                <Container maxWidth="lg" sx={{ py: 10 }}>
                    <Typography
                        variant="h2"
                        sx={{
                            textAlign: "center",
                            fontWeight: 700,
                            mb: 6,
                            position: "relative",
                            "&::after": {
                                content: '""',
                                position: "absolute",
                                bottom: -16,
                                left: "50%",
                                transform: "translateX(-50%)",
                                width: 80,
                                height: 4,
                                bgcolor: "primary.main",
                            },
                        }}
                    >
                        Package Comparison
                    </Typography>
                    <TableContainer
                        component={Paper}
                        elevation={4}
                        sx={{
                            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                            "&:hover": {
                                boxShadow: "0 16px 32px rgba(0,0,0,0.15)",
                            },
                        }}
                    >
                        <Table>
                            <TableHead>
                                <TableRow sx={{ bgcolor: "primary.main" }}>
                                    <TableCell
                                        sx={{
                                            color: "white",
                                            fontWeight: 700,
                                            fontSize: "1.1rem",
                                        }}
                                    >
                                        Feature
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            color: "white",
                                            fontWeight: 700,
                                            fontSize: "1.1rem",
                                        }}
                                    >
                                        Essential
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            color: "white",
                                            fontWeight: 700,
                                            fontSize: "1.1rem",
                                        }}
                                    >
                                        Professional
                                    </TableCell>
                                    <TableCell
                                        align="center"
                                        sx={{
                                            color: "white",
                                            fontWeight: 700,
                                            fontSize: "1.1rem",
                                        }}
                                    >
                                        Enterprise
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {serviceComparison.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{
                                            "&:nth-of-type(odd)": {
                                                bgcolor: "grey.50",
                                            },
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                bgcolor: "primary.light",
                                                transform: "scale(1.01)",
                                            },
                                        }}
                                    >
                                        <TableCell sx={{ fontWeight: 600 }}>
                                            {row.feature}
                                        </TableCell>
                                        <TableCell align="center">
                                            {row.essential}
                                        </TableCell>
                                        <TableCell
                                            align="center"
                                            sx={{
                                                fontWeight: 600,
                                                color: "primary.main",
                                            }}
                                        >
                                            {row.professional}
                                        </TableCell>
                                        <TableCell align="center">
                                            {row.enterprise}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Services;
