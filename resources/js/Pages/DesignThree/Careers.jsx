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
    Chip,
    MenuItem,
    Paper,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { CAREER_POSITIONS, COMPANY_INFO } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import WorkIcon from "@mui/icons-material/Work";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import SchoolIcon from "@mui/icons-material/School";
import FlightIcon from "@mui/icons-material/Flight";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";

const Careers = () => {
    const [filter, setFilter] = useState({
        department: "",
        location: "",
        type: "",
    });
    const [selectedJob, setSelectedJob] = useState(null);
    const [activeStep, setActiveStep] = useState(0);
    const [applicationData, setApplicationData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        resume: null,
        coverLetter: "",
        experience: "",
        availability: "",
    });

    const steps = ["Personal Info", "Documents", "Details"];

    const benefits = [
        {
            icon: <HealthAndSafetyIcon />,
            title: "Health Insurance",
            description: "Comprehensive medical, dental, vision",
        },
        {
            icon: <AttachMoneyIcon />,
            title: "401(k) Matching",
            description: "Up to 6% employer match",
        },
        {
            icon: <FlightIcon />,
            title: "Paid Time Off",
            description: "4 weeks vacation + holidays",
        },
        {
            icon: <SchoolIcon />,
            title: "Education Support",
            description: "Tuition reimbursement program",
        },
        {
            icon: <FitnessCenterIcon />,
            title: "Wellness Program",
            description: "Gym membership & wellness stipend",
        },
        {
            icon: <WorkIcon />,
            title: "Career Growth",
            description: "Professional development opportunities",
        },
    ];

    const filteredJobs = CAREER_POSITIONS.filter((job) => {
        return (
            (filter.department === "" ||
                job.department === filter.department) &&
            (filter.location === "" || job.location === filter.location) &&
            (filter.type === "" || job.type === filter.type)
        );
    });

    const handleFilterChange = (e) => {
        setFilter({ ...filter, [e.target.name]: e.target.value });
    };

    const handleApplyClick = (job) => {
        setSelectedJob(job);
        setActiveStep(0);
    };

    const handleNext = () => {
        setActiveStep((prev) => prev + 1);
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    const handleInputChange = (e) => {
        setApplicationData({
            ...applicationData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Application submitted:", applicationData);
        setSelectedJob(null);
    };

    const getStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <Grid container spacing={3}>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="First Name"
                                name="firstName"
                                value={applicationData.firstName}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Last Name"
                                name="lastName"
                                value={applicationData.lastName}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Email"
                                name="email"
                                type="email"
                                value={applicationData.email}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6 }}>
                            <TextField
                                fullWidth
                                label="Phone"
                                name="phone"
                                value={applicationData.phone}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                    </Grid>
                );
            case 1:
                return (
                    <Grid container spacing={3}>
                        <Grid item size={{ xs: 12 }}>
                            <Button
                                variant="outlined"
                                component="label"
                                fullWidth
                                sx={{ py: 3 }}
                            >
                                Upload Resume (PDF)
                                <input type="file" hidden accept=".pdf" />
                            </Button>
                        </Grid>
                        <Grid item size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Cover Letter"
                                name="coverLetter"
                                multiline
                                rows={6}
                                value={applicationData.coverLetter}
                                onChange={handleInputChange}
                                placeholder="Tell us why you're interested in this position..."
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
                                label="Years of Experience"
                                name="experience"
                                select
                                value={applicationData.experience}
                                onChange={handleInputChange}
                                required
                            >
                                <MenuItem value="0-2">0-2 years</MenuItem>
                                <MenuItem value="3-5">3-5 years</MenuItem>
                                <MenuItem value="6-10">6-10 years</MenuItem>
                                <MenuItem value="10+">10+ years</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid item size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Availability"
                                name="availability"
                                value={applicationData.availability}
                                onChange={handleInputChange}
                                placeholder="e.g., Immediately, 2 weeks notice, etc."
                                required
                            />
                        </Grid>
                    </Grid>
                );
            default:
                return null;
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
                        backgroundImage: `linear-gradient(rgba(55, 71, 79, 0.9), rgba(38, 50, 56, 0.9)), url(${IMAGES.hero2})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundAttachment: "fixed",
                    }}
                >
                    <Container maxWidth="lg">
                        <WorkIcon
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
                            Build Your{" "}
                            <Box
                                component="span"
                                sx={{ color: "primary.main" }}
                            >
                                Career
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Join our team and help build the future of
                            construction
                        </Typography>
                    </Container>
                </Box>

                {/* Benefits Showcase */}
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
                        Employee Benefits
                    </Typography>
                    <Grid container spacing={3}>
                        {benefits.map((benefit, index) => (
                            <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        textAlign: "center",
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateY(-12px)",
                                            boxShadow:
                                                "0 20px 40px rgba(0,0,0,0.2)",
                                            bgcolor: "primary.main",
                                            color: "white",
                                            "& .benefit-icon": {
                                                color: "white",
                                                transform:
                                                    "scale(1.2) rotate(5deg)",
                                            },
                                        },
                                    }}
                                >
                                    <CardContent>
                                        <Box
                                            className="benefit-icon"
                                            sx={{
                                                fontSize: 60,
                                                color: "primary.main",
                                                mb: 2,
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                            }}
                                        >
                                            {benefit.icon}
                                        </Box>
                                        <Typography
                                            variant="h5"
                                            sx={{ fontWeight: 700, mb: 1 }}
                                        >
                                            {benefit.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ opacity: 0.8 }}
                                        >
                                            {benefit.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Job Listings */}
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
                            Open Positions
                        </Typography>

                        {/* Filters */}
                        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
                            <Grid container spacing={3}>
                                <Grid item size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        fullWidth
                                        label="Department"
                                        name="department"
                                        select
                                        value={filter.department}
                                        onChange={handleFilterChange}
                                    >
                                        <MenuItem value="">
                                            All Departments
                                        </MenuItem>
                                        <MenuItem value="Engineering">
                                            Engineering
                                        </MenuItem>
                                        <MenuItem value="Operations">
                                            Operations
                                        </MenuItem>
                                        <MenuItem value="Project Management">
                                            Project Management
                                        </MenuItem>
                                        <MenuItem value="Safety">
                                            Safety
                                        </MenuItem>
                                    </TextField>
                                </Grid>
                                <Grid item size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        fullWidth
                                        label="Location"
                                        name="location"
                                        select
                                        value={filter.location}
                                        onChange={handleFilterChange}
                                    >
                                        <MenuItem value="">
                                            All Locations
                                        </MenuItem>
                                        <MenuItem value="New York">
                                            New York
                                        </MenuItem>
                                        <MenuItem value="Los Angeles">
                                            Los Angeles
                                        </MenuItem>
                                        <MenuItem value="Chicago">
                                            Chicago
                                        </MenuItem>
                                        <MenuItem value="Remote">
                                            Remote
                                        </MenuItem>
                                    </TextField>
                                </Grid>
                                <Grid item size={{ xs: 12, sm: 4 }}>
                                    <TextField
                                        fullWidth
                                        label="Job Type"
                                        name="type"
                                        select
                                        value={filter.type}
                                        onChange={handleFilterChange}
                                    >
                                        <MenuItem value="">All Types</MenuItem>
                                        <MenuItem value="Full-time">
                                            Full-time
                                        </MenuItem>
                                        <MenuItem value="Part-time">
                                            Part-time
                                        </MenuItem>
                                        <MenuItem value="Contract">
                                            Contract
                                        </MenuItem>
                                    </TextField>
                                </Grid>
                            </Grid>
                        </Paper>

                        <Typography
                            variant="h6"
                            sx={{ mb: 3, color: "text.secondary" }}
                        >
                            {filteredJobs.length} position
                            {filteredJobs.length !== 1 ? "s" : ""} available
                        </Typography>

                        <Grid container spacing={3}>
                            {filteredJobs.map((job, index) => (
                                <Grid item size={{ xs: 12 }} key={index}>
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
                                            <Grid
                                                container
                                                spacing={2}
                                                alignItems="center"
                                            >
                                                <Grid item size={{ xs: 12, md: 6 }}>
                                                    <Typography
                                                        variant="h5"
                                                        sx={{
                                                            fontWeight: 700,
                                                            mb: 1,
                                                        }}
                                                    >
                                                        {job.title}
                                                    </Typography>
                                                    <Box
                                                        sx={{
                                                            display: "flex",
                                                            gap: 1,
                                                            flexWrap: "wrap",
                                                            mb: 2,
                                                        }}
                                                    >
                                                        <Chip
                                                            label={
                                                                job.department
                                                            }
                                                            size="small"
                                                            color="primary"
                                                        />
                                                        <Chip
                                                            label={job.type}
                                                            size="small"
                                                        />
                                                    </Box>
                                                    <Box
                                                        sx={{
                                                            display: "flex",
                                                            gap: 2,
                                                            flexWrap: "wrap",
                                                        }}
                                                    >
                                                        <Box
                                                            sx={{
                                                                display: "flex",
                                                                alignItems:
                                                                    "center",
                                                                gap: 0.5,
                                                            }}
                                                        >
                                                            <LocationOnIcon
                                                                sx={{
                                                                    fontSize: 18,
                                                                    color: "text.secondary",
                                                                }}
                                                            />
                                                            <Typography
                                                                variant="body2"
                                                                color="text.secondary"
                                                            >
                                                                {job.location}
                                                            </Typography>
                                                        </Box>
                                                        <Box
                                                            sx={{
                                                                display: "flex",
                                                                alignItems:
                                                                    "center",
                                                                gap: 0.5,
                                                            }}
                                                        >
                                                            <AttachMoneyIcon
                                                                sx={{
                                                                    fontSize: 18,
                                                                    color: "text.secondary",
                                                                }}
                                                            />
                                                            <Typography
                                                                variant="body2"
                                                                color="text.secondary"
                                                            >
                                                                {job.salary}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Grid>
                                                <Grid item size={{ xs: 12, md: 4 }}>
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        {job.description.slice(
                                                            0,
                                                            100,
                                                        )}
                                                        ...
                                                    </Typography>
                                                </Grid>
                                                <Grid item size={{ xs: 12, md: 2 }}>
                                                    <Button
                                                        variant="contained"
                                                        fullWidth
                                                        onClick={() =>
                                                            handleApplyClick(
                                                                job,
                                                            )
                                                        }
                                                        sx={{
                                                            transition:
                                                                "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                            "&:hover": {
                                                                transform:
                                                                    "translateY(-4px)",
                                                            },
                                                        }}
                                                    >
                                                        Apply Now
                                                    </Button>
                                                </Grid>
                                            </Grid>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Application Form Modal */}
                {selectedJob && (
                    <Box
                        sx={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            bgcolor: "rgba(0,0,0,0.7)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            zIndex: 1300,
                            p: 2,
                        }}
                    >
                        <Paper
                            elevation={24}
                            sx={{
                                maxWidth: 700,
                                width: "100%",
                                maxHeight: "90vh",
                                overflow: "auto",
                                p: 4,
                                borderRadius: 3,
                            }}
                        >
                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, mb: 1 }}
                            >
                                Apply for {selectedJob.title}
                            </Typography>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mb: 4 }}
                            >
                                {selectedJob.department} •{" "}
                                {selectedJob.location}
                            </Typography>

                            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                                {steps.map((label) => (
                                    <Step key={label}>
                                        <StepLabel>{label}</StepLabel>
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
                                        onClick={() => setSelectedJob(null)}
                                        variant="outlined"
                                    >
                                        Cancel
                                    </Button>
                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <Button
                                            disabled={activeStep === 0}
                                            onClick={handleBack}
                                            startIcon={<ArrowBackIcon />}
                                        >
                                            Back
                                        </Button>
                                        {activeStep === steps.length - 1 ? (
                                            <Button
                                                variant="contained"
                                                type="submit"
                                                sx={{
                                                    transition:
                                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                    "&:hover": {
                                                        transform:
                                                            "translateY(-4px)",
                                                    },
                                                }}
                                            >
                                                Submit Application
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="contained"
                                                onClick={handleNext}
                                                endIcon={<ArrowForwardIcon />}
                                            >
                                                Next
                                            </Button>
                                        )}
                                    </Box>
                                </Box>
                            </form>
                        </Paper>
                    </Box>
                )}

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Careers;
