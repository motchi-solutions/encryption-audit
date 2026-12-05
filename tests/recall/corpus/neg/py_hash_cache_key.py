import hashlib
# cache key for a rendered page
def cache_key(rendered_html):
    return hashlib.sha256(rendered_html.encode()).hexdigest()
