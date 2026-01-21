import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    LinearProgress,
    Paper,
    Chip,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { PROJECTS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import EnergySavingsLeafIcon from "@mui/icons-material/EnergySavingsLeaf";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import RecyclingIcon from "@mui/icons-material/Recycling";
import SolarPowerIcon from "@mui/icons-material/SolarPower";
import Co2Icon from "@mui/icons-material/Co2";
import ForestIcon from "@mui/icons-material/Forest";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";

const Sustainability = () => {
    const environmentalMetrics = [
        {
            label: "Carbon Reduction",
            current: 45,
            target: 50,
            unit: "%",
            color: "success",
            icon: <Co2Icon />,
        },
        {
            label: "Renewable Energy",
            current: 65,
            target: 75,
            unit: "%",
            color: "primary",
            icon: <SolarPowerIcon />,
        },
        {
            label: "Water Conservation",
            current: 38,
            target: 40,
            unit: "%",
            color: "info",
            icon: <WaterDropIcon />,
        },
        {
            label: "Waste Recycling",
            current: 82,
            target: 90,
            unit: "%",
            color: "success",
            icon: <RecyclingIcon />,
        },
    ];

    const initiatives = [
        {
            title: "Net Zero Carbon by 2030",
            description:
                "Comprehensive plan to achieve carbon neutrality across all operations",
            progress: 68,
            icon: <Co2Icon />,
            color: "success",
        },
        {
            title: "Renewable Energy Transition",
            description:
                "Transitioning 100% of operations to renewable energy sources",
            progress: 65,
            icon: <SolarPowerIcon />,
            color: "primary",
        },
        {
            title: "Water Management Program",
            description: "Advanced water recycling and conservation systems",
            progress: 72,
            icon: <WaterDropIcon />,
            color: "info",
        },
        {
            title: "Zero Waste Initiative",
            description: "Circular economy approach to construction waste",
            progress: 82,
            icon: <RecyclingIcon />,
            color: "warning",
        },
        {
            title: "Green Building Standards",
            description: "All projects meet minimum LEED Gold certification",
            progress: 90,
            icon: <AcUnitIcon />,
            color: "success",
        },
        {
            title: "Biodiversity Protection",
            description: "Ecosystem preservation and enhancement programs",
            progress: 55,
            icon: <ForestIcon />,
            color: "success",
        },
    ];

    const greenProjects = PROJECTS.slice(0, 4).map((project) => ({
        ...project,
        leedRating: ["Platinum", "Gold", "Gold", "Silver"][
            Math.floor(Math.random() * 4)
        ],
        energySavings: "35%",
        carbonOffset: "250 tons/year",
        waterReduction: "40%",
    }));

    const impactStats = [
        {
            value: "2.5M",
            label: "Tons CO₂ Reduced",
            icon: <TrendingDownIcon />,
        },
        {
            value: "15M",
            label: "kWh Renewable Energy",
            icon: <SolarPowerIcon />,
        },
        {
            value: "500K",
            label: "Gallons Water Saved",
            icon: <WaterDropIcon />,
        },
        { value: "85%", label: "Waste Recycled", icon: <RecyclingIcon /> },
    ];

    const getLEEDColor = (rating) => {
        switch (rating) {
            case "Platinum":
                return "primary";
            case "Gold":
                return "warning";
            case "Silver":
                return "default";
            default:
                return "success";
        }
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
                        backgroundImage: `linear-gradient(rgba(76, 175, 80, 0.9), rgba(56, 142, 60, 0.9)), url(${IMAGES.hero3})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundAttachment: "fixed",
                    }}
                >
                    <Container maxWidth="lg">
                        <AcUnitIcon
                            sx={{ fontSize: 80, color: "white", mb: 2 }}
                        />
                        <Typography
                            variant="h1"
                            sx={{
                                color: "white",
                                fontWeight: 800,
                                mb: 2,
                                fontSize: { xs: "3rem", md: "4.5rem" },
                            }}
                        >
                            Sustainable{" "}
                            <Box component="span" sx={{ color: "#E8F5E9" }}>
                                Building
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Leading the industry towards a greener, more
                            sustainable future
                        </Typography>
                    </Container>
                </Box>

                {/* Environmental Metrics Dashboard */}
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
                                bgcolor: "success.main",
                            },
                        }}
                    >
                        Environmental Goals
                    </Typography>
                    <Grid container spacing={4}>
                        {environmentalMetrics.map((metric, index) => (
                            <Grid item size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                                <Card
                                    sx={{
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform:
                                                "translateY(-16px) scale(1.03)",
                                            boxShadow:
                                                "0 24px 48px rgba(0,0,0,0.2)",
                                            "& .metric-icon": {
                                                transform:
                                                    "scale(1.3) rotate(360deg)",
                                                color: "success.main",
                                            },
                                        },
                                    }}
                                >
                                    <CardContent>
                                        <Box
                                            className="metric-icon"
                                            sx={{
                                                fontSize: 50,
                                                color: metric.color + ".main",
                                                mb: 2,
                                                transition:
                                                    "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                                            }}
                                        >
                                            {metric.icon}
                                        </Box>
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: 600, mb: 2 }}
                                        >
                                            {metric.label}
                                        </Typography>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                mb: 1,
                                            }}
                                        >
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                Current: {metric.current}
                                                {metric.unit}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                Target: {metric.target}
                                                {metric.unit}
                                            </Typography>
                                        </Box>
                                        <LinearProgress
                                            variant="determinate"
                                            value={
                                                (metric.current /
                                                    metric.target) *
                                                100
                                            }
                                            color={metric.color}
                                            sx={{
                                                height: 12,
                                                borderRadius: 6,
                                                bgcolor: "grey.200",
                                            }}
                                        />
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Impact Statistics */}
                <Box
                    sx={{
                        py: 8,
                        bgcolor: "success.main",
                        color: "white",
                    }}
                >
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            sx={{ textAlign: "center", fontWeight: 700, mb: 6 }}
                        >
                            Our Environmental Impact
                        </Typography>
                        <Grid container spacing={4}>
                            {impactStats.map((stat, index) => (
                                <Grid item size={{ xs: 6, md: 3 }} key={index}>
                                    <Box
                                        sx={{
                                            textAlign: "center",
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "scale(1.1)",
                                            },
                                        }}
                                    >
                                        <Box sx={{ fontSize: 60, mb: 2 }}>
                                            {stat.icon}
                                        </Box>
                                        <Typography
                                            variant="h2"
                                            sx={{ fontWeight: 800, mb: 1 }}
                                        >
                                            {stat.value}
                                        </Typography>
                                        <Typography
                                            variant="h6"
                                            sx={{ opacity: 0.9 }}
                                        >
                                            {stat.label}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Sustainability Initiatives */}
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
                                bgcolor: "success.main",
                            },
                        }}
                    >
                        Our Initiatives
                    </Typography>
                    <Grid container spacing={4}>
                        {initiatives.map((initiative, index) => (
                            <Grid item size={{ xs: 12, md: 6 }} key={index}>
                                <Paper
                                    elevation={4}
                                    sx={{
                                        p: 4,
                                        height: "100%",
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateX(12px)",
                                            boxShadow:
                                                "0 16px 32px rgba(0,0,0,0.15)",
                                            borderLeft: "6px solid",
                                            borderColor: "success.main",
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            mb: 2,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                fontSize: 50,
                                                color:
                                                    initiative.color + ".main",
                                                mr: 2,
                                            }}
                                        >
                                            {initiative.icon}
                                        </Box>
                                        <Box sx={{ flex: 1 }}>
                                            <Typography
                                                variant="h5"
                                                sx={{ fontWeight: 700 }}
                                            >
                                                {initiative.title}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Typography
                                        variant="body1"
                                        color="text.secondary"
                                        sx={{ mb: 3 }}
                                    >
                                        {initiative.description}
                                    </Typography>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                        }}
                                    >
                                        <Box sx={{ flex: 1 }}>
                                            <LinearProgress
                                                variant="determinate"
                                                value={initiative.progress}
                                                color={initiative.color}
                                                sx={{
                                                    height: 12,
                                                    borderRadius: 6,
                                                }}
                                            />
                                        </Box>
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                fontWeight: 700,
                                                color:
                                                    initiative.color + ".main",
                                            }}
                                        >
                                            {initiative.progress}%
                                        </Typography>
                                    </Box>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Green Projects Showcase */}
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
                                    bgcolor: "success.main",
                                },
                            }}
                        >
                            LEED Certified Projects
                        </Typography>
                        <Grid container spacing={4}>
                            {greenProjects.map((project, index) => (
                                <Grid item size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                                    <Card
                                        sx={{
                                            height: "100%",
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-16px)",
                                                boxShadow:
                                                    "0 24px 48px rgba(0,0,0,0.2)",
                                                "& .project-image": {
                                                    transform: "scale(1.15)",
                                                },
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                position: "relative",
                                                overflow: "hidden",
                                                height: 200,
                                            }}
                                        >
                                            <CardMedia
                                                className="project-image"
                                                component="img"
                                                image={project.image}
                                                alt={project.title}
                                                sx={{
                                                    height: "100%",
                                                    transition:
                                                        "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                }}
                                            />
                                            <Chip
                                                label={`LEED ${project.leedRating}`}
                                                color={getLEEDColor(
                                                    project.leedRating,
                                                )}
                                                sx={{
                                                    position: "absolute",
                                                    top: 12,
                                                    right: 12,
                                                    fontWeight: 700,
                                                }}
                                            />
                                        </Box>
                                        <CardContent>
                                            <Typography
                                                variant="h6"
                                                sx={{ fontWeight: 700, mb: 2 }}
                                            >
                                                {project.title}
                                            </Typography>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 1,
                                                    mb: 1,
                                                }}
                                            >
                                                <EnergySavingsLeafIcon
                                                    sx={{
                                                        fontSize: 18,
                                                        color: "success.main",
                                                    }}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {project.energySavings}{" "}
                                                    energy savings
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 1,
                                                    mb: 1,
                                                }}
                                            >
                                                <WaterDropIcon
                                                    sx={{
                                                        fontSize: 18,
                                                        color: "info.main",
                                                    }}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {project.waterReduction}{" "}
                                                    water reduction
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 1,
                                                }}
                                            >
                                                <Co2Icon
                                                    sx={{
                                                        fontSize: 18,
                                                        color: "success.main",
                                                    }}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {project.carbonOffset}{" "}
                                                    offset
                                                </Typography>
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Commitment Statement */}
                <Box
                    sx={{
                        py: 12,
                        background:
                            "linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)",
                        color: "white",
                        textAlign: "center",
                    }}
                >
                    <Container maxWidth="md">
                        <AcUnitIcon sx={{ fontSize: 80, mb: 3 }} />
                        <Typography
                            variant="h2"
                            sx={{ fontWeight: 700, mb: 3 }}
                        >
                            Our Commitment to the Planet
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{ mb: 4, opacity: 0.95, lineHeight: 1.8 }}
                        >
                            We believe in building not just for today, but for
                            generations to come. Every project we undertake is
                            guided by our commitment to environmental
                            stewardship, sustainable practices, and creating a
                            healthier planet for all.
                        </Typography>
                        <Typography
                            variant="h4"
                            sx={{ fontWeight: 700, fontStyle: "italic" }}
                        >
                            "Building Tomorrow's Green Infrastructure Today"
                        </Typography>
                    </Container>
                </Box>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Sustainability;
