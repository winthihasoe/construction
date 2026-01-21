import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Avatar,
    Rating,
    Chip,
    ToggleButtonGroup,
    ToggleButton,
    Paper,
} from "@mui/material";
import { themeTwo } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO, TESTIMONIALS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import StarIcon from "@mui/icons-material/Star";
import BusinessIcon from "@mui/icons-material/Business";

const Testimonials = () => {
    const [filter, setFilter] = useState("all");

    const handleFilterChange = (event, newFilter) => {
        if (newFilter !== null) {
            setFilter(newFilter);
        }
    };

    // Get unique project types from testimonials
    const projectTypes = [
        "all",
        ...new Set(TESTIMONIALS.map((t) => t.projectType).filter(Boolean)),
    ];

    const filteredTestimonials =
        filter === "all"
            ? TESTIMONIALS
            : TESTIMONIALS.filter(
                  (testimonial) => testimonial.projectType === filter,
              );

    // Calculate average rating
    const averageRating = (
        TESTIMONIALS.reduce((sum, t) => sum + t.rating, 0) / TESTIMONIALS.length
    ).toFixed(1);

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
                            Client Testimonials
                        </Typography>
                        <Typography variant="h5" sx={{ opacity: 0.95 }}>
                            What Our Clients Say About Us
                        </Typography>
                    </Container>
                </Box>

                {/* Rating Summary */}
                <Container
                    maxWidth="lg"
                    sx={{ mt: -4, mb: 8, position: "relative", zIndex: 1 }}
                >
                    <Paper elevation={4} sx={{ p: 4, textAlign: "center" }}>
                        <Grid container spacing={4} alignItems="center">
                            <Grid item size={{ xs: 12, md: 4 }}>
                                <Box>
                                    <Typography
                                        variant="h2"
                                        sx={{
                                            fontWeight: 700,
                                            color: "primary.main",
                                        }}
                                    >
                                        {averageRating}
                                    </Typography>
                                    <Rating
                                        value={parseFloat(averageRating)}
                                        readOnly
                                        precision={0.1}
                                        size="large"
                                        sx={{ my: 1 }}
                                    />
                                    <Typography
                                        variant="h6"
                                        color="text.secondary"
                                    >
                                        Average Rating
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 8 }}>
                                <Grid container spacing={3}>
                                    <Grid item size={{ xs: 12, sm: 4 }}>
                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontWeight: 700,
                                                color: "secondary.main",
                                            }}
                                        >
                                            {TESTIMONIALS.length}+
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            color="text.secondary"
                                        >
                                            Happy Clients
                                        </Typography>
                                    </Grid>
                                    <Grid item size={{ xs: 12, sm: 4 }}>
                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontWeight: 700,
                                                color: "success.main",
                                            }}
                                        >
                                            98%
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            color="text.secondary"
                                        >
                                            Satisfaction Rate
                                        </Typography>
                                    </Grid>
                                    <Grid item size={{ xs: 12, sm: 4 }}>
                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontWeight: 700,
                                                color: "warning.main",
                                            }}
                                        >
                                            500+
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            color="text.secondary"
                                        >
                                            Projects Completed
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Paper>
                </Container>

                {/* Filter Controls */}
                <Box
                    sx={{
                        bgcolor: "background.paper",
                        py: 3,
                        borderBottom: 1,
                        borderColor: "divider",
                    }}
                >
                    <Container maxWidth="lg">
                        <Box sx={{ textAlign: "center" }}>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mb: 2 }}
                            >
                                Filter by Project Type:
                            </Typography>
                            <ToggleButtonGroup
                                value={filter}
                                exclusive
                                onChange={handleFilterChange}
                                size="medium"
                            >
                                {projectTypes.map((type) => (
                                    <ToggleButton key={type} value={type}>
                                        {type === "all"
                                            ? "All Testimonials"
                                            : type}
                                    </ToggleButton>
                                ))}
                            </ToggleButtonGroup>
                        </Box>
                    </Container>
                </Box>

                {/* Testimonials Grid */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={4}>
                        {filteredTestimonials.map((testimonial) => (
                            <Grid
                                item
                                size={{ xs: 12, md: 6 }}
                                key={testimonial.id}
                            >
                                <Card
                                    elevation={3}
                                    sx={{
                                        height: "100%",
                                        display: "flex",
                                        flexDirection: "column",
                                        transition: "all 0.3s",
                                        position: "relative",
                                        overflow: "visible",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 8,
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            top: -20,
                                            left: 20,
                                            width: 60,
                                            height: 60,
                                            borderRadius: "50%",
                                            bgcolor: "primary.main",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            boxShadow: 3,
                                        }}
                                    >
                                        <FormatQuoteIcon
                                            sx={{
                                                fontSize: 32,
                                                color: "white",
                                            }}
                                        />
                                    </Box>
                                    <CardContent sx={{ flexGrow: 1, pt: 5 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                mb: 2,
                                            }}
                                        >
                                            <Rating
                                                value={testimonial.rating}
                                                readOnly
                                                size="medium"
                                                icon={
                                                    <StarIcon fontSize="inherit" />
                                                }
                                            />
                                            <Typography
                                                variant="body2"
                                                sx={{ ml: 1, fontWeight: 600 }}
                                            >
                                                {testimonial.rating}.0
                                            </Typography>
                                        </Box>
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                mb: 3,
                                                fontStyle: "italic",
                                                lineHeight: 1.8,
                                                color: "text.secondary",
                                            }}
                                        >
                                            "{testimonial.text}"
                                        </Typography>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                mb: 2,
                                            }}
                                        >
                                            <Avatar
                                                sx={{
                                                    bgcolor: "secondary.main",
                                                    mr: 2,
                                                    width: 56,
                                                    height: 56,
                                                    fontWeight: 700,
                                                    fontSize: "1.5rem",
                                                }}
                                            >
                                                {testimonial.name.charAt(0)}
                                            </Avatar>
                                            <Box sx={{ flexGrow: 1 }}>
                                                <Typography
                                                    variant="h6"
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    {testimonial.name}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {testimonial.position}
                                                </Typography>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        mt: 0.5,
                                                    }}
                                                >
                                                    <BusinessIcon
                                                        sx={{
                                                            fontSize: 16,
                                                            mr: 0.5,
                                                            color: "primary.main",
                                                        }}
                                                    />
                                                    <Typography
                                                        variant="body2"
                                                        color="primary"
                                                        sx={{ fontWeight: 600 }}
                                                    >
                                                        {testimonial.company}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Box>
                                        {testimonial.projectType && (
                                            <Chip
                                                label={testimonial.projectType}
                                                color="primary"
                                                size="small"
                                                sx={{ mt: 1 }}
                                            />
                                        )}
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Client Logos Section */}
                <Box sx={{ bgcolor: "grey.50", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 2 }}
                        >
                            Trusted By Leading Organizations
                        </Typography>
                        <Typography
                            variant="h6"
                            align="center"
                            color="text.secondary"
                            sx={{ mb: 6 }}
                        >
                            We're proud to work with industry leaders
                        </Typography>
                        <Grid
                            container
                            spacing={4}
                            alignItems="center"
                            justifyContent="center"
                        >
                            {[...new Set(TESTIMONIALS.map((t) => t.company))]
                                .slice(0, 6)
                                .map((company, index) => (
                                    <Grid
                                        item
                                        size={{ xs: 6, sm: 4, md: 2 }}
                                        key={index}
                                    >
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: 3,
                                                textAlign: "center",
                                                bgcolor: "transparent",
                                                transition: "all 0.3s",
                                                "&:hover": {
                                                    bgcolor: "white",
                                                    boxShadow: 2,
                                                },
                                            }}
                                        >
                                            <BusinessIcon
                                                sx={{
                                                    fontSize: 48,
                                                    color: "text.secondary",
                                                    mb: 1,
                                                }}
                                            />
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {company}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                ))}
                        </Grid>
                    </Container>
                </Box>

                {/* CTA Section */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 6,
                            textAlign: "center",
                            bgcolor: "primary.main",
                            color: "white",
                            borderRadius: 2,
                        }}
                    >
                        <Typography
                            variant="h3"
                            gutterBottom
                            sx={{ fontWeight: 700 }}
                        >
                            Join Our Satisfied Clients
                        </Typography>
                        <Typography variant="h6" sx={{ mb: 4, opacity: 0.95 }}>
                            Experience the quality and professionalism that sets
                            us apart
                        </Typography>
                        <Box
                            sx={{
                                display: "flex",
                                gap: 2,
                                justifyContent: "center",
                                flexWrap: "wrap",
                            }}
                        >
                            <Chip
                                label="500+ Projects Completed"
                                sx={{
                                    bgcolor: "white",
                                    color: "primary.main",
                                    fontWeight: 600,
                                    fontSize: "1rem",
                                    py: 2.5,
                                }}
                            />
                            <Chip
                                label="98% Satisfaction Rate"
                                sx={{
                                    bgcolor: "white",
                                    color: "primary.main",
                                    fontWeight: 600,
                                    fontSize: "1rem",
                                    py: 2.5,
                                }}
                            />
                            <Chip
                                label="25+ Years Experience"
                                sx={{
                                    bgcolor: "white",
                                    color: "primary.main",
                                    fontWeight: 600,
                                    fontSize: "1rem",
                                    py: 2.5,
                                }}
                            />
                        </Box>
                    </Paper>
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Testimonials;
