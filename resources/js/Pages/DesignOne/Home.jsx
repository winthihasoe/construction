import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Stack,
} from "@mui/material";
import { Link } from "@inertiajs/react";
import { ThemeProvider } from "@mui/material/styles";
import { themeOne } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO, SERVICES, PROJECTS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Home() {
    return (
        <ThemeProvider theme={themeOne}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: "100vh",
                }}
            >
                {/* Navigation */}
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

                {/* Hero Section */}
                <Box
                    sx={{
                        minHeight: "600px",
                        display: "flex",
                        alignItems: "center",
                        position: "relative",
                        overflow: "hidden",
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundImage: `url(${IMAGES.hero.designOne})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            filter: "brightness(0.4)",
                        },
                    }}
                >
                    <Container
                        maxWidth="lg"
                        sx={{ position: "relative", zIndex: 1 }}
                    >
                        <Typography
                            variant="h1"
                            sx={{
                                color: "white",
                                fontSize: { xs: "2.5rem", md: "3.5rem" },
                                fontWeight: 300,
                                mb: 3,
                            }}
                        >
                            {COMPANY_INFO.name}
                        </Typography>
                        <Typography
                            variant="h4"
                            sx={{
                                color: "white",
                                fontWeight: 300,
                                mb: 4,
                                opacity: 0.95,
                            }}
                        >
                            {COMPANY_INFO.tagline}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                color: "white",
                                fontWeight: 300,
                                mb: 5,
                                maxWidth: "700px",
                                opacity: 0.9,
                            }}
                        >
                            {COMPANY_INFO.about.description}
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            component={Link}
                            href="/design-one/contact"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                px: 4,
                                py: 1.5,
                                fontSize: "1.1rem",
                            }}
                        >
                            Get Started
                        </Button>
                    </Container>
                </Box>

                {/* Stats Section */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={4}>
                        <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                            <Box sx={{ textAlign: "center" }}>
                                <Typography
                                    variant="h3"
                                    color="primary"
                                    sx={{ fontWeight: 300, mb: 1 }}
                                >
                                    {COMPANY_INFO.stats.yearsExperience}+
                                </Typography>
                                <Typography
                                    variant="h6"
                                    color="text.secondary"
                                    sx={{ fontWeight: 300 }}
                                >
                                    Years Experience
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                            <Box sx={{ textAlign: "center" }}>
                                <Typography
                                    variant="h3"
                                    color="primary"
                                    sx={{ fontWeight: 300, mb: 1 }}
                                >
                                    {COMPANY_INFO.stats.projectsCompleted}+
                                </Typography>
                                <Typography
                                    variant="h6"
                                    color="text.secondary"
                                    sx={{ fontWeight: 300 }}
                                >
                                    Projects Completed
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                            <Box sx={{ textAlign: "center" }}>
                                <Typography
                                    variant="h3"
                                    color="primary"
                                    sx={{ fontWeight: 300, mb: 1 }}
                                >
                                    {COMPANY_INFO.stats.clientSatisfaction}%
                                </Typography>
                                <Typography
                                    variant="h6"
                                    color="text.secondary"
                                    sx={{ fontWeight: 300 }}
                                >
                                    Client Satisfaction
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                            <Box sx={{ textAlign: "center" }}>
                                <Typography
                                    variant="h3"
                                    color="primary"
                                    sx={{ fontWeight: 300, mb: 1 }}
                                >
                                    {COMPANY_INFO.stats.teamMembers}+
                                </Typography>
                                <Typography
                                    variant="h6"
                                    color="text.secondary"
                                    sx={{ fontWeight: 300 }}
                                >
                                    Team Members
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>

                {/* Services Preview */}
                <Box sx={{ bgcolor: "background.paper", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            sx={{ mb: 2, fontWeight: 300 }}
                        >
                            Our Services
                        </Typography>
                        <Typography
                            variant="h6"
                            align="center"
                            color="text.secondary"
                            sx={{ mb: 6, fontWeight: 300 }}
                        >
                            Comprehensive construction and engineering solutions
                        </Typography>
                        <Grid container spacing={3}>
                            {SERVICES.slice(0, 3).map((service) => (
                                <Grid
                                    item
                                    size={{ xs: 12, md: 4 }}
                                    key={service.id}
                                >
                                    <Card sx={{ height: "100%" }}>
                                        <CardContent sx={{ p: 4 }}>
                                            <Typography
                                                variant="h5"
                                                gutterBottom
                                                sx={{ fontWeight: 400 }}
                                            >
                                                {service.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {service.description}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                        <Box sx={{ textAlign: "center", mt: 4 }}>
                            <Button
                                variant="outlined"
                                component={Link}
                                href="/design-one/services"
                                endIcon={<ArrowForwardIcon />}
                            >
                                View All Services
                            </Button>
                        </Box>
                    </Container>
                </Box>

                {/* Featured Projects */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        sx={{ mb: 2, fontWeight: 300 }}
                    >
                        Featured Projects
                    </Typography>
                    <Typography
                        variant="h6"
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 6, fontWeight: 300 }}
                    >
                        Showcasing our recent construction excellence
                    </Typography>
                    <Grid container spacing={4}>
                        {PROJECTS.slice(0, 3).map((project) => (
                            <Grid
                                item
                                size={{ xs: 12, md: 4 }}
                                key={project.id}
                            >
                                <Card sx={{ height: "100%" }}>
                                    <CardMedia
                                        component="img"
                                        height="200"
                                        image={
                                            IMAGES.projects[project.imageKey]
                                        }
                                        alt={project.name}
                                    />
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom>
                                            {project.name}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 1 }}
                                        >
                                            {project.location}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {project.type} •{" "}
                                            {project.completionDate}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                    <Box sx={{ textAlign: "center", mt: 4 }}>
                        <Button
                            variant="outlined"
                            component={Link}
                            href="/design-one/projects"
                            endIcon={<ArrowForwardIcon />}
                        >
                            View All Projects
                        </Button>
                    </Box>
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
}
