const Engine = {
    chapter: null,
    currentScene: null,
    typing: false,
    typeSpeed: 90,
    _interval: null,
    _target: null,
    _fullText: '',
    _callback: null,
    _queue: [],

    async loadChapter(chapterFile) {
        const res = await fetch(`data/chapters/${chapterFile}`);
        this.chapter = await res.json();
    },

    playScene(sceneId) {
        const scene = this.chapter.scenes[sceneId];
        if (!scene) return;
        this.currentScene = sceneId;

        const imgContainer = document.getElementById('scene-image');
        if (scene.image) {
            imgContainer.innerHTML = `<img src="assets/images/${scene.image}" alt="">`;
        } else {
            imgContainer.innerHTML = '';
        }

        document.getElementById('dialogue-box').innerHTML = '';
        document.getElementById('choices').innerHTML = '';

        // Montar fila de linhas para digitar sequencialmente
        this._queue = [...scene.dialogue];
        this.typeNextLine();
    },

    typeText(element, text, callback) {
        this.typing = true;
        this._target = element;
        this._fullText = text;
        this._callback = callback;
        let i = 0;

        this._interval = setInterval(() => {
            element.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(this._interval);
                this.typing = false;
                if (callback) callback();
            }
        }, this.typeSpeed);
    },

    skipAll() {
        if (!this.typing && this._queue.length === 0) return;

        // Parar digitação atual
        if (this.typing) {
            clearInterval(this._interval);
            this._target.textContent = this._fullText;
            this.typing = false;
        }

        // Renderizar todas as linhas restantes instantaneamente
        const box = document.getElementById('dialogue-box');
        this._queue.forEach(line => {
            const div = document.createElement('div');
            div.classList.add('dialogue-line');
            const text = I18n.t(line.text);

            if (line.speaker) {
                const speaker = I18n.t(line.speaker);
                div.innerHTML = `<span class="speaker">[${speaker}]</span> <span>${text}</span>`;
            } else {
                div.innerHTML = `<span class="narration">${text}</span>`;
            }
            box.appendChild(div);
        });

        this._queue = [];
        this.showChoices();
    },

    typeNextLine() {
        if (this._queue.length === 0) {
            this.showChoices();
            return;
        }

        const line = this._queue.shift();
        const box = document.getElementById('dialogue-box');

        const div = document.createElement('div');
        div.classList.add('dialogue-line');
        box.appendChild(div);

        const text = I18n.t(line.text);

        if (line.speaker) {
            const speaker = I18n.t(line.speaker);
            const speakerSpan = document.createElement('span');
            speakerSpan.classList.add('speaker');
            speakerSpan.textContent = `[${speaker}] `;
            div.appendChild(speakerSpan);

            const textSpan = document.createElement('span');
            div.appendChild(textSpan);
            this.typeText(textSpan, text, () => this.typeNextLine());
        } else {
            const narSpan = document.createElement('span');
            narSpan.classList.add('narration');
            div.appendChild(narSpan);
            this.typeText(narSpan, text, () => this.typeNextLine());
        }
    },

    showChoices() {
        const scene = this.chapter.scenes[this.currentScene];
        const container = document.getElementById('choices');
        container.innerHTML = '';
        if (!scene.choices || scene.choices.length === 0) return;

        scene.choices.forEach(choice => {
            const btn = document.createElement('button');
            btn.classList.add('choice-btn');
            btn.textContent = I18n.t(choice.text);
            btn.addEventListener('click', () => this.playScene(choice.next));
            container.appendChild(btn);
        });
    }
};

// Clicar na tela pula a digitação
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('choice-btn')) return;
    if (Engine.typing || Engine._queue.length > 0) {
        Engine.skipAll();
    }
});
