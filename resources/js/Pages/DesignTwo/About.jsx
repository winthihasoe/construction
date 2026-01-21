import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import {
    Box,
    Container,
    Typography,
    Grid,
    Paper,
    Card,
    CardContent,
    Avatar,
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
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import EngineeringIcon from "@mui/icons-material/Engineering";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const About = () => {
    const coreValues = [
        {
            title: "Quality Excellence",
            description:
                "We never compromise on the quality of our work and materials",
        },
        {
            title: "Safety First",
            description:
                "Safety is our top priority on every project, every day",
        },
        {
            title: "Integrity",
            description:
                "Honest communication and ethical practices in all our dealings",
        },
        {
            title: "Innovation",
            description:
                "Embracing new technologies and methods to deliver better results",
        },
        {
            title: "Customer Focus",
            description:
                "Your satisfaction is our success - we listen and deliver",
        },
        {
            title: "Sustainability",
            description: "Building responsibly for a better tomorrow",
        },
    ];

    const achievements = [
        { icon: <EmojiEventsIcon />, text: "Industry Excellence Award 2023" },
        { icon: <VerifiedUserIcon />, text: "ISO 9001:2015 Certified" },
        { icon: <CheckCircleOutlineIcon />, text: "OSHA Safety Recognition" },
        { icon: <EngineeringIcon />, text: "500+ Successful Projects" },
    ];

    const featuredTeam = TEAM_MEMBERS.slice(0, 4);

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
                            About Us
                        </Typography>
                        <Typography variant="h5" sx={{ opacity: 0.95 }}>
                            Building Excellence Since 1999
                        </Typography>
                    </Container>
                </Box>

                {/* Company Overview */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={6} alignItems="center">
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Box
                                component="img"
                                src={IMAGES.about}
                                alt="About Us"
                                sx={{
                                    width: "100%",
                                    borderRadius: 2,
                                    boxShadow: 4,
                                }}
                            />
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Typography
                                variant="h3"
                                gutterBottom
                                sx={{ fontWeight: 700, color: "primary.main" }}
                            >
                                {COMPANY_INFO.name}
                            </Typography>
                            <Typography
                                variant="h6"
                                color="text.secondary"
                                sx={{ mb: 3 }}
                            >
                                {COMPANY_INFO.tagline}
                            </Typography>
                            <Typography
                                variant="body1"
                                paragraph
                                sx={{ lineHeight: 1.8 }}
                            >
                                Founded in 1999, we have grown from a small
                                local contractor to one of the region's most
                                trusted construction companies. With over 25
                                years of experience, we've successfully
                                completed more than 500 projects ranging from
                                residential homes to large commercial
                                developments.
                            </Typography>
                            <Typography
                                variant="body1"
                                paragraph
                                sx={{ lineHeight: 1.8 }}
                            >
                                Our team of 50+ dedicated professionals brings
                                together expertise in construction management,
                                engineering, and skilled trades. We combine
                                traditional craftsmanship with modern technology
                                to deliver projects that exceed expectations.
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{ lineHeight: 1.8 }}
                            >
                                We're not just building structures; we're
                                building relationships and communities. Every
                                project we undertake is a testament to our
                                commitment to quality, safety, and client
                                satisfaction.
                            </Typography>
                        </Grid>
                    </Grid>
                </Container>

                {/* Mission & Vision */}
                <Box sx={{ bgcolor: "grey.50", py: 8 }}>
                    <Container maxWidth="lg">
                        <Grid container spacing={4}>
                            <Grid item size={{ xs: 12, md: 6 }}>
                                <Paper
                                    elevation={2}
                                    sx={{
                                        p: 4,
                                        height: "100%",
                                        borderLeft: 4,
                                        borderColor: "primary.main",
                                        transition: "transform 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                        },
                                    }}
                                >
                                    <Typography
                                        variant="h4"
                                        gutterBottom
                                        sx={{
                                            fontWeight: 700,
                                            color: "primary.main",
                                        }}
                                    >
                                        Our Mission
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        sx={{ lineHeight: 1.8 }}
                                    >
                                        To deliver exceptional construction
                                        services that transform visions into
                                        reality, while maintaining the highest
                                        standards of quality, safety, and
                                        integrity. We strive to build lasting
                                        relationships with our clients through
                                        transparent communication, innovative
                                        solutions, and unwavering commitment to
                                        excellence.
                                    </Typography>
                                </Paper>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }}>
                                <Paper
                                    elevation={2}
                                    sx={{
                                        p: 4,
                                        height: "100%",
                                        borderLeft: 4,
                                        borderColor: "secondary.main",
                                        transition: "transform 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                        },
                                    }}
                                >
                                    <Typography
                                        variant="h4"
                                        gutterBottom
                                        sx={{
                                            fontWeight: 700,
                                            color: "secondary.main",
                                        }}
                                    >
                                        Our Vision
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        sx={{ lineHeight: 1.8 }}
                                    >
                                        To be recognized as the leading
                                        construction partner in our region,
                                        known for delivering projects that set
                                        industry benchmarks. We envision a
                                        future where sustainable building
                                        practices, cutting-edge technology, and
                                        superior craftsmanship come together to
                                        create structures that stand the test of
                                        time.
                                    </Typography>
                                </Paper>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>

                {/* Core Values */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: 2 }}
                    >
                        Our Core Values
                    </Typography>
                    <Typography
                        variant="h6"
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 6 }}
                    >
                        The principles that guide everything we do
                    </Typography>
                    <Grid container spacing={3}>
                        {coreValues.map((value, index) => (
                            <Grid
                                item
                                size={{ xs: 12, sm: 6, md: 4 }}
                                key={index}
                            >
                                <Card
                                    elevation={2}
                                    sx={{
                                        height: "100%",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 6,
                                            borderColor: "primary.main",
                                        },
                                        border: "2px solid transparent",
                                    }}
                                >
                                    <CardContent
                                        sx={{ textAlign: "center", p: 3 }}
                                    >
                                        <Box
                                            sx={{
                                                width: 64,
                                                height: 64,
                                                borderRadius: "50%",
                                                bgcolor: "primary.main",
                                                color: "white",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                mx: "auto",
                                                mb: 2,
                                                fontSize: "2rem",
                                                fontWeight: 700,
                                            }}
                                        >
                                            {index + 1}
                                        </Box>
                                        <Typography
                                            variant="h6"
                                            gutterBottom
                                            sx={{ fontWeight: 600 }}
                                        >
                                            {value.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {value.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Achievements */}
                <Box sx={{ bgcolor: "primary.main", color: "white", py: 8 }}>
                    <Container maxWidth="lg">
                        <Typography
                            variant="h3"
                            align="center"
                            gutterBottom
                            sx={{ fontWeight: 700, mb: 6 }}
                        >
                            Achievements & Recognition
                        </Typography>
                        <Grid container spacing={4}>
                            {achievements.map((achievement, index) => (
                                <Grid
                                    item
                                    size={{ xs: 12, sm: 6, md: 3 }}
                                    key={index}
                                >
                                    <Box sx={{ textAlign: "center" }}>
                                        <Avatar
                                            sx={{
                                                bgcolor: "secondary.main",
                                                width: 80,
                                                height: 80,
                                                mx: "auto",
                                                mb: 2,
                                            }}
                                        >
                                            {achievement.icon}
                                        </Avatar>
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: 600 }}
                                        >
                                            {achievement.text}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Team Preview */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h3"
                        align="center"
                        gutterBottom
                        sx={{ fontWeight: 700, mb: 2 }}
                    >
                        Meet Our Leadership
                    </Typography>
                    <Typography
                        variant="h6"
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 6 }}
                    >
                        Experienced professionals dedicated to your success
                    </Typography>
                    <Grid container spacing={4}>
                        {featuredTeam.map((member) => (
                            <Grid
                                item
                                size={{ xs: 12, sm: 6, md: 3 }}
                                key={member.id}
                            >
                                <Card
                                    elevation={2}
                                    sx={{
                                        textAlign: "center",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow: 6,
                                        },
                                    }}
                                >
                                    <Box sx={{ p: 3, pb: 2 }}>
                                        <Avatar
                                            src={member.image}
                                            alt={member.name}
                                            sx={{
                                                width: 120,
                                                height: 120,
                                                mx: "auto",
                                                mb: 2,
                                                border: 3,
                                                borderColor: "primary.main",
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
                                        <Divider sx={{ my: 2 }} />
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {member.bio.substring(0, 80)}...
                                        </Typography>
                                    </Box>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default About;
