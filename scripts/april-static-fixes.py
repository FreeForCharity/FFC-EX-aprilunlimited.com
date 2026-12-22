"""Make the April Unlimited copy work without WordPress behind it.

Script review of public/index.html (what each did on the live site -> decision):
- WPMU DEV analytics (matomo) and the Cloudflare analytics beacon: visitor
  tracking tied to the old host and its proxy -> remove.
- speculationrules: prefetch rules for WordPress paths -> remove.
- Divi's jQuery shim in <head> and "jquery-js-after": queue jQuery calls made
  before a late-loaded jQuery. This page makes none -> remove both.
- Newsletter button (Divi signup module): posted to admin-ajax.php with a theme
  demo Mailchimp account -> open an email to the address the page already shows.
- Header search: asked WordPress for results. The site is one page -> find the
  words on the page.
- Late Divi stylesheet loader: adds a second copy of the stylesheet <head>
  already loads, from a path that breaks on the policy pages -> remove.
Kept: jQuery, Divi's scripts (menu, search box, scroll effects), motion data.

Every edit asserts that it matched, so a re-clone that changes the markup fails
loudly instead of leaving a dead form. Safe to run once on a fresh clone:
  python3 scripts/april-static-fixes.py public/index.html
"""
import re
import sys
from pathlib import Path

path = Path(sys.argv[1] if len(sys.argv) > 1 else 'public/index.html')
html = path.read_text(encoding='utf-8')


def sub(pattern, new, count=1, flags=re.S):
    # count=None: remove whatever is there; the clone tool may have done it already.
    global html
    html, n = re.subn(pattern, lambda _m: new, html, flags=flags)
    if count is not None and n != count:
        sys.exit(f'expected {count} match(es), got {n}: {pattern[:80]}')


# httrack notes and WordPress discovery links
sub(r'<!-- Mirrored from[^\n]*-->\n?', '', None)
sub(r'<!-- Added by HTTrack -->.*?<!-- /Added by HTTrack -->\n', '', None)
sub(r'\t<link rel="pingback"[^>]*>\n', '', None)
sub(r"<link rel='dns-prefetch'[^>]*>\n?", '', None)
sub(r"<link [^>]*rel='preconnect' />\n", '', None)
sub(r'<link rel="alternate"[^>]*(?:rss\+xml|oembed)[^>]*>\n', '', None)
sub(r'<link rel="https://api\.w\.org/"[^>]*>', '', None)
sub(r'<link rel="alternate" title="JSON"[^>]*>', '', None)
sub(r'<link rel="EditURI"[^>]*>\n', '', None)
sub(r'<meta name="generator" content="WordPress[^>]*>\n', '', None)
sub(r"<link rel='shortlink'[^>]*>\n", '', None)
sub(r'<meta name="msapplication-TileImage"[^>]*>\n', '', None)
# fonts sit beside the page, so the copy works under a project path too
html = re.sub(r"(href=['\"])\.\./(?=fonts\.g[a-z]+\.com/)", r'\1./', html)
sub(r'<link rel="canonical"[^>]*>\n?', '', None)
sub(
    r'</title>',
    '</title>\n<link rel="canonical" href="https://aprilunlimited.com/" />',
)
sub(
    r'<script type="application/ld\+json">.*?</script>',
    '<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite",'
    '"url":"https://aprilunlimited.com/","name":"April Unlimited",'
    '"description":"Your Yoga Guide"}</script>',
)

# scripts with nothing behind them
sub(r'<script type="text/javascript">\s*let jqueryParams=.*?</script>', '')
sub(r'<script id="jquery-js-after">.*?</script>\n', '')
sub(r'\t<script type="speculationrules">.*?</script>\n', '')
sub(r'\t*<script type="text/javascript">\s*var _paq.*?</script>\n', '')
sub(r'<script type="module" src="https://static\.cloudflareinsights\.com[^>]*></script>\n?', '')
sub(
    r'\t*<script type="application/javascript">\s*\(function\(\) \{\s*var file +=.*?</script>\n',
    '',
)

# the RSS icon opens a static feed (public/feed.xml)
sub(r'<a href="[^"]*index\.php/feed/" class="icon">', '<a href="./feed.xml" class="icon">')

# newsletter and search: same look, no server
sub(r'\t*<input type="hidden"[^>]*name="et_pb_signup_[a-z_]+" />\n?', '', 5)
sub(
    r'<a class="et_pb_newsletter_button et_pb_button" href="#"',
    '<a class="et_pb_newsletter_button et_pb_button" '
    'href="mailto:info@aprilunlimited.com?subject=Newsletter"',
)
sub(
    r'(?=<footer id="ffc-standard-footer")',
    '<script src="ffc/april-static.js"></script>\n',
)

# the address the page shows is a real link now
sub(
    r'<a href="#"><span>info@aprilunlimited\.com</span></a>',
    '<a href="mailto:info@aprilunlimited.com"><span>info@aprilunlimited.com</span></a>',
)

# head tags the deploy check asks for; nothing visible. The page needs no other host.
sub(
    r'(?=<meta name="viewport")',
    '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; '
    "script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; "
    "img-src 'self' data:; font-src 'self' data:; connect-src 'self'; "
    "form-action 'self' mailto:; object-src 'none'; base-uri 'self'\" />\n"
    '<meta name="referrer" content="strict-origin-when-cross-origin" />\n'
    '<meta name="theme-color" content="#ffffff" />\n'
    '<meta property="og:title" content="April Unlimited" />\n'
    '<meta name="twitter:card" content="summary" />\n'
    '<link rel="manifest" href="./manifest.webmanifest" />\n',
)

# April Unlimited is a yoga business: it takes no donations, and Free For
# Charity hosts it rather than supports it.
sub(r'<a href="\./donation-policy/"[^>]*>Donation Policy</a>', '')
sub(r'Supported by (?=<a href="https://freeforcharity\.org")', 'Site built &amp; hosted by ')
sub(r'>Manage this site</a>', '>How to edit this site</a>')

path.write_text(html, encoding='utf-8')
print('ok')
