// Public-site account label. Desktop-only admin navigation is loaded from the
// Electron app's own UI folder and is never initialized on the hosted website.
(() => {
    const accountLink = document.getElementById('account-nav-link');
    const scriptUrl = document.currentScript?.src;
    const desktopApp = window.location.protocol === 'file:';
    if (desktopApp && scriptUrl && !document.getElementById('desktop-account-nav-script')) {
        const desktopNav = document.createElement('script');
        desktopNav.id = 'desktop-account-nav-script';
        desktopNav.src = new URL('../../Admin Desktop App/ui/desktop-account-nav.js', scriptUrl).href;
        document.head.append(desktopNav);
    }

    const client = window.csSupabase;
    if (!accountLink || !client) return;
    const label = accountLink.querySelector('span');
    async function renderAccount(user) {
        if (!user) {
            label.textContent = 'Login';
            accountLink.title = 'Login';
            accountLink.setAttribute('aria-label', 'Login');
            return;
        }
        const fallback = user.user_metadata?.full_name?.trim() || user.email?.split('@')[0] || 'Account';
        let profile = null;
        try {
            const result = await client.from('profiles').select('full_name, phone_number').eq('id', user.id).maybeSingle();
            profile = result.data;
        } catch (_) {}
        const name = profile?.full_name?.trim() || fallback;
        label.textContent = name;
        accountLink.title = [name, user.email, profile?.phone_number].filter(Boolean).join(' | ');
        accountLink.setAttribute('aria-label', `Account: ${name}${user.email ? `, ${user.email}` : ''}`);
    }
    client.auth.getSession().then(({ data }) => renderAccount(data?.session?.user || null));
    client.auth.onAuthStateChange((_event, session) => renderAccount(session?.user || null));
})();
