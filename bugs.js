const BUG_TYPES = {
    BLACK_SCREEN: 'BLACK_SCREEN',
    NO_SOUND: 'NO_SOUND',
    WRONG_SOUND: 'WRONG_SOUND',
    TRADITIONAL: 'TRADITIONAL',
    MISMATCH: 'MISMATCH'
};

const MASTER_STAGES = [
    { target: 'ticket', type: BUG_TYPES.BLACK_SCREEN },
    { target: 'ticket', type: BUG_TYPES.NO_SOUND },
    { target: 'ticket', type: BUG_TYPES.WRONG_SOUND },
    { target: 'charge', type: BUG_TYPES.BLACK_SCREEN },
    { target: 'charge', type: BUG_TYPES.NO_SOUND },
    { target: 'charge', type: BUG_TYPES.WRONG_SOUND },
    { target: 'commuter', type: BUG_TYPES.BLACK_SCREEN },
    { target: 'commuter', type: BUG_TYPES.NO_SOUND },
    { target: 'commuter', type: BUG_TYPES.WRONG_SOUND },
    { target: 'ic-card', type: BUG_TYPES.BLACK_SCREEN },
    { target: 'ic-card', type: BUG_TYPES.NO_SOUND },
    { target: 'ic-card', type: BUG_TYPES.WRONG_SOUND },
    { target: 'english', type: BUG_TYPES.TRADITIONAL },
    { target: 'message-bar', type: BUG_TYPES.MISMATCH }
];

while (MASTER_STAGES.length < 100) {
    MASTER_STAGES.push(MASTER_STAGES[MASTER_STAGES.length % 14]);
}

let STAGES = [];
let currentStageIndex = 0;
let totalScore = 0;
let currentStageMistakes = 0;
let currentStageBug = null;

function initializeGameStages() {
    const shuffled = [...MASTER_STAGES].sort(() => 0.5 - Math.random());
    STAGES = shuffled.slice(0, 5);
    currentStageIndex = 0;
    currentStageBug = STAGES[currentStageIndex];
    totalScore = 0;
    currentStageMistakes = 0;
}

function nextStage() {
    currentStageIndex++;
    if (currentStageIndex >= STAGES.length) return false;
    currentStageBug = STAGES[currentStageIndex];
    currentStageMistakes = 0;
    return true;
}

const translations = {
    'jp': { 'msg': 'ご希望のボタンにふれてください', 'ticket_t': 'きっぷ<span>を買う</span>', 'charge_t': 'チャージ<span>をする</span>', 'commuter_t': '定期券<span>を買う</span>', 'ic_t': 'LOGICA<span>を買う</span>' },
    'en': { 'msg': 'Please touch the button of your choice.', 'ticket_t': 'Purchase <span>Ticket</span>', 'charge_t': 'Add <span>Value</span>', 'commuter_t': 'Commuter <span>Pass</span>', 'ic_t': 'Purchase <span>LOGICA</span>' },
    'zh': { 'msg': '請選擇您需要的按鈕', 'ticket_t': '購買<span>車票</span>', 'charge_t': '<span>儲值</span>', 'commuter_t': '購買<span>定期票</span>', 'ic_t': '購買 <span>LOGICA</span>' }
};