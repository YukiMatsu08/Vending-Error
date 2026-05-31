let currentLang = 'jp';
let isDebugPointingMode = false;

function startGame() {
    initializeGameStages();
    updateGameUI();
    document.getElementById('opening-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'none';
    document.getElementById('vending-machine').style.display = 'block';
    showStageTitle(1);
    triggerSound('click');
}

function handleAction(type) {
    const isBug = (type === currentStageBug.target);

    if (isDebugPointingMode) {
        if (isBug) {
            triggerSound('correct');
            totalScore += Math.max(0, 20 - (currentStageMistakes * 10));
            showJudge(true, true);
            updateGameUI();
            setTimeout(() => {
                if (nextStage()) {
                    updateGameUI();
                    enterNormalMode();
                    showStageTitle(currentStageIndex + 1);
                } else {
                    showResultScreen();
                }
            }, 1000);
        } else {
            triggerSound('incorrect');
            currentStageMistakes++;
            showJudge(false, false);
        }
        return;
    }

    if (type === 'english') {
        triggerSound('click');
        currentLang = (currentLang === 'jp') ? (isBug && currentStageBug.type === BUG_TYPES.TRADITIONAL ? 'zh' : 'en') : 'jp';
        updateLanguage(currentLang);
    } else if (type === 'message-bar') {
        if (isBug && currentStageBug.type === BUG_TYPES.MISMATCH) {
            // ミスマッチ演出など
        }
    } else {
        if (!(isBug && currentStageBug.type === BUG_TYPES.NO_SOUND)) {
            if (isBug && currentStageBug.type === BUG_TYPES.WRONG_SOUND) {
                triggerSound('incorrect');
            } else {
                triggerSound('click');
            }
        }
        if (isBug && currentStageBug.type === BUG_TYPES.BLACK_SCREEN) {
            showStubScreen(type);
            document.getElementById('stub-screen').classList.add('bsod-mode');
        } else {
            showStubScreen(type);
        }
    }
}

function enterNormalMode() {
    isDebugPointingMode = false;
    document.getElementById('btn-normal').classList.add('active');
    document.getElementById('btn-report').classList.remove('active');
}

function enterDebugMode() {
    isDebugPointingMode = true;
    document.getElementById('btn-normal').classList.remove('active');
    document.getElementById('btn-report').classList.add('active');
}

function showJudge(isCorrect, willContinue) {
    const overlay = document.getElementById('judge-overlay');
    overlay.style.backgroundColor = willContinue ? "black" : "rgba(0,0,0,0.7)";
    document.getElementById('judge-icon').innerText = isCorrect ? "〇" : "×";
    document.getElementById('judge-icon').className = isCorrect ? "correct-color" : "incorrect-color";
    document.getElementById('judge-text').innerText = isCorrect ? "正解！" : "不正解";
    overlay.className = "judge-visible";
    if (!willContinue) setTimeout(() => overlay.className = "judge-hidden", 800);
}

function showStageTitle(num) {
    const overlay = document.getElementById('judge-overlay');
    document.getElementById('judge-icon').innerText = "";
    document.getElementById('judge-text').innerText = `第 ${num} 問`;
    overlay.style.backgroundColor = "black";
    overlay.className = "judge-visible";
    setTimeout(() => overlay.className = "judge-hidden", 1200);
}

function showResultScreen() {
    document.getElementById('vending-machine').style.display = 'none';
    const finalScoreElem = document.getElementById('final-score');
    if (finalScoreElem) finalScoreElem.innerText = totalScore;
    document.getElementById('result-screen').style.display = 'flex';
}