import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    TextField,
    Button,
    Stepper,
    Step,
    StepLabel,
    Paper,
    IconButton,
    Fab,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ChatIcon from "@mui/icons-material/Chat";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const Contact = () => {
    const [activeStep, setActiveStep] = useState(0);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        timeline: "",
        message: "",
    });

    const steps = ["Contact Info", "Project Details", "Message"];

    const offices = [
        {
            name: "Headquarters",
            address: COMPANY_INFO.address,
            phone: COMPANY_INFO.phone,
            email: COMPANY_INFO.email,
            image: IMAGES.hero1,
        },
        {
            name: "West Coast Office",
            address: "456 Pacific Ave, Los Angeles, CA 90012",
            phone: "+1 (310) 555-7890",
            email: "west@constructionco.com",
            image: IMAGES.hero2,
        },
        {
            name: "International HQ",
            address: "789 Global Plaza, London, UK EC1A 1BB",
            phone: "+44 20 7123 4567",
            email: "uk@constructionco.com",
            image: IMAGES.hero3,
        },
    ];

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        // Handle form submission
    };

    const getStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <Grid container spacing={3}>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Company"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                            />
                        </Grid>
                    </Grid>
                );
            case 1:
                return (
                    <Grid container spacing={3}>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Project Type"
                                name="projectType"
                                select
                                SelectProps={{ native: true }}
                                value={formData.projectType}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select...</option>
                                <option value="commercial">Commercial</option>
                                <option value="residential">Residential</option>
                                <option value="infrastructure">
                                    Infrastructure
                                </option>
                                <option value="industrial">Industrial</option>
                            </TextField>
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Budget Range"
                                name="budget"
                                select
                                SelectProps={{ native: true }}
                                value={formData.budget}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select...</option>
                                <option value="<500k">&lt; $500K</option>
                                <option value="500k-1m">$500K - $1M</option>
                                <option value="1m-5m">$1M - $5M</option>
                                <option value="5m+">$5M+</option>
                            </TextField>
                        </Grid>
                        <Grid item size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Timeline"
                                name="timeline"
                                value={formData.timeline}
                                onChange={handleChange}
                                placeholder="e.g., 6 months, 1 year"
                                required
                            />
                        </Grid>
                    </Grid>
                );
            case 2:
                return (
                    <Grid container spacing={3}>
                        <Grid item size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Project Description"
                                name="message"
                                multiline
                                rows={6}
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your project..."
                                required
                            />
                        </Grid>
                    </Grid>
                );
            default:
                return "Unknown step";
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
                        height: "50vh",
                        display: "flex",
                        alignItems: "center",
                        backgroundImage: `linear-gradient(rgba(216, 67, 21, 0.9), rgba(191, 54, 12, 0.9)), url(${IMAGES.hero1})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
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
                            Get In{" "}
                            <Box component="span" sx={{ color: "#FFF3E0" }}>
                                Touch
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 600 }}
                        >
                            Let's discuss how we can bring your construction
                            project to life
                        </Typography>
                    </Container>
                </Box>

                {/* Multi-step Contact Form */}
                <Container maxWidth="md" sx={{ py: 8 }}>
                    <Paper elevation={8} sx={{ p: 4, borderRadius: 3 }}>
                        <Typography
                            variant="h4"
                            sx={{ fontWeight: 700, mb: 4, textAlign: "center" }}
                        >
                            Request a Quote
                        </Typography>
                        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                            {steps.map((label) => (
                                <Step key={label}>
                                    <StepLabel
                                        sx={{
                                            "& .MuiStepLabel-label": {
                                                fontWeight: 600,
                                            },
                                        }}
                                    >
                                        {label}
                                    </StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                        <form onSubmit={handleSubmit}>
                            <Box sx={{ minHeight: 250, mb: 4 }}>
                                {getStepContent(activeStep)}
                            </Box>
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                }}
                            >
                                <Button
                                    disabled={activeStep === 0}
                                    onClick={handleBack}
                                    startIcon={<ArrowBackIcon />}
                                    variant="outlined"
                                    size="large"
                                    sx={{
                                        transition:
                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateX(-8px)",
                                        },
                                    }}
                                >
                                    Back
                                </Button>
                                {activeStep === steps.length - 1 ? (
                                    <Button
                                        variant="contained"
                                        size="large"
                                        type="submit"
                                        sx={{
                                            px: 4,
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateY(-4px)",
                                                boxShadow:
                                                    "0 8px 16px rgba(216, 67, 21, 0.4)",
                                            },
                                        }}
                                    >
                                        Submit Request
                                    </Button>
                                ) : (
                                    <Button
                                        variant="contained"
                                        size="large"
                                        onClick={handleNext}
                                        endIcon={<ArrowForwardIcon />}
                                        sx={{
                                            transition:
                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform: "translateX(8px)",
                                            },
                                        }}
                                    >
                                        Next
                                    </Button>
                                )}
                            </Box>
                        </form>
                    </Paper>
                </Container>

                {/* Office 3D Cards */}
                <Box sx={{ py: 8, bgcolor: "grey.50" }}>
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
                            Our Offices
                        </Typography>
                        <Grid container spacing={4}>
                            {offices.map((office, index) => (
                                <Grid item size={{ xs: 12, md: 4 }} key={index}>
                                    <Card
                                        sx={{
                                            height: "100%",
                                            perspective: "1000px",
                                            transition:
                                                "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                                            "&:hover": {
                                                transform:
                                                    "rotateY(5deg) translateY(-12px)",
                                                boxShadow:
                                                    "0 24px 48px rgba(0,0,0,0.3)",
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                height: 200,
                                                backgroundImage: `url(${office.image})`,
                                                backgroundSize: "cover",
                                                backgroundPosition: "center",
                                            }}
                                        />
                                        <CardContent>
                                            <Typography
                                                variant="h5"
                                                sx={{ fontWeight: 700, mb: 3 }}
                                            >
                                                {office.name}
                                            </Typography>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "flex-start",
                                                    mb: 2,
                                                }}
                                            >
                                                <LocationOnIcon
                                                    sx={{
                                                        color: "primary.main",
                                                        mr: 1,
                                                        mt: 0.5,
                                                    }}
                                                />
                                                <Typography variant="body2">
                                                    {office.address}
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    mb: 2,
                                                }}
                                            >
                                                <PhoneIcon
                                                    sx={{
                                                        color: "primary.main",
                                                        mr: 1,
                                                    }}
                                                />
                                                <Typography variant="body2">
                                                    {office.phone}
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <EmailIcon
                                                    sx={{
                                                        color: "primary.main",
                                                        mr: 1,
                                                    }}
                                                />
                                                <Typography variant="body2">
                                                    {office.email}
                                                </Typography>
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Live Chat Placeholder */}
                <Fab
                    color="primary"
                    sx={{
                        position: "fixed",
                        bottom: 32,
                        right: 32,
                        width: 70,
                        height: 70,
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": {
                            transform: "scale(1.1) rotate(5deg)",
                            boxShadow: "0 12px 24px rgba(216, 67, 21, 0.5)",
                        },
                    }}
                >
                    <ChatIcon sx={{ fontSize: 32 }} />
                </Fab>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Contact;
