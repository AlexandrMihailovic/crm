FROM php:8.4-fpm

# Arguments from docker-compose
ARG DOCKER_UID=1000
ARG DOCKER_GID=1000
ARG DOCKER_USER=laravel

# Set working directory
WORKDIR /var/www

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libpq-dev \
    zip \
    unzip \
    nodejs \
    npm

# Clear cache
RUN apt-get clean && rm -rf /var/lib/apt/lists/*

# Install PHP extensions
RUN docker-php-ext-install pdo pdo_pgsql mbstring exif pcntl bcmath gd

# Get latest Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Create system user to run Composer and Artisan Commands
RUN groupadd -g ${DOCKER_GID} ${DOCKER_USER} && \
    useradd -u ${DOCKER_UID} -g ${DOCKER_USER} -m ${DOCKER_USER} && \
    usermod -a -G www-data ${DOCKER_USER}

RUN mkdir -p /home/${DOCKER_USER}/.composer && \
    chown -R ${DOCKER_USER}:${DOCKER_USER} /home/${DOCKER_USER}

# Set user
USER ${DOCKER_USER}

# Copy existing application directory contents
COPY --chown=${DOCKER_USER}:${DOCKER_USER} . /var/www

# Expose port 9000 and start php-fpm server
EXPOSE 9000
CMD ["php-fpm"]