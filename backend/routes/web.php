<?php

use App\Http\Controllers\TestController;
use App\Http\Middleware\SetLocale;
use App\Models\Dua;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('pages.home');
})->middleware(SetLocale::class)->name('home');

Route::get('/dua/{dua:number}/', function (Dua $dua) {
    $dua->load('verses');
    $dua->verses()->orderBy('order', 'asc');

    return view('dua-show', compact('dua'));
})->name('dua');

Route::get('/dua-list/', function () {
    $duas = Dua::all();

    return view('dua-list', compact('duas'));
});

if (!App::isProduction()) {
    Route::prefix('test')->name('test.')->group(function () {
        Route::get('/phpinfo', [TestController::class, 'phpInfo']);
        Route::get('/time', [TestController::class, 'time']);
        Route::get('/token', [TestController::class, 'token']);
        Route::get('/auth', [TestController::class, 'auth']);
        Route::get('/headers', [TestController::class, 'headers']);

        Route::any('/t1', [TestController::class, 't1']);
        Route::any('/t2', [TestController::class, 't2']);
        Route::any('/t3', [TestController::class, 't3']);
        Route::any('/t4', [TestController::class, 't4']);
        Route::any('/t5', [TestController::class, 't5']);
        Route::any('/t6', [TestController::class, 't6']);
    });
}
