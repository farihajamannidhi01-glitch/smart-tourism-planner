#!/usr/bin/env bash
set -euo pipefail

PORT_VALUE="${PORT:-80}"
if [ "$PORT_VALUE" != "80" ]; then
    sed -i "s/Listen 80/Listen ${PORT_VALUE}/g" /etc/apache2/ports.conf
    sed -i "s/:80>/:${PORT_VALUE}>/g" /etc/apache2/sites-available/000-default.conf
fi

# Clear stale caches so runtime environment variables apply cleanly
php artisan config:clear || true
php artisan route:cache || true
php artisan view:cache || true

# Run migrations and one-time initial seed when database connection is configured
if [ -n "${DATABASE_URL:-}" ] || [ -n "${DB_HOST:-}" ]; then
    php artisan migrate --force || echo "Warning: migration skipped or failed"
    USER_COUNT=$(php -r '
        require "vendor/autoload.php";
        $app = require_once "bootstrap/app.php";
        $kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
        $kernel->bootstrap();
        try { echo App\Models\User::count(); } catch (Throwable $e) { echo "error"; }
    ' 2>/dev/null || echo "error")
    if [ "$USER_COUNT" = "0" ]; then
        php artisan db:seed --force || echo "Warning: db:seed failed"
    fi
fi

exec apache2-foreground
