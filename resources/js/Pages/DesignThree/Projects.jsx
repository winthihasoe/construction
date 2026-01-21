import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardMedia,
    CardContent,
    Button,
    Chip,
    ToggleButtonGroup,
    ToggleButton,
    Fade,
    Dialog,
    DialogContent,
    IconButton,
} from "@mui/material";
import { Masonry } from "@mui/lab";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { PROJECTS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

const Projects = () => {
    const [filter, setFilter] = useState("all");
    const [selectedProject, setSelectedProject] = useState(null);

    const categories = ["all", ...new Set(PROJECTS.map((p) => p.category))];

    const filteredProjects =
        filter === "all"
            ? PROJECTS
            : PROJECTS.filter((p) => p.category === filter);

    const handleFilterChange = (event, newFilter) => {
        if (newFilter !== null) {
            setFilter(newFilter);
        }
    };

    const handleProjectClick = (project) => {
        setSelectedProject(project);
    };

    const handleCloseDialog = () => {
        setSelectedProject(null);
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
                        backgroundImage: `linear-gradient(rgba(55, 71, 79, 0.8), rgba(38, 50, 56, 0.8)), url(${IMAGES.project1})`,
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
                            Our{" "}
                            <Box
                                component="span"
                                sx={{ color: "primary.main" }}
                            >
                                Portfolio
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Explore our world-class construction projects across
                            diverse sectors
                        </Typography>
                    </Container>
                </Box>

                {/* Advanced Filtering */}
                <Container maxWidth="lg" sx={{ py: 6 }}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 2,
                            flexWrap: "wrap",
                            p: 3,
                            bgcolor: "white",
                            borderRadius: 2,
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                            mb: 6,
                        }}
                    >
                        <FilterListIcon
                            sx={{ color: "primary.main", fontSize: 32 }}
                        />
                        <ToggleButtonGroup
                            value={filter}
                            exclusive
                            onChange={handleFilterChange}
                            sx={{
                                flexWrap: "wrap",
                                gap: 1,
                                "& .MuiToggleButton-root": {
                                    border: "2px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    px: 3,
                                    py: 1,
                                    transition:
                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        borderColor: "primary.main",
                                        boxShadow:
                                            "0 4px 8px rgba(216, 67, 21, 0.2)",
                                    },
                                    "&.Mui-selected": {
                                        bgcolor: "primary.main",
                                        color: "white",
                                        borderColor: "primary.main",
                                        "&:hover": {
                                            bgcolor: "primary.dark",
                                        },
                                    },
                                },
                            }}
                        >
                            {categories.map((category) => (
                                <ToggleButton key={category} value={category}>
                                    {category.toUpperCase()}
                                </ToggleButton>
                            ))}
                        </ToggleButtonGroup>
                    </Box>

                    <Typography
                        variant="h6"
                        sx={{ mb: 4, color: "text.secondary" }}
                    >
                        Showing {filteredProjects.length} project
                        {filteredProjects.length !== 1 ? "s" : ""}
                    </Typography>

                    {/* Masonry Grid */}
                    <Masonry columns={{ xs: 1, sm: 2, md: 3 }} spacing={3}>
                        {filteredProjects.map((project, index) => (
                            <Fade in key={index} timeout={500 + index * 100}>
                                <Card
                                    onClick={() => handleProjectClick(project)}
                                    sx={{
                                        cursor: "pointer",
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateY(-12px)",
                                            boxShadow:
                                                "0 20px 40px rgba(0,0,0,0.3)",
                                            "& .project-image": {
                                                transform: "scale(1.1)",
                                            },
                                            "& .project-overlay": {
                                                opacity: 1,
                                            },
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            position: "relative",
                                            overflow: "hidden",
                                        }}
                                    >
                                        <CardMedia
                                            className="project-image"
                                            component="img"
                                            image={project.image}
                                            alt={project.title}
                                            sx={{
                                                height:
                                                    index % 3 === 0 ? 400 : 300,
                                                transition:
                                                    "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            }}
                                        />
                                        <Box
                                            className="project-overlay"
                                            sx={{
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                background:
                                                    "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
                                                opacity: 0,
                                                transition:
                                                    "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                display: "flex",
                                                alignItems: "flex-end",
                                                p: 3,
                                            }}
                                        >
                                            <Button
                                                variant="contained"
                                                endIcon={<ArrowForwardIcon />}
                                                sx={{
                                                    bgcolor: "white",
                                                    color: "primary.main",
                                                    "&:hover": {
                                                        bgcolor: "primary.main",
                                                        color: "white",
                                                    },
                                                }}
                                            >
                                                View Details
                                            </Button>
                                        </Box>
                                        <Chip
                                            label={project.category}
                                            color="primary"
                                            size="small"
                                            sx={{
                                                position: "absolute",
                                                top: 16,
                                                right: 16,
                                                fontWeight: 700,
                                            }}
                                        />
                                    </Box>
                                    <CardContent>
                                        <Typography
                                            variant="h5"
                                            sx={{ fontWeight: 700, mb: 1 }}
                                        >
                                            {project.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 2 }}
                                        >
                                            {project.description}
                                        </Typography>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.5,
                                                mb: 1,
                                            }}
                                        >
                                            <LocationOnIcon
                                                sx={{
                                                    fontSize: 18,
                                                    color: "text.secondary",
                                                }}
                                            />
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                {project.location}
                                            </Typography>
                                        </Box>
                                        {project.completionDate && (
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 0.5,
                                                }}
                                            >
                                                <CalendarTodayIcon
                                                    sx={{
                                                        fontSize: 18,
                                                        color: "text.secondary",
                                                    }}
                                                />
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Completed:{" "}
                                                    {project.completionDate}
                                                </Typography>
                                            </Box>
                                        )}
                                    </CardContent>
                                </Card>
                            </Fade>
                        ))}
                    </Masonry>
                </Container>

                {/* Project Detail Dialog */}
                <Dialog
                    open={!!selectedProject}
                    onClose={handleCloseDialog}
                    maxWidth="md"
                    fullWidth
                    PaperProps={{
                        sx: {
                            borderRadius: 2,
                            maxHeight: "90vh",
                        },
                    }}
                >
                    {selectedProject && (
                        <>
                            <IconButton
                                onClick={handleCloseDialog}
                                sx={{
                                    position: "absolute",
                                    right: 8,
                                    top: 8,
                                    zIndex: 1,
                                    bgcolor: "white",
                                    "&:hover": {
                                        bgcolor: "grey.100",
                                        transform: "rotate(90deg)",
                                    },
                                    transition:
                                        "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                }}
                            >
                                <CloseIcon />
                            </IconButton>
                            <DialogContent sx={{ p: 0 }}>
                                <CardMedia
                                    component="img"
                                    image={selectedProject.image}
                                    alt={selectedProject.title}
                                    sx={{ height: 400, objectFit: "cover" }}
                                />
                                <Box sx={{ p: 4 }}>
                                    <Chip
                                        label={selectedProject.category}
                                        color="primary"
                                        sx={{ mb: 2, fontWeight: 700 }}
                                    />
                                    <Typography
                                        variant="h3"
                                        sx={{ fontWeight: 700, mb: 2 }}
                                    >
                                        {selectedProject.title}
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        color="text.secondary"
                                        sx={{ mb: 4 }}
                                    >
                                        {selectedProject.description}
                                    </Typography>

                                    <Grid container spacing={3}>
                                        <Grid item size={{ xs: 12, sm: 6 }}>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 1,
                                                    mb: 2,
                                                }}
                                            >
                                                <LocationOnIcon
                                                    sx={{
                                                        color: "primary.main",
                                                    }}
                                                />
                                                <Box>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Location
                                                    </Typography>
                                                    <Typography
                                                        variant="body1"
                                                        sx={{ fontWeight: 600 }}
                                                    >
                                                        {
                                                            selectedProject.location
                                                        }
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Grid>
                                        {selectedProject.completionDate && (
                                            <Grid item size={{ xs: 12, sm: 6 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 1,
                                                        mb: 2,
                                                    }}
                                                >
                                                    <CalendarTodayIcon
                                                        sx={{
                                                            color: "primary.main",
                                                        }}
                                                    />
                                                    <Box>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Completion Date
                                                        </Typography>
                                                        <Typography
                                                            variant="body1"
                                                            sx={{
                                                                fontWeight: 600,
                                                            }}
                                                        >
                                                            {
                                                                selectedProject.completionDate
                                                            }
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                        )}
                                        {selectedProject.value && (
                                            <Grid item size={{ xs: 12, sm: 6 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 1,
                                                        mb: 2,
                                                    }}
                                                >
                                                    <AttachMoneyIcon
                                                        sx={{
                                                            color: "primary.main",
                                                        }}
                                                    />
                                                    <Box>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Project Value
                                                        </Typography>
                                                        <Typography
                                                            variant="body1"
                                                            sx={{
                                                                fontWeight: 600,
                                                            }}
                                                        >
                                                            {
                                                                selectedProject.value
                                                            }
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                        )}
                                    </Grid>

                                    <Box
                                        sx={{
                                            mt: 4,
                                            pt: 4,
                                            borderTop: "1px solid",
                                            borderColor: "divider",
                                        }}
                                    >
                                        <Typography
                                            variant="h5"
                                            sx={{ fontWeight: 700, mb: 2 }}
                                        >
                                            Case Study Preview
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 3 }}
                                        >
                                            This project showcases our expertise
                                            in{" "}
                                            {selectedProject.category.toLowerCase()}{" "}
                                            construction, delivering exceptional
                                            results on time and within budget.
                                        </Typography>
                                        <Button
                                            variant="contained"
                                            size="large"
                                            endIcon={<ArrowForwardIcon />}
                                            href="/design-three/case-studies"
                                            sx={{
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    transform:
                                                        "translateX(8px)",
                                                },
                                            }}
                                        >
                                            View Full Case Study
                                        </Button>
                                    </Box>
                                </Box>
                            </DialogContent>
                        </>
                    )}
                </Dialog>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Projects;
