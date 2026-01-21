import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    ImageList,
    ImageListItem,
    ImageListItemBar,
    Chip,
    ToggleButtonGroup,
    ToggleButton,
    Dialog,
    DialogContent,
    IconButton,
    Grid,
    Card,
    CardContent,
    CardMedia,
} from "@mui/material";
import { themeTwo } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO, PROJECTS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import ViewListIcon from "@mui/icons-material/ViewList";

const Projects = () => {
    const [filter, setFilter] = useState("all");
    const [viewMode, setViewMode] = useState("grid");
    const [selectedProject, setSelectedProject] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

    const handleFilterChange = (event, newFilter) => {
        if (newFilter !== null) {
            setFilter(newFilter);
        }
    };

    const handleViewModeChange = (event, newMode) => {
        if (newMode !== null) {
            setViewMode(newMode);
        }
    };

    const handleProjectClick = (project) => {
        setSelectedProject(project);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedProject(null);
    };

    const projectTypes = ["all", "Residential", "Commercial", "Industrial"];

    const filteredProjects =
        filter === "all"
            ? PROJECTS
            : PROJECTS.filter((project) => project.type === filter);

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
                            Our Projects
                        </Typography>
                        <Typography variant="h5" sx={{ opacity: 0.95 }}>
                            Showcasing Excellence in Every Build
                        </Typography>
                    </Container>
                </Box>

                {/* Filter Controls */}
                <Box
                    sx={{
                        bgcolor: "background.paper",
                        py: 3,
                        borderBottom: 1,
                        borderColor: "divider",
                    }}
                >
                    <Container maxWidth="lg">
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: 2,
                            }}
                        >
                            <Box>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mb: 1 }}
                                >
                                    Filter by Type:
                                </Typography>
                                <ToggleButtonGroup
                                    value={filter}
                                    exclusive
                                    onChange={handleFilterChange}
                                    size="small"
                                >
                                    {projectTypes.map((type) => (
                                        <ToggleButton key={type} value={type}>
                                            {type === "all"
                                                ? "All Projects"
                                                : type}
                                        </ToggleButton>
                                    ))}
                                </ToggleButtonGroup>
                            </Box>
                            <Box>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mb: 1 }}
                                >
                                    View Mode:
                                </Typography>
                                <ToggleButtonGroup
                                    value={viewMode}
                                    exclusive
                                    onChange={handleViewModeChange}
                                    size="small"
                                >
                                    <ToggleButton value="grid">
                                        <ViewModuleIcon />
                                    </ToggleButton>
                                    <ToggleButton value="list">
                                        <ViewListIcon />
                                    </ToggleButton>
                                </ToggleButtonGroup>
                            </Box>
                        </Box>
                        <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" color="text.secondary">
                                Showing {filteredProjects.length}{" "}
                                {filter === "all" ? "" : filter} projects
                            </Typography>
                        </Box>
                    </Container>
                </Box>

                {/* Projects Display */}
                <Container maxWidth="lg" sx={{ py: 6 }}>
                    {viewMode === "grid" ? (
                        <ImageList
                            variant="masonry"
                            cols={3}
                            gap={16}
                            sx={{
                                "@media (max-width: 900px)": { columnCount: 2 },
                                "@media (max-width: 600px)": { columnCount: 1 },
                            }}
                        >
                            {filteredProjects.map((project) => (
                                <ImageListItem
                                    key={project.id}
                                    sx={{
                                        cursor: "pointer",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            "& .MuiImageListItemBar-root": {
                                                opacity: 1,
                                            },
                                        },
                                    }}
                                    onClick={() => handleProjectClick(project)}
                                >
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        loading="lazy"
                                        style={{
                                            borderRadius: 8,
                                            boxShadow:
                                                "0 4px 6px rgba(0,0,0,0.1)",
                                        }}
                                    />
                                    <ImageListItemBar
                                        title={project.title}
                                        subtitle={
                                            <Box sx={{ mt: 0.5 }}>
                                                <Chip
                                                    label={project.type}
                                                    size="small"
                                                    sx={{
                                                        bgcolor:
                                                            "secondary.main",
                                                        color: "white",
                                                        fontWeight: 600,
                                                    }}
                                                />
                                            </Box>
                                        }
                                        sx={{
                                            borderRadius: "0 0 8px 8px",
                                            background:
                                                "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0) 100%)",
                                            opacity: 0.9,
                                            transition: "opacity 0.3s",
                                            "& .MuiImageListItemBar-title": {
                                                fontWeight: 600,
                                                fontSize: "1rem",
                                            },
                                        }}
                                    />
                                </ImageListItem>
                            ))}
                        </ImageList>
                    ) : (
                        <Grid container spacing={3}>
                            {filteredProjects.map((project) => (
                                <Grid item size={{ xs: 12 }} key={project.id}>
                                    <Card
                                        elevation={2}
                                        sx={{
                                            display: "flex",
                                            cursor: "pointer",
                                            transition: "all 0.3s",
                                            "&:hover": {
                                                transform: "translateY(-2px)",
                                                boxShadow: 6,
                                            },
                                        }}
                                        onClick={() =>
                                            handleProjectClick(project)
                                        }
                                    >
                                        <CardMedia
                                            component="img"
                                            sx={{ width: 300 }}
                                            image={project.image}
                                            alt={project.title}
                                        />
                                        <CardContent sx={{ flex: 1 }}>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "flex-start",
                                                    justifyContent:
                                                        "space-between",
                                                    mb: 2,
                                                }}
                                            >
                                                <Typography
                                                    variant="h5"
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    {project.title}
                                                </Typography>
                                                <Chip
                                                    label={project.type}
                                                    color="primary"
                                                />
                                            </Box>
                                            <Typography
                                                variant="body1"
                                                color="text.secondary"
                                                paragraph
                                            >
                                                {project.description}
                                            </Typography>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    gap: 2,
                                                    flexWrap: "wrap",
                                                }}
                                            >
                                                {project.location && (
                                                    <Box
                                                        sx={{
                                                            display: "flex",
                                                            alignItems:
                                                                "center",
                                                            gap: 0.5,
                                                        }}
                                                    >
                                                        <LocationOnIcon
                                                            fontSize="small"
                                                            color="action"
                                                        />
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            {project.location}
                                                        </Typography>
                                                    </Box>
                                                )}
                                                {project.completionDate && (
                                                    <Box
                                                        sx={{
                                                            display: "flex",
                                                            alignItems:
                                                                "center",
                                                            gap: 0.5,
                                                        }}
                                                    >
                                                        <CalendarTodayIcon
                                                            fontSize="small"
                                                            color="action"
                                                        />
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            {
                                                                project.completionDate
                                                            }
                                                        </Typography>
                                                    </Box>
                                                )}
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </Container>

                {/* Project Detail Dialog */}
                <Dialog
                    open={openDialog}
                    onClose={handleCloseDialog}
                    maxWidth="md"
                    fullWidth
                >
                    {selectedProject && (
                        <>
                            <IconButton
                                onClick={handleCloseDialog}
                                sx={{
                                    position: "absolute",
                                    right: 8,
                                    top: 8,
                                    bgcolor: "background.paper",
                                    zIndex: 1,
                                    "&:hover": { bgcolor: "grey.200" },
                                }}
                            >
                                <CloseIcon />
                            </IconButton>
                            <DialogContent sx={{ p: 0 }}>
                                <Box
                                    component="img"
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    sx={{
                                        width: "100%",
                                        maxHeight: 400,
                                        objectFit: "cover",
                                    }}
                                />
                                <Box sx={{ p: 4 }}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            mb: 2,
                                        }}
                                    >
                                        <Typography
                                            variant="h4"
                                            sx={{
                                                fontWeight: 700,
                                                flexGrow: 1,
                                            }}
                                        >
                                            {selectedProject.title}
                                        </Typography>
                                        <Chip
                                            label={selectedProject.type}
                                            color="primary"
                                            sx={{ fontWeight: 600 }}
                                        />
                                    </Box>
                                    <Typography
                                        variant="body1"
                                        paragraph
                                        sx={{ lineHeight: 1.8 }}
                                    >
                                        {selectedProject.description}
                                    </Typography>
                                    <Grid container spacing={2} sx={{ mt: 2 }}>
                                        {selectedProject.location && (
                                            <Grid item size={{ xs: 12, sm: 6 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 1,
                                                    }}
                                                >
                                                    <LocationOnIcon color="primary" />
                                                    <Box>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Location
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                fontWeight: 600,
                                                            }}
                                                        >
                                                            {
                                                                selectedProject.location
                                                            }
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Grid>
                                        )}
                                        {selectedProject.completionDate && (
                                            <Grid item size={{ xs: 12, sm: 6 }}>
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 1,
                                                    }}
                                                >
                                                    <CalendarTodayIcon color="primary" />
                                                    <Box>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Completed
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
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
                                    </Grid>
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
