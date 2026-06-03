const Dialogue = {
    render(lines) {
        const box = document.getElementById('dialogue-box');
        box.innerHTML = '';

        lines.forEach(line => {
            const div = document.createElement('div');
            div.classList.add('dialogue-line');

            if (line.speaker) {
                div.innerHTML = `<span class="speaker">[${line.speaker}]</span> ${line.text}`;
            } else {
                div.innerHTML = `<span class="narration">${line.text}</span>`;
            }

            box.appendChild(div);
        });
    }
};
