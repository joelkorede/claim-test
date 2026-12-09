# Claims Portal starter (Laravel + React)

This starter implements the first claims workflow: customer/officer login, claim filing, role-filtered claim lists, officer status changes, and a status history for each claim.

Requires PHP 8.2+ (newer Laravel versions may need a higher one), Composer, and Node 20.19+ or 22.12+.

## Backend
Open PowerShell in the `claims-starter` folder and run:

    composer create-project laravel/laravel claims-api
    cd claims-api
    php artisan install:api

If asked to run migrations, choose yes. Return to `claims-starter`, then copy only the starter files into the Laravel app. Do not replace the Laravel `app/` folder:

    cd ..
    Copy-Item .\backend\app\Http\Controllers\*.php .\claims-api\app\Http\Controllers\ -Force
    Copy-Item .\backend\app\Models\*.php .\claims-api\app\Models\ -Force
    Copy-Item .\backend\database\migrations\*_create_claims_table.php .\claims-api\database\migrations\ -Force
    Copy-Item .\backend\database\seeders\DatabaseSeeder.php .\claims-api\database\seeders\DatabaseSeeder.php -Force
    Copy-Item .\backend\routes\api.php .\claims-api\routes\api.php -Force

Then enter the Laravel app and run the backend:

    cd .\claims-api
    php artisan migrate
    php artisan db:seed
    php artisan serve

This uses Laravel's default SQLite configuration. If setup did not create `database/database.sqlite`, create an empty file there before migrating. For MySQL, configure `.env` before migrating.

## Frontend
In a second terminal, from `claims-starter`:

    cd frontend
    npm install
    npm run dev

Keep both servers running. Open the Vite address (usually http://localhost:5173); its dev server proxies `/api` requests to Laravel on port 8000.

## Demo logins (password: password)
- customer@example.com: files claims
- officer@example.com: reviews them

The seeder creates demo accounts for local development only. Remove them and replace the token-based demo authentication setup before deploying.
