<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Schema; // <-- add this
use Statamic\Statamic;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
       
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        // Only query the users table if it exists
        if (Schema::hasTable('users')) {
            $user = \App\Models\User::latest()->get();
        }

        // Statamic::script('app', 'cp');
        // Statamic::style('app', 'cp');
    }
}
