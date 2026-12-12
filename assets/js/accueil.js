// Page d'accueil : modale du cycle projet (étapes en français et en anglais)
function Accueil() {
    return {
        cycleOpen: false,
        step: 0,
        lang: window.siteLang ? window.siteLang() : 'fr',
        lastFocus: null,
        get steps() { return (window.CYCLE_STEPS || {})[this.lang] || []; },
        openCycle(i) {
            this.step = i;
            this.lastFocus = document.activeElement;
            this.cycleOpen = true;
            document.body.classList.add('overflow-hidden');
            this.$nextTick(() => {
                window.refreshIcons && window.refreshIcons();
                this.$refs.closeBtn && this.$refs.closeBtn.focus({ preventScroll: true });
                // attendre que la modale soit visible avant de faire défiler jusqu'à l'étape
                setTimeout(() => {
                    const el = document.getElementById('step-' + i);
                    const box = el && el.closest('.overflow-y-auto');
                    if (box) box.scrollTop = i === 0 ? 0 : el.offsetTop - 120;
                }, 80);
            });
        },
        closeCycle() {
            if (!this.cycleOpen) return;
            this.cycleOpen = false;
            document.body.classList.remove('overflow-hidden');
            this.lastFocus && this.lastFocus.focus && this.lastFocus.focus();
        }
    };
}
