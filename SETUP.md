# Pasco Dental Clinic — Setup Instructions

Run these commands in order from the project root directory:

```bash
# 1. Install Laravel (if not already done)
composer create-project laravel/laravel temp-laravel --prefer-dist
# Copy framework files from temp-laravel into this directory (excluding our custom files)
# Or alternatively, if the directory is empty except our files, move them out, create laravel, move them back.

# 2. Install Breeze with React + Inertia + TypeScript
composer require laravel/breeze --dev
php artisan breeze:install react --typescript --dark --pest

# 3. Install Spatie Permission
composer require spatie/laravel-permission
php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"

# 4. Install additional npm packages
npm install @fullcalendar/react @fullcalendar/daygrid @fullcalendar/timegrid @fullcalendar/interaction recharts lucide-react

# 5. Configure your .env file (database credentials)
# Copy .env.example to .env and update DB_DATABASE, DB_USERNAME, DB_PASSWORD

# 6. Run migrations and seeders
php artisan migrate
php artisan db:seed

# 7. Start development server
npm run dev        # (terminal 1)
php artisan serve  # (terminal 2)
```
