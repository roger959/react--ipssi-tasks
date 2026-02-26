FROM php:8.3-fpm-alpine

# Install necessary PHP extensions
RUN apk add --no-cache \
    curl \
    libpq-dev \
    libzip-dev \
    zip \
    git \
    postgresql-client \
    && docker-php-ext-install \
    pdo \
    pdo_pgsql \
    zip

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /app

# Copy all application files first
COPY . .

# Install dependencies without running post-install scripts
RUN composer install --no-dev --optimize-autoloader --no-scripts

# Create necessary directories
RUN mkdir -p var/cache var/log && chmod -R 777 var

EXPOSE 9000

CMD ["php-fpm"]

