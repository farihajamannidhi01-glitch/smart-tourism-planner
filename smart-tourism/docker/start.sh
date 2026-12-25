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

# Run migrations and one-time initial seed under a DB advisory lock using the unpooled URL when available
if [ -n "${DATABASE_URL_UNPOOLED:-}" ] || [ -n "${DATABASE_URL:-}" ] || [ -n "${DB_HOST:-}" ]; then
    MIGRATE_DB_URL="${DATABASE_URL_UNPOOLED:-${DATABASE_URL:-}}"
    DATABASE_URL="$MIGRATE_DB_URL" php -r '
        require "vendor/autoload.php";
        $app = require_once "bootstrap/app.php";
        $kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
        $kernel->bootstrap();

        $pdo = Illuminate\Support\Facades\DB::connection()->getPdo();
        $driver = Illuminate\Support\Facades\DB::connection()->getDriverName();
        $locked = false;
        if ($driver === "pgsql") {
            $pdo->exec("SELECT pg_advisory_lock(74291042)");
            $locked = true;
        }

        try {
            Illuminate\Support\Facades\Artisan::call("migrate", ["--force" => true]);
            echo Illuminate\Support\Facades\Artisan::output();

            $destCount = (int) App\Models\Destination::count();
            if ($destCount === 0) {
                Illuminate\Support\Facades\Artisan::call("db:seed", ["--force" => true]);
                echo Illuminate\Support\Facades\Artisan::output();
            }
        } finally {
            if ($locked) {
                $pdo->exec("SELECT pg_advisory_unlock(74291042)");
            }
        }
    ' || echo "Warning: startup migration/seed failed"
fi

exec apache2-foreground
