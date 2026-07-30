# Eighty4Labs Launch Checklist

Complete and verify every item against the final public deployment.

## Infrastructure

- [ ] DNS configured
- [ ] SSL enabled and forced
- [ ] Production domain redirects verified
- [ ] `NEXT_PUBLIC_SITE_URL` matches the final HTTPS origin
- [ ] Environment variables configured before the production build

## Contact and privacy

- [ ] Contact endpoint connected
- [ ] Contact endpoint validates, sanitizes, rate-limits, and protects against abuse
- [ ] Contact form tested through successful delivery
- [ ] Contact email and location confirmed
- [ ] Privacy Policy reviewed by qualified legal counsel
- [ ] Analytics consent requirements reviewed

## Brand assets and metadata

- [ ] Favicon verified in Chrome, Edge, Safari, and Firefox
- [ ] Apple touch icon verified on iOS
- [ ] Android manifest icons verified
- [ ] Home Open Graph image verified
- [ ] Platform Open Graph image verified
- [ ] About Open Graph image verified
- [ ] Contact Open Graph image verified
- [ ] Social previews tested with platform validators

## SEO and quality

- [ ] `robots.txt` verified on the public domain
- [ ] `sitemap.xml` verified and submitted where appropriate
- [ ] Canonical URLs verified
- [ ] Lighthouse run on production
- [ ] Safari QA completed
- [ ] Firefox QA completed
- [ ] Edge QA completed
- [ ] Mobile QA completed on iOS and Android
- [ ] Keyboard-only navigation tested
- [ ] Screen-reader smoke test completed

## Analytics

- [ ] Selected analytics provider configured
- [ ] Unused analytics provider variables left blank
- [ ] Analytics verified on the public domain
- [ ] Internal traffic and consent behavior reviewed

## Final verification

- [ ] Broken-link check completed
- [ ] Custom 404 verified
- [ ] Loading state verified
- [ ] Final content review completed
- [ ] Founder placeholder replaced or disabled
- [ ] No provisional labels remain
- [ ] Final static production build passes
