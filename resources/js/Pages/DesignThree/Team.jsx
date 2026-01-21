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
    Chip,
    IconButton,
    Tabs,
    Tab,
    Paper,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { TEAM_MEMBERS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmailIcon from "@mui/icons-material/Email";
import AccountTreeIcon from "@mui/icons-material/AccountTree";

const Team = () => {
    const [activeTab, setActiveTab] = useState(0);

    const departments = {
        Leadership: TEAM_MEMBERS.filter((m) =>
            ["CEO", "COO", "CTO", "CFO"].some((role) => m.role.includes(role)),
        ),
        Engineering: TEAM_MEMBERS.filter(
            (m) =>
                m.department === "Engineering" || m.role.includes("Engineer"),
        ),
        "Project Management": TEAM_MEMBERS.filter((m) =>
            m.role.includes("Project Manager"),
        ),
        Operations: TEAM_MEMBERS.filter(
            (m) => m.department === "Operations" && !m.role.includes("COO"),
        ),
    };

    const departmentNames = Object.keys(departments);

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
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
                        backgroundImage: `linear-gradient(rgba(55, 71, 79, 0.85), rgba(38, 50, 56, 0.85)), url(${IMAGES.hero2})`,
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
                            Meet Our{" "}
                            <Box
                                component="span"
                                sx={{ color: "primary.main" }}
                            >
                                Team
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Industry-leading professionals dedicated to building
                            excellence
                        </Typography>
                    </Container>
                </Box>

                {/* Org Chart Preview */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Paper
                        elevation={4}
                        sx={{
                            p: 4,
                            textAlign: "center",
                            background:
                                "linear-gradient(135deg, #D84315 0%, #BF360C 100%)",
                            color: "white",
                            borderRadius: 3,
                            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                            "&:hover": {
                                transform: "translateY(-8px)",
                                boxShadow: "0 16px 32px rgba(216, 67, 21, 0.4)",
                            },
                        }}
                    >
                        <AccountTreeIcon sx={{ fontSize: 60, mb: 2 }} />
                        <Typography
                            variant="h4"
                            sx={{ fontWeight: 700, mb: 2 }}
                        >
                            Organization Structure
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ mb: 3, opacity: 0.9 }}
                        >
                            Our team consists of {TEAM_MEMBERS.length}+
                            dedicated professionals across{" "}
                            {departmentNames.length} departments
                        </Typography>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                gap: 2,
                                flexWrap: "wrap",
                            }}
                        >
                            {departmentNames.map((dept, index) => (
                                <Chip
                                    key={index}
                                    label={`${dept}: ${departments[dept].length}`}
                                    sx={{
                                        bgcolor: "white",
                                        color: "primary.main",
                                        fontWeight: 700,
                                        fontSize: "1rem",
                                        px: 2,
                                        py: 3,
                                    }}
                                />
                            ))}
                        </Box>
                    </Paper>
                </Container>

                {/* Department Structure with Tabs */}
                <Container maxWidth="lg" sx={{ py: 6 }}>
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
                        Our Departments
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
                                px: 4,
                                transition:
                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                "&:hover": {
                                    transform: "translateY(-4px)",
                                    color: "primary.main",
                                },
                            },
                            "& .MuiTabs-indicator": {
                                height: 4,
                                borderRadius: 2,
                            },
                        }}
                    >
                        {departmentNames.map((dept, index) => (
                            <Tab key={index} label={dept} />
                        ))}
                    </Tabs>

                    <Grid container spacing={4}>
                        {departments[departmentNames[activeTab]].map(
                            (member, index) => (
                                <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                                    <Card
                                        sx={{
                                            height: "100%",
                                            transition:
                                                "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                                            position: "relative",
                                            overflow: "visible",
                                            "&:hover": {
                                                transform:
                                                    "translateY(-16px) scale(1.02)",
                                                boxShadow:
                                                    "0 24px 48px rgba(0,0,0,0.25)",
                                                "& .member-avatar": {
                                                    transform: "scale(1.15)",
                                                    boxShadow:
                                                        "0 12px 24px rgba(216, 67, 21, 0.5)",
                                                },
                                                "& .social-icons": {
                                                    opacity: 1,
                                                    transform: "translateY(0)",
                                                },
                                            },
                                        }}
                                    >
                                        <CardContent
                                            sx={{ textAlign: "center", pt: 8 }}
                                        >
                                            <Avatar
                                                className="member-avatar"
                                                src={member.image}
                                                sx={{
                                                    width: 140,
                                                    height: 140,
                                                    margin: "-100px auto 16px",
                                                    border: "6px solid white",
                                                    boxShadow:
                                                        "0 8px 16px rgba(0,0,0,0.2)",
                                                    transition:
                                                        "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    position: "relative",
                                                    zIndex: 1,
                                                }}
                                            />
                                            <Typography
                                                variant="h5"
                                                sx={{ fontWeight: 700, mb: 1 }}
                                            >
                                                {member.name}
                                            </Typography>
                                            <Typography
                                                variant="body1"
                                                color="primary"
                                                sx={{ fontWeight: 600, mb: 1 }}
                                            >
                                                {member.role}
                                            </Typography>
                                            {member.specialization && (
                                                <Chip
                                                    label={
                                                        member.specialization
                                                    }
                                                    size="small"
                                                    sx={{ mb: 2 }}
                                                />
                                            )}
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ mb: 3 }}
                                            >
                                                {member.bio}
                                            </Typography>
                                            <Box
                                                className="social-icons"
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "center",
                                                    gap: 1,
                                                    opacity: 0,
                                                    transform:
                                                        "translateY(10px)",
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                }}
                                            >
                                                <IconButton
                                                    size="small"
                                                    sx={{
                                                        bgcolor: "primary.main",
                                                        color: "white",
                                                        "&:hover": {
                                                            bgcolor:
                                                                "primary.dark",
                                                            transform:
                                                                "translateY(-4px)",
                                                            boxShadow:
                                                                "0 4px 8px rgba(216, 67, 21, 0.4)",
                                                        },
                                                        transition:
                                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    }}
                                                >
                                                    <LinkedInIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    sx={{
                                                        bgcolor: "primary.main",
                                                        color: "white",
                                                        "&:hover": {
                                                            bgcolor:
                                                                "primary.dark",
                                                            transform:
                                                                "translateY(-4px)",
                                                            boxShadow:
                                                                "0 4px 8px rgba(216, 67, 21, 0.4)",
                                                        },
                                                        transition:
                                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    }}
                                                >
                                                    <TwitterIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    sx={{
                                                        bgcolor: "primary.main",
                                                        color: "white",
                                                        "&:hover": {
                                                            bgcolor:
                                                                "primary.dark",
                                                            transform:
                                                                "translateY(-4px)",
                                                            boxShadow:
                                                                "0 4px 8px rgba(216, 67, 21, 0.4)",
                                                        },
                                                        transition:
                                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    }}
                                                >
                                                    <EmailIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ),
                        )}
                    </Grid>
                </Container>

                {/* CTA Section */}
                <Box
                    sx={{
                        py: 10,
                        background:
                            "linear-gradient(135deg, #37474F 0%, #263238 100%)",
                        color: "white",
                        textAlign: "center",
                    }}
                >
                    <Container maxWidth="md">
                        <Typography
                            variant="h2"
                            sx={{ fontWeight: 700, mb: 3 }}
                        >
                            Join Our Team
                        </Typography>
                        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                            We're always looking for talented professionals to
                            join our growing team
                        </Typography>
                        <a
                            href="/design-three/careers"
                            style={{ textDecoration: "none" }}
                        >
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "primary.main",
                                    fontWeight: 700,
                                    cursor: "pointer",
                                    display: "inline-block",
                                    transition:
                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    "&:hover": {
                                        transform: "translateX(8px)",
                                        textDecoration: "underline",
                                    },
                                }}
                            >
                                View Open Positions →
                            </Typography>
                        </a>
                    </Container>
                </Box>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Team;
