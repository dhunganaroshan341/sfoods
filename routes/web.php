<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Route::statamic('example', 'example-view', [
//     'title' => 'Example'
// ]);
Route::get('/clear-cache', function () {
    $exitCode = Artisan::call('vendor:publish --tag="statamic-tinymce-cloud-config"');
    $exitCode = Artisan::call('cache:clear');
    // return what you want
});
