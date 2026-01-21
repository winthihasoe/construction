import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Button,
    Chip,
    Stack,
} from "@mui/material";
import { Link } from "@inertiajs/react";
import { ThemeProvider } from "@mui/material/styles";
import { themeOne } from "../themes";
import { IMAGES } from "../constants/images";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

export default function Home() {
    const designs = [
        {
            id: 1,
            name: "Modern Minimalist",
            subtitle: "Design One",
            description:
                "Clean, contemporary design with subtle elegance and intuitive navigation. Perfect for showcasing essential information.",
            pages: 5,
            complexity: "Simple",
            thumbnail: IMAGES.designPreviews.designOne,
            link: "/design-one",
            icon: <DesignServicesIcon />,
            features: [
                "Minimalist Layout",
                "Clean Typography",
                "Subtle Animations",
                "Mobile-First",
            ],
            color: "#2C3E50",
        },
        {
            id: 2,
            name: "Professional Classic",
            subtitle: "Design Two",
            description:
                "Enhanced professional design with rich features, interactive components, and comprehensive content sections.",
            pages: 8,
            complexity: "Medium",
            thumbnail: IMAGES.designPreviews.designTwo,
            link: "/design-two",
            icon: <AutoAwesomeIcon />,
            features: [
                "Team Profiles",
                "Testimonials",
                "Safety Features",
                "Image Galleries",
            ],
            color: "#1976D2",
        },
        {
            id: 3,
            name: "Enterprise Bold",
            subtitle: "Design Three",
            description:
                "Comprehensive enterprise solution with advanced features, dynamic content, and sophisticated user experience.",
            pages: 14,
            complexity: "Advanced",
            thumbnail: IMAGES.designPreviews.designThree,
            link: "/design-three",
            icon: <RocketLaunchIcon />,
            features: [
                "Blog & News",
                "Career Portal",
                "Equipment Showcase",
                "Sustainability Hub",
            ],
            color: "#D84315",
        },
    ];

    return (
        <ThemeProvider theme={themeOne}>
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    bgcolor: "background.default",
                }}
            >
                {/* Hero Section */}
                <Box
                    sx={{
                        bgcolor: "primary.main",
                        color: "white",
                        py: { xs: 8, md: 12 },
                        position: "relative",
                        overflow: "hidden",
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundImage: `url(${IMAGES.hero.main})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            opacity: 0.15,
                        },
                    }}
                >
                    <Container
                        maxWidth="lg"
                        sx={{ position: "relative", zIndex: 1 }}
                    >
                        <Typography
                            variant="h1"
                            component="h1"
                            gutterBottom
                            sx={{
                                fontSize: { xs: "2.5rem", md: "4rem" },
                                fontWeight: 300,
                                mb: 2,
                            }}
                        >
                            Summit Builders & Construction
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{
                                mb: 4,
                                opacity: 0.9,
                                fontWeight: 300,
                            }}
                        >
                            Building Tomorrow's Landmarks Today
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                mb: 6,
                                opacity: 0.85,
                                maxWidth: "800px",
                                fontWeight: 400,
                            }}
                        >
                            Explore three distinct website design variations
                            showcasing our construction and engineering
                            excellence. Each design demonstrates different
                            levels of complexity and features.
                        </Typography>
                        <Chip
                            label="Website Design Showcase"
                            sx={{
                                bgcolor: "rgba(255, 255, 255, 0.2)",
                                color: "white",
                                fontWeight: 600,
                                px: 2,
                                py: 3,
                                fontSize: "1rem",
                            }}
                        />
                    </Container>
                </Box>

                {/* Design Selection Section */}
                <Container
                    maxWidth="lg"
                    sx={{ py: { xs: 6, md: 10 }, flex: 1 }}
                >
                    <Typography
                        variant="h2"
                        component="h2"
                        align="center"
                        gutterBottom
                        sx={{
                            mb: 2,
                            fontWeight: 300,
                            fontSize: { xs: "2rem", md: "3rem" },
                        }}
                    >
                        Choose Your Design
                    </Typography>
                    <Typography
                        variant="h6"
                        align="center"
                        color="text.secondary"
                        sx={{
                            mb: 8,
                            fontWeight: 300,
                        }}
                    >
                        Select a design variation to explore different
                        approaches to showcasing construction excellence
                    </Typography>

                    <Grid container spacing={4}>
                        {designs.map((design) => (
                            <Grid item size={{ xs: 12, md: 4 }} key={design.id}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        display: "flex",
                                        flexDirection: "column",
                                        transition: "all 0.3s ease",
                                        cursor: "pointer",
                                        "&:hover": {
                                            transform: "translateY(-8px)",
                                            boxShadow:
                                                "0px 12px 32px rgba(0,0,0,0.15)",
                                        },
                                    }}
                                    component={Link}
                                    href={design.link}
                                    style={{ textDecoration: "none" }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="280"
                                        image={design.thumbnail}
                                        alt={design.name}
                                        sx={{
                                            objectFit: "cover",
                                        }}
                                    />
                                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                mb: 1,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    color: design.color,
                                                    mr: 1,
                                                }}
                                            >
                                                {design.icon}
                                            </Box>
                                            <Typography
                                                variant="overline"
                                                color="text.secondary"
                                            >
                                                {design.subtitle}
                                            </Typography>
                                        </Box>
                                        <Typography
                                            variant="h5"
                                            component="h3"
                                            gutterBottom
                                            sx={{ fontWeight: 400 }}
                                        >
                                            {design.name}
                                        </Typography>
                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            sx={{ mb: 2 }}
                                        >
                                            <Chip
                                                label={`${design.pages} Pages`}
                                                size="small"
                                                sx={{
                                                    bgcolor: `${design.color}20`,
                                                    color: design.color,
                                                    fontWeight: 600,
                                                }}
                                            />
                                            <Chip
                                                label={design.complexity}
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                                    borderColor: design.color,
                                                    color: design.color,
                                                }}
                                            />
                                        </Stack>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 2, lineHeight: 1.7 }}
                                        >
                                            {design.description}
                                        </Typography>
                                        <Typography
                                            variant="subtitle2"
                                            gutterBottom
                                            sx={{ fontWeight: 600, mt: 2 }}
                                        >
                                            Key Features:
                                        </Typography>
                                        <Stack spacing={0.5}>
                                            {design.features.map(
                                                (feature, index) => (
                                                    <Typography
                                                        key={index}
                                                        variant="caption"
                                                        color="text.secondary"
                                                        sx={{
                                                            display: "flex",
                                                            alignItems:
                                                                "center",
                                                        }}
                                                    >
                                                        • {feature}
                                                    </Typography>
                                                ),
                                            )}
                                        </Stack>
                                    </CardContent>
                                    <CardActions sx={{ p: 3, pt: 0 }}>
                                        <Button
                                            variant="contained"
                                            fullWidth
                                            endIcon={<ArrowForwardIcon />}
                                            sx={{
                                                bgcolor: design.color,
                                                "&:hover": {
                                                    bgcolor: design.color,
                                                    filter: "brightness(0.9)",
                                                },
                                            }}
                                        >
                                            Explore Design
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Additional Info Section */}
                    <Box
                        sx={{
                            mt: 10,
                            p: 4,
                            bgcolor: "background.paper",
                            borderRadius: 2,
                            boxShadow: "0px 2px 8px rgba(0,0,0,0.05)",
                        }}
                    >
                        <Typography
                            variant="h5"
                            gutterBottom
                            sx={{ fontWeight: 400 }}
                        >
                            About This Showcase
                        </Typography>
                        <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{ mb: 2, lineHeight: 1.8 }}
                        >
                            This showcase demonstrates three progressively
                            complex website designs for Summit Builders &
                            Construction, a leading construction and engineering
                            firm. Each design variation is built with
                            Material-UI (MUI) components and features real
                            construction imagery, realistic company data, and
                            industry-specific content.
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ lineHeight: 1.7 }}
                        >
                            All designs share the same company data but present
                            it with different levels of complexity, from
                            minimalist single-page sections to comprehensive
                            multi-page enterprise solutions.
                        </Typography>
                    </Box>
                </Container>

                {/* Footer */}
                <Box
                    component="footer"
                    sx={{
                        bgcolor: "primary.dark",
                        color: "white",
                        py: 4,
                        mt: "auto",
                    }}
                >
                    <Container maxWidth="lg">
                        <Typography
                            variant="body2"
                            align="center"
                            sx={{ opacity: 0.9 }}
                        >
                            © 2024 Summit Builders & Construction - Website
                            Design Showcase
                        </Typography>
                        <Typography
                            variant="caption"
                            align="center"
                            display="block"
                            sx={{ opacity: 0.7, mt: 1 }}
                        >
                            Demonstrating multiple design approaches for
                            construction company websites
                        </Typography>
                    </Container>
                </Box>
            </Box>
        </ThemeProvider>
    );
}
