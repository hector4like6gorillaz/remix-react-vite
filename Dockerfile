# ==========================================
# 1. BASE
# ==========================================
FROM node:22-alpine AS base

WORKDIR /app

RUN corepack enable


# ==========================================
# 2. DEPS
# ==========================================
FROM base AS deps

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile


# ==========================================
# 3. PROD-DEPS
# ==========================================
FROM base AS production-deps

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile --production \
    && yarn cache clean


# ==========================================
# 4. BUILDER
# ==========================================
FROM base AS builder

COPY --from=deps /app/node_modules ./node_modules

COPY . .

ENV NODE_ENV=production

RUN yarn run build


# ==========================================
# 5. RUNNER
# ==========================================
FROM base AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5173

# package.json para yarn start
COPY package.json ./

# Dependencias únicamente de producción
COPY --from=production-deps /app/node_modules ./node_modules

# Build React Router
COPY --from=builder /app/build ./build

# Public
COPY --from=builder /app/public ./public

# Servidor completo
COPY --from=builder /app/server ./server

EXPOSE 5173

CMD ["yarn", "start"]