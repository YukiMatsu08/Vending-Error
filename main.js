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

    // =================================================================
    // 1. 報告モード（デバッグモード）の処理
    // =================================================================
    if (isDebugPointingMode) {
        if (isBug) {
            triggerSound('correct');
            totalScore += Math.max(0, 20 - (currentStageMistakes * 10));
            
            // 正解マークを表示（第2引数をtrueにして自動非表示と衝突させない）
            showJudge(true, true);
            
            // もし通常モードで子画面（きっぷ購入画面など）を開いていたら閉じる
            returnToMenu(); 
            
            updateGameUI();
            
            // 1秒待ってから正解マークを消し、次のステージまたは結果画面へ移行
            setTimeout(() => {
                // 【重要】ここで正解マークのオーバーレイを確実に非表示にする
                const overlay = document.getElementById('judge-overlay');
                overlay.className = "judge-hidden"; 

                if (nextStage()) {
                    // 次のステージがある場合
                    updateGameUI();
                    enterNormalMode();
                    // 次のステージタイトルを表示
                    showStageTitle(currentStageIndex + 1);
                } else {
                    // 全ステージが終了した場合
                    // 子画面が開いている可能性を考慮して念のため非表示にする
                    document.getElementById('stub-screen').style.display = 'none';
                    // 結果画面を表示
                    showResultScreen();
                }
            }, 1000); // 1秒間マークを表示
        } else {
            // 不正解の場合
            triggerSound('incorrect');
            currentStageMistakes++;
            showJudge(false, false); // 800ms後に自動で消える
        }
        return;
    }

    // =================================================================
    // 2. 通常モード（確認モード）の処理
    // =================================================================
    
    // --- 2-A. 言語切り替えボタン（english）の処理 ---
    if (type === 'english') {
        triggerSound('click');
        // TRADITIONALバグなら中国語('zh')に、通常なら英語('en')と日本語('jp')をループ
        if (isBug && currentStageBug.type === BUG_TYPES.TRADITIONAL) {
            currentLang = (currentLang === 'jp') ? 'zh' : 'jp';
        } else {
            currentLang = (currentLang === 'jp') ? 'en' : 'jp';
        }
        updateLanguage(currentLang);
        return;
    }

    // --- 2-B. 上部メッセージバー（message-bar）の処理 ---
    if (type === 'message-bar') {
        triggerSound('click');
        // MISMATCHバグの場合、メッセージバーの内容を異常なテキストに書き換える演出
        if (isBug && currentStageBug.type === BUG_TYPES.MISMATCH) {
            document.getElementById('message-bar').innerText = "エラー: ❌⚠️システム異常⚠️❌";
        }
        return;
    }

    // --- 2-C. その他のボタン（ticket, charge, commuter, ic-card）の処理 ---
    
    // 【音声の制御】NO_SOUNDバグでなければ音を鳴らす
    if (!(isBug && currentStageBug.type === BUG_TYPES.NO_SOUND)) {
        if (isBug && currentStageBug.type === BUG_TYPES.WRONG_SOUND) {
            triggerSound('incorrect'); // 異音（ブブーなど）を鳴らすバグ
        } else {
            triggerSound('click');     // 通常のクリック音
        }
    }

    // 【画面遷移の制御】子画面（stub-screen）を開く
    showStubScreen(type);

    // BLACK_SCREENバグの場合、子画面を真っ暗（またはBSOD）にするクラスを付与
    if (isBug && currentStageBug.type === BUG_TYPES.BLACK_SCREEN) {
        document.getElementById('stub-screen').classList.add('bsod-mode');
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
    overlay.style.backgroundColor = willContinue ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.5)";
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