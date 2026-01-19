/* Cloudflare Worker Configuration for InsureChime */

/**
 * This optional Cloudflare Worker can be used to:
 * - Add additional security headers
 * - Handle redirects and rewrites
 * - Implement rate limiting
 * - Add custom caching logic
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    // Redirect www to non-www
    if (url.hostname.startsWith('www.')) {
      const newUrl = new URL(request.url)
      newUrl.hostname = url.hostname.replace('www.', '')
      return Response.redirect(newUrl.toString(), 301)
    }

    // Forward to Firebase Hosting
    const response = await fetch(request)

    // Add security headers
    const newResponse = new Response(response.body, response)
    newResponse.headers.set('X-Content-Type-Options', 'nosniff')
    newResponse.headers.set('X-Frame-Options', 'SAMEORIGIN')
    newResponse.headers.set('X-XSS-Protection', '1; mode=block')
    newResponse.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    newResponse.headers.set('Permissions-Policy', 'geolocation=(), microphone=(), camera=()')

    // Add HSTS header (optional - Firebase already handles)
    newResponse.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')

    return newResponse
  },
}
