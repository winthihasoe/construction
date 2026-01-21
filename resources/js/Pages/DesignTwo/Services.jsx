import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Tabs,
    Tab,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Chip,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Button,
} from "@mui/material";
import { themeTwo } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO, SERVICES } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BuildIcon from "@mui/icons-material/Build";

const Services = () => {
    const [selectedTab, setSelectedTab] = useState(0);
    const [expanded, setExpanded] = useState("panel1");

    const handleTabChange = (event, newValue) => {
        setSelectedTab(newValue);
    };

    const handleAccordionChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    const serviceCategories = [
        { label: "All Services", type: "all" },
        { label: "Residential", type: "Residential" },
        { label: "Commercial", type: "Commercial" },
        { label: "Industrial", type: "Industrial" },
    ];

    const filteredServices =
        selectedTab === 0
            ? SERVICES
            : SERVICES.filter(
                  (service) =>
                      service.category === serviceCategories[selectedTab].type,
              );

    const serviceFeatures = [
        "Licensed and Insured Professionals",
        "Quality Materials and Workmanship",
        "Competitive Pricing",
        "On-Time Project Delivery",
        "Comprehensive Warranty",
        "24/7 Customer Support",
    ];

    return (
        <ThemeProvider theme={themeTwo}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: "100vh",
                }}
            >
                <Header showBackToHome={true} currentDesign="two" />

                {/* Page Hero */}
                <Box
                    sx={{
                        backgroundImage: `linear-gradient(rgba(25, 118, 210, 0.85), rgba(25, 118, 210, 0.85)), url(${IMAGES.hero})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        color: "white",
                        py: 12,
                        textAlign: "center",
                    }}
                >
                    <Container maxWidth="lg">
                        <Typography
                            variant="h2"
                            component="h1"
                            gutterBottom
                            sx={{ fontWeight: 700 }}
                        >
                            Our Services
                        </Typography>
                        <Typography variant="h5" sx={{ opacity: 0.95 }}>
                            Comprehensive Construction Solutions for Every Need
                        </Typography>
                    </Container>
                </Box>

                {/* Service Categories Tabs */}
                <Box
                    sx={{
                        bgcolor: "background.paper",
                        borderBottom: 1,
                        borderColor: "divider",
                    }}
                >
                    <Container maxWidth="lg">
                        <Tabs
                            value={selectedTab}
                            onChange={handleTabChange}
                            variant="scrollable"
                            scrollButtons="auto"
                            sx={{
                                "& .MuiTab-root": {
                                    fontSize: "1rem",
                                    fontWeight: 600,
                                    py: 2,
                                },
                            }}
                        >
                            {serviceCategories.map((category, index) => (
                                <Tab key={index} label={category.label} />
                            ))}
                        </Tabs>
                    </Container>
                </Box>

                {/* Services Grid */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={4}>
                        {filteredServices.map((service) => (
                            <Grid
                                item
                                size={{ xs: 12, md: 6, lg: 4 }}
                                key={service.id}
                            >
                                <Card
                                    elevation={3}
                                    sx={{
                                        height: "100%",
                                        display: "flex",
                                        flexDirection: "column",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 8,
                                        },
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="220"
                                        image={service.image}
                                        alt={service.title}
                                    />
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                mb: 2,
                                            }}
                                        >
                                            <BuildIcon
                                                sx={{
                                                    color: "primary.main",
                                                    mr: 1,
                                                }}
                                            />
                                            <Typography
                                                variant="h5"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {service.title}
                                            </Typography>
                                        </Box>
                                        <Chip
                                            label={service.category}
                                            color="primary"
                                            size="small"
                                            sx={{ mb: 2 }}
                                        />
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            paragraph
                                        >
                                            {service.description}
                                        </Typography>
                                        {service.features && (
                                            <List dense>
                                                {service.features
                                                    .slice(0, 3)
                                                    .map((feature, idx) => (
                                                        <ListItem
                                                            key={idx}
                                                            sx={{
                                                                py: 0.5,
                                                                px: 0,
                                                            }}
                                                        >
                                                            <ListItemIcon
                                                                sx={{
                                                                    minWidth: 32,
                                                                }}
                                                            >
                                                                <CheckCircleIcon
                                                                    sx={{
                                                                        fontSize: 18,
                                                                        color: "success.main",
                                                                    }}
                                                                />
                                                            </ListItemIcon>
                                                            <ListItemText
                                                                primary={
                                                                    feature
                                                                }
                                                                primaryTypographyProps={{
                                                                    variant:
                                                                        "body2",
                                                                }}
                                                            />
                                                        </ListItem>
                                                    ))}
                                            </List>
                                        )}
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Service Details Accordion */}
                <Box sx={{ bgcolor: "grey.50", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 2 }}
                        >
                            Detailed Service Information
                        </Typography>
                        <Typography
                            variant="h6"
                            align="center"
                            color="text.secondary"
                            sx={{ mb: 6 }}
                        >
                            Everything you need to know about our services
                        </Typography>
                        {SERVICES.slice(0, 6).map((service, index) => (
                            <Accordion
                                key={service.id}
                                expanded={expanded === `panel${index + 1}`}
                                onChange={handleAccordionChange(
                                    `panel${index + 1}`,
                                )}
                                elevation={2}
                                sx={{
                                    mb: 2,
                                    "&:before": { display: "none" },
                                    borderRadius: 1,
                                    overflow: "hidden",
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    sx={{
                                        bgcolor:
                                            expanded === `panel${index + 1}`
                                                ? "primary.main"
                                                : "background.paper",
                                        color:
                                            expanded === `panel${index + 1}`
                                                ? "white"
                                                : "text.primary",
                                        "&:hover": {
                                            bgcolor:
                                                expanded === `panel${index + 1}`
                                                    ? "primary.dark"
                                                    : "grey.100",
                                        },
                                        transition: "all 0.3s",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            width: "100%",
                                        }}
                                    >
                                        <BuildIcon sx={{ mr: 2 }} />
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                fontWeight: 600,
                                                flexGrow: 1,
                                            }}
                                        >
                                            {service.title}
                                        </Typography>
                                        <Chip
                                            label={service.category}
                                            size="small"
                                            sx={{
                                                mr: 2,
                                                bgcolor:
                                                    expanded ===
                                                    `panel${index + 1}`
                                                        ? "secondary.main"
                                                        : "primary.light",
                                                color: "white",
                                            }}
                                        />
                                    </Box>
                                </AccordionSummary>
                                <AccordionDetails sx={{ p: 3 }}>
                                    <Grid container spacing={3}>
                                        <Grid item size={{ xs: 12, md: 4 }}>
                                            <Box
                                                component="img"
                                                src={service.image}
                                                alt={service.title}
                                                sx={{
                                                    width: "100%",
                                                    borderRadius: 1,
                                                    boxShadow: 2,
                                                }}
                                            />
                                        </Grid>
                                        <Grid item size={{ xs: 12, md: 8 }}>
                                            <Typography
                                                variant="body1"
                                                paragraph
                                            >
                                                {service.description}
                                            </Typography>
                                            {service.features && (
                                                <>
                                                    <Typography
                                                        variant="h6"
                                                        gutterBottom
                                                        sx={{
                                                            fontWeight: 600,
                                                            mt: 2,
                                                        }}
                                                    >
                                                        Key Features:
                                                    </Typography>
                                                    <List>
                                                        {service.features.map(
                                                            (feature, idx) => (
                                                                <ListItem
                                                                    key={idx}
                                                                >
                                                                    <ListItemIcon>
                                                                        <CheckCircleIcon color="success" />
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
                                                </>
                                            )}
                                            <Button
                                                variant="contained"
                                                color="primary"
                                                sx={{ mt: 2 }}
                                            >
                                                Request Quote
                                            </Button>
                                        </Grid>
                                    </Grid>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Container>
                </Box>

                {/* Why Choose Us */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: 6 }}
                    >
                        Why Choose Our Services
                    </Typography>
                    <Grid container spacing={3}>
                        {serviceFeatures.map((feature, index) => (
                            <Grid
                                item
                                size={{ xs: 12, sm: 6, md: 4 }}
                                key={index}
                            >
                                <Card
                                    elevation={2}
                                    sx={{
                                        p: 3,
                                        textAlign: "center",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 6,
                                        },
                                    }}
                                >
                                    <CheckCircleIcon
                                        sx={{
                                            fontSize: 48,
                                            color: "success.main",
                                            mb: 2,
                                        }}
                                    />
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 600 }}
                                    >
                                        {feature}
                                    </Typography>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Services;
