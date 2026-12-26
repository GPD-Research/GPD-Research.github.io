document.querySelectorAll('[data-release-repo]').forEach((el) => {
    const repo = el.getAttribute('data-release-repo');
    if (!repo) return;
    fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store',
    })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (!data || !data.tag_name) return;
            el.textContent = data.tag_name;
            if (el.tagName === 'A' && data.html_url) {
                el.setAttribute('href', data.html_url);
            }
            if (data.published_at) {
                el.setAttribute('title', `Latest GitHub release (${data.published_at.slice(0, 10)})`);
            }
        })
        .catch(() => {});
});
