// Debug script for login modal
// Usage: open http://localhost:8000/index.html?modalDebug=1 and check console

(async function(){
    console.log('[login-modal-debug] starting');

    // Wait until initLoginModal exists or timeout
    const waitFor = (name, ms = 3000) => new Promise((resolve) => {
        const start = Date.now();
        const tick = () => {
            if (typeof window[name] === 'function') return resolve(true);
            if (Date.now() - start > ms) return resolve(false);
            requestAnimationFrame(tick);
        };
        tick();
    });

    const ok = await waitFor('initLoginModal', 4000);
    if (!ok) {
        console.error('[login-modal-debug] initLoginModal not found on page');
        return;
    }

    try {
        await initLoginModal();
        console.log('[login-modal-debug] initLoginModal completed');
    } catch (err) {
        console.error('[login-modal-debug] initLoginModal error', err);
        return;
    }

    // Check for overlay
    const overlay = document.getElementById('loginModalOverlay');
    if (!overlay) console.error('[login-modal-debug] Overlay element #loginModalOverlay not found');
    else console.log('[login-modal-debug] Overlay found');

    // Check loginModal instance
    if (!window.loginModal) console.error('[login-modal-debug] window.loginModal is not set');
    else console.log('[login-modal-debug] window.loginModal exists');

    // Find any existing locked element
    let locked = document.querySelector('[data-locked]');
    let createdTemp = false;
    if (!locked) {
        // Create a temporary locked button for testing
        locked = document.createElement('button');
        locked.textContent = 'TEMP-LOCKED-TEST';
        locked.setAttribute('data-locked', 'true');
        locked.style.position = 'fixed';
        locked.style.bottom = '12px';
        locked.style.right = '12px';
        locked.style.zIndex = '99999';
        document.body.appendChild(locked);
        createdTemp = true;
        console.log('[login-modal-debug] Created temporary [data-locked] button for test');
    } else {
        console.log('[login-modal-debug] Found existing [data-locked] element for test');
    }

    // Ensure overlay inactive initially
    console.log('[login-modal-debug] overlay.active before click =>', overlay?.classList.contains('active'));

    // Programmatically click the locked element to trigger the modal
    locked.click();

    // Small delay to allow modal to open
    await new Promise(r => setTimeout(r, 350));

    const isActive = overlay?.classList.contains('active');
    console.log('[login-modal-debug] overlay.active after click =>', isActive);

    if (isActive) {
        console.log('[login-modal-debug] SUCCESS: Modal opened by clicking locked element');
        // Close after short delay
        setTimeout(() => {
            if (window.loginModal) window.loginModal.close();
            if (createdTemp && locked.parentNode) locked.parentNode.removeChild(locked);
            console.log('[login-modal-debug] Cleaned up temporary elements');
        }, 800);
    } else {
        console.error('[login-modal-debug] FAILURE: Modal did not open. Trying openLoginModal() now...');
        // Try opening via API
        if (typeof openLoginModal === 'function') {
            try {
                await openLoginModal();
                await new Promise(r => setTimeout(r, 350));
                const nowActive = overlay?.classList.contains('active');
                console.log('[login-modal-debug] overlay.active after openLoginModal() =>', nowActive);
                if (createdTemp && locked.parentNode) locked.parentNode.removeChild(locked);
            } catch (err) {
                console.error('[login-modal-debug] openLoginModal() threw:', err);
            }
        } else {
            console.error('[login-modal-debug] openLoginModal not available');
        }
    }

})();
