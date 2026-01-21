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
    TextField,
    InputAdornment,
    Chip,
    Pagination,
} from "@mui/material";
import { Masonry } from "@mui/lab";
import { themeThree } from "../../themes";
import Header from "../../Components/Navigation/Header";
import Footer from "../../Components/Common/Footer";
import { BLOG_POSTS } from "../../data/companyData";
import { IMAGES } from "../../constants/images";
import SearchIcon from "@mui/icons-material/Search";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const Blog = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;

    const categories = [
        "all",
        ...new Set(BLOG_POSTS.map((post) => post.category)),
    ];

    const filteredPosts = BLOG_POSTS.filter((post) => {
        const matchesSearch =
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory =
            selectedCategory === "all" || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const handleCategoryClick = (category) => {
        setSelectedCategory(category);
        setCurrentPage(1);
    };

    const handlePageChange = (event, value) => {
        setCurrentPage(value);
    };

    const featuredPosts = BLOG_POSTS.slice(0, 2);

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
                        backgroundImage: `linear-gradient(rgba(216, 67, 21, 0.9), rgba(191, 54, 12, 0.9)), url(${IMAGES.hero1})`,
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
                            Industry{" "}
                            <Box component="span" sx={{ color: "#FFF3E0" }}>
                                Insights
                            </Box>
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{ color: "white", maxWidth: 700 }}
                        >
                            Expert perspectives on construction, innovation, and
                            industry trends
                        </Typography>
                    </Container>
                </Box>

                {/* Featured Posts */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
                        <TrendingUpIcon
                            sx={{ fontSize: 40, color: "primary.main", mr: 2 }}
                        />
                        <Typography variant="h3" sx={{ fontWeight: 700 }}>
                            Featured Posts
                        </Typography>
                    </Box>
                    <Grid container spacing={4}>
                        {featuredPosts.map((post, index) => (
                            <Grid item size={{ xs: 12, md: 6 }} key={index}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        cursor: "pointer",
                                        transition:
                                            "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "translateY(-16px)",
                                            boxShadow:
                                                "0 24px 48px rgba(0,0,0,0.3)",
                                            "& .featured-image": {
                                                transform: "scale(1.1)",
                                            },
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            position: "relative",
                                            overflow: "hidden",
                                            height: 300,
                                        }}
                                    >
                                        <CardMedia
                                            className="featured-image"
                                            component="img"
                                            image={post.image}
                                            alt={post.title}
                                            sx={{
                                                height: "100%",
                                                transition:
                                                    "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                            }}
                                        />
                                        <Chip
                                            label="FEATURED"
                                            color="primary"
                                            sx={{
                                                position: "absolute",
                                                top: 16,
                                                right: 16,
                                                fontWeight: 700,
                                            }}
                                        />
                                    </Box>
                                    <CardContent sx={{ p: 3 }}>
                                        <Chip
                                            label={post.category}
                                            color="primary"
                                            size="small"
                                            sx={{ mb: 2 }}
                                        />
                                        <Typography
                                            variant="h4"
                                            sx={{ fontWeight: 700, mb: 2 }}
                                        >
                                            {post.title}
                                        </Typography>
                                        <Typography
                                            variant="body1"
                                            color="text.secondary"
                                            sx={{ mb: 3 }}
                                        >
                                            {post.excerpt}
                                        </Typography>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                gap: 2,
                                                flexWrap: "wrap",
                                                alignItems: "center",
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 0.5,
                                                }}
                                            >
                                                <PersonIcon
                                                    sx={{
                                                        fontSize: 18,
                                                        color: "text.secondary",
                                                    }}
                                                />
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    {post.author}
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 0.5,
                                                }}
                                            >
                                                <CalendarTodayIcon
                                                    sx={{
                                                        fontSize: 16,
                                                        color: "text.secondary",
                                                    }}
                                                />
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    {post.date}
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 0.5,
                                                }}
                                            >
                                                <AccessTimeIcon
                                                    sx={{
                                                        fontSize: 16,
                                                        color: "text.secondary",
                                                    }}
                                                />
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    {post.readTime}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>

                {/* Search and Filter */}
                <Box sx={{ py: 6, bgcolor: "grey.50" }}>
                    <Container maxWidth="lg">
                        <Grid container spacing={3} alignItems="center">
                            <Grid item size={{ xs: 12, md: 6 }}>
                                <TextField
                                    fullWidth
                                    placeholder="Search articles..."
                                    value={searchTerm}
                                    onChange={handleSearchChange}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchIcon />
                                            </InputAdornment>
                                        ),
                                    }}
                                    sx={{
                                        bgcolor: "white",
                                        "& .MuiOutlinedInput-root": {
                                            "&:hover fieldset": {
                                                borderColor: "primary.main",
                                            },
                                        },
                                    }}
                                />
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }}>
                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 1,
                                        flexWrap: "wrap",
                                        justifyContent: {
                                            xs: "flex-start",
                                            md: "flex-end",
                                        },
                                    }}
                                >
                                    {categories.map((category, index) => (
                                        <Chip
                                            key={index}
                                            label={category.toUpperCase()}
                                            onClick={() =>
                                                handleCategoryClick(category)
                                            }
                                            color={
                                                selectedCategory === category
                                                    ? "primary"
                                                    : "default"
                                            }
                                            sx={{
                                                fontWeight: 600,
                                                transition:
                                                    "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                                "&:hover": {
                                                    transform:
                                                        "translateY(-4px)",
                                                    boxShadow:
                                                        "0 4px 8px rgba(0,0,0,0.2)",
                                                },
                                            }}
                                        />
                                    ))}
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>

                {/* Blog Grid with Masonry */}
                <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Typography
                        variant="h6"
                        sx={{ mb: 4, color: "text.secondary" }}
                    >
                        {filteredPosts.length} article
                        {filteredPosts.length !== 1 ? "s" : ""} found
                    </Typography>
                    <Masonry columns={{ xs: 1, sm: 2, md: 3 }} spacing={3}>
                        {currentPosts.map((post, index) => (
                            <Card
                                key={index}
                                sx={{
                                    cursor: "pointer",
                                    transition:
                                        "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                    "&:hover": {
                                        transform: "translateY(-12px)",
                                        boxShadow:
                                            "0 20px 40px rgba(0,0,0,0.2)",
                                        "& .blog-image": {
                                            transform: "scale(1.1)",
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
                                        className="blog-image"
                                        component="img"
                                        height={index % 2 === 0 ? 250 : 200}
                                        image={post.image}
                                        alt={post.title}
                                        sx={{
                                            transition:
                                                "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                        }}
                                    />
                                </Box>
                                <CardContent>
                                    <Chip
                                        label={post.category}
                                        color="primary"
                                        size="small"
                                        sx={{ mb: 2 }}
                                    />
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 700, mb: 1 }}
                                    >
                                        {post.title}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mb: 2 }}
                                    >
                                        {post.excerpt}
                                    </Typography>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            gap: 1.5,
                                            flexWrap: "wrap",
                                        }}
                                    >
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {post.author}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            •
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {post.date}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            •
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {post.readTime}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        ))}
                    </Masonry>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                mt: 6,
                            }}
                        >
                            <Pagination
                                count={totalPages}
                                page={currentPage}
                                onChange={handlePageChange}
                                color="primary"
                                size="large"
                                sx={{
                                    "& .MuiPaginationItem-root": {
                                        fontSize: "1.1rem",
                                        fontWeight: 600,
                                        transition:
                                            "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                        "&:hover": {
                                            transform: "scale(1.1)",
                                        },
                                    },
                                }}
                            />
                        </Box>
                    )}
                </Container>

                <Footer />
            </Box>
        </ThemeProvider>
    );
};

export default Blog;
