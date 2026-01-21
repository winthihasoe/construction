# Summit Builders & Construction - Website Design Showcase

A comprehensive website showcase demonstrating three progressively complex design variations for a construction and engineering company, built with Laravel, Inertia.js, React, and Material-UI (MUI).

## 🏗️ Project Overview

This project showcases **Summit Builders & Construction**, a fictional construction company, through three distinct website designs:

### Design One: Modern Minimalist (5 Pages)

- **Theme**: Clean, contemporary design with subtle elegance
- **Color Scheme**: Dark blue-gray (#2C3E50) and light gray (#95A5A6)
- **Pages**: Home, About, Services, Projects, Contact
- **Features**: Minimalist layouts, clean typography, subtle animations, mobile-first approach

### Design Two: Professional Classic (8 Pages)

- **Theme**: Enhanced professional design with rich features
- **Color Scheme**: Professional blue (#1976D2) and construction orange (#FF6F00)
- **Pages**: Home, About, Services, Projects, Contact, Team, Testimonials, Safety
- **Features**: Tabs, Accordions, Image galleries, hover effects, rating stars, team profiles

### Design Three: Enterprise Bold (14 Pages)

- **Theme**: Comprehensive enterprise solution with advanced features
- **Color Scheme**: Bold orange (#D84315) and steel gray (#37474F)
- **Pages**: Home, About, Services, Projects, Contact, Team, Testimonials, Safety, Equipment, Careers, Blog, Case Studies, Certifications, Sustainability
- **Features**: Parallax effects, Stepper forms, Timeline components, Masonry grids, animated counters, lightbox galleries, multi-step processes

## 🚀 Tech Stack

- **Backend**: Laravel 11.x + PHP
- **Frontend**: React 19.x + Inertia.js
- **UI Framework**: Material-UI (MUI) v7.3.7
- **Build Tool**: Vite 7.x
- **Styling**: Emotion (CSS-in-JS) + MUI theming

## 📁 Project Structure

```
resources/js/
├── Pages/
│   ├── Home.jsx                    # Landing page with design selection
│   ├── DesignOne/                  # 5 pages - Modern Minimalist
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   ├── DesignTwo/                  # 8 pages - Professional Classic
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   ├── Team.jsx
│   │   ├── Testimonials.jsx
│   │   └── Safety.jsx
│   └── DesignThree/                # 14 pages - Enterprise Bold
│       ├── Home.jsx
│       ├── About.jsx
│       ├── Services.jsx
│       ├── Projects.jsx
│       ├── Contact.jsx
│       ├── Team.jsx
│       ├── Testimonials.jsx
│       ├── Safety.jsx
│       ├── Equipment.jsx
│       ├── Careers.jsx
│       ├── Blog.jsx
│       ├── CaseStudies.jsx
│       ├── Certifications.jsx
│       └── Sustainability.jsx
├── Components/
│   ├── Navigation/
│   │   └── Header.jsx              # Shared navigation component
│   └── Common/
│       └── Footer.jsx              # Shared footer component
├── data/
│   └── companyData.js              # All company data (services, projects, team, etc.)
├── constants/
│   └── images.js                   # Curated Unsplash image URLs
└── themes/
    └── index.js                    # Three MUI theme configurations
```

## 🎨 Design Features

### Shared Across All Designs

- **Real Images**: Curated construction/engineering images from Unsplash
- **Realistic Data**: Detailed company profile with 8 projects, 8 team members, 6 services, testimonials, certifications
- **Navigation**: "Back to Showcase" button in all design pages
- **Responsive**: Mobile-first, fully responsive layouts
- **MUI Components**: Extensive use of Material-UI component library

### Progressive Complexity

- **Design One**: Simple cards, basic grids, minimalist approach (beginner-friendly)
- **Design Two**: Tabs, accordions, image lists, rating components (intermediate)
- **Design Three**: Stepper forms, timelines, masonry grids, parallax effects (advanced)

## 📊 Company Data

**Summit Builders & Construction**

- Founded: 2008
- Projects Completed: 450+
- Team Members: 85+
- Client Satisfaction: 98%
- Services: 6 core services (Commercial, Residential, Renovation, Project Management, Design-Build, Green Building)
- Portfolio: 8 showcase projects across California
- Team: 8 leadership members with bios and roles
- Certifications: LEED, OSHA, ISO 9001, AGC membership

## 🌐 Routes

```
/                           # Landing page (design selection)
/design-one/*              # Design One routes (5 pages)
/design-two/*              # Design Two routes (8 pages)
/design-three/*            # Design Three routes (14 pages)
```

## 🛠️ Installation & Setup

1. **Install Dependencies**

```bash
composer install
npm install
```

2. **Environment Setup**

```bash
cp .env.example .env
php artisan key:generate
```

3. **Run Development Servers**

```bash
# Terminal 1 - Laravel
php artisan serve

# Terminal 2 - Vite
npm run dev
```

4. **Access the Application**

```
http://localhost:8000
```

## 🎯 Key Features by Design

### Design One - Modern Minimalist

✅ Clean hero sections with full-width images  
✅ Statistics dashboard  
✅ Service preview cards  
✅ Project gallery with images  
✅ Simple contact form

### Design Two - Professional Classic

✅ All Design One features, plus:  
✅ Team member profiles with avatars  
✅ Client testimonials with ratings  
✅ Safety protocols and certifications  
✅ Tabbed service organization  
✅ Advanced project filtering  
✅ Interactive contact forms

### Design Three - Enterprise Bold

✅ All Design Two features, plus:  
✅ Equipment catalog with specifications  
✅ Career portal with job listings  
✅ Blog with search and categories  
✅ Detailed case studies  
✅ Certification timeline  
✅ Sustainability dashboard  
✅ Multi-step forms with Stepper  
✅ Parallax scrolling effects  
✅ Animated counters  
✅ Masonry grid layouts  
✅ Timeline components

## 📸 Images

All images are sourced from Unsplash with curated URLs for consistency:

- Hero images (construction sites, modern buildings)
- Project portfolio images (8 diverse construction projects)
- Team member headshots (professional portraits)
- Equipment and machinery images
- Office and workspace images
- Sustainability and green building images

## 🎨 MUI Components Used

- **Layout**: Container, Grid, Box, Stack
- **Surfaces**: Card, Paper, Accordion, AppBar
- **Inputs**: TextField, Button, Checkbox, Select
- **Data Display**: List, Table, Chip, Avatar, Rating, Timeline
- **Feedback**: Dialog, Snackbar, Progress, Skeleton
- **Navigation**: Tabs, Pagination, Drawer, Stepper
- **Utils**: ThemeProvider, CssBaseline

## 📝 Notes

- This is a **showcase/demonstration project** - no database or backend functionality
- All data is static and stored in `companyData.js`
- Forms are visual only (no actual submission)
- Images are loaded from Unsplash CDN
- Each design can be viewed independently
- Perfect for demonstrating design progression and MUI capabilities

## 🤝 Contributing

This is a showcase project. Feel free to use it as:

- A learning resource for React + MUI + Inertia.js
- A template for construction company websites
- A demonstration of design complexity progression
- A starting point for your own projects

## 📄 License

This project is for educational and demonstration purposes.

## 🙏 Credits

- **Images**: Unsplash contributors
- **UI Framework**: Material-UI team
- **Company Data**: Fictional but realistic construction industry data

---

**Built with ❤️ to showcase the power of modern web development**
