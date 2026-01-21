import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    TextField,
    Button,
    Paper,
    Card,
    CardContent,
    Alert,
    Snackbar,
} from "@mui/material";
import { themeTwo } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SendIcon from "@mui/icons-material/Send";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [errors, setErrors] = useState({});
    const [openSnackbar, setOpenSnackbar] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: "",
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone is required";
        } else if (
            !/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(
                formData.phone,
            )
        ) {
            newErrors.phone = "Phone number is invalid";
        }

        if (!formData.subject.trim()) {
            newErrors.subject = "Subject is required";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        } else if (formData.message.trim().length < 10) {
            newErrors.message = "Message must be at least 10 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            // Simulate form submission
            console.log("Form submitted:", formData);
            setOpenSnackbar(true);
            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });
        }
    };

    const contactInfo = [
        {
            icon: <PhoneIcon sx={{ fontSize: 40 }} />,
            title: "Phone",
            content: COMPANY_INFO.phone,
            color: "primary.main",
        },
        {
            icon: <EmailIcon sx={{ fontSize: 40 }} />,
            title: "Email",
            content: COMPANY_INFO.email,
            color: "secondary.main",
        },
        {
            icon: <LocationOnIcon sx={{ fontSize: 40 }} />,
            title: "Address",
            content: COMPANY_INFO.address,
            color: "success.main",
        },
        {
            icon: <AccessTimeIcon sx={{ fontSize: 40 }} />,
            title: "Business Hours",
            content: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM",
            color: "warning.main",
        },
    ];

    const officeLocations = [
        {
            name: "Main Office",
            address: "123 Construction Ave, Building City, BC 12345",
            phone: "(555) 123-4567",
            hours: "Mon-Fri: 8AM-6PM",
        },
        {
            name: "East Branch",
            address: "456 Builder Street, East Town, ET 67890",
            phone: "(555) 234-5678",
            hours: "Mon-Fri: 8AM-5PM",
        },
        {
            name: "West Branch",
            address: "789 Developer Road, West City, WC 11223",
            phone: "(555) 345-6789",
            hours: "Mon-Sat: 9AM-6PM",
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
                        <Typography
                            variant="h2"
                            component="h1"
                            gutterBottom
                            sx={{ fontWeight: 700 }}
                        >
                            Contact Us
                        </Typography>
                        <Typography variant="h5" sx={{ opacity: 0.95 }}>
                            Get in Touch - We're Here to Help
                        </Typography>
                    </Container>
                </Box>

                {/* Contact Info Cards */}
                <Container
                    maxWidth="lg"
                    sx={{ mt: -4, mb: 8, position: "relative", zIndex: 1 }}
                >
                    <Grid container spacing={3}>
                        {contactInfo.map((info, index) => (
                            <Grid
                                item
                                size={{ xs: 12, sm: 6, md: 3 }}
                                key={index}
                            >
                                <Card
                                    elevation={4}
                                    sx={{
                                        textAlign: "center",
                                        p: 3,
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 8,
                                        },
                                    }}
                                >
                                    <Box sx={{ color: info.color, mb: 2 }}>
                                        {info.icon}
                                    </Box>
                                    <Typography
                                        variant="h6"
                                        gutterBottom
                                        sx={{ fontWeight: 600 }}
                                    >
                                        {info.title}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        {info.content}
                                    </Typography>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Contact Form & Map */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={6}>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Typography
                                variant="h4"
                                gutterBottom
                                sx={{ fontWeight: 700 }}
                            >
                                Send Us a Message
                            </Typography>
                            <Typography
                                variant="body1"
                                color="text.secondary"
                                paragraph
                            >
                                Fill out the form below and we'll get back to
                                you within 24 hours.
                            </Typography>
                            <Paper elevation={2} sx={{ p: 4 }}>
                                <form onSubmit={handleSubmit}>
                                    <Grid container spacing={3}>
                                        <Grid item size={{ xs: 12, sm: 6 }}>
                                            <TextField
                                                fullWidth
                                                label="Your Name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                error={!!errors.name}
                                                helperText={errors.name}
                                                required
                                            />
                                        </Grid>
                                        <Grid item size={{ xs: 12, sm: 6 }}>
                                            <TextField
                                                fullWidth
                                                label="Email Address"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                error={!!errors.email}
                                                helperText={errors.email}
                                                required
                                            />
                                        </Grid>
                                        <Grid item size={{ xs: 12, sm: 6 }}>
                                            <TextField
                                                fullWidth
                                                label="Phone Number"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                error={!!errors.phone}
                                                helperText={errors.phone}
                                                required
                                            />
                                        </Grid>
                                        <Grid item size={{ xs: 12, sm: 6 }}>
                                            <TextField
                                                fullWidth
                                                label="Subject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                error={!!errors.subject}
                                                helperText={errors.subject}
                                                required
                                            />
                                        </Grid>
                                        <Grid item size={{ xs: 12 }}>
                                            <TextField
                                                fullWidth
                                                label="Your Message"
                                                name="message"
                                                multiline
                                                rows={6}
                                                value={formData.message}
                                                onChange={handleChange}
                                                error={!!errors.message}
                                                helperText={errors.message}
                                                required
                                            />
                                        </Grid>
                                        <Grid item size={{ xs: 12 }}>
                                            <Button
                                                type="submit"
                                                variant="contained"
                                                size="large"
                                                endIcon={<SendIcon />}
                                                fullWidth
                                                sx={{ py: 1.5 }}
                                            >
                                                Send Message
                                            </Button>
                                        </Grid>
                                    </Grid>
                                </form>
                            </Paper>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Typography
                                variant="h4"
                                gutterBottom
                                sx={{ fontWeight: 700 }}
                            >
                                Find Us Here
                            </Typography>
                            <Typography
                                variant="body1"
                                color="text.secondary"
                                paragraph
                            >
                                Visit our offices or view our location on the
                                map.
                            </Typography>
                            <Box
                                sx={{
                                    width: "100%",
                                    height: 400,
                                    bgcolor: "grey.200",
                                    borderRadius: 2,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    mb: 3,
                                }}
                            >
                                <Typography variant="h6" color="text.secondary">
                                    Map Placeholder - Integrate Google Maps API
                                </Typography>
                            </Box>
                            <Alert severity="info" sx={{ borderRadius: 2 }}>
                                <Typography
                                    variant="body2"
                                    sx={{ fontWeight: 600 }}
                                >
                                    Emergency Contact Available 24/7
                                </Typography>
                                <Typography variant="body2">
                                    For urgent construction emergencies, call:
                                    (555) 999-9999
                                </Typography>
                            </Alert>
                        </Grid>
                    </Grid>
                </Container>

                {/* Office Locations */}
                <Box sx={{ bgcolor: "grey.50", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 6 }}
                        >
                            Our Office Locations
                        </Typography>
                        <Grid container spacing={4}>
                            {officeLocations.map((location, index) => (
                                <Grid item size={{ xs: 12, md: 4 }} key={index}>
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
                                        <CardContent sx={{ p: 3 }}>
                                            <Typography
                                                variant="h5"
                                                gutterBottom
                                                sx={{
                                                    fontWeight: 600,
                                                    color: "primary.main",
                                                }}
                                            >
                                                {location.name}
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
                                                        mr: 1,
                                                        color: "text.secondary",
                                                    }}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {location.address}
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
                                                        mr: 1,
                                                        color: "text.secondary",
                                                    }}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {location.phone}
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <AccessTimeIcon
                                                    sx={{
                                                        mr: 1,
                                                        color: "text.secondary",
                                                    }}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {location.hours}
                                                </Typography>
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                <Snackbar
                    open={openSnackbar}
                    autoHideDuration={6000}
                    onClose={() => setOpenSnackbar(false)}
                    anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                >
                    <Alert
                        onClose={() => setOpenSnackbar(false)}
                        severity="success"
                        sx={{ width: "100%" }}
                    >
                        Thank you for your message! We'll get back to you soon.
                    </Alert>
                </Snackbar>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Contact;
