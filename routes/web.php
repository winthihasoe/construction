<?php

use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

// Landing page
Route::get('/', [PageController::class, 'index'])->name('home');

// Design One Routes (Modern Minimalist - 5 pages)
Route::prefix('design-one')->group(function () {
    Route::get('/', [PageController::class, 'designOneHome'])->name('design-one.home');
    Route::get('/about', [PageController::class, 'designOneAbout'])->name('design-one.about');
    Route::get('/services', [PageController::class, 'designOneServices'])->name('design-one.services');
    Route::get('/projects', [PageController::class, 'designOneProjects'])->name('design-one.projects');
    Route::get('/contact', [PageController::class, 'designOneContact'])->name('design-one.contact');
});

// Design Two Routes (Professional Classic - 8 pages)
Route::prefix('design-two')->group(function () {
    Route::get('/', [PageController::class, 'designTwoHome'])->name('design-two.home');
    Route::get('/about', [PageController::class, 'designTwoAbout'])->name('design-two.about');
    Route::get('/services', [PageController::class, 'designTwoServices'])->name('design-two.services');
    Route::get('/projects', [PageController::class, 'designTwoProjects'])->name('design-two.projects');
    Route::get('/contact', [PageController::class, 'designTwoContact'])->name('design-two.contact');
    Route::get('/team', [PageController::class, 'designTwoTeam'])->name('design-two.team');
    Route::get('/testimonials', [PageController::class, 'designTwoTestimonials'])->name('design-two.testimonials');
    Route::get('/safety', [PageController::class, 'designTwoSafety'])->name('design-two.safety');
});

// Design Three Routes (Enterprise Bold - 14 pages)
Route::prefix('design-three')->group(function () {
    Route::get('/', [PageController::class, 'designThreeHome'])->name('design-three.home');
    Route::get('/about', [PageController::class, 'designThreeAbout'])->name('design-three.about');
    Route::get('/services', [PageController::class, 'designThreeServices'])->name('design-three.services');
    Route::get('/projects', [PageController::class, 'designThreeProjects'])->name('design-three.projects');
    Route::get('/contact', [PageController::class, 'designThreeContact'])->name('design-three.contact');
    Route::get('/team', [PageController::class, 'designThreeTeam'])->name('design-three.team');
    Route::get('/testimonials', [PageController::class, 'designThreeTestimonials'])->name('design-three.testimonials');
    Route::get('/safety', [PageController::class, 'designThreeSafety'])->name('design-three.safety');
    Route::get('/equipment', [PageController::class, 'designThreeEquipment'])->name('design-three.equipment');
    Route::get('/careers', [PageController::class, 'designThreeCareers'])->name('design-three.careers');
    Route::get('/blog', [PageController::class, 'designThreeBlog'])->name('design-three.blog');
    Route::get('/case-studies', [PageController::class, 'designThreeCaseStudies'])->name('design-three.case-studies');
    Route::get('/certifications', [PageController::class, 'designThreeCertifications'])->name('design-three.certifications');
    Route::get('/sustainability', [PageController::class, 'designThreeSustainability'])->name('design-three.sustainability');
});
