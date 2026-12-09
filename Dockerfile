# Multi-stage Next.js standalone image. www.aerscheduler.com's origin since
# 2026-12-08: .github/workflows/deploy.yml builds it, pushes it to ECR, and the
# API box runs it behind CloudFront (infra/prod/frontends.tf).
FROM node:22-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# NEXT_PUBLIC_* values are inlined into the client bundle at build time, so they
# are build args, not runtime env. All public (ad and analytics ids). Unset ones
# fall back to the defaults in src/lib/analytics.ts and src/lib/site.ts.
ARG NEXT_PUBLIC_GOOGLE_ADS_ID
ARG NEXT_PUBLIC_GADS_LABEL_SIGNUP_STARTED
ARG NEXT_PUBLIC_GADS_LABEL_SIGNUP_COMPLETED
ARG NEXT_PUBLIC_GADS_LABEL_ACTIVATED
ARG NEXT_PUBLIC_GADS_LABEL_SUBSCRIBED
ARG NEXT_PUBLIC_GADS_LABEL_DEMO_OPENED
ARG NEXT_PUBLIC_GADS_LABEL_DEMO_BOOKED
ARG NEXT_PUBLIC_GADS_LABEL_CONTACT
ARG NEXT_PUBLIC_META_PIXEL_ID
ENV NEXT_PUBLIC_GOOGLE_ADS_ID=$NEXT_PUBLIC_GOOGLE_ADS_ID \
    NEXT_PUBLIC_GADS_LABEL_SIGNUP_STARTED=$NEXT_PUBLIC_GADS_LABEL_SIGNUP_STARTED \
    NEXT_PUBLIC_GADS_LABEL_SIGNUP_COMPLETED=$NEXT_PUBLIC_GADS_LABEL_SIGNUP_COMPLETED \
    NEXT_PUBLIC_GADS_LABEL_ACTIVATED=$NEXT_PUBLIC_GADS_LABEL_ACTIVATED \
    NEXT_PUBLIC_GADS_LABEL_SUBSCRIBED=$NEXT_PUBLIC_GADS_LABEL_SUBSCRIBED \
    NEXT_PUBLIC_GADS_LABEL_DEMO_OPENED=$NEXT_PUBLIC_GADS_LABEL_DEMO_OPENED \
    NEXT_PUBLIC_GADS_LABEL_DEMO_BOOKED=$NEXT_PUBLIC_GADS_LABEL_DEMO_BOOKED \
    NEXT_PUBLIC_GADS_LABEL_CONTACT=$NEXT_PUBLIC_GADS_LABEL_CONTACT \
    NEXT_PUBLIC_META_PIXEL_ID=$NEXT_PUBLIC_META_PIXEL_ID
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
CMD ["node", "server.js"]
