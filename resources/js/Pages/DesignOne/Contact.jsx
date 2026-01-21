import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Stack,
    TextField,
    Card,
    CardContent,
} from "@mui/material";
import { Link } from "@inertiajs/react";
import { ThemeProvider } from "@mui/material/styles";
import { themeOne } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { COMPANY_INFO } from "../../data/companyData";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

export default function Contact() {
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
                            Contact Us
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 300, opacity: 0.9 }}
                        >
                            Get in touch with our team
                        </Typography>
                    </Container>
                </Box>

                {/* Contact Section */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Grid container spacing={6}>
                        {/* Contact Form */}
                        <Grid item size={{ xs: 12, md: 7 }}>
                            <Card>
                                <CardContent sx={{ p: 4 }}>
                                    <Typography
                                        variant="h5"
                                        gutterBottom
                                        sx={{ fontWeight: 400, mb: 3 }}
                                    >
                                        Send Us a Message
                                    </Typography>
                                    <Stack spacing={3}>
                                        <Grid container spacing={2}>
                                            <Grid item size={{ xs: 12, sm: 6 }}>
                                                <TextField
                                                    fullWidth
                                                    label="First Name"
                                                    variant="outlined"
                                                />
                                            </Grid>
                                            <Grid item size={{ xs: 12, sm: 6 }}>
                                                <TextField
                                                    fullWidth
                                                    label="Last Name"
                                                    variant="outlined"
                                                />
                                            </Grid>
                                        </Grid>
                                        <TextField
                                            fullWidth
                                            label="Email"
                                            type="email"
                                            variant="outlined"
                                        />
                                        <TextField
                                            fullWidth
                                            label="Phone"
                                            variant="outlined"
                                        />
                                        <TextField
                                            fullWidth
                                            label="Subject"
                                            variant="outlined"
                                        />
                                        <TextField
                                            fullWidth
                                            label="Message"
                                            multiline
                                            rows={6}
                                            variant="outlined"
                                        />
                                        <Button
                                            variant="contained"
                                            size="large"
                                            sx={{ py: 1.5 }}
                                        >
                                            Send Message
                                        </Button>
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Contact Information */}
                        <Grid item size={{ xs: 12, md: 5 }}>
                            <Stack spacing={3}>
                                <Card>
                                    <CardContent sx={{ p: 3 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "flex-start",
                                                mb: 2,
                                            }}
                                        >
                                            <PhoneIcon
                                                sx={{
                                                    mr: 2,
                                                    color: "primary.main",
                                                }}
                                            />
                                            <Box>
                                                <Typography
                                                    variant="subtitle2"
                                                    gutterBottom
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    Phone
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {COMPANY_INFO.phone}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardContent sx={{ p: 3 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "flex-start",
                                                mb: 2,
                                            }}
                                        >
                                            <EmailIcon
                                                sx={{
                                                    mr: 2,
                                                    color: "primary.main",
                                                }}
                                            />
                                            <Box>
                                                <Typography
                                                    variant="subtitle2"
                                                    gutterBottom
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    Email
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {COMPANY_INFO.email}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardContent sx={{ p: 3 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "flex-start",
                                                mb: 2,
                                            }}
                                        >
                                            <LocationOnIcon
                                                sx={{
                                                    mr: 2,
                                                    color: "primary.main",
                                                }}
                                            />
                                            <Box>
                                                <Typography
                                                    variant="subtitle2"
                                                    gutterBottom
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    Main Office
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {
                                                        COMPANY_INFO.mainOffice
                                                            .address
                                                    }
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {
                                                        COMPANY_INFO.mainOffice
                                                            .city
                                                    }
                                                    ,{" "}
                                                    {
                                                        COMPANY_INFO.mainOffice
                                                            .state
                                                    }{" "}
                                                    {
                                                        COMPANY_INFO.mainOffice
                                                            .zip
                                                    }
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardContent sx={{ p: 3 }}>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "flex-start",
                                                mb: 2,
                                            }}
                                        >
                                            <AccessTimeIcon
                                                sx={{
                                                    mr: 2,
                                                    color: "primary.main",
                                                }}
                                            />
                                            <Box>
                                                <Typography
                                                    variant="subtitle2"
                                                    gutterBottom
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    Business Hours
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {COMPANY_INFO.businessHours}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>

                                {/* Branch Locations */}
                                <Card>
                                    <CardContent sx={{ p: 3 }}>
                                        <Typography
                                            variant="subtitle2"
                                            gutterBottom
                                            sx={{ fontWeight: 600, mb: 2 }}
                                        >
                                            Branch Locations
                                        </Typography>
                                        {COMPANY_INFO.branches.map(
                                            (branch, index) => (
                                                <Box
                                                    key={index}
                                                    sx={{
                                                        mb:
                                                            index <
                                                            COMPANY_INFO
                                                                .branches
                                                                .length -
                                                                1
                                                                ? 2
                                                                : 0,
                                                    }}
                                                >
                                                    <Typography
                                                        variant="body2"
                                                        sx={{ fontWeight: 500 }}
                                                    >
                                                        {branch.city}
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        {branch.address}
                                                    </Typography>
                                                </Box>
                                            ),
                                        )}
                                    </CardContent>
                                </Card>
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
}
