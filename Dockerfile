# ==========================================
# 1. BASE: Definimos la imagen base
# ==========================================
# Usamos Node 22 (Requerido por Vite 7) en versión Alpine (ligera)
FROM node:22-alpine AS base
WORKDIR /app
# Habilitamos Corepack para usar la versión correcta de Yarn
RUN corepack enable

# ==========================================
# 2. DEPS: Instalamos TODAS las dependencias
# ==========================================
FROM base AS deps
# Copiamos solo los archivos de dependencias para aprovechar el caché de Docker
COPY package.json yarn.lock ./
# Instalamos todo (incluyendo devDependencies como Vite, Tailwind, Typescript)
RUN yarn install --frozen-lockfile

# ==========================================
# 3. PROD-DEPS: Solo dependencias de producción
# ==========================================
FROM base AS production-deps
COPY package.json yarn.lock ./
# Instalamos SOLO lo necesario para correr (Express, Compression, React Router Node, etc.)
# Esto hace que la imagen final pese mucho menos.
RUN yarn install --frozen-lockfile --production && yarn cache clean

# ==========================================
# 4. BUILDER: Compilamos la aplicación
# ==========================================
FROM base AS builder
# Copiamos las dependencias completas del paso 2
COPY --from=deps /app/node_modules ./node_modules
# Copiamos TODO el código fuente (respetando el .dockerignore)
COPY . .

# Definimos variables para el build
ENV NODE_ENV=production

# Ejecutamos el build (Esto genera /app/build/client y /app/build/server)
RUN yarn run build

# ==========================================
# 5. RUNNER: La imagen final que se ejecutará
# ==========================================
FROM base AS runner
WORKDIR /app

# Configuramos el entorno de producción
ENV NODE_ENV=production
# Forzamos el puerto 5173 como lo requieres para Azure/Local
ENV PORT=5173

# A) Copiamos el package.json (para que el script "start" funcione)
COPY package.json ./

# B) Copiamos los node_modules limpios de producción (del paso 3)
COPY --from=production-deps /app/node_modules ./node_modules

# C) Copiamos el Build generado (del paso 4)
COPY --from=builder /app/build ./build

# D) Copiamos la carpeta public (iconos, robots.txt, etc.)
COPY --from=builder /app/public ./public

# E) ¡CRUCIAL! Copiamos tu servidor Express personalizado
COPY --from=builder /app/server.js ./server.js

# Exponemos el puerto
EXPOSE 5173

# Arrancamos usando tu script "start" que ejecuta "node server.js"
CMD ["yarn", "start"]