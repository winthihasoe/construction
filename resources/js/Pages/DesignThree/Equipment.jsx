import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Chip,
    Dialog,
    DialogContent,
    IconButton,
    Tabs,
    Tab,
    Button,
} from "@mui/material";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { EQUIPMENT } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BuildIcon from "@mui/icons-material/Build";
import CategoryIcon from "@mui/icons-material/Category";
import ZoomInIcon from "@mui/icons-material/ZoomIn";

const Equipment = () => {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedEquipment, setSelectedEquipment] = useState(null);
    const [lightboxImage, setLightboxImage] = useState(null);

    const categories = ["all", ...new Set(EQUIPMENT.map((e) => e.category))];

    const filteredEquipment =
        selectedCategory === "all"
            ? EQUIPMENT
            : EQUIPMENT.filter((e) => e.category === selectedCategory);

    const handleCategoryChange = (event, newCategory) => {
        if (newCategory !== null) {
            setSelectedCategory(newCategory);
        }
    };

    const handleEquipmentClick = (equipment) => {
        setSelectedEquipment(equipment);
    };

    const handleImageClick = (image) => {
        setLightboxImage(image);
    };

    const handleClose = () => {
        setSelectedEquipment(null);
    };

    const handleCloseLightbox = () => {
        setLightboxImage(null);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Available":
                return "success";
            case "In Use":
                return "warning";
            case "Maintenance":
                return "error";
            default:
                return "default";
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
                        backgroundImage: `linear-gradient(rgba(216, 67, 21, 0.85), rgba(191, 54, 12, 0.85)), url(${IMAGES.project1})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundAttachment: "fixed",
                    }}
                >
                    <Container maxWidth="lg">
                        <BuildIcon
                            sx={{ fontSize: 80, color: "white", mb: 2 }}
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
                            Our{" "}
                            <Box component="span" sx={{ color: "#FFF3E0" }}>
                                Equipment
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            State-of-the-art machinery and tools for every
                            construction need
                        </Typography>
                    </Container>
                </Box>

                {/* Category Tabs */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            mb: 6,
                        }}
                    >
                        <CategoryIcon
                            sx={{ color: "primary.main", fontSize: 40, mr: 2 }}
                        />
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                            Equipment Catalog
                        </Typography>
                    </Box>
                    <Tabs
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                        variant="scrollable"
                        scrollButtons="auto"
                        sx={{
                            mb: 6,
                            "& .MuiTab-root": {
                                fontSize: "1.1rem",
                                fontWeight: 600,
                                px: 4,
                                transition:
                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                "&:hover": {
                                    transform: "translateY(-4px)",
                                    color: "primary.main",
                                },
                                "&.Mui-selected": {
                                    color: "primary.main",
                                },
                            },
                            "& .MuiTabs-indicator": {
                                height: 4,
                                borderRadius: 2,
                            },
                        }}
                    >
                        {categories.map((category, index) => (
                            <Tab
                                key={index}
                                value={category}
                                label={category.toUpperCase()}
                            />
                        ))}
                    </Tabs>

                    {/* Equipment Grid */}
                    <Grid container spacing={4}>
                        {filteredEquipment.map((equipment, index) => (
                            <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        cursor: "pointer",
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform:
                                                "translateY(-16px) scale(1.02)",
                                            boxShadow:
                                                "0 24px 48px rgba(0,0,0,0.25)",
                                            "& .equipment-image": {
                                                transform: "scale(1.1)",
                                            },
                                            "& .zoom-icon": {
                                                opacity: 1,
                                            },
                                        },
                                    }}
                                    onClick={() =>
                                        handleEquipmentClick(equipment)
                                    }
                                >
                                    <Box
                                        sx={{
                                            position: "relative",
                                            overflow: "hidden",
                                        }}
                                    >
                                        <CardMedia
                                            className="equipment-image"
                                            component="img"
                                            height="200"
                                            image={equipment.image}
                                            alt={equipment.name}
                                            sx={{
                                                transition:
                                                    "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            }}
                                        />
                                        <Box
                                            className="zoom-icon"
                                            sx={{
                                                position: "absolute",
                                                top: "50%",
                                                left: "50%",
                                                transform:
                                                    "translate(-50%, -50%)",
                                                opacity: 0,
                                                transition: "opacity 0.3s ease",
                                            }}
                                        >
                                            <ZoomInIcon
                                                sx={{
                                                    fontSize: 60,
                                                    color: "white",
                                                }}
                                            />
                                        </Box>
                                        <Chip
                                            label={equipment.status}
                                            color={getStatusColor(
                                                equipment.status,
                                            )}
                                            size="small"
                                            sx={{
                                                position: "absolute",
                                                top: 12,
                                                right: 12,
                                                fontWeight: 700,
                                            }}
                                        />
                                    </Box>
                                    <CardContent>
                                        <Typography
                                            variant="h5"
                                            sx={{ fontWeight: 700, mb: 1 }}
                                        >
                                            {equipment.name}
                                        </Typography>
                                        <Chip
                                            label={equipment.category}
                                            size="small"
                                            sx={{ mb: 2 }}
                                        />
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 2 }}
                                        >
                                            {equipment.description}
                                        </Typography>
                                        {equipment.capacity && (
                                            <Typography
                                                variant="body2"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                Capacity: {equipment.capacity}
                                            </Typography>
                                        )}
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Equipment Detail Dialog */}
                <Dialog
                    open={!!selectedEquipment}
                    onClose={handleClose}
                    maxWidth="md"
                    fullWidth
                    PaperProps={{
                        sx: {
                            borderRadius: 3,
                            maxHeight: "90vh",
                        },
                    }}
                >
                    {selectedEquipment && (
                        <>
                            <IconButton
                                onClick={handleClose}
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
                                <Box
                                    onClick={() =>
                                        handleImageClick(
                                            selectedEquipment.image,
                                        )
                                    }
                                    sx={{
                                        cursor: "pointer",
                                        position: "relative",
                                        "&:hover .zoom-overlay": {
                                            opacity: 1,
                                        },
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        image={selectedEquipment.image}
                                        alt={selectedEquipment.name}
                                        sx={{ height: 400, objectFit: "cover" }}
                                    />
                                    <Box
                                        className="zoom-overlay"
                                        sx={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            bgcolor: "rgba(0,0,0,0.5)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            opacity: 0,
                                            transition: "opacity 0.3s ease",
                                        }}
                                    >
                                        <ZoomInIcon
                                            sx={{
                                                fontSize: 80,
                                                color: "white",
                                            }}
                                        />
                                    </Box>
                                </Box>
                                <Box sx={{ p: 4 }}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "start",
                                            mb: 3,
                                        }}
                                    >
                                        <Box>
                                            <Typography
                                                variant="h3"
                                                sx={{ fontWeight: 700, mb: 1 }}
                                            >
                                                {selectedEquipment.name}
                                            </Typography>
                                            <Chip
                                                label={
                                                    selectedEquipment.category
                                                }
                                                color="primary"
                                                sx={{ fontWeight: 700 }}
                                            />
                                        </Box>
                                        <Chip
                                            label={selectedEquipment.status}
                                            color={getStatusColor(
                                                selectedEquipment.status,
                                            )}
                                            icon={
                                                selectedEquipment.status ===
                                                "Available" ? (
                                                    <CheckCircleIcon />
                                                ) : null
                                            }
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: "1rem",
                                                py: 2.5,
                                            }}
                                        />
                                    </Box>

                                    <Typography
                                        variant="body1"
                                        color="text.secondary"
                                        sx={{ mb: 4 }}
                                    >
                                        {selectedEquipment.description}
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        sx={{ fontWeight: 700, mb: 3 }}
                                    >
                                        Specifications
                                    </Typography>
                                    <Grid container spacing={3}>
                                        {selectedEquipment.capacity && (
                                            <Grid item size={{ xs: 12, sm: 6 }}>
                                                <Box
                                                    sx={{
                                                        p: 2,
                                                        bgcolor: "grey.50",
                                                        borderRadius: 2,
                                                    }}
                                                >
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Capacity
                                                    </Typography>
                                                    <Typography
                                                        variant="h6"
                                                        sx={{ fontWeight: 600 }}
                                                    >
                                                        {
                                                            selectedEquipment.capacity
                                                        }
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                        )}
                                        <Grid item size={{ xs: 12, sm: 6 }}>
                                            <Box
                                                sx={{
                                                    p: 2,
                                                    bgcolor: "grey.50",
                                                    borderRadius: 2,
                                                }}
                                            >
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Year
                                                </Typography>
                                                <Typography
                                                    variant="h6"
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    {selectedEquipment.year ||
                                                        "2023"}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                        <Grid item size={{ xs: 12, sm: 6 }}>
                                            <Box
                                                sx={{
                                                    p: 2,
                                                    bgcolor: "grey.50",
                                                    borderRadius: 2,
                                                }}
                                            >
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Model
                                                </Typography>
                                                <Typography
                                                    variant="h6"
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    {selectedEquipment.model ||
                                                        "Latest Model"}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                        <Grid item size={{ xs: 12, sm: 6 }}>
                                            <Box
                                                sx={{
                                                    p: 2,
                                                    bgcolor: "grey.50",
                                                    borderRadius: 2,
                                                }}
                                            >
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Maintenance
                                                </Typography>
                                                <Typography
                                                    variant="h6"
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    Up to Date
                                                </Typography>
                                            </Box>
                                        </Grid>
                                    </Grid>

                                    <Box
                                        sx={{
                                            mt: 4,
                                            pt: 4,
                                            borderTop: "1px solid",
                                            borderColor: "divider",
                                        }}
                                    >
                                        <Button
                                            variant="contained"
                                            size="large"
                                            fullWidth
                                            disabled={
                                                selectedEquipment.status !==
                                                "Available"
                                            }
                                            sx={{
                                                py: 2,
                                                fontSize: "1.1rem",
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    transform:
                                                        "translateY(-4px)",
                                                    boxShadow:
                                                        "0 8px 16px rgba(216, 67, 21, 0.4)",
                                                },
                                            }}
                                        >
                                            {selectedEquipment.status ===
                                            "Available"
                                                ? "Request Equipment"
                                                : `Currently ${selectedEquipment.status}`}
                                        </Button>
                                    </Box>
                                </Box>
                            </DialogContent>
                        </>
                    )}
                </Dialog>

                {/* Lightbox Dialog */}
                <Dialog
                    open={!!lightboxImage}
                    onClose={handleCloseLightbox}
                    maxWidth={false}
                    PaperProps={{
                        sx: {
                            bgcolor: "transparent",
                            boxShadow: "none",
                            maxWidth: "90vw",
                            maxHeight: "90vh",
                        },
                    }}
                >
                    <IconButton
                        onClick={handleCloseLightbox}
                        sx={{
                            position: "absolute",
                            right: -50,
                            top: 0,
                            color: "white",
                            bgcolor: "rgba(0,0,0,0.5)",
                            "&:hover": {
                                bgcolor: "rgba(0,0,0,0.7)",
                                transform: "rotate(90deg)",
                            },
                            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <Box
                        component="img"
                        src={lightboxImage}
                        alt="Equipment"
                        sx={{
                            maxWidth: "100%",
                            maxHeight: "90vh",
                            objectFit: "contain",
                        }}
                    />
                </Dialog>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Equipment;
