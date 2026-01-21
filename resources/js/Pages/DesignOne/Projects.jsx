import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Stack,
    Card,
    CardMedia,
    CardContent,
    Chip,
} from "@mui/material";
import { Link } from "@inertiajs/react";
import { ThemeProvider } from "@mui/material/styles";
import { themeOne } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { PROJECTS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function Projects() {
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
                            Our Projects
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 300, opacity: 0.9 }}
                        >
                            Showcasing our construction excellence
                        </Typography>
                    </Container>
                </Box>

                {/* Projects Grid */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={4}>
                        {PROJECTS.map((project) => (
                            <Grid
                                item
                                size={{ xs: 12, md: 4 }}
                                key={project.id}
                            >
                                <Card
                                    sx={{
                                        height: "100%",
                                        display: "flex",
                                        flexDirection: "column",
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="240"
                                        image={
                                            IMAGES.projects[project.imageKey]
                                        }
                                        alt={project.name}
                                    />
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Chip
                                            label={project.type}
                                            size="small"
                                            sx={{
                                                mb: 2,
                                                bgcolor: "primary.main",
                                                color: "white",
                                            }}
                                        />
                                        <Typography
                                            variant="h6"
                                            gutterBottom
                                            sx={{ fontWeight: 400 }}
                                        >
                                            {project.name}
                                        </Typography>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                mb: 2,
                                            }}
                                        >
                                            <LocationOnIcon
                                                fontSize="small"
                                                sx={{
                                                    mr: 0.5,
                                                    color: "text.secondary",
                                                }}
                                            />
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {project.location}
                                            </Typography>
                                        </Box>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            paragraph
                                        >
                                            {project.description}
                                        </Typography>
                                        <Grid container spacing={2}>
                                            <Grid item size={{ xs: 6 }}>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Size
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ fontWeight: 500 }}
                                                >
                                                    {project.size}
                                                </Typography>
                                            </Grid>
                                            <Grid item size={{ xs: 6 }}>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Completed
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ fontWeight: 500 }}
                                                >
                                                    {project.completionDate}
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
}
