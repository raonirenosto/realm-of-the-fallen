async function init() {
    await I18n.load('pt-BR');
    await Engine.loadChapter('chapter1.json');
    Engine.playScene('cena1');

    const langBtn = document.getElementById('lang-toggle');
    langBtn.addEventListener('click', async () => {
        const next = I18n.toggle();
        await I18n.load(next);
        langBtn.textContent = next === 'pt-BR' ? 'EN' : 'PT';
        Engine.playScene(Engine.currentScene);
    });
}

init();
