<?php

// use Illuminate\Http\Request;
// use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Dua;
use App\Models\Verse;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// ========== API Routes for Next.js ==========

// Get all duas (with their verses)
Route::get('/duas', function () {
    $duas = Dua::with('verses')->get();
    return response()->json([
        'success' => true,
        'data' => $duas
    ]);
});

// Get single dua by ID
Route::get('/duas/{id}', function ($id) {
    $dua = Dua::with('verses')->find($id);
    
    if (!$dua) {
        return response()->json([
            'success' => false,
            'message' => 'Dua not found'
        ], 404);
    }
    
    return response()->json([
        'success' => true,
        'data' => $dua
    ]);
});

// Get verses of a specific dua
Route::get('/duas/{id}/verses', function ($id) {
    $verses = Verse::where('dua_id', $id)
        ->orderBy('order', 'asc')
        ->get();
    
    return response()->json([
        'success' => true,
        'data' => $verses
    ]);
});