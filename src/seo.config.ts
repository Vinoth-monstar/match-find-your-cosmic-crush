// Search and AI-answer-engine settings for this app, written by MonstarX's SEO/GEO settings.
//
// Change them in Preview → SEO/GEO or through the authorized builder SEO tools, not here: every save replaces this file. The managed helper
// src/lib/monstarx/seo.ts turns them into the <head> of every page, /robots.txt, /sitemap.xml and /llms.txt.

import type { SeoConfig } from '@/lib/monstarx/seo'

export const seo: SeoConfig = {
  "siteUrl": "",
  "siteName": "ராசி Match — Find Your Cosmic Crush",
  "defaultTitle": "ராசி Match — Find Your Cosmic Crush",
  "titleTemplate": "%s",
  "defaultDescription": "உங்க Crush உங்களுக்கு செட் ஆவாங்களா? Pick your Tamil rasi, discover your fictional love vibe and share a little cosmic chemistry. Just for fun • 18+. No login required.",
  "keywords": [],
  "locale": "en",
  "themeColor": "",
  "image": "/campaign-preview.png",
  "imageAlt": "Rasi Match — Find your cosmic crush, with a champagne-gold zodiac wheel and heart constellation on a midnight-purple galaxy.",
  "twitterSite": "",
  "twitterCard": "summary_large_image",
  "indexable": false,
  "robots": {
    "mode": "allow",
    "disallow": [],
    "aiCrawlers": "allow",
    "custom": ""
  },
  "sitemap": {
    "enabled": true,
    "exclude": [
      "/campaign-preview.png"
    ],
    "extra": []
  },
  "llms": {
    "enabled": true,
    "summary": "",
    "notes": ""
  },
  "organization": {
    "name": "ராசி Match — Find Your Cosmic Crush",
    "type": "Organization",
    "logo": null,
    "sameAs": [],
    "email": "",
    "phone": "",
    "address": ""
  },
  "verification": {
    "google": "",
    "bing": "",
    "yandex": "",
    "pinterest": ""
  },
  "faq": [],
  "pages": [
    {
      "path": "/",
      "title": "ராசி Match — Find Your Cosmic Crush",
      "description": "A little Tamil. A little cosmic. A lot of fun. Discover twelve playful rasi love vibes, check a fictional crush score and make a Story card. No login, just vibes. 18+.",
      "image": "/campaign-preview.png",
      "summary": "A free Tamil/Tanglish entertainment game with 12 zodiac archetypes, themed match cards, deterministic fictional scores and downloadable Story cards. Not astrology, real matchmaking or relationship advice."
    },
    {
      "path": "/c/$creatorId"
    },
    {
      "path": "/campaign-preview.png"
    },
    {
      "path": "/llms.txt"
    },
    {
      "path": "/media/$"
    },
    {
      "path": "/robots.txt"
    },
    {
      "path": "/sitemap.xml"
    }
  ],
  "paths": [
    "/",
    "/c/$creatorId",
    "/campaign-preview.png",
    "/llms.txt",
    "/media/$",
    "/robots.txt",
    "/sitemap.xml"
  ]
}

export default seo
