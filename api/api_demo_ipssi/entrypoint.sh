#!/bin/bash

# Script d'initialisation pour le conteneur API Symfony

set -e

echo "🚀 Initialisation du conteneur API Symfony..."

# Attendre que la base de données soit prête
echo "⏳ Attente de PostgreSQL..."
until PGPASSWORD=$DB_PASSWORD psql -h db -U $DB_USER -d $DB_NAME -c "\q" 2>/dev/null; do
  echo "PostgreSQL n'est pas encore disponible - en attente..."
  sleep 1
done

echo "✅ PostgreSQL est disponible"

# Créer la base de données si elle n'existe pas
echo "📊 Préparation de la base de données..."
php bin/console doctrine:database:create --if-not-exists 2>/dev/null || true

# Exécuter les migrations
echo "🔄 Exécution des migrations..."
php bin/console doctrine:migrations:migrate --no-interaction --allow-no-migration 2>/dev/null || true

# Charger les fixtures (données de test)
if [ "$APP_ENV" == "dev" ]; then
  echo "🌱 Chargement des fixtures..."
  php bin/console doctrine:fixtures:load --no-interaction --append 2>/dev/null || true
fi

echo "✅ Initialisation complétée"

# Démarrer PHP-FPM
exec php-fpm
