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
    Paper,
    Chip,
    Button,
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
import { CERTIFICATIONS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import DownloadIcon from "@mui/icons-material/Download";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StarIcon from "@mui/icons-material/Star";

const Certifications = () => {
    const accreditationTimeline = [
        {
            year: "2024",
            event: "ISO 45001 Occupational Health & Safety",
            icon: <VerifiedUserIcon />,
        },
        {
            year: "2023",
            event: "LEED Platinum Certification",
            icon: <EmojiEventsIcon />,
        },
        {
            year: "2022",
            event: "ISO 14001 Environmental Management",
            icon: <VerifiedUserIcon />,
        },
        {
            year: "2021",
            event: "ISO 9001 Quality Management",
            icon: <VerifiedUserIcon />,
        },
        {
            year: "2020",
            event: "OSHA VPP Star Recognition",
            icon: <StarIcon />,
        },
        {
            year: "2019",
            event: "Green Building Council Membership",
            icon: <CheckCircleIcon />,
        },
    ];

    const complianceDocs = [
        {
            title: "ISO 9001:2015 Certificate",
            description: "Quality Management System Certification",
            validUntil: "Dec 2025",
            type: "Quality",
        },
        {
            title: "ISO 14001:2015 Certificate",
            description: "Environmental Management System",
            validUntil: "Nov 2025",
            type: "Environment",
        },
        {
            title: "ISO 45001:2018 Certificate",
            description: "Occupational Health & Safety",
            validUntil: "Jan 2026",
            type: "Safety",
        },
        {
            title: "LEED Accreditation",
            description: "Leadership in Energy & Environmental Design",
            validUntil: "Ongoing",
            type: "Sustainability",
        },
        {
            title: "OSHA Safety Compliance",
            description: "Voluntary Protection Program Star",
            validUntil: "Annual Review",
            type: "Safety",
        },
        {
            title: "EPA Compliance",
            description: "Environmental Protection Standards",
            validUntil: "Annual Review",
            type: "Environment",
        },
    ];

    const awards = [
        {
            title: "Constructor of the Year 2024",
            organization: "National Construction Association",
            image: IMAGES.hero1,
            description:
                "Recognized for excellence in project delivery and innovation",
        },
        {
            title: "Safety Excellence Award",
            organization: "OSHA",
            image: IMAGES.hero2,
            description: "1000+ days without lost time incident",
        },
        {
            title: "Green Building Leadership",
            organization: "US Green Building Council",
            image: IMAGES.hero3,
            description: "Most LEED-certified projects in 2023",
        },
        {
            title: "Innovation in Construction",
            organization: "Engineering Society",
            image: IMAGES.project1,
            description: "Advanced BIM and AI implementation",
        },
    ];

    const getTypeColor = (type) => {
        switch (type) {
            case "Quality":
                return "primary";
            case "Environment":
                return "success";
            case "Safety":
                return "error";
            case "Sustainability":
                return "info";
            default:
                return "default";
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
                        backgroundImage: `linear-gradient(rgba(216, 67, 21, 0.9), rgba(191, 54, 12, 0.9)), url(${IMAGES.hero1})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundAttachment: "fixed",
                    }}
                >
                    <Container maxWidth="lg">
                        <VerifiedUserIcon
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
                            Certifications &{" "}
                            <Box component="span" sx={{ color: "#FFF3E0" }}>
                                Awards
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Industry-leading certifications and recognition for
                            excellence
                        </Typography>
                    </Container>
                </Box>

                {/* Certification Gallery */}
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
                        Our Certifications
                    </Typography>
                    <Grid container spacing={4}>
                        {CERTIFICATIONS.map((cert, index) => (
                            <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        textAlign: "center",
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform:
                                                "translateY(-16px) scale(1.03)",
                                            boxShadow:
                                                "0 24px 48px rgba(0,0,0,0.25)",
                                            "& .cert-icon": {
                                                transform:
                                                    "scale(1.2) rotate(360deg)",
                                                color: "primary.main",
                                            },
                                        },
                                    }}
                                >
                                    <CardContent sx={{ p: 4 }}>
                                        <Box
                                            className="cert-icon"
                                            sx={{
                                                fontSize: 80,
                                                color: "secondary.main",
                                                mb: 2,
                                                transition:
                                                    "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                                            }}
                                        >
                                            {cert.icon}
                                        </Box>
                                        <Typography
                                            variant="h5"
                                            sx={{ fontWeight: 700, mb: 2 }}
                                        >
                                            {cert.name}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 2 }}
                                        >
                                            {cert.issuer}
                                        </Typography>
                                        <Chip
                                            label={`Valid: ${cert.validUntil}`}
                                            color="success"
                                            size="small"
                                            icon={<CheckCircleIcon />}
                                            sx={{ mb: 2 }}
                                        />
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {cert.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Accreditation Timeline */}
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
                            Accreditation History
                        </Typography>
                        <Timeline position="alternate">
                            {accreditationTimeline.map((item, index) => (
                                <TimelineItem key={index}>
                                    <TimelineOppositeContent
                                        sx={{ m: "auto 0" }}
                                    >
                                        <Typography
                                            variant="h4"
                                            sx={{
                                                fontWeight: 700,
                                                color: "primary.main",
                                            }}
                                        >
                                            {item.year}
                                        </Typography>
                                    </TimelineOppositeContent>
                                    <TimelineSeparator>
                                        <TimelineDot
                                            sx={{
                                                bgcolor: "primary.main",
                                                width: 60,
                                                height: 60,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    transform:
                                                        "scale(1.3) rotate(360deg)",
                                                    boxShadow:
                                                        "0 8px 16px rgba(216, 67, 21, 0.5)",
                                                },
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    color: "white",
                                                    fontSize: 30,
                                                }}
                                            >
                                                {item.icon}
                                            </Box>
                                        </TimelineDot>
                                        {index <
                                            accreditationTimeline.length -
                                                1 && (
                                            <TimelineConnector
                                                sx={{
                                                    bgcolor: "primary.light",
                                                    height: 80,
                                                }}
                                            />
                                        )}
                                    </TimelineSeparator>
                                    <TimelineContent sx={{ py: "12px", px: 2 }}>
                                        <Paper
                                            elevation={4}
                                            sx={{
                                                p: 3,
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    transform:
                                                        "translateY(-8px)",
                                                    boxShadow:
                                                        "0 16px 32px rgba(0,0,0,0.15)",
                                                },
                                            }}
                                        >
                                            <Typography
                                                variant="h6"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {item.event}
                                            </Typography>
                                        </Paper>
                                    </TimelineContent>
                                </TimelineItem>
                            ))}
                        </Timeline>
                    </Container>
                </Box>

                {/* Compliance Documents */}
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
                        Compliance Documentation
                    </Typography>
                    <Grid container spacing={3}>
                        {complianceDocs.map((doc, index) => (
                            <Grid item size={{ xs: 12, md: 6 }} key={index}>
                                <Card
                                    sx={{
                                        transition:
                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateX(12px)",
                                            boxShadow:
                                                "0 12px 24px rgba(0,0,0,0.15)",
                                        },
                                    }}
                                >
                                    <CardContent>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "start",
                                                mb: 2,
                                            }}
                                        >
                                            <Box sx={{ flex: 1 }}>
                                                <Typography
                                                    variant="h5"
                                                    sx={{
                                                        fontWeight: 700,
                                                        mb: 1,
                                                    }}
                                                >
                                                    {doc.title}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{ mb: 2 }}
                                                >
                                                    {doc.description}
                                                </Typography>
                                                <Chip
                                                    label={doc.type}
                                                    color={getTypeColor(
                                                        doc.type,
                                                    )}
                                                    size="small"
                                                    sx={{ mr: 1 }}
                                                />
                                                <Chip
                                                    label={`Valid until: ${doc.validUntil}`}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </Box>
                                            <Button
                                                variant="contained"
                                                size="small"
                                                startIcon={<DownloadIcon />}
                                                sx={{
                                                    ml: 2,
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    "&:hover": {
                                                        transform:
                                                            "translateY(-4px)",
                                                    },
                                                }}
                                            >
                                                PDF
                                            </Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Awards Gallery */}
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
                            Awards & Recognition
                        </Typography>
                        <Grid container spacing={4}>
                            {awards.map((award, index) => (
                                <Grid item size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                                    <Card
                                        sx={{
                                            height: "100%",
                                            bgcolor: "rgba(255,255,255,0.95)",
                                            transition:
                                                "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform:
                                                    "translateY(-16px) rotateY(5deg)",
                                                boxShadow:
                                                    "0 24px 48px rgba(216, 67, 21, 0.4)",
                                                "& .award-image": {
                                                    transform: "scale(1.1)",
                                                },
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                overflow: "hidden",
                                                height: 200,
                                            }}
                                        >
                                            <CardMedia
                                                className="award-image"
                                                component="img"
                                                image={award.image}
                                                alt={award.title}
                                                sx={{
                                                    height: "100%",
                                                    transition:
                                                        "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                }}
                                            />
                                        </Box>
                                        <CardContent>
                                            <EmojiEventsIcon
                                                sx={{
                                                    fontSize: 50,
                                                    color: "primary.main",
                                                    mb: 2,
                                                }}
                                            />
                                            <Typography
                                                variant="h6"
                                                sx={{ fontWeight: 700, mb: 1 }}
                                            >
                                                {award.title}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="primary"
                                                sx={{ fontWeight: 600, mb: 1 }}
                                            >
                                                {award.organization}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {award.description}
                                            </Typography>
                                        </CardContent>
                                    </Card>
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

export default Certifications;
