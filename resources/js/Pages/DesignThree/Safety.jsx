import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Paper,
    LinearProgress,
    Tabs,
    Tab,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { IMAGES } from "../../constants/images";
import SecurityIcon from "@mui/icons-material/Security";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import SchoolIcon from "@mui/icons-material/School";
import AssessmentIcon from "@mui/icons-material/Assessment";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

const Safety = () => {
    const [activeTab, setActiveTab] = useState(0);

    const safetyMetrics = [
        { label: "Safety Compliance Rate", value: 98, color: "success" },
        { label: "Training Completion", value: 100, color: "primary" },
        { label: "Equipment Safety", value: 96, color: "success" },
        { label: "Incident Response Time", value: 92, color: "warning" },
    ];

    const incidentReports = [
        {
            date: "2024-01-15",
            type: "Minor",
            description: "Slippery surface - resolved",
            status: "Closed",
            severity: "Low",
        },
        {
            date: "2024-01-10",
            type: "Near Miss",
            description: "Falling object avoided",
            status: "Closed",
            severity: "Medium",
        },
        {
            date: "2024-01-05",
            type: "Equipment",
            description: "Safety guard inspection",
            status: "Closed",
            severity: "Low",
        },
        {
            date: "2023-12-28",
            type: "Minor",
            description: "First aid required",
            status: "Closed",
            severity: "Low",
        },
    ];

    const trainingPrograms = [
        {
            title: "OSHA 30-Hour Construction",
            duration: "4 weeks",
            participants: 245,
            completion: 100,
            nextSession: "Feb 15, 2024",
        },
        {
            title: "Fall Protection Certification",
            duration: "2 days",
            participants: 180,
            completion: 98,
            nextSession: "Feb 20, 2024",
        },
        {
            title: "Heavy Equipment Safety",
            duration: "1 week",
            participants: 120,
            completion: 100,
            nextSession: "Feb 25, 2024",
        },
        {
            title: "Emergency Response Training",
            duration: "3 days",
            participants: 300,
            completion: 99,
            nextSession: "Mar 1, 2024",
        },
    ];

    const complianceItems = [
        {
            category: "OSHA Standards",
            status: "Compliant",
            lastAudit: "Jan 2024",
            nextAudit: "Jul 2024",
        },
        {
            category: "EPA Regulations",
            status: "Compliant",
            lastAudit: "Dec 2023",
            nextAudit: "Jun 2024",
        },
        {
            category: "Local Building Codes",
            status: "Compliant",
            lastAudit: "Jan 2024",
            nextAudit: "Apr 2024",
        },
        {
            category: "Fire Safety",
            status: "Compliant",
            lastAudit: "Nov 2023",
            nextAudit: "May 2024",
        },
        {
            category: "Equipment Certification",
            status: "Compliant",
            lastAudit: "Jan 2024",
            nextAudit: "Mar 2024",
        },
    ];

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
                        backgroundImage: `linear-gradient(rgba(55, 71, 79, 0.9), rgba(38, 50, 56, 0.9)), url(${IMAGES.hero3})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundAttachment: "fixed",
                    }}
                >
                    <Container maxWidth="lg">
                        <SecurityIcon
                            sx={{ fontSize: 80, color: "primary.main", mb: 2 }}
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
                            Safety{" "}
                            <Box
                                component="span"
                                sx={{ color: "primary.main" }}
                            >
                                First
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Our commitment to zero accidents drives everything
                            we do
                        </Typography>
                    </Container>
                </Box>

                {/* Interactive Safety Dashboard */}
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
                        Safety Dashboard
                    </Typography>
                    <Grid container spacing={4}>
                        {safetyMetrics.map((metric, index) => (
                            <Grid
                                item
                                size={{ xs: 12, sm: 6, md: 3 }}
                                key={index}
                            >
                                <Card
                                    sx={{
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateY(-12px)",
                                            boxShadow:
                                                "0 20px 40px rgba(0,0,0,0.2)",
                                        },
                                    }}
                                >
                                    <CardContent>
                                        <Typography
                                            variant="h6"
                                            sx={{ mb: 2, fontWeight: 600 }}
                                        >
                                            {metric.label}
                                        </Typography>
                                        <Typography
                                            variant="h3"
                                            color="primary"
                                            sx={{ fontWeight: 700, mb: 2 }}
                                        >
                                            {metric.value}%
                                        </Typography>
                                        <LinearProgress
                                            variant="determinate"
                                            value={metric.value}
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

                {/* Tabbed Content */}
                <Box sx={{ py: 8, bgcolor: "grey.50" }}>
                    <Container maxWidth="lg">
                        <Tabs
                            value={activeTab}
                            onChange={handleTabChange}
                            centered
                            sx={{
                                mb: 6,
                                "& .MuiTab-root": {
                                    fontSize: "1.1rem",
                                    fontWeight: 600,
                                    transition:
                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        color: "primary.main",
                                    },
                                },
                            }}
                        >
                            <Tab
                                icon={<AssessmentIcon />}
                                label="Incident Reports"
                                iconPosition="start"
                            />
                            <Tab
                                icon={<SchoolIcon />}
                                label="Training Programs"
                                iconPosition="start"
                            />
                            <Tab
                                icon={<VerifiedUserIcon />}
                                label="Compliance"
                                iconPosition="start"
                            />
                        </Tabs>

                        {/* Incident Reports Tab */}
                        {activeTab === 0 && (
                            <TableContainer
                                component={Paper}
                                elevation={4}
                                sx={{
                                    transition:
                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    "&:hover": {
                                        boxShadow:
                                            "0 12px 24px rgba(0,0,0,0.15)",
                                    },
                                }}
                            >
                                <Table>
                                    <TableHead>
                                        <TableRow
                                            sx={{ bgcolor: "primary.main" }}
                                        >
                                            <TableCell
                                                sx={{
                                                    color: "white",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Date
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    color: "white",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Type
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    color: "white",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Description
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    color: "white",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Severity
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    color: "white",
                                                    fontWeight: 700,
                                                }}
                                            >
                                                Status
                                            </TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {incidentReports.map(
                                            (report, index) => (
                                                <TableRow
                                                    key={index}
                                                    sx={{
                                                        "&:hover": {
                                                            bgcolor:
                                                                "primary.light",
                                                            transform:
                                                                "scale(1.01)",
                                                            cursor: "pointer",
                                                        },
                                                        transition:
                                                            "all 0.2s ease",
                                                    }}
                                                >
                                                    <TableCell>
                                                        {report.date}
                                                    </TableCell>
                                                    <TableCell>
                                                        {report.type}
                                                    </TableCell>
                                                    <TableCell>
                                                        {report.description}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Chip
                                                            label={
                                                                report.severity
                                                            }
                                                            size="small"
                                                            color={
                                                                report.severity ===
                                                                "Low"
                                                                    ? "success"
                                                                    : "warning"
                                                            }
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Chip
                                                            label={
                                                                report.status
                                                            }
                                                            size="small"
                                                            color="success"
                                                            icon={
                                                                <CheckCircleIcon />
                                                            }
                                                        />
                                                    </TableCell>
                                                </TableRow>
                                            ),
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}

                        {/* Training Programs Tab */}
                        {activeTab === 1 && (
                            <Grid container spacing={4}>
                                {trainingPrograms.map((program, index) => (
                                    <Grid
                                        item
                                        size={{ xs: 12, md: 6 }}
                                        key={index}
                                    >
                                        <Card
                                            sx={{
                                                transition:
                                                    "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    transform:
                                                        "translateY(-8px)",
                                                    boxShadow:
                                                        "0 16px 32px rgba(0,0,0,0.2)",
                                                },
                                            }}
                                        >
                                            <CardContent>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        mb: 2,
                                                    }}
                                                >
                                                    <SchoolIcon
                                                        sx={{
                                                            fontSize: 40,
                                                            color: "primary.main",
                                                            mr: 2,
                                                        }}
                                                    />
                                                    <Box sx={{ flex: 1 }}>
                                                        <Typography
                                                            variant="h5"
                                                            sx={{
                                                                fontWeight: 700,
                                                            }}
                                                        >
                                                            {program.title}
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Duration:{" "}
                                                            {program.duration}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                                <Grid
                                                    container
                                                    spacing={2}
                                                    sx={{ mb: 2 }}
                                                >
                                                    <Grid item size={{ xs: 6 }}>
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Participants
                                                        </Typography>
                                                        <Typography
                                                            variant="h6"
                                                            sx={{
                                                                fontWeight: 700,
                                                            }}
                                                        >
                                                            {
                                                                program.participants
                                                            }
                                                        </Typography>
                                                    </Grid>
                                                    <Grid item size={{ xs: 6 }}>
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Completion Rate
                                                        </Typography>
                                                        <Typography
                                                            variant="h6"
                                                            sx={{
                                                                fontWeight: 700,
                                                                color: "success.main",
                                                            }}
                                                        >
                                                            {program.completion}
                                                            %
                                                        </Typography>
                                                    </Grid>
                                                </Grid>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={program.completion}
                                                    sx={{
                                                        height: 10,
                                                        borderRadius: 5,
                                                        mb: 2,
                                                        bgcolor: "grey.200",
                                                    }}
                                                />
                                                <Chip
                                                    label={`Next Session: ${program.nextSession}`}
                                                    color="primary"
                                                    size="small"
                                                />
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>
                        )}

                        {/* Compliance Tab */}
                        {activeTab === 2 && (
                            <Paper elevation={4}>
                                <List>
                                    {complianceItems.map((item, index) => (
                                        <ListItem
                                            key={index}
                                            sx={{
                                                borderBottom:
                                                    index <
                                                    complianceItems.length - 1
                                                        ? "1px solid"
                                                        : "none",
                                                borderColor: "divider",
                                                py: 3,
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    bgcolor: "grey.50",
                                                    transform:
                                                        "translateX(8px)",
                                                },
                                            }}
                                        >
                                            <ListItemIcon>
                                                <VerifiedUserIcon
                                                    sx={{
                                                        fontSize: 40,
                                                        color: "success.main",
                                                    }}
                                                />
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={
                                                    <Typography
                                                        variant="h6"
                                                        sx={{ fontWeight: 600 }}
                                                    >
                                                        {item.category}
                                                    </Typography>
                                                }
                                                secondary={
                                                    <Box sx={{ mt: 1 }}>
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Last Audit:{" "}
                                                            {item.lastAudit} •
                                                            Next Audit:{" "}
                                                            {item.nextAudit}
                                                        </Typography>
                                                    </Box>
                                                }
                                            />
                                            <Chip
                                                label={item.status}
                                                color="success"
                                                icon={<CheckCircleIcon />}
                                                sx={{ fontWeight: 700 }}
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </Paper>
                        )}
                    </Container>
                </Box>

                {/* Safety Commitment Section */}
                <Box
                    sx={{
                        py: 10,
                        background:
                            "linear-gradient(135deg, #D84315 0%, #BF360C 100%)",
                        color: "white",
                        textAlign: "center",
                    }}
                >
                    <Container maxWidth="md">
                        <SecurityIcon sx={{ fontSize: 80, mb: 2 }} />
                        <Typography
                            variant="h2"
                            sx={{ fontWeight: 700, mb: 3 }}
                        >
                            Zero Accidents Goal
                        </Typography>
                        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                            We're committed to maintaining the highest safety
                            standards in the industry. Every team member goes
                            home safe, every day.
                        </Typography>
                        <Grid container spacing={4} justifyContent="center">
                            <Grid item size={{ xs: 6, md: 3 }}>
                                <Typography
                                    variant="h3"
                                    sx={{ fontWeight: 700 }}
                                >
                                    1000+
                                </Typography>
                                <Typography variant="body1">
                                    Days Without LTI
                                </Typography>
                            </Grid>
                            <Grid item size={{ xs: 6, md: 3 }}>
                                <Typography
                                    variant="h3"
                                    sx={{ fontWeight: 700 }}
                                >
                                    100%
                                </Typography>
                                <Typography variant="body1">
                                    Training Completion
                                </Typography>
                            </Grid>
                            <Grid item size={{ xs: 6, md: 3 }}>
                                <Typography
                                    variant="h3"
                                    sx={{ fontWeight: 700 }}
                                >
                                    24/7
                                </Typography>
                                <Typography variant="body1">
                                    Safety Monitoring
                                </Typography>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Safety;
