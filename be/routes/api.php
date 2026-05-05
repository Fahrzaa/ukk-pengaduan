<?php

use App\Http\Controllers\GlobalController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post("/register", [GlobalController::class, "handleRegis"]);
Route::post("/login", [GlobalController::class, "handleAuth"]);
Route::get("/getPengaduan", [GlobalController::class, "handleAuth"]);
Route::post("/cekdata", [GlobalController::class, "handleCek"]);
Route::post("/pengaduan", [GlobalController::class, "handlePengaduan"]);
