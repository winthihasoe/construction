import React, { useState, useEffect } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Button,
    IconButton,
    useScrollTrigger,
    Fade,
    Zoom,
    Grow,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import {
    COMPANY_INFO,
    SERVICES,
    PROJECTS,
    BLOG_POSTS,
} from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import StarIcon from "@mui/icons-material/Star";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

// Animated counter component
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime;
        let animationFrame;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = (currentTime - startTime) / duration;

            if (progress < 1) {
                setCount(Math.floor(end * progress));
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration]);

    return (
        <>
            {count}
            {suffix}
        </>
    );
};

const Home = () => {
    // Map blog categories to image keys
    const getBlogImage = (category) => {
        const mapping = {
            Sustainability: IMAGES.sustainability.green,
            Technology: IMAGES.construction.blueprint,
            Safety: IMAGES.construction.safety,
            "Project Management": IMAGES.services.projectManagement,
            Innovation: IMAGES.construction.tools,
        };
        return mapping[category] || IMAGES.construction.skyline;
    };

    const [scrollY, setScrollY] = useState(0);
    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 100,
    });

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const stats = [
        {
            icon: <BusinessIcon sx={{ fontSize: 48 }} />,
            value: 500,
            suffix: "+",
            label: "Projects Completed",
        },
        {
            icon: <PeopleIcon sx={{ fontSize: 48 }} />,
            value: 1200,
            suffix: "+",
            label: "Happy Clients",
        },
        {
            icon: <TrendingUpIcon sx={{ fontSize: 48 }} />,
            value: 25,
            suffix: "Y",
            label: "Years Experience",
        },
        {
            icon: <StarIcon sx={{ fontSize: 48 }} />,
            value: 98,
            suffix: "%",
            label: "Success Rate",
        },
    ];

    const featuredProjects = PROJECTS.slice(0, 3);
    const latestBlogs = BLOG_POSTS.slice(0, 3);

    return (
        <ThemeProvider theme={themeThree}>
            <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
                <Header showBackToHome={true} />

                {/* Parallax Hero Section */}
                <Box
                    sx={{
                        position: "relative",
                        height: "100vh",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${IMAGES.hero.designThree})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            transform: `translateY(${scrollY * 0.5}px)`,
                            transition: "transform 0.1s ease-out",
                        },
                    }}
                >
                    <Container
                        maxWidth="lg"
                        sx={{ position: "relative", zIndex: 1 }}
                    >
                        <Zoom in timeout={1000}>
                            <Box>
                                <Typography
                                    variant="h1"
                                    sx={{
                                        color: "white",
                                        fontWeight: 800,
                                        mb: 3,
                                        fontSize: { xs: "3rem", md: "5rem" },
                                        textShadow:
                                            "2px 2px 4px rgba(0,0,0,0.3)",
                                    }}
                                >
                                    Building Tomorrow's <br />
                                    <Box
                                        component="span"
                                        sx={{ color: "primary.main" }}
                                    >
                                        Infrastructure
                                    </Box>
                                </Typography>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        color: "white",
                                        mb: 4,
                                        maxWidth: 600,
                                    }}
                                >
                                    {COMPANY_INFO.tagline}
                                </Typography>
                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 2,
                                        flexWrap: "wrap",
                                    }}
                                >
                                    <Button
                                        variant="contained"
                                        size="large"
                                        endIcon={<ArrowForwardIcon />}
                                        href="/design-three/projects"
                                        sx={{
                                            py: 2,
                                            px: 4,
                                            fontSize: "1.1rem",
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                boxShadow:
                                                    "0 12px 24px rgba(216, 67, 21, 0.4)",
                                            },
                                        }}
                                    >
                                        View Projects
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        size="large"
                                        startIcon={<PlayArrowIcon />}
                                        sx={{
                                            py: 2,
                                            px: 4,
                                            fontSize: "1.1rem",
                                            color: "white",
                                            borderColor: "white",
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                borderColor: "primary.main",
                                                bgcolor:
                                                    "rgba(216, 67, 21, 0.1)",
                                            },
                                        }}
                                    >
                                        Watch Video
                                    </Button>
                                </Box>
                            </Box>
                        </Zoom>
                    </Container>
                </Box>

                {/* Animated Stats Section */}
                <Box sx={{ py: 8, bgcolor: "primary.main", color: "white" }}>
                    <Container maxWidth="lg">
                        <Grid container spacing={4}>
                            {stats.map((stat, index) => (
                                <Grid item size={{ xs: 6, md: 3 }} key={index}>
                                    <Grow in timeout={1000 + index * 200}>
                                        <Box sx={{ textAlign: "center" }}>
                                            <Box sx={{ mb: 2, opacity: 0.9 }}>
                                                {stat.icon}
                                            </Box>
                                            <Typography
                                                variant="h3"
                                                sx={{ fontWeight: 700, mb: 1 }}
                                            >
                                                <AnimatedCounter
                                                    end={stat.value}
                                                    suffix={stat.suffix}
                                                />
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                sx={{ opacity: 0.9 }}
                                            >
                                                {stat.label}
                                            </Typography>
                                        </Box>
                                    </Grow>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Featured Projects Carousel */}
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
                        Featured Projects
                    </Typography>
                    <Grid container spacing={4}>
                        {featuredProjects.map((project, index) => (
                            <Grid item size={{ xs: 12, md: 4 }} key={index}>
                                <Fade in timeout={1000 + index * 200}>
                                    <Card
                                        sx={{
                                            height: "100%",
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-12px)",
                                                boxShadow:
                                                    "0 20px 40px rgba(0,0,0,0.2)",
                                                "& .project-overlay": {
                                                    opacity: 1,
                                                },
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                position: "relative",
                                                overflow: "hidden",
                                            }}
                                        >
                                            <CardMedia
                                                component="img"
                                                height="300"
                                                image={
                                                    IMAGES.projects[
                                                        project.imageKey
                                                    ]
                                                }
                                                alt={project.name}
                                                sx={{
                                                    transition:
                                                        "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                }}
                                            />
                                            <Box
                                                className="project-overlay"
                                                sx={{
                                                    position: "absolute",
                                                    top: 0,
                                                    left: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    bgcolor:
                                                        "rgba(216, 67, 21, 0.9)",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    opacity: 0,
                                                    transition:
                                                        "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                }}
                                            >
                                                <Button
                                                    variant="contained"
                                                    sx={{
                                                        bgcolor: "white",
                                                        color: "primary.main",
                                                    }}
                                                    endIcon={
                                                        <ArrowForwardIcon />
                                                    }
                                                >
                                                    View Details
                                                </Button>
                                            </Box>
                                        </Box>
                                        <CardContent>
                                            <Typography
                                                variant="h5"
                                                sx={{ fontWeight: 600, mb: 1 }}
                                            >
                                                {project.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ mb: 2 }}
                                            >
                                                {project.category}
                                            </Typography>
                                            <Typography variant="body2">
                                                {project.description}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </Fade>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Latest Blog Posts */}
                <Box sx={{ py: 10, bgcolor: "grey.50" }}>
                    <Container maxWidth="lg">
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
                            Latest Insights
                        </Typography>
                        <Grid container spacing={4}>
                            {latestBlogs.map((blog, index) => (
                                <Grid item size={{ xs: 12, md: 4 }} key={index}>
                                    <Fade in timeout={1000 + index * 200}>
                                        <Card
                                            sx={{
                                                height: "100%",
                                                transition:
                                                    "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    transform:
                                                        "translateY(-8px)",
                                                    boxShadow:
                                                        "0 16px 32px rgba(0,0,0,0.15)",
                                                },
                                            }}
                                        >
                                            <CardMedia
                                                component="img"
                                                height="200"
                                                image={getBlogImage(
                                                    blog.category,
                                                )}
                                                alt={blog.title}
                                            />
                                            <CardContent>
                                                <Typography
                                                    variant="caption"
                                                    color="primary"
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    {blog.category}
                                                </Typography>
                                                <Typography
                                                    variant="h6"
                                                    sx={{
                                                        fontWeight: 600,
                                                        my: 1,
                                                    }}
                                                >
                                                    {blog.title}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{ mb: 2 }}
                                                >
                                                    {blog.excerpt}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    {blog.date} •{" "}
                                                    {blog.readTime}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </Fade>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* CTA Section */}
                <Box
                    sx={{
                        py: 12,
                        background:
                            "linear-gradient(135deg, #D84315 0%, #BF360C 100%)",
                        color: "white",
                        textAlign: "center",
                    }}
                >
                    <Container maxWidth="md">
                        <Typography
                            variant="h2"
                            sx={{ fontWeight: 700, mb: 3 }}
                        >
                            Ready to Build Something Amazing?
                        </Typography>
                        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                            Let's turn your vision into reality with our expert
                            construction services
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            href="/design-three/contact"
                            sx={{
                                py: 2,
                                px: 6,
                                fontSize: "1.1rem",
                                bgcolor: "white",
                                color: "primary.main",
                                transition:
                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                "&:hover": {
                                    transform: "translateY(-6px)",
                                    boxShadow: "0 12px 24px rgba(0,0,0,0.3)",
                                    bgcolor: "white",
                                },
                            }}
                        >
                            Get Started Today
                        </Button>
                    </Container>
                </Box>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Home;
