import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    CardMedia,
    CardActions,
    Paper,
    Avatar,
    Rating,
} from "@mui/material";
import { themeTwo } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import {
    COMPANY_INFO,
    SERVICES,
    PROJECTS,
    TESTIMONIALS,
} from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BuildIcon from "@mui/icons-material/Build";
import PeopleIcon from "@mui/icons-material/People";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const Home = () => {
    // Map service slugs to image keys
    const getServiceImage = (slug) => {
        const mapping = {
            "commercial-construction": "commercial",
            "residential-development": "residential",
            "renovation-remodeling": "renovation",
            "project-management": "projectManagement",
            "design-build": "designBuild",
            "green-building": "greenBuilding",
        };
        return IMAGES.services[mapping[slug]] || IMAGES.services.commercial;
    };

    const stats = [
        {
            icon: <BuildIcon sx={{ fontSize: 48 }} />,
            value: "500+",
            label: "Projects Completed",
        },
        {
            icon: <PeopleIcon sx={{ fontSize: 48 }} />,
            value: "50+",
            label: "Expert Team Members",
        },
        {
            icon: <CheckCircleIcon sx={{ fontSize: 48 }} />,
            value: "25+",
            label: "Years Experience",
        },
    ];

    const featuredServices = SERVICES.slice(0, 3);
    const featuredProjects = PROJECTS.slice(0, 3);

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

                {/* Hero Section */}
                <Box
                    sx={{
                        backgroundImage: `linear-gradient(rgba(25, 118, 210, 0.8), rgba(25, 118, 210, 0.8)), url(${IMAGES.hero.designTwo})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        color: "white",
                        py: 15,
                        textAlign: "center",
                    }}
                >
                    <Container maxWidth="lg">
                        <Typography
                            variant="h2"
                            component="h1"
                            gutterBottom
                            sx={{
                                fontWeight: 700,
                                mb: 3,
                                fontSize: { xs: "2.5rem", md: "3.5rem" },
                            }}
                        >
                            {COMPANY_INFO.tagline}
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{
                                mb: 4,
                                maxWidth: 800,
                                mx: "auto",
                                opacity: 0.95,
                            }}
                        >
                            Professional construction services with over 25
                            years of excellence in building dreams
                        </Typography>
                        <Box
                            sx={{
                                display: "flex",
                                gap: 2,
                                justifyContent: "center",
                                flexWrap: "wrap",
                            }}
                        >
                            <Button
                                variant="contained"
                                size="large"
                                sx={{
                                    bgcolor: "secondary.main",
                                    "&:hover": { bgcolor: "secondary.dark" },
                                    px: 4,
                                    py: 1.5,
                                }}
                                endIcon={<ArrowForwardIcon />}
                            >
                                Get Started
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                sx={{
                                    borderColor: "white",
                                    color: "white",
                                    "&:hover": {
                                        borderColor: "white",
                                        bgcolor: "rgba(255,255,255,0.1)",
                                    },
                                    px: 4,
                                    py: 1.5,
                                }}
                            >
                                View Projects
                            </Button>
                        </Box>
                    </Container>
                </Box>

                {/* Stats Section */}
                <Container
                    maxWidth="lg"
                    sx={{ mt: -6, mb: 8, position: "relative", zIndex: 1 }}
                >
                    <Grid container spacing={3}>
                        {stats.map((stat, index) => (
                            <Grid item size={{ xs: 12, md: 4 }} key={index}>
                                <Paper
                                    elevation={4}
                                    sx={{
                                        p: 4,
                                        textAlign: "center",
                                        transition: "transform 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                        },
                                    }}
                                >
                                    <Box sx={{ color: "primary.main", mb: 2 }}>
                                        {stat.icon}
                                    </Box>
                                    <Typography
                                        variant="h3"
                                        sx={{
                                            fontWeight: 700,
                                            color: "primary.main",
                                            mb: 1,
                                        }}
                                    >
                                        {stat.value}
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        color="text.secondary"
                                    >
                                        {stat.label}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Services Preview */}
                <Box sx={{ bgcolor: "grey.50", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 2 }}
                        >
                            Our Services
                        </Typography>
                        <Typography
                            variant="h6"
                            align="center"
                            color="text.secondary"
                            sx={{ mb: 6 }}
                        >
                            Comprehensive construction solutions for every need
                        </Typography>
                        <Grid container spacing={4}>
                            {featuredServices.map((service) => (
                                <Grid
                                    item
                                    size={{ xs: 12, md: 4 }}
                                    key={service.id}
                                >
                                    <Card
                                        sx={{
                                            height: "100%",
                                            transition: "all 0.3s",
                                            "&:hover": {
                                                transform: "translateY(-4px)",
                                                boxShadow: 6,
                                            },
                                        }}
                                    >
                                        <CardMedia
                                            component="img"
                                            height="200"
                                            image={getServiceImage(
                                                service.slug,
                                            )}
                                            alt={service.name}
                                        />
                                        <CardContent>
                                            <Typography
                                                variant="h5"
                                                gutterBottom
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {service.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {service.description}
                                            </Typography>
                                        </CardContent>
                                        <CardActions>
                                            <Button
                                                size="small"
                                                color="primary"
                                                endIcon={<ArrowForwardIcon />}
                                            >
                                                Learn More
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                        <Box sx={{ textAlign: "center", mt: 4 }}>
                            <Button
                                variant="outlined"
                                size="large"
                                sx={{ px: 4 }}
                            >
                                View All Services
                            </Button>
                        </Box>
                    </Container>
                </Box>

                {/* Featured Projects */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: 2 }}
                    >
                        Featured Projects
                    </Typography>
                    <Typography
                        variant="h6"
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 6 }}
                    >
                        Excellence delivered in every build
                    </Typography>
                    <Grid container spacing={4}>
                        {featuredProjects.map((project) => (
                            <Grid
                                item
                                size={{ xs: 12, md: 4 }}
                                key={project.id}
                            >
                                <Card
                                    sx={{
                                        height: "100%",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 6,
                                        },
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="250"
                                        image={
                                            IMAGES.projects[project.imageKey]
                                        }
                                        alt={project.name}
                                    />
                                    <CardContent>
                                        <Typography
                                            variant="h5"
                                            gutterBottom
                                            sx={{ fontWeight: 600 }}
                                        >
                                            {project.name}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 2 }}
                                        >
                                            {project.description}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="primary"
                                            sx={{ fontWeight: 600 }}
                                        >
                                            {project.type}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                    <Box sx={{ textAlign: "center", mt: 4 }}>
                        <Button variant="contained" size="large" sx={{ px: 4 }}>
                            View All Projects
                        </Button>
                    </Box>
                </Container>

                {/* Testimonials Carousel */}
                <Box sx={{ bgcolor: "primary.main", color: "white", py: 8 }}>
                    <Container maxWidth="md">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 6 }}
                        >
                            What Our Clients Say
                        </Typography>
                        <Carousel
                            showArrows={true}
                            showStatus={false}
                            showThumbs={false}
                            infiniteLoop={true}
                            autoPlay={true}
                            interval={5000}
                        >
                            {TESTIMONIALS.map((testimonial) => (
                                <Box key={testimonial.id} sx={{ pb: 4, px: 2 }}>
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 4,
                                            bgcolor: "rgba(255,255,255,0.95)",
                                            color: "text.primary",
                                            borderRadius: 2,
                                        }}
                                    >
                                        <Rating
                                            value={testimonial.rating}
                                            readOnly
                                            sx={{ mb: 2 }}
                                        />
                                        <Typography
                                            variant="body1"
                                            sx={{ mb: 3, fontStyle: "italic" }}
                                        >
                                            "{testimonial.text}"
                                        </Typography>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <Avatar
                                                sx={{
                                                    bgcolor: "primary.main",
                                                    mr: 2,
                                                    width: 56,
                                                    height: 56,
                                                }}
                                            >
                                                {testimonial.name?.charAt(0) ||
                                                    "C"}
                                            </Avatar>
                                            <Box sx={{ textAlign: "left" }}>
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
                                                    {testimonial.position},{" "}
                                                    {testimonial.company}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Paper>
                                </Box>
                            ))}
                        </Carousel>
                    </Container>
                </Box>

                {/* CTA Section */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 6,
                            textAlign: "center",
                            bgcolor: "secondary.main",
                            color: "white",
                            borderRadius: 2,
                        }}
                    >
                        <Typography
                            variant="h3"
                            gutterBottom
                            sx={{ fontWeight: 700 }}
                        >
                            Ready to Start Your Project?
                        </Typography>
                        <Typography variant="h6" sx={{ mb: 4, opacity: 0.95 }}>
                            Contact us today for a free consultation and quote
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            sx={{
                                bgcolor: "white",
                                color: "secondary.main",
                                "&:hover": { bgcolor: "grey.100" },
                                px: 5,
                                py: 1.5,
                            }}
                        >
                            Contact Us Now
                        </Button>
                    </Paper>
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Home;
