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
    Rating,
    Avatar,
    IconButton,
    Paper,
    Button,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { TESTIMONIALS, PROJECTS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BusinessIcon from "@mui/icons-material/Business";

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const clientLogos = [
        { name: "Fortune 500 Corp", logo: IMAGES.hero1 },
        { name: "Global Tech Inc", logo: IMAGES.hero2 },
        { name: "Metro City Council", logo: IMAGES.hero3 },
        { name: "Healthcare Plus", logo: IMAGES.project1 },
        { name: "Retail Giants", logo: IMAGES.project2 },
        { name: "Education Board", logo: IMAGES.project3 },
    ];

    const successStories = PROJECTS.slice(0, 3).map((project, index) => ({
        ...project,
        testimonial: TESTIMONIALS[index],
        impact: {
            timeSaved: "15%",
            budgetOptimization: "12%",
            qualityScore: "98/100",
        },
    }));

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    };

    const handlePrev = () => {
        setCurrentIndex(
            (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
        );
    };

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
                        backgroundImage: `linear-gradient(rgba(216, 67, 21, 0.9), rgba(191, 54, 12, 0.9)), url(${IMAGES.hero1})`,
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
                            Client{" "}
                            <Box component="span" sx={{ color: "#FFF3E0" }}>
                                Success Stories
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Hear from our satisfied clients about their
                            experience with us
                        </Typography>
                    </Container>
                </Box>

                {/* Video Testimonials Placeholder */}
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
                        Video Testimonials
                    </Typography>
                    <Grid container spacing={4}>
                        {TESTIMONIALS.slice(0, 3).map((testimonial, index) => (
                            <Grid item size={{ xs: 12, md: 4 }} key={index}>
                                <Card
                                    sx={{
                                        position: "relative",
                                        cursor: "pointer",
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateY(-12px)",
                                            boxShadow:
                                                "0 20px 40px rgba(0,0,0,0.3)",
                                            "& .play-button": {
                                                transform: "scale(1.3)",
                                                color: "primary.main",
                                            },
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            position: "relative",
                                            height: 250,
                                            backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${IMAGES.hero1})`,
                                            backgroundSize: "cover",
                                            backgroundPosition: "center",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <PlayCircleOutlineIcon
                                            className="play-button"
                                            sx={{
                                                fontSize: 80,
                                                color: "white",
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            }}
                                        />
                                    </Box>
                                    <CardContent>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                mb: 2,
                                            }}
                                        >
                                            <Avatar
                                                src={testimonial.avatar}
                                                sx={{
                                                    width: 60,
                                                    height: 60,
                                                    mr: 2,
                                                }}
                                            />
                                            <Box>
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
                                                    {testimonial.role}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    color="primary"
                                                >
                                                    {testimonial.company}
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <Rating
                                            value={testimonial.rating}
                                            readOnly
                                            size="small"
                                        />
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Featured Testimonial Carousel */}
                <Box sx={{ py: 10, bgcolor: "grey.50" }}>
                    <Container maxWidth="md">
                        <Paper
                            elevation={8}
                            sx={{
                                p: 6,
                                borderRadius: 4,
                                position: "relative",
                                overflow: "visible",
                            }}
                        >
                            <FormatQuoteIcon
                                sx={{
                                    position: "absolute",
                                    top: -30,
                                    left: 40,
                                    fontSize: 100,
                                    color: "primary.main",
                                    opacity: 0.2,
                                }}
                            />
                            <Box sx={{ textAlign: "center", mb: 4 }}>
                                <Avatar
                                    src={TESTIMONIALS[currentIndex].avatar}
                                    sx={{
                                        width: 100,
                                        height: 100,
                                        margin: "0 auto 16px",
                                        border: "4px solid",
                                        borderColor: "primary.main",
                                        transition:
                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    }}
                                />
                                <Typography
                                    variant="h5"
                                    sx={{ fontWeight: 700, mb: 1 }}
                                >
                                    {TESTIMONIALS[currentIndex].name}
                                </Typography>
                                <Typography
                                    variant="body1"
                                    color="text.secondary"
                                    sx={{ mb: 1 }}
                                >
                                    {TESTIMONIALS[currentIndex].role}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="primary"
                                    sx={{ fontWeight: 600 }}
                                >
                                    {TESTIMONIALS[currentIndex].company}
                                </Typography>
                            </Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontStyle: "italic",
                                    textAlign: "center",
                                    color: "text.secondary",
                                    mb: 3,
                                    lineHeight: 1.8,
                                }}
                            >
                                "{TESTIMONIALS[currentIndex].text}"
                            </Typography>
                            <Box sx={{ textAlign: "center" }}>
                                <Rating
                                    value={TESTIMONIALS[currentIndex].rating}
                                    readOnly
                                />
                            </Box>
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mt: 4,
                                }}
                            >
                                <IconButton
                                    onClick={handlePrev}
                                    sx={{
                                        bgcolor: "primary.main",
                                        color: "white",
                                        "&:hover": {
                                            bgcolor: "primary.dark",
                                            transform: "translateX(-4px)",
                                        },
                                        transition:
                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    }}
                                >
                                    <ArrowBackIcon />
                                </IconButton>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ alignSelf: "center" }}
                                >
                                    {currentIndex + 1} / {TESTIMONIALS.length}
                                </Typography>
                                <IconButton
                                    onClick={handleNext}
                                    sx={{
                                        bgcolor: "primary.main",
                                        color: "white",
                                        "&:hover": {
                                            bgcolor: "primary.dark",
                                            transform: "translateX(4px)",
                                        },
                                        transition:
                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    }}
                                >
                                    <ArrowForwardIcon />
                                </IconButton>
                            </Box>
                        </Paper>
                    </Container>
                </Box>

                {/* Success Stories with Metrics */}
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
                        Impact Stories
                    </Typography>
                    <Grid container spacing={4}>
                        {successStories.map((story, index) => (
                            <Grid item size={{ xs: 12, md: 4 }} key={index}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateY(-12px)",
                                            boxShadow:
                                                "0 20px 40px rgba(0,0,0,0.2)",
                                        },
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="200"
                                        image={story.image}
                                        alt={story.title}
                                    />
                                    <CardContent>
                                        <Typography
                                            variant="h5"
                                            sx={{ fontWeight: 700, mb: 2 }}
                                        >
                                            {story.title}
                                        </Typography>
                                        <Paper
                                            sx={{
                                                p: 2,
                                                mb: 2,
                                                bgcolor: "grey.50",
                                                borderLeft: "4px solid",
                                                borderColor: "primary.main",
                                            }}
                                        >
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    fontStyle: "italic",
                                                    mb: 1,
                                                }}
                                            >
                                                "
                                                {story.testimonial.text.slice(
                                                    0,
                                                    100,
                                                )}
                                                ..."
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                - {story.testimonial.name},{" "}
                                                {story.testimonial.company}
                                            </Typography>
                                        </Paper>
                                        <Grid container spacing={2}>
                                            <Grid item size={{ xs: 4 }}>
                                                <Box
                                                    sx={{ textAlign: "center" }}
                                                >
                                                    <Typography
                                                        variant="h5"
                                                        color="primary"
                                                        sx={{ fontWeight: 700 }}
                                                    >
                                                        {story.impact.timeSaved}
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Time Saved
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                            <Grid item size={{ xs: 4 }}>
                                                <Box
                                                    sx={{ textAlign: "center" }}
                                                >
                                                    <Typography
                                                        variant="h5"
                                                        color="primary"
                                                        sx={{ fontWeight: 700 }}
                                                    >
                                                        {
                                                            story.impact
                                                                .budgetOptimization
                                                        }
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Cost Savings
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                            <Grid item size={{ xs: 4 }}>
                                                <Box
                                                    sx={{ textAlign: "center" }}
                                                >
                                                    <Typography
                                                        variant="h5"
                                                        color="primary"
                                                        sx={{ fontWeight: 700 }}
                                                    >
                                                        {
                                                            story.impact
                                                                .qualityScore
                                                        }
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Quality
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Client Logos Carousel */}
                <Box
                    sx={{
                        py: 8,
                        background:
                            "linear-gradient(135deg, #37474F 0%, #263238 100%)",
                        color: "white",
                    }}
                >
                    <Container maxWidth="lg">
                        <Typography
                            variant="h2"
                            sx={{
                                textAlign: "center",
                                fontWeight: 700,
                                mb: 6,
                            }}
                        >
                            Trusted By Industry Leaders
                        </Typography>
                        <Grid container spacing={4} alignItems="center">
                            {clientLogos.map((client, index) => (
                                <Grid item size={{ xs: 6, sm: 4, md: 2 }} key={index}>
                                    <Paper
                                        sx={{
                                            p: 3,
                                            textAlign: "center",
                                            bgcolor: "white",
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "scale(1.1)",
                                                boxShadow:
                                                    "0 8px 16px rgba(216, 67, 21, 0.3)",
                                            },
                                        }}
                                    >
                                        <BusinessIcon
                                            sx={{
                                                fontSize: 40,
                                                color: "primary.main",
                                            }}
                                        />
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            sx={{ mt: 1, display: "block" }}
                                        >
                                            {client.name}
                                        </Typography>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Testimonials;
