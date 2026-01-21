import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Paper,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Avatar,
    Chip,
    Divider,
    LinearProgress,
} from "@mui/material";
import { themeTwo } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO, CERTIFICATIONS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import SecurityIcon from "@mui/icons-material/Security";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EngineeringIcon from "@mui/icons-material/Engineering";

const Safety = () => {
    const safetyProtocols = [
        {
            title: "Site Safety Management",
            items: [
                "Daily safety briefings before work begins",
                "Comprehensive hazard identification and risk assessment",
                "Regular safety inspections and audits",
                "Emergency response procedures and drills",
                "Incident reporting and investigation protocols",
            ],
        },
        {
            title: "Personal Protective Equipment (PPE)",
            items: [
                "Hard hats mandatory for all personnel",
                "Safety glasses and face shields where required",
                "High-visibility vests and safety footwear",
                "Respiratory protection for specific tasks",
                "Fall protection equipment for elevated work",
            ],
        },
        {
            title: "Training & Certification",
            items: [
                "OSHA 30-hour construction safety training",
                "First aid and CPR certification",
                "Equipment operation safety training",
                "Confined space entry training",
                "Scaffold and fall protection certification",
            ],
        },
        {
            title: "Equipment & Tools Safety",
            items: [
                "Regular inspection and maintenance schedules",
                "Lockout/tagout procedures",
                "Proper tool storage and handling",
                "Equipment operator certification required",
                "Guard and safety device compliance",
            ],
        },
    ];

    const safetyStats = [
        {
            label: "Zero Fatalities",
            value: "0",
            period: "Last 10 Years",
            color: "success.main",
        },
        {
            label: "Lost Time Incidents",
            value: "0.8",
            period: "Per 200,000 hours",
            color: "primary.main",
        },
        {
            label: "Safety Training Hours",
            value: "5000+",
            period: "Annually",
            color: "secondary.main",
        },
        {
            label: "Safety Compliance Rate",
            value: "99.8%",
            period: "2023",
            color: "warning.main",
        },
    ];

    const oshaCompliance = [
        { standard: "OSHA 1926 - Construction Standards", compliance: 100 },
        { standard: "Fall Protection (1926.501)", compliance: 100 },
        { standard: "Scaffolding (1926.451)", compliance: 100 },
        { standard: "Electrical Safety (1926.400)", compliance: 98 },
        { standard: "Excavation Safety (1926.650)", compliance: 100 },
        { standard: "PPE Requirements (1926.95)", compliance: 100 },
    ];

    const certificationsList =
        CERTIFICATIONS.length > 0
            ? CERTIFICATIONS
            : [
                  {
                      id: 1,
                      name: "ISO 45001:2018",
                      description: "Occupational Health and Safety Management",
                      issuer: "International Organization for Standardization",
                      validUntil: "2025",
                  },
                  {
                      id: 2,
                      name: "OSHA VPP",
                      description: "Voluntary Protection Program",
                      issuer: "Occupational Safety and Health Administration",
                      validUntil: "2024",
                  },
                  {
                      id: 3,
                      name: "LEED Safety",
                      description: "Sustainable Construction Safety",
                      issuer: "U.S. Green Building Council",
                      validUntil: "2025",
                  },
                  {
                      id: 4,
                      name: "NFPA 70E",
                      description: "Electrical Safety in the Workplace",
                      issuer: "National Fire Protection Association",
                      validUntil: "2024",
                  },
              ];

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
                        <HealthAndSafetyIcon sx={{ fontSize: 80, mb: 2 }} />
                        <Typography
                            variant="h2"
                            component="h1"
                            gutterBottom
                            sx={{ fontWeight: 700 }}
                        >
                            Safety First, Always
                        </Typography>
                        <Typography variant="h5" sx={{ opacity: 0.95 }}>
                            Commitment to Zero Incidents and Maximum Protection
                        </Typography>
                    </Container>
                </Box>

                {/* Safety Mission */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Paper
                        elevation={3}
                        sx={{
                            p: 5,
                            borderLeft: 6,
                            borderColor: "primary.main",
                        }}
                    >
                        <Typography
                            variant="h4"
                            gutterBottom
                            sx={{ fontWeight: 700, color: "primary.main" }}
                        >
                            Our Safety Mission
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ lineHeight: 1.8, fontSize: "1.1rem" }}
                        >
                            At {COMPANY_INFO.name}, safety is not just a
                            priority—it's a core value that guides everything we
                            do. We are committed to providing a safe and healthy
                            work environment for our employees, subcontractors,
                            and the communities we serve. Our goal is zero
                            incidents, and we achieve this through comprehensive
                            training, strict adherence to safety protocols, and
                            a culture where every team member is empowered to
                            speak up about safety concerns.
                        </Typography>
                    </Paper>
                </Container>

                {/* Safety Statistics */}
                <Box sx={{ bgcolor: "grey.50", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 6 }}
                        >
                            Safety Performance Metrics
                        </Typography>
                        <Grid container spacing={4}>
                            {safetyStats.map((stat, index) => (
                                <Grid
                                    item
                                    size={{ xs: 12, sm: 6, md: 3 }}
                                    key={index}
                                >
                                    <Card
                                        elevation={2}
                                        sx={{
                                            textAlign: "center",
                                            p: 3,
                                            transition: "all 0.3s",
                                            "&:hover": {
                                                transform: "translateY(-4px)",
                                                boxShadow: 6,
                                            },
                                        }}
                                    >
                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontWeight: 700,
                                                color: stat.color,
                                                mb: 1,
                                            }}
                                        >
                                            {stat.value}
                                        </Typography>
                                        <Typography
                                            variant="h6"
                                            gutterBottom
                                            sx={{ fontWeight: 600 }}
                                        >
                                            {stat.label}
                                        </Typography>
                                        <Chip
                                            label={stat.period}
                                            size="small"
                                            sx={{
                                                bgcolor: stat.color,
                                                color: "white",
                                            }}
                                        />
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Safety Protocols */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: 2 }}
                    >
                        Safety Protocols & Procedures
                    </Typography>
                    <Typography
                        variant="h6"
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 6 }}
                    >
                        Comprehensive guidelines ensuring the safety of everyone
                        on site
                    </Typography>
                    <Grid container spacing={4}>
                        {safetyProtocols.map((protocol, index) => (
                            <Grid item size={{ xs: 12, md: 6 }} key={index}>
                                <Card
                                    elevation={2}
                                    sx={{
                                        height: "100%",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 6,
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
                                            <Avatar
                                                sx={{
                                                    bgcolor: "primary.main",
                                                    width: 48,
                                                    height: 48,
                                                    mr: 2,
                                                }}
                                            >
                                                <SecurityIcon />
                                            </Avatar>
                                            <Typography
                                                variant="h5"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {protocol.title}
                                            </Typography>
                                        </Box>
                                        <Divider sx={{ mb: 2 }} />
                                        <List>
                                            {protocol.items.map((item, idx) => (
                                                <ListItem
                                                    key={idx}
                                                    sx={{ py: 0.5 }}
                                                >
                                                    <ListItemIcon
                                                        sx={{ minWidth: 36 }}
                                                    >
                                                        <CheckCircleIcon
                                                            sx={{
                                                                color: "success.main",
                                                                fontSize: 20,
                                                            }}
                                                        />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        primary={item}
                                                        primaryTypographyProps={{
                                                            variant: "body2",
                                                        }}
                                                    />
                                                </ListItem>
                                            ))}
                                        </List>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* OSHA Compliance */}
                <Box sx={{ bgcolor: "primary.main", color: "white", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 2 }}
                        >
                            OSHA Compliance Standards
                        </Typography>
                        <Typography
                            variant="h6"
                            align="center"
                            sx={{ mb: 6, opacity: 0.95 }}
                        >
                            Exceeding industry safety requirements
                        </Typography>
                        <Grid container spacing={3}>
                            {oshaCompliance.map((item, index) => (
                                <Grid item size={{ xs: 12, md: 6 }} key={index}>
                                    <Paper sx={{ p: 3 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                mb: 1,
                                            }}
                                        >
                                            <Typography
                                                variant="body1"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {item.standard}
                                            </Typography>
                                            <Chip
                                                label={`${item.compliance}%`}
                                                color={
                                                    item.compliance === 100
                                                        ? "success"
                                                        : "warning"
                                                }
                                                sx={{ fontWeight: 700 }}
                                            />
                                        </Box>
                                        <LinearProgress
                                            variant="determinate"
                                            value={item.compliance}
                                            sx={{
                                                height: 8,
                                                borderRadius: 1,
                                                bgcolor: "grey.200",
                                                "& .MuiLinearProgress-bar": {
                                                    bgcolor:
                                                        item.compliance === 100
                                                            ? "success.main"
                                                            : "warning.main",
                                                },
                                            }}
                                        />
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Certifications */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: 2 }}
                    >
                        Safety Certifications & Accreditations
                    </Typography>
                    <Typography
                        variant="h6"
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 6 }}
                    >
                        Recognized for excellence in safety management
                    </Typography>
                    <Grid container spacing={4}>
                        {certificationsList.map((cert) => (
                            <Grid
                                item
                                size={{ xs: 12, sm: 6, md: 3 }}
                                key={cert.id}
                            >
                                <Card
                                    elevation={2}
                                    sx={{
                                        textAlign: "center",
                                        p: 3,
                                        height: "100%",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 6,
                                        },
                                    }}
                                >
                                    <Avatar
                                        sx={{
                                            bgcolor: "secondary.main",
                                            width: 80,
                                            height: 80,
                                            mx: "auto",
                                            mb: 2,
                                        }}
                                    >
                                        <VerifiedUserIcon
                                            sx={{ fontSize: 40 }}
                                        />
                                    </Avatar>
                                    <Typography
                                        variant="h6"
                                        gutterBottom
                                        sx={{ fontWeight: 600 }}
                                    >
                                        {cert.name}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        paragraph
                                    >
                                        {cert.description}
                                    </Typography>
                                    <Divider sx={{ my: 2 }} />
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Issued by: {cert.issuer}
                                    </Typography>
                                    <br />
                                    <Chip
                                        label={`Valid until ${cert.validUntil}`}
                                        size="small"
                                        color="primary"
                                        sx={{ mt: 1 }}
                                    />
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Safety Culture */}
                <Box sx={{ bgcolor: "grey.50", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 6 }}
                        >
                            Our Safety Culture
                        </Typography>
                        <Grid container spacing={4}>
                            {[
                                {
                                    icon: (
                                        <EngineeringIcon
                                            sx={{ fontSize: 48 }}
                                        />
                                    ),
                                    title: "Worker Empowerment",
                                    description:
                                        "Every worker has the authority to stop work if they identify an unsafe condition",
                                },
                                {
                                    icon: (
                                        <LocalHospitalIcon
                                            sx={{ fontSize: 48 }}
                                        />
                                    ),
                                    title: "Health & Wellness",
                                    description:
                                        "Comprehensive health programs including mental health support and wellness initiatives",
                                },
                                {
                                    icon: <WarningIcon sx={{ fontSize: 48 }} />,
                                    title: "Hazard Prevention",
                                    description:
                                        "Proactive hazard identification and elimination before incidents occur",
                                },
                                {
                                    icon: (
                                        <SecurityIcon sx={{ fontSize: 48 }} />
                                    ),
                                    title: "Continuous Improvement",
                                    description:
                                        "Regular safety audits and feedback loops to enhance our safety programs",
                                },
                            ].map((item, index) => (
                                <Grid
                                    item
                                    size={{ xs: 12, sm: 6, md: 3 }}
                                    key={index}
                                >
                                    <Card
                                        elevation={0}
                                        sx={{
                                            textAlign: "center",
                                            p: 3,
                                            height: "100%",
                                            bgcolor: "white",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                color: "primary.main",
                                                mb: 2,
                                            }}
                                        >
                                            {item.icon}
                                        </Box>
                                        <Typography
                                            variant="h6"
                                            gutterBottom
                                            sx={{ fontWeight: 600 }}
                                        >
                                            {item.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {item.description}
                                        </Typography>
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

export default Safety;
