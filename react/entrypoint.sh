#!/bin/sh

# Script d'initialisation pour le conteneur React

echo "🚀 Initialisation du conteneur React..."

# Attendre que l'API soit disponible
echo "⏳ Attente de l'API..."
until curl -f http://api:9000 > /dev/null 2>&1 || nc -z api 9000 2>/dev/null; do
  echo "API n'est pas encore disponible - en attente..."
  sleep 2
done

echo "✅ API est disponible"
echo "🚀 Démarrage du serveur Vite..."

# Lancer le serveur de développement Vite
exec npm run dev
