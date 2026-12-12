(() => {
    if (new URLSearchParams(window.location.search).get('desktop') !== '1') return;

    const emailInput = document.getElementById('admin-email');
    const client = window.csSupabase;
    const storageKey = 'cs-catering-admin-email';
    if (!emailInput || !client) return;

    let pendingEmail = '';
    let previousEmail = '';
    try {
        const rememberedEmail = window.localStorage.getItem(storageKey);
        if (rememberedEmail && !emailInput.value) emailInput.value = rememberedEmail;
    } catch (error) {
        console.warn('Could not read the remembered admin email.', error);
    }

    client.auth.onAuthStateChange((event, session) => {
        try {
            if (event === 'SIGNED_IN' && session?.user?.email) {
                previousEmail = window.localStorage.getItem(storageKey) || '';
                pendingEmail = session.user.email.trim();
                window.localStorage.setItem(storageKey, pendingEmail);
            } else if (event === 'SIGNED_OUT' && pendingEmail) {
                if (previousEmail) window.localStorage.setItem(storageKey, previousEmail);
                else window.localStorage.removeItem(storageKey);
                pendingEmail = '';
                previousEmail = '';
            }
        } catch (error) {
            console.warn('Could not update the remembered admin email.', error);
        }
    });
})();
