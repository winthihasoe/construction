import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Avatar,
    Chip,
    IconButton,
    Dialog,
    DialogContent,
    DialogTitle,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Divider,
} from "@mui/material";
import { themeTwo } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO, TEAM_MEMBERS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const Team = () => {
    const [selectedMember, setSelectedMember] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

    const handleMemberClick = (member) => {
        setSelectedMember(member);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedMember(null);
    };

    const departments = [
        { name: "Leadership", color: "primary" },
        { name: "Project Management", color: "secondary" },
        { name: "Engineering", color: "success" },
        { name: "Operations", color: "warning" },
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
                            Our Team
                        </Typography>
                        <Typography variant="h5" sx={{ opacity: 0.95 }}>
                            Meet the Experts Behind Our Success
                        </Typography>
                    </Container>
                </Box>

                {/* Team Introduction */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Box sx={{ textAlign: "center", mb: 6 }}>
                        <Typography
                            variant="h4"
                            gutterBottom
                            sx={{ fontWeight: 700 }}
                        >
                            Experience. Expertise. Excellence.
                        </Typography>
                        <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{ maxWidth: 800, mx: "auto", lineHeight: 1.8 }}
                        >
                            Our team of 50+ dedicated professionals brings
                            together decades of combined experience in
                            construction, engineering, and project management.
                            Each member is committed to delivering exceptional
                            results and building lasting relationships with our
                            clients.
                        </Typography>
                    </Box>

                    {/* Department Chips */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 2,
                            mb: 6,
                            flexWrap: "wrap",
                        }}
                    >
                        {departments.map((dept, index) => (
                            <Chip
                                key={index}
                                label={dept.name}
                                color={dept.color}
                                sx={{
                                    fontWeight: 600,
                                    fontSize: "0.9rem",
                                    py: 2.5,
                                }}
                            />
                        ))}
                    </Box>
                </Container>

                {/* Team Members Grid */}
                <Box sx={{ bgcolor: "grey.50", py: 8 }}>
                    <Container maxWidth="lg">
                        <Grid container spacing={4}>
                            {TEAM_MEMBERS.map((member) => (
                                <Grid
                                    item
                                    xs={12}
                                    sm={6}
                                    md={4}
                                    lg={3}
                                    key={member.id}
                                >
                                    <Card
                                        elevation={2}
                                        sx={{
                                            textAlign: "center",
                                            transition: "all 0.3s",
                                            cursor: "pointer",
                                            height: "100%",
                                            display: "flex",
                                            flexDirection: "column",
                                            "&:hover": {
                                                transform: "translateY(-8px)",
                                                boxShadow: 8,
                                                "& .member-avatar": {
                                                    transform: "scale(1.05)",
                                                },
                                            },
                                        }}
                                        onClick={() =>
                                            handleMemberClick(member)
                                        }
                                    >
                                        <Box sx={{ p: 3, flexGrow: 1 }}>
                                            <Avatar
                                                className="member-avatar"
                                                src={member.image}
                                                alt={member.name}
                                                sx={{
                                                    width: 140,
                                                    height: 140,
                                                    mx: "auto",
                                                    mb: 2,
                                                    border: 4,
                                                    borderColor: "primary.main",
                                                    transition:
                                                        "transform 0.3s",
                                                    boxShadow: 3,
                                                }}
                                            />
                                            <Typography
                                                variant="h6"
                                                gutterBottom
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {member.name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                color="primary"
                                                sx={{ fontWeight: 600, mb: 1 }}
                                            >
                                                {member.position}
                                            </Typography>
                                            <Chip
                                                label={
                                                    member.department ||
                                                    "Leadership"
                                                }
                                                size="small"
                                                color="secondary"
                                                sx={{ mb: 2 }}
                                            />
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{
                                                    display: "-webkit-box",
                                                    WebkitLineClamp: 3,
                                                    WebkitBoxOrient: "vertical",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                {member.bio}
                                            </Typography>
                                        </Box>
                                        <Divider />
                                        <Box
                                            sx={{
                                                p: 1.5,
                                                display: "flex",
                                                justifyContent: "center",
                                                gap: 1,
                                            }}
                                        >
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                }}
                                            >
                                                <EmailIcon />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                }}
                                            >
                                                <LinkedInIcon />
                                            </IconButton>
                                        </Box>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Team Stats */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: 6 }}
                    >
                        Our Team in Numbers
                    </Typography>
                    <Grid container spacing={4}>
                        {[
                            { value: "50+", label: "Team Members" },
                            {
                                value: "200+",
                                label: "Combined Years Experience",
                            },
                            { value: "15+", label: "Licensed Engineers" },
                            {
                                value: "25+",
                                label: "Certified Project Managers",
                            },
                        ].map((stat, index) => (
                            <Grid item size={{ xs: 6, md: 3 }} key={index}>
                                <Card
                                    elevation={0}
                                    sx={{
                                        textAlign: "center",
                                        bgcolor: "primary.main",
                                        color: "white",
                                        p: 4,
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            bgcolor: "primary.dark",
                                        },
                                    }}
                                >
                                    <Typography
                                        variant="h3"
                                        sx={{ fontWeight: 700, mb: 1 }}
                                    >
                                        {stat.value}
                                    </Typography>
                                    <Typography variant="h6">
                                        {stat.label}
                                    </Typography>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Member Detail Dialog */}
                <Dialog
                    open={openDialog}
                    onClose={handleCloseDialog}
                    maxWidth="sm"
                    fullWidth
                >
                    {selectedMember && (
                        <>
                            <DialogTitle
                                sx={{
                                    m: 0,
                                    p: 2,
                                    bgcolor: "primary.main",
                                    color: "white",
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 600 }}
                                    >
                                        Team Member Profile
                                    </Typography>
                                    <IconButton
                                        onClick={handleCloseDialog}
                                        sx={{ color: "white" }}
                                    >
                                        <CloseIcon />
                                    </IconButton>
                                </Box>
                            </DialogTitle>
                            <DialogContent sx={{ p: 0 }}>
                                <Box sx={{ p: 4, textAlign: "center" }}>
                                    <Avatar
                                        src={selectedMember.image}
                                        alt={selectedMember.name}
                                        sx={{
                                            width: 160,
                                            height: 160,
                                            mx: "auto",
                                            mb: 2,
                                            border: 4,
                                            borderColor: "primary.main",
                                            boxShadow: 4,
                                        }}
                                    />
                                    <Typography
                                        variant="h5"
                                        gutterBottom
                                        sx={{ fontWeight: 700 }}
                                    >
                                        {selectedMember.name}
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        color="primary"
                                        gutterBottom
                                        sx={{ fontWeight: 600 }}
                                    >
                                        {selectedMember.position}
                                    </Typography>
                                    <Chip
                                        label={
                                            selectedMember.department ||
                                            "Leadership"
                                        }
                                        color="secondary"
                                        sx={{ mb: 3 }}
                                    />
                                </Box>
                                <Divider />
                                <Box sx={{ p: 4 }}>
                                    <Typography
                                        variant="h6"
                                        gutterBottom
                                        sx={{ fontWeight: 600 }}
                                    >
                                        About
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        paragraph
                                        sx={{ lineHeight: 1.8 }}
                                    >
                                        {selectedMember.bio}
                                    </Typography>

                                    <Typography
                                        variant="h6"
                                        gutterBottom
                                        sx={{ fontWeight: 600, mt: 3 }}
                                    >
                                        Expertise & Certifications
                                    </Typography>
                                    <List>
                                        {selectedMember.certifications &&
                                            selectedMember.certifications.map(
                                                (cert, idx) => (
                                                    <ListItem key={idx}>
                                                        <ListItemIcon>
                                                            <CheckCircleIcon color="success" />
                                                        </ListItemIcon>
                                                        <ListItemText
                                                            primary={cert}
                                                        />
                                                    </ListItem>
                                                ),
                                            )}
                                        {!selectedMember.certifications &&
                                            [
                                                "Licensed Professional",
                                                "Industry Certified",
                                                "Safety Trained",
                                            ].map((cert, idx) => (
                                                <ListItem key={idx}>
                                                    <ListItemIcon>
                                                        <CheckCircleIcon color="success" />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        primary={cert}
                                                    />
                                                </ListItem>
                                            ))}
                                    </List>
                                </Box>
                                <Divider />
                                <Box
                                    sx={{
                                        p: 3,
                                        display: "flex",
                                        justifyContent: "center",
                                        gap: 2,
                                        bgcolor: "grey.50",
                                    }}
                                >
                                    <IconButton color="primary" size="large">
                                        <EmailIcon />
                                    </IconButton>
                                    <IconButton color="primary" size="large">
                                        <LinkedInIcon />
                                    </IconButton>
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

export default Team;
