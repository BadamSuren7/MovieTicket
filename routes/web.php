<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');  
})->name('home');

Route::get('/movies', function () {
    return Inertia::render('Movies');
})->name('movies');

Route::get('/movie-detail', function () {
    return Inertia::render('MovieDetail');
})->name('movie.detail');

Route::get('/seat-selection', function () {
    return Inertia::render('SeatSelection');
})->name('seat.selection');

Route::get('/profile', function () {
    return Inertia::render('Profile');
})->name('profile');

Route::get('/movie/{id}', function ($id) {
    return Inertia::render('MovieDetail', ['movieId' => (int)$id]);
})->name('movie.detail');

Route::get('/favorites', function () {
    return Inertia::render('Favorites');
})->name('favorites');

Route::get('/theaters', function () {
    return Inertia::render('Theaters');
})->name('theaters');

Route::get('/admin', function () {
    return Inertia::render('Admin');
})->name('admin');

Route::get('/admin/movies', function () {
    return Inertia::render('AdminMovies');
})->name('admin.movies');

Route::get('/admin/theaters', function () {
    return Inertia::render('AdminTheaters');
})->name('admin.theaters');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';