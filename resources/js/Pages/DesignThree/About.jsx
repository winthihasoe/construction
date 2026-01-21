import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Avatar,
    Chip,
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
import { COMPANY_INFO, TEAM_MEMBERS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GroupsIcon from "@mui/icons-material/Groups";

const About = () => {
    const timelineEvents = [
        {
            year: "1998",
            title: "Company Founded",
            description: "Started with a vision to revolutionize construction",
        },
        {
            year: "2005",
            title: "First Major Contract",
            description: "Secured $50M infrastructure project",
        },
        {
            year: "2010",
            title: "International Expansion",
            description: "Opened offices in 5 countries",
        },
        {
            year: "2015",
            title: "Green Building Leader",
            description: "Became certified LEED builder",
        },
        {
            year: "2020",
            title: "Digital Transformation",
            description: "Adopted BIM and AI technologies",
        },
        {
            year: "2025",
            title: "Industry Leader",
            description: "500+ projects, $2B+ portfolio value",
        },
    ];

    const awards = [
        {
            title: "Best Construction Company 2024",
            organization: "National Construction Awards",
            icon: <EmojiEventsIcon />,
        },
        {
            title: "Safety Excellence Award",
            organization: "OSHA",
            icon: <WorkspacePremiumIcon />,
        },
        {
            title: "Innovation in Building",
            organization: "Engineering Society",
            icon: <TrendingUpIcon />,
        },
        {
            title: "Sustainability Leader",
            organization: "Green Building Council",
            icon: <EmojiEventsIcon />,
        },
    ];

    const cultureValues = [
        {
            title: "Safety First",
            description: "Zero accidents is our only target",
            color: "#D84315",
        },
        {
            title: "Innovation",
            description: "Embracing cutting-edge technology",
            color: "#FF5722",
        },
        {
            title: "Quality",
            description: "Excellence in every detail",
            color: "#37474F",
        },
        {
            title: "Sustainability",
            description: "Building for future generations",
            color: "#4CAF50",
        },
    ];

    const leadership = TEAM_MEMBERS.filter((member) =>
        ["CEO", "COO", "CTO", "CFO"].some((role) => member.role.includes(role)),
    );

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
                        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${IMAGES.hero2})`,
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
                            About{" "}
                            <Box
                                component="span"
                                sx={{ color: "primary.main" }}
                            >
                                Our Story
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 600 }}
                        >
                            {COMPANY_INFO.description}
                        </Typography>
                    </Container>
                </Box>

                {/* Company Timeline */}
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
                        Our Journey
                    </Typography>
                    <Timeline position="alternate">
                        {timelineEvents.map((event, index) => (
                            <TimelineItem key={index}>
                                <TimelineOppositeContent sx={{ m: "auto 0" }}>
                                    <Typography
                                        variant="h5"
                                        sx={{
                                            fontWeight: 700,
                                            color: "primary.main",
                                        }}
                                    >
                                        {event.year}
                                    </Typography>
                                </TimelineOppositeContent>
                                <TimelineSeparator>
                                    <TimelineDot
                                        sx={{
                                            bgcolor: "primary.main",
                                            width: 24,
                                            height: 24,
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "scale(1.3)",
                                                boxShadow:
                                                    "0 0 20px rgba(216, 67, 21, 0.6)",
                                            },
                                        }}
                                    />
                                    {index < timelineEvents.length - 1 && (
                                        <TimelineConnector
                                            sx={{ bgcolor: "primary.light" }}
                                        />
                                    )}
                                </TimelineSeparator>
                                <TimelineContent sx={{ py: "12px", px: 2 }}>
                                    <Paper
                                        elevation={3}
                                        sx={{
                                            p: 3,
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-6px)",
                                                boxShadow:
                                                    "0 12px 24px rgba(0,0,0,0.15)",
                                            },
                                        }}
                                    >
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: 600, mb: 1 }}
                                        >
                                            {event.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {event.description}
                                        </Typography>
                                    </Paper>
                                </TimelineContent>
                            </TimelineItem>
                        ))}
                    </Timeline>
                </Container>

                {/* Leadership Team */}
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
                            Leadership Team
                        </Typography>
                        <Grid container spacing={4}>
                            {leadership.map((member, index) => (
                                <Grid
                                    item
                                    size={{ xs: 12, sm: 6, md: 3 }}
                                    key={index}
                                >
                                    <Card
                                        sx={{
                                            textAlign: "center",
                                            height: "100%",
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-12px)",
                                                boxShadow:
                                                    "0 20px 40px rgba(0,0,0,0.2)",
                                                "& .leader-avatar": {
                                                    transform: "scale(1.1)",
                                                    boxShadow:
                                                        "0 8px 16px rgba(216, 67, 21, 0.4)",
                                                },
                                            },
                                        }}
                                    >
                                        <CardContent>
                                            <Avatar
                                                className="leader-avatar"
                                                src={member.image}
                                                sx={{
                                                    width: 120,
                                                    height: 120,
                                                    margin: "0 auto 16px",
                                                    border: "4px solid",
                                                    borderColor: "primary.main",
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                }}
                                            />
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    fontWeight: 600,
                                                    mb: 0.5,
                                                }}
                                            >
                                                {member.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="primary"
                                                sx={{ fontWeight: 600, mb: 2 }}
                                            >
                                                {member.role}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {member.bio}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Awards Showcase */}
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
                        Awards & Recognition
                    </Typography>
                    <Grid container spacing={3}>
                        {awards.map((award, index) => (
                            <Grid
                                item
                                size={{ xs: 12, sm: 6, md: 3 }}
                                key={index}
                            >
                                <Card
                                    sx={{
                                        height: "100%",
                                        textAlign: "center",
                                        transition:
                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform:
                                                "translateY(-8px) scale(1.02)",
                                            boxShadow:
                                                "0 16px 32px rgba(216, 67, 21, 0.2)",
                                            bgcolor: "primary.main",
                                            color: "white",
                                            "& .award-icon": {
                                                color: "white",
                                                transform: "rotateY(360deg)",
                                            },
                                        },
                                    }}
                                >
                                    <CardContent>
                                        <Box
                                            className="award-icon"
                                            sx={{
                                                fontSize: 60,
                                                color: "primary.main",
                                                mb: 2,
                                                transition:
                                                    "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                                            }}
                                        >
                                            {award.icon}
                                        </Box>
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: 600, mb: 1 }}
                                        >
                                            {award.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ opacity: 0.8 }}
                                        >
                                            {award.organization}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Company Culture */}
                <Box
                    sx={{
                        py: 10,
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
                            Our Values
                        </Typography>
                        <Grid container spacing={4}>
                            {cultureValues.map((value, index) => (
                                <Grid
                                    item
                                    size={{ xs: 12, sm: 6, md: 3 }}
                                    key={index}
                                >
                                    <Box
                                        sx={{
                                            p: 4,
                                            borderRadius: 2,
                                            bgcolor: "rgba(255,255,255,0.1)",
                                            backdropFilter: "blur(10px)",
                                            textAlign: "center",
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-12px)",
                                                bgcolor: value.color,
                                                boxShadow: `0 20px 40px ${value.color}40`,
                                            },
                                        }}
                                    >
                                        <Typography
                                            variant="h5"
                                            sx={{ fontWeight: 700, mb: 2 }}
                                        >
                                            {value.title}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            sx={{ opacity: 0.9 }}
                                        >
                                            {value.description}
                                        </Typography>
                                    </Box>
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

export default About;
