import { Routes } from '@/data/routes'

export const FALLBACK_ROBOTS_TXT = `User-agent: *
Disallow: /

User-agent: Googlebot
Allow: /assets/*
Allow: /*${Routes.LOGIN}
Allow: /*${Routes.SIGN_UP_STUDENT}
Allow: /*${Routes.SIGN_UP_COACH}
Allow: /*${Routes.SIGN_UP_PARENT}
Allow: /*${Routes.SIGN_UP_ADMIN}
Allow: /*${Routes.LOST_PASSWORD}
Allow: /*${Routes.ACCESS_RESTRICTED}
Disallow: /*
Disallow: /*/*

User-agent: Bingbot
Allow: /assets/*
Allow: /*${Routes.LOGIN}
Allow: /*${Routes.SIGN_UP_STUDENT}
Allow: /*${Routes.SIGN_UP_COACH}
Allow: /*${Routes.SIGN_UP_PARENT}
Allow: /*${Routes.SIGN_UP_ADMIN}
Allow: /*${Routes.LOST_PASSWORD}
Allow: /*${Routes.ACCESS_RESTRICTED}
Disallow: /*
Disallow: /*/*

User-agent: OpenAI
Allow: /assets/*
Allow: /*${Routes.LOGIN}
Allow: /*${Routes.SIGN_UP_STUDENT}
Allow: /*${Routes.SIGN_UP_COACH}
Allow: /*${Routes.SIGN_UP_PARENT}
Allow: /*${Routes.SIGN_UP_ADMIN}
Allow: /*${Routes.LOST_PASSWORD}
Allow: /*${Routes.ACCESS_RESTRICTED}
Disallow: /*
Disallow: /*/*`
