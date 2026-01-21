<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class PageController extends Controller
{
    // Landing Page
    public function index()
    {
        return Inertia::render('Home');
    }

    // Design One Routes (Modern Minimalist - 5 pages)
    public function designOneHome()
    {
        return Inertia::render('DesignOne/Home');
    }

    public function designOneAbout()
    {
        return Inertia::render('DesignOne/About');
    }

    public function designOneServices()
    {
        return Inertia::render('DesignOne/Services');
    }

    public function designOneProjects()
    {
        return Inertia::render('DesignOne/Projects');
    }

    public function designOneContact()
    {
        return Inertia::render('DesignOne/Contact');
    }

    // Design Two Routes (Professional Classic - 8 pages)
    public function designTwoHome()
    {
        return Inertia::render('DesignTwo/Home');
    }

    public function designTwoAbout()
    {
        return Inertia::render('DesignTwo/About');
    }

    public function designTwoServices()
    {
        return Inertia::render('DesignTwo/Services');
    }

    public function designTwoProjects()
    {
        return Inertia::render('DesignTwo/Projects');
    }

    public function designTwoContact()
    {
        return Inertia::render('DesignTwo/Contact');
    }

    public function designTwoTeam()
    {
        return Inertia::render('DesignTwo/Team');
    }

    public function designTwoTestimonials()
    {
        return Inertia::render('DesignTwo/Testimonials');
    }

    public function designTwoSafety()
    {
        return Inertia::render('DesignTwo/Safety');
    }

    // Design Three Routes (Enterprise Bold - 14 pages)
    public function designThreeHome()
    {
        return Inertia::render('DesignThree/Home');
    }

    public function designThreeAbout()
    {
        return Inertia::render('DesignThree/About');
    }

    public function designThreeServices()
    {
        return Inertia::render('DesignThree/Services');
    }

    public function designThreeProjects()
    {
        return Inertia::render('DesignThree/Projects');
    }

    public function designThreeContact()
    {
        return Inertia::render('DesignThree/Contact');
    }

    public function designThreeTeam()
    {
        return Inertia::render('DesignThree/Team');
    }

    public function designThreeTestimonials()
    {
        return Inertia::render('DesignThree/Testimonials');
    }

    public function designThreeSafety()
    {
        return Inertia::render('DesignThree/Safety');
    }

    public function designThreeEquipment()
    {
        return Inertia::render('DesignThree/Equipment');
    }

    public function designThreeCareers()
    {
        return Inertia::render('DesignThree/Careers');
    }

    public function designThreeBlog()
    {
        return Inertia::render('DesignThree/Blog');
    }

    public function designThreeCaseStudies()
    {
        return Inertia::render('DesignThree/CaseStudies');
    }

    public function designThreeCertifications()
    {
        return Inertia::render('DesignThree/Certifications');
    }

    public function designThreeSustainability()
    {
        return Inertia::render('DesignThree/Sustainability');
    }
}
