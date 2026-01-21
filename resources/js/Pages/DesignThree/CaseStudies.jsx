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
    Button,
    Chip,
    LinearProgress,
    Paper,
} from "@mui/material";
import {
    Timeline,
    TimelineItem,
    TimelineSeparator,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineOppositeContent,
} from "@mui/lab";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { PROJECTS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import DownloadIcon from "@mui/icons-material/Download";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ScheduleIcon from "@mui/icons-material/Schedule";
import BeforeAfterIcon from "@mui/icons-material/CompareArrows";

const CaseStudies = () => {
    const caseStudies = PROJECTS.slice(0, 4).map((project, index) => ({
        ...project,
        challenge:
            "Complex site conditions requiring innovative engineering solutions and tight timeline constraints.",
        solution:
            "Implemented advanced BIM modeling, modular construction techniques, and lean management principles.",
        results: {
            costSavings: "12%",
            timeReduction: "15%",
            qualityScore: "98/100",
            sustainabilityRating: "LEED Gold",
        },
        timeline: [
            {
                phase: "Planning & Design",
                duration: "3 months",
                completion: 100,
            },
            {
                phase: "Site Preparation",
                duration: "2 months",
                completion: 100,
            },
            { phase: "Foundation Work", duration: "4 months", completion: 100 },
            {
                phase: "Structural Construction",
                duration: "8 months",
                completion: 100,
            },
            {
                phase: "Interior Finishing",
                duration: "6 months",
                completion: 100,
            },
            { phase: "Final Inspection", duration: "1 month", completion: 100 },
        ],
        beforeImage: IMAGES.hero1,
        afterImage: IMAGES.project1,
    }));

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
                        backgroundImage: `linear-gradient(rgba(55, 71, 79, 0.9), rgba(38, 50, 56, 0.9)), url(${IMAGES.project1})`,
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
                            Case{" "}
                            <Box
                                component="span"
                                sx={{ color: "primary.main" }}
                            >
                                Studies
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            In-depth analysis of our most impactful construction
                            projects
                        </Typography>
                    </Container>
                </Box>

                {/* Case Studies */}
                {caseStudies.map((study, index) => (
                    <Box
                        key={index}
                        sx={{
                            py: 10,
                            bgcolor: index % 2 === 0 ? "white" : "grey.50",
                        }}
                    >
                        <Container maxWidth="lg">
                            <Grid container spacing={6}>
                                {/* Overview */}
                                <Grid item size={{ xs: 12 }}>
                                    <Box sx={{ textAlign: "center", mb: 4 }}>
                                        <Chip
                                            label={`Case Study ${index + 1}`}
                                            color="primary"
                                            sx={{ mb: 2, fontWeight: 700 }}
                                        />
                                        <Typography
                                            variant="h2"
                                            sx={{ fontWeight: 700, mb: 2 }}
                                        >
                                            {study.title}
                                        </Typography>
                                        <Typography
                                            variant="h6"
                                            color="text.secondary"
                                        >
                                            {study.location} • {study.category}
                                        </Typography>
                                    </Box>
                                </Grid>

                                {/* Before/After Images */}
                                <Grid item size={{ xs: 12, md: 6 }}>
                                    <Card
                                        sx={{
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "scale(1.05)",
                                                boxShadow:
                                                    "0 20px 40px rgba(0,0,0,0.2)",
                                            },
                                        }}
                                    >
                                        <CardMedia
                                            component="img"
                                            height="350"
                                            image={study.beforeImage}
                                            alt="Before"
                                        />
                                        <CardContent
                                            sx={{
                                                bgcolor: "grey.100",
                                                textAlign: "center",
                                            }}
                                        >
                                            <BeforeAfterIcon
                                                sx={{
                                                    fontSize: 30,
                                                    color: "text.secondary",
                                                    mb: 1,
                                                }}
                                            />
                                            <Typography
                                                variant="h6"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                Before Construction
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </Grid>
                                <Grid item size={{ xs: 12, md: 6 }}>
                                    <Card
                                        sx={{
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "scale(1.05)",
                                                boxShadow:
                                                    "0 20px 40px rgba(0,0,0,0.2)",
                                            },
                                        }}
                                    >
                                        <CardMedia
                                            component="img"
                                            height="350"
                                            image={study.afterImage}
                                            alt="After"
                                        />
                                        <CardContent
                                            sx={{
                                                bgcolor: "primary.main",
                                                textAlign: "center",
                                                color: "white",
                                            }}
                                        >
                                            <BeforeAfterIcon
                                                sx={{ fontSize: 30, mb: 1 }}
                                            />
                                            <Typography
                                                variant="h6"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                After Completion
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </Grid>

                                {/* Challenge & Solution */}
                                <Grid item size={{ xs: 12, md: 6 }}>
                                    <Paper
                                        elevation={3}
                                        sx={{ p: 4, height: "100%" }}
                                    >
                                        <Typography
                                            variant="h4"
                                            sx={{
                                                fontWeight: 700,
                                                mb: 3,
                                                color: "primary.main",
                                            }}
                                        >
                                            The Challenge
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            color="text.secondary"
                                            sx={{ lineHeight: 1.8 }}
                                        >
                                            {study.challenge}
                                        </Typography>
                                    </Paper>
                                </Grid>
                                <Grid item size={{ xs: 12, md: 6 }}>
                                    <Paper
                                        elevation={3}
                                        sx={{
                                            p: 4,
                                            height: "100%",
                                            bgcolor: "primary.main",
                                            color: "white",
                                        }}
                                    >
                                        <Typography
                                            variant="h4"
                                            sx={{ fontWeight: 700, mb: 3 }}
                                        >
                                            Our Solution
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                lineHeight: 1.8,
                                                opacity: 0.95,
                                            }}
                                        >
                                            {study.solution}
                                        </Typography>
                                    </Paper>
                                </Grid>

                                {/* Project Metrics */}
                                <Grid item size={{ xs: 12 }}>
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            fontWeight: 700,
                                            mb: 4,
                                            textAlign: "center",
                                        }}
                                    >
                                        Impact & Results
                                    </Typography>
                                    <Grid container spacing={3}>
                                        <Grid item size={{ xs: 6, md: 3 }}>
                                            <Card
                                                sx={{
                                                    textAlign: "center",
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    "&:hover": {
                                                        transform:
                                                            "translateY(-12px)",
                                                        boxShadow:
                                                            "0 16px 32px rgba(0,0,0,0.2)",
                                                    },
                                                }}
                                            >
                                                <CardContent>
                                                    <AttachMoneyIcon
                                                        sx={{
                                                            fontSize: 50,
                                                            color: "success.main",
                                                            mb: 1,
                                                        }}
                                                    />
                                                    <Typography
                                                        variant="h3"
                                                        sx={{
                                                            fontWeight: 700,
                                                            color: "success.main",
                                                            mb: 1,
                                                        }}
                                                    >
                                                        {
                                                            study.results
                                                                .costSavings
                                                        }
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        Cost Savings
                                                    </Typography>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                        <Grid item size={{ xs: 6, md: 3 }}>
                                            <Card
                                                sx={{
                                                    textAlign: "center",
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    "&:hover": {
                                                        transform:
                                                            "translateY(-12px)",
                                                        boxShadow:
                                                            "0 16px 32px rgba(0,0,0,0.2)",
                                                    },
                                                }}
                                            >
                                                <CardContent>
                                                    <ScheduleIcon
                                                        sx={{
                                                            fontSize: 50,
                                                            color: "primary.main",
                                                            mb: 1,
                                                        }}
                                                    />
                                                    <Typography
                                                        variant="h3"
                                                        sx={{
                                                            fontWeight: 700,
                                                            color: "primary.main",
                                                            mb: 1,
                                                        }}
                                                    >
                                                        {
                                                            study.results
                                                                .timeReduction
                                                        }
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        Ahead of Schedule
                                                    </Typography>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                        <Grid item size={{ xs: 6, md: 3 }}>
                                            <Card
                                                sx={{
                                                    textAlign: "center",
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    "&:hover": {
                                                        transform:
                                                            "translateY(-12px)",
                                                        boxShadow:
                                                            "0 16px 32px rgba(0,0,0,0.2)",
                                                    },
                                                }}
                                            >
                                                <CardContent>
                                                    <TrendingUpIcon
                                                        sx={{
                                                            fontSize: 50,
                                                            color: "warning.main",
                                                            mb: 1,
                                                        }}
                                                    />
                                                    <Typography
                                                        variant="h3"
                                                        sx={{
                                                            fontWeight: 700,
                                                            color: "warning.main",
                                                            mb: 1,
                                                        }}
                                                    >
                                                        {
                                                            study.results
                                                                .qualityScore
                                                        }
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        Quality Score
                                                    </Typography>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                        <Grid item size={{ xs: 6, md: 3 }}>
                                            <Card
                                                sx={{
                                                    textAlign: "center",
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    "&:hover": {
                                                        transform:
                                                            "translateY(-12px)",
                                                        boxShadow:
                                                            "0 16px 32px rgba(0,0,0,0.2)",
                                                    },
                                                }}
                                            >
                                                <CardContent>
                                                    <Typography
                                                        variant="h3"
                                                        sx={{
                                                            fontWeight: 700,
                                                            color: "success.main",
                                                            mb: 1,
                                                        }}
                                                    >
                                                        {
                                                            study.results.sustainabilityRating.split(
                                                                " ",
                                                            )[1]
                                                        }
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        LEED Rating
                                                    </Typography>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    </Grid>
                                </Grid>

                                {/* Project Timeline */}
                                <Grid item size={{ xs: 12 }}>
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            fontWeight: 700,
                                            mb: 4,
                                            textAlign: "center",
                                        }}
                                    >
                                        Project Timeline
                                    </Typography>
                                    <Timeline position="alternate">
                                        {study.timeline.map(
                                            (phase, phaseIndex) => (
                                                <TimelineItem key={phaseIndex}>
                                                    <TimelineOppositeContent
                                                        sx={{ m: "auto 0" }}
                                                    >
                                                        <Typography
                                                            variant="h6"
                                                            sx={{
                                                                fontWeight: 600,
                                                            }}
                                                        >
                                                            {phase.phase}
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            {phase.duration}
                                                        </Typography>
                                                    </TimelineOppositeContent>
                                                    <TimelineSeparator>
                                                        <TimelineDot
                                                            sx={{
                                                                bgcolor:
                                                                    "success.main",
                                                                width: 24,
                                                                height: 24,
                                                            }}
                                                        />
                                                        {phaseIndex <
                                                            study.timeline
                                                                .length -
                                                                1 && (
                                                            <TimelineConnector
                                                                sx={{
                                                                    bgcolor:
                                                                        "success.light",
                                                                }}
                                                            />
                                                        )}
                                                    </TimelineSeparator>
                                                    <TimelineContent
                                                        sx={{
                                                            py: "12px",
                                                            px: 2,
                                                        }}
                                                    >
                                                        <Paper
                                                            elevation={2}
                                                            sx={{ p: 2 }}
                                                        >
                                                            <LinearProgress
                                                                variant="determinate"
                                                                value={
                                                                    phase.completion
                                                                }
                                                                sx={{
                                                                    height: 10,
                                                                    borderRadius: 5,
                                                                    mb: 1,
                                                                }}
                                                            />
                                                            <Typography
                                                                variant="body2"
                                                                sx={{
                                                                    fontWeight: 600,
                                                                }}
                                                            >
                                                                {
                                                                    phase.completion
                                                                }
                                                                % Complete
                                                            </Typography>
                                                        </Paper>
                                                    </TimelineContent>
                                                </TimelineItem>
                                            ),
                                        )}
                                    </Timeline>
                                </Grid>

                                {/* Download PDF */}
                                <Grid item size={{ xs: 12 }}>
                                    <Box sx={{ textAlign: "center" }}>
                                        <Button
                                            variant="contained"
                                            size="large"
                                            startIcon={<DownloadIcon />}
                                            sx={{
                                                px: 6,
                                                py: 2,
                                                fontSize: "1.1rem",
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    transform:
                                                        "translateY(-6px)",
                                                    boxShadow:
                                                        "0 12px 24px rgba(216, 67, 21, 0.4)",
                                                },
                                            }}
                                        >
                                            Download Full Case Study (PDF)
                                        </Button>
                                    </Box>
                                </Grid>
                            </Grid>
                        </Container>
                    </Box>
                ))}

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default CaseStudies;
