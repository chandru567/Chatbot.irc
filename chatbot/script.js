function sendMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (msg === '') return;
    addMessage(msg, 'user');
    
    // Simulated bot reply after delay
    setTimeout(() => {
        addMessage("You said: " + msg, 'bot');
    }, 500);

    input.value = '';
    input.focus();
}

function addMessage(text, type) {
    const chat = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', type === 'user' ? 'user-message' : 'bot-message');
    msgDiv.innerHTML = `${text}<span class="timestamp">${getTime()}</span>`;
    chat.appendChild(msgDiv);
    chat.scrollTop = chat.scrollHeight;
}

function getTime() {
    const now = new Date();
    return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
}
