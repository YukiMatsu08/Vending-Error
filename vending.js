function updateGameUI() {
    if (!STAGES || STAGES.length === 0) return;
    const progress = ((currentStageIndex + 1) / STAGES.length) * 100;
    const bar = document.getElementById('progress-bar');
    if (bar) bar.style.width = `${progress}%`;
    
    const stageTxt = document.getElementById('stage-count');
    if (stageTxt) stageTxt.innerText = `STAGE: ${currentStageIndex + 1} / ${STAGES.length}`;
    
    const scoreTxt = document.getElementById('score-display');
    if (scoreTxt) scoreTxt.innerText = totalScore;
}

function updateLanguage(lang) {
    const data = translations[lang];
    if (!data) return;
    document.getElementById('message-bar').innerHTML = data.msg;
    document.getElementById('text-ticket-title').innerHTML = data.ticket_t;
    document.getElementById('text-charge-title').innerHTML = data.charge_t;
    document.getElementById('text-commuter-title').innerHTML = data.commuter_t;
    document.getElementById('text-ic-title').innerHTML = data.ic_t;
}

function showStubScreen(type) {
    document.getElementById('vending-machine').style.display = 'none';
    const stub = document.getElementById('stub-screen');
    stub.style.display = 'flex';
    document.getElementById('stub-title').innerText = 
        (type === 'ticket' ? 'きっぷ購入画面' : type === 'charge' ? 'チャージ画面' : type === 'commuter' ? '定期券購入画面' : 'LOGICA購入画面');
}

function returnToMenu() {
    const stub = document.getElementById('stub-screen');
    stub.style.display = 'none';
    stub.classList.remove('bsod-mode');
    document.getElementById('vending-machine').style.display = 'block';
}

function triggerSound(key) {
    const sounds = {
        'click': 'assets/audio/se_click_single.mp3',
        'correct': 'assets/audio/se_answer_correct.mp3',
        'incorrect': 'assets/audio/se_answer_incorrect.mp3',
        'confirm': 'assets/audio/se_select_confirm.mp3', // タイポ修正
        'cancel': 'assets/audio/se_select_cancel.mp3'
    };
    if (sounds[key]) {
        const audio = new Audio(sounds[key]);
        audio.play().catch(e => console.warn("音声を再生できませんでした", e));
    }
}