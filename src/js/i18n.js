const I18n = {
    locale: 'pt-BR',
    texts: {},

    async load(locale) {
        const res = await fetch(`locales/${locale}.json`);
        this.texts = await res.json();
        this.locale = locale;
    },

    t(key) {
        return key.split('.').reduce((obj, k) => obj?.[k], this.texts) || key;
    },

    toggle() {
        return this.locale === 'pt-BR' ? 'en' : 'pt-BR';
    }
};
