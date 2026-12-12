// Admin navigation used only by the Electron app's website-style home page.
(() => {
    const accountLink = document.getElementById('account-nav-link');
    const client = window.csSupabase;
    if (!accountLink) return;
    const base = new URL('.', document.currentScript.src);
    const dashboardUrl = new URL('admin.html', base).href;
    const loginUrl = new URL('admin-login.html?desktop=1', base).href;

    // Keep in-app links navigating locally when the site is hosted by Electron.
    document.addEventListener('click', event => {
        const link = event.target.closest('header a.nav-btn[href]');
        if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const destination = new URL(link.href, window.location.href);
        if (destination.protocol !== 'file:') return;
        event.preventDefault();
        window.location.assign(destination.href);
    }, true);

    const dashboardLink = document.createElement('a');
    dashboardLink.className = accountLink.className;
    dashboardLink.href = dashboardUrl;
    dashboardLink.innerHTML = '<i class="fa-solid fa-shield-halved" aria-hidden="true"></i><span>Admin dashboard</span>';
    dashboardLink.hidden = true;
    dashboardLink.style.display = 'none';
    accountLink.parentElement.insertBefore(dashboardLink, accountLink);

    const signOutButton = document.createElement('button');
    signOutButton.type = 'button';
    signOutButton.className = accountLink.className;
    signOutButton.style.border = '0';
    signOutButton.style.font = 'inherit';
    signOutButton.style.cursor = 'pointer';
    signOutButton.innerHTML = '<i class="fa-solid fa-arrow-right-from-bracket" aria-hidden="true"></i><span>Sign out</span>';
    signOutButton.hidden = true;
    signOutButton.style.display = 'none';
    accountLink.parentElement.insertBefore(signOutButton, accountLink.nextSibling);

    function setVisible(isAdmin) {
        dashboardLink.hidden = !isAdmin;
        dashboardLink.style.display = isAdmin ? '' : 'none';
        signOutButton.hidden = !isAdmin;
        signOutButton.style.display = isAdmin ? '' : 'none';
    }
    function cachedAdmin(userId) {
        return new Promise(resolve => {
            if (!userId || !('indexedDB' in window)) return resolve(false);
            const request = indexedDB.open('cs-catering-admin-local', 2);
            request.onerror = () => resolve(false);
            request.onsuccess = () => {
                if (!request.result.objectStoreNames.contains('meta')) return resolve(false);
                const cached = request.result.transaction('meta').objectStore('meta').get('verifiedAdmin');
                cached.onsuccess = () => resolve(cached.result?.value?.id === userId);
                cached.onerror = () => resolve(false);
            };
        });
    }
    async function showAdminForUser(user) {
        if (!user) { setVisible(false); return; }
        const { data: isAdmin, error } = await client.rpc('is_admin');
        setVisible(error ? await cachedAdmin(user.id) : isAdmin === true);
    }
    signOutButton.addEventListener('click', async () => {
        if (!client) {
            const key = Object.keys(localStorage).find(item => item.startsWith('sb-') && item.endsWith('-auth-token'));
            if (key) localStorage.removeItem(key);
            window.location.replace(loginUrl);
            return;
        }
        const { error } = await client.auth.signOut();
        if (error) window.alert(error.message || 'Could not sign out.');
        else window.location.replace(loginUrl);
    });

    if (client) {
        client.auth.getSession().then(({ data }) => showAdminForUser(data?.session?.user));
        client.auth.onAuthStateChange((_event, session) => showAdminForUser(session?.user));
    } else {
        let user = null;
        try {
            const key = Object.keys(localStorage).find(item => item.startsWith('sb-') && item.endsWith('-auth-token'));
            user = key ? JSON.parse(localStorage.getItem(key) || '{}')?.user : null;
        } catch (_) {}
        if (user?.id && 'indexedDB' in window) {
            const request = indexedDB.open('cs-catering-admin-local', 2);
            request.onsuccess = () => {
                if (!request.result.objectStoreNames.contains('meta')) return;
                const cached = request.result.transaction('meta').objectStore('meta').get('verifiedAdmin');
                cached.onsuccess = () => setVisible(cached.result?.value?.id === user.id);
            };
        }
    }
})();
