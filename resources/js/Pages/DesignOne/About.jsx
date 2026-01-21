import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Stack,
    Card,
    CardContent,
} from "@mui/material";
import { Link } from "@inertiajs/react";
import { ThemeProvider } from "@mui/material/styles";
import { themeOne } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

export default function About() {
    return (
        <ThemeProvider theme={themeOne}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: "100vh",
                }}
            >
                <Header showBackToHome={true}>
                    <Stack direction="row" spacing={3}>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one"
                        >
                            Home
                        </Button>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one/about"
                        >
                            About
                        </Button>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one/services"
                        >
                            Services
                        </Button>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one/projects"
                        >
                            Projects
                        </Button>
                        <Button
                            color="inherit"
                            component={Link}
                            href="/design-one/contact"
                        >
                            Contact
                        </Button>
                    </Stack>
                </Header>

                {/* Page Header */}
                <Box sx={{ bgcolor: "primary.main", color: "white", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h2"
                            sx={{ fontWeight: 300, mb: 2 }}
                        >
                            About Us
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 300, opacity: 0.9 }}
                        >
                            Learn about our company, mission, and values
                        </Typography>
                    </Container>
                </Box>

                {/* Company Overview */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={6}>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Typography
                                variant="h4"
                                gutterBottom
                                sx={{ fontWeight: 300 }}
                            >
                                Our Story
                            </Typography>
                            <Typography
                                variant="body1"
                                color="text.secondary"
                                paragraph
                                sx={{ lineHeight: 1.8 }}
                            >
                                {COMPANY_INFO.about.description}
                            </Typography>
                            <Typography
                                variant="body1"
                                color="text.secondary"
                                paragraph
                                sx={{ lineHeight: 1.8 }}
                            >
                                Founded in {COMPANY_INFO.founded}, we've been at
                                the forefront of the construction industry,
                                delivering innovative solutions and exceptional
                                quality on every project.
                            </Typography>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Box
                                component="img"
                                src={IMAGES.about.team}
                                alt="Our Team"
                                sx={{
                                    width: "100%",
                                    height: "400px",
                                    objectFit: "cover",
                                    borderRadius: 1,
                                }}
                            />
                        </Grid>
                    </Grid>
                </Container>

                {/* Mission & Vision */}
                <Box sx={{ bgcolor: "background.paper", py: 8 }}>
                    <Container maxWidth="lg">
                        <Grid container spacing={4}>
                            <Grid item size={{ xs: 12, md: 6 }}>
                                <Card sx={{ height: "100%", p: 3 }}>
                                    <Typography
                                        variant="h5"
                                        gutterBottom
                                        sx={{ fontWeight: 400 }}
                                    >
                                        Our Mission
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        color="text.secondary"
                                        sx={{ lineHeight: 1.8 }}
                                    >
                                        {COMPANY_INFO.about.mission}
                                    </Typography>
                                </Card>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }}>
                                <Card sx={{ height: "100%", p: 3 }}>
                                    <Typography
                                        variant="h5"
                                        gutterBottom
                                        sx={{ fontWeight: 400 }}
                                    >
                                        Our Vision
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        color="text.secondary"
                                        sx={{ lineHeight: 1.8 }}
                                    >
                                        {COMPANY_INFO.about.vision}
                                    </Typography>
                                </Card>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>

                {/* Core Values */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        sx={{ mb: 6, fontWeight: 300 }}
                    >
                        Our Core Values
                    </Typography>
                    <Grid container spacing={3}>
                        {COMPANY_INFO.about.values.map((value, index) => (
                            <Grid item size={{ xs: 12, md: 6 }} key={index}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "flex-start",
                                    }}
                                >
                                    <CheckCircleOutlineIcon
                                        sx={{
                                            color: "primary.main",
                                            mr: 2,
                                            mt: 0.5,
                                        }}
                                    />
                                    <Box>
                                        <Typography
                                            variant="h6"
                                            gutterBottom
                                            sx={{ fontWeight: 400 }}
                                        >
                                            {value.split(" - ")[0]}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {value.split(" - ")[1]}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Company Stats */}
                <Box sx={{ bgcolor: "primary.main", color: "white", py: 8 }}>
                    <Container maxWidth="lg">
                        <Grid container spacing={4}>
                            <Grid item size={{ xs: 12, md: 3 }}>
                                <Box sx={{ textAlign: "center" }}>
                                    <Typography
                                        variant="h3"
                                        sx={{ fontWeight: 300, mb: 1 }}
                                    >
                                        {COMPANY_INFO.stats.yearsExperience}+
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 300, opacity: 0.9 }}
                                    >
                                        Years of Excellence
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 3 }}>
                                <Box sx={{ textAlign: "center" }}>
                                    <Typography
                                        variant="h3"
                                        sx={{ fontWeight: 300, mb: 1 }}
                                    >
                                        {COMPANY_INFO.stats.projectsCompleted}+
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 300, opacity: 0.9 }}
                                    >
                                        Completed Projects
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 3 }}>
                                <Box sx={{ textAlign: "center" }}>
                                    <Typography
                                        variant="h3"
                                        sx={{ fontWeight: 300, mb: 1 }}
                                    >
                                        {COMPANY_INFO.stats.clientSatisfaction}%
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 300, opacity: 0.9 }}
                                    >
                                        Satisfaction Rate
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 3 }}>
                                <Box sx={{ textAlign: "center" }}>
                                    <Typography
                                        variant="h3"
                                        sx={{ fontWeight: 300, mb: 1 }}
                                    >
                                        {COMPANY_INFO.stats.teamMembers}+
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 300, opacity: 0.9 }}
                                    >
                                        Expert Professionals
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>

                <Footer />
            </Box>
        </ThemeProvider>
    );
}
