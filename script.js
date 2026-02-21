// ==========================================
// KS Executor v2.0 - Full Script
// ==========================================

// ==================== GLOBALS ====================
let editor;
let tabs = {};
let currentTabId = 1;
let tabCounter = 1;

// ==================== API MODE ====================
// 'velocity' | 'quorum'
let currentApi = 'velocity';

// ==================== SETTINGS ====================
const defaultSettings = {
    autoInject: false,
    saveScript: false,
    autoExecute: false,
    saveConfigs: true,
    topMost: false,
    customBgFileName: '',
    language: 'en'
};
let settings = JSON.parse(JSON.stringify(defaultSettings));
let customBgData = '';

// ==================== i18n ====================
const translations = {
    en: {
        status_not_attached: 'Not Attached', status_attaching: 'Attaching...', status_attached: 'Attached', status_error: 'Error',
        sidebar_scripts: 'Scripts', sidebar_options: 'Options',
        option_auto_attach: 'Auto Attach', option_always_on_top: 'Always on Top',
        btn_more_options: 'More Options',
        btn_inject: 'Inject', btn_execute: 'Execute', btn_clear: 'Clear',
        btn_open: 'Open', btn_save: 'Save', btn_kill_roblox: 'Kill Roblox',
        btn_reset: 'Reset', btn_browse: 'Browse', btn_remove: 'Remove', btn_console_clear: 'Clear',
        console_output: 'Console Output',
        settings_title: 'Settings',
        settings_tab_general: 'General', settings_tab_visual: 'Visual', settings_tab_language: 'Language',
        setting_auto_inject: 'Auto Inject', setting_auto_inject_desc: 'Automatically inject when Roblox is detected',
        setting_save_script: 'Save Script', setting_save_script_desc: 'Persist scripts when executor is reloaded',
        setting_auto_execute: 'Auto Execute', setting_auto_execute_desc: 'Automatically execute script after injection',
        setting_save_configs: 'Save Setting Configs', setting_save_configs_desc: 'Save all settings to file for next launch',
        setting_top_most: 'Top Most', setting_top_most_desc: 'Keep executor window always on top',
        setting_custom_bg: 'Custom Background', setting_custom_bg_desc: 'Set a custom background image for the executor',
        setting_no_image: 'No image selected',
        setting_language: 'Language', setting_language_desc: 'Select the display language for the executor',
        lang_system: 'System Language',
    },
    ko: {
        status_not_attached: '연결 안됨', status_attaching: '연결 중...', status_attached: '연결됨', status_error: '오류',
        sidebar_scripts: '스크립트', sidebar_options: '옵션',
        option_auto_attach: '자동 연결', option_always_on_top: '항상 위에',
        btn_more_options: '추가 옵션',
        btn_inject: '주입', btn_execute: '실행', btn_clear: '지우기',
        btn_open: '열기', btn_save: '저장', btn_kill_roblox: '로블록스 종료',
        btn_reset: '초기화', btn_browse: '찾아보기', btn_remove: '제거', btn_console_clear: '지우기',
        console_output: '콘솔 출력',
        settings_title: '설정',
        settings_tab_general: '일반', settings_tab_visual: '시각', settings_tab_language: '언어',
        setting_auto_inject: '자동 주입', setting_auto_inject_desc: '로블록스가 감지되면 자동으로 주입합니다',
        setting_save_script: '스크립트 저장', setting_save_script_desc: '실행기가 재시작되어도 스크립트를 유지합니다',
        setting_auto_execute: '자동 실행', setting_auto_execute_desc: '주입 후 스크립트를 자동으로 실행합니다',
        setting_save_configs: '설정 저장', setting_save_configs_desc: '다음 실행을 위해 모든 설정을 파일에 저장합니다',
        setting_top_most: '항상 위에', setting_top_most_desc: '실행기 창을 항상 위에 유지합니다',
        setting_custom_bg: '사용자 배경', setting_custom_bg_desc: '실행기의 배경 이미지를 설정합니다',
        setting_no_image: '이미지가 선택되지 않음',
        setting_language: '언어', setting_language_desc: '실행기의 표시 언어를 선택합니다',
        lang_system: '시스템 언어',
    },
    zh: {
        status_not_attached: '未连接', status_attaching: '连接中...', status_attached: '已连接', status_error: '错误',
        sidebar_scripts: '脚本', sidebar_options: '选项',
        option_auto_attach: '自动连接', option_always_on_top: '置顶',
        btn_more_options: '更多选项',
        btn_inject: '注入', btn_execute: '执行', btn_clear: '清除',
        btn_open: '打开', btn_save: '保存', btn_kill_roblox: '关闭Roblox',
        btn_reset: '重置', btn_browse: '浏览', btn_remove: '移除', btn_console_clear: '清除',
        console_output: '控制台输出',
        settings_title: '设置',
        settings_tab_general: '常规', settings_tab_visual: '外观', settings_tab_language: '语言',
        setting_auto_inject: '自动注入', setting_auto_inject_desc: '检测到Roblox时自动注入',
        setting_save_script: '保存脚本', setting_save_script_desc: '重启执行器时保留脚本',
        setting_auto_execute: '自动执行', setting_auto_execute_desc: '注入后自动执行脚本',
        setting_save_configs: '保存设置', setting_save_configs_desc: '将所有设置保存到文件',
        setting_top_most: '置顶', setting_top_most_desc: '保持执行器窗口始终在最前面',
        setting_custom_bg: '自定义背景', setting_custom_bg_desc: '为执行器设置自定义背景图片',
        setting_no_image: '未选择图片',
        setting_language: '语言', setting_language_desc: '选择执行器的显示语言',
        lang_system: '系统语言',
    },
    ja: {
        status_not_attached: '未接続', status_attaching: '接続中...', status_attached: '接続済み', status_error: 'エラー',
        sidebar_scripts: 'スクリプト', sidebar_options: 'オプション',
        option_auto_attach: '自動接続', option_always_on_top: '常に前面',
        btn_more_options: '詳細オプション',
        btn_inject: 'インジェクト', btn_execute: '実行', btn_clear: 'クリア',
        btn_open: '開く', btn_save: '保存', btn_kill_roblox: 'Roblox終了',
        btn_reset: 'リセット', btn_browse: '参照', btn_remove: '削除', btn_console_clear: 'クリア',
        console_output: 'コンソール出力',
        settings_title: '設定',
        settings_tab_general: '一般', settings_tab_visual: 'ビジュアル', settings_tab_language: '言語',
        setting_auto_inject: '自動インジェクト', setting_auto_inject_desc: 'Robloxが検出されたら自動的にインジェクトします',
        setting_save_script: 'スクリプト保存', setting_save_script_desc: 'エクスキューターの再起動後もスクリプトを保持',
        setting_auto_execute: '自動実行', setting_auto_execute_desc: 'インジェクト後にスクリプトを自動実行',
        setting_save_configs: '設定保存', setting_save_configs_desc: 'すべての設定をファイルに保存',
        setting_top_most: '常に前面', setting_top_most_desc: 'エクスキューターウィンドウを常に前面に保持',
        setting_custom_bg: 'カスタム背景', setting_custom_bg_desc: 'エクスキューターのカスタム背景画像を設定',
        setting_no_image: '画像未選択',
        setting_language: '言語', setting_language_desc: 'エクスキューターの表示言語を選択',
        lang_system: 'システム言語',
    }
};

function getTranslation(key) {
    let lang = settings.language;
    if (lang === 'system') lang = getSystemLanguage();
    const dict = translations[lang] || translations['en'];
    return dict[key] || translations['en'][key] || key;
}

function getSystemLanguage() {
    const navLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    if (navLang.startsWith('ko')) return 'ko';
    if (navLang.startsWith('zh')) return 'zh';
    if (navLang.startsWith('ja')) return 'ja';
    return 'en';
}

function applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = getTranslation(key);
        if (text) el.textContent = text;
    });
    if (typeof feather !== 'undefined') feather.replace();
}

function setLanguage(lang) {
    settings.language = lang;
    document.querySelectorAll('.language-option').forEach(opt => {
        opt.classList.remove('selected');
        if (opt.getAttribute('data-lang') === lang) opt.classList.add('selected');
    });
    applyLanguage();
    saveSettingsToStorage();
    sendToHost('settingsChanged', { settings: settings });
    logToConsole(`[INFO] Language changed to: ${lang}`, 'info');
}

// ==================== PERSISTENCE ====================
function loadSettingsFromStorage() {
    try {
        const saved = localStorage.getItem('ks_executor_settings');
        if (saved) {
            const parsed = JSON.parse(saved);
            settings = Object.assign({}, defaultSettings, parsed);
        }
        const savedBg = localStorage.getItem('ks_executor_bg_image');
        if (savedBg) customBgData = savedBg;
    } catch (e) { console.warn('loadSettingsFromStorage error:', e); }
}

function saveSettingsToStorage() {
    try {
        if (settings.saveConfigs) {
            localStorage.setItem('ks_executor_settings', JSON.stringify(settings));
            if (customBgData) {
                localStorage.setItem('ks_executor_bg_image', customBgData);
            } else {
                localStorage.removeItem('ks_executor_bg_image');
            }
        }
    } catch (e) { console.warn('saveSettingsToStorage error:', e); }
}

function loadScriptsFromStorage() {
    try {
        if (!settings.saveScript) return;
        const savedTabs = localStorage.getItem('ks_executor_tabs');
        const savedCurrentTab = localStorage.getItem('ks_executor_currentTab');
        const savedTabCounter = localStorage.getItem('ks_executor_tabCounter');
        if (savedTabs) {
            const parsedTabs = JSON.parse(savedTabs);
            if (parsedTabs && typeof parsedTabs === 'object' && Object.keys(parsedTabs).length > 0) {
                tabs = parsedTabs;
                tabCounter = savedTabCounter ? parseInt(savedTabCounter) : Math.max(...Object.keys(tabs).map(Number));
                currentTabId = savedCurrentTab ? parseInt(savedCurrentTab) : parseInt(Object.keys(tabs)[0]);
                // Renumber loaded tabs to ensure clean numbering
                renumberTabs();
                rebuildTabsUI();
                if (editor && tabs[currentTabId]) editor.setValue(tabs[currentTabId].content);
            }
        }
    } catch (e) { console.warn('loadScriptsFromStorage error:', e); }
}

function saveScriptsToStorage() {
    try {
        if (!settings.saveScript) return;
        if (editor && tabs[currentTabId]) tabs[currentTabId].content = editor.getValue();
        localStorage.setItem('ks_executor_tabs', JSON.stringify(tabs));
        localStorage.setItem('ks_executor_currentTab', currentTabId.toString());
        localStorage.setItem('ks_executor_tabCounter', tabCounter.toString());
    } catch (e) { console.warn('saveScriptsToStorage error:', e); }
}

function rebuildTabsUI() {
    const container = document.getElementById('tabsContainer');
    if (!container) return;
    container.innerHTML = '';
    Object.keys(tabs).forEach(id => {
        const tabId = parseInt(id);
        const isActive = tabId === currentTabId;
        container.insertAdjacentHTML('beforeend', `
            <div class="tab ${isActive ? 'active' : ''}" data-tab="${tabId}" onclick="switchTab(${tabId})">
                <i data-feather="file"></i>
                <span class="tab-name">${tabs[tabId].name}</span>
                <span class="tab-close" onclick="closeTab(event, ${tabId})"><i data-feather="x"></i></span>
            </div>
        `);
    });
    if (typeof feather !== 'undefined') feather.replace();
}

// ==================== SETTINGS UI ====================
function openSettings() {
    const overlay = document.getElementById('settingsOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
        syncSettingsUI();
        if (typeof feather !== 'undefined') feather.replace();
    }
}

function closeSettings() {
    const overlay = document.getElementById('settingsOverlay');
    if (overlay) overlay.style.display = 'none';
}

function closeSettingsOverlay(event) {
    if (event.target === document.getElementById('settingsOverlay')) closeSettings();
}

function switchSettingsTab(tabName) {
    document.querySelectorAll('.settings-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-settings-tab') === tabName) tab.classList.add('active');
    });
    document.querySelectorAll('.settings-panel').forEach(panel => panel.classList.remove('active'));
    const targetPanel = document.getElementById('settingsPanel_' + tabName);
    if (targetPanel) targetPanel.classList.add('active');
    if (typeof feather !== 'undefined') feather.replace();
}

function syncSettingsUI() {
    const el = (id) => document.getElementById(id);
    if (el('settingAutoInject')) el('settingAutoInject').checked = settings.autoInject;
    if (el('settingSaveScript')) el('settingSaveScript').checked = settings.saveScript;
    if (el('settingAutoExecute')) el('settingAutoExecute').checked = settings.autoExecute;
    if (el('settingSaveConfigs')) el('settingSaveConfigs').checked = settings.saveConfigs;
    if (el('settingTopMost')) el('settingTopMost').checked = settings.topMost;
    if (el('bgFileName')) el('bgFileName').textContent = settings.customBgFileName || getTranslation('setting_no_image');
    if (el('autoAttach')) el('autoAttach').checked = settings.autoInject;
    if (el('topMost')) el('topMost').checked = settings.topMost;
    document.querySelectorAll('.language-option').forEach(opt => {
        opt.classList.remove('selected');
        if (opt.getAttribute('data-lang') === settings.language) opt.classList.add('selected');
    });
    // Sync API tab selector to current API state
    const apiItemV = el('apiItemVelocity');
    const apiItemX = el('apiItemXeno');
    const checkApiV = el('checkApiVelocity');
    const checkApiX = el('checkApiXeno');
    if (currentApi === 'quorum') {
        if (apiItemV) apiItemV.classList.remove('selected');
        if (apiItemX) apiItemX.classList.add('selected');
        if (checkApiV) checkApiV.style.display = 'none';
        if (checkApiX) checkApiX.style.display = '';
    } else {
        if (apiItemV) apiItemV.classList.add('selected');
        if (apiItemX) apiItemX.classList.remove('selected');
        if (checkApiV) checkApiV.style.display = '';
        if (checkApiX) checkApiX.style.display = 'none';
    }
}

function onSettingChanged(key, value) {
    settings[key] = value;

    if (key === 'autoInject') {
        const el = document.getElementById('autoAttach');
        if (el) el.checked = value;
        sendToHost('autoAttach', { enabled: value });
    }
    if (key === 'topMost') {
        const el = document.getElementById('topMost');
        if (el) el.checked = value;
        sendToHost('topMost', { enabled: value });
    }
    if (key === 'saveScript') {
        if (value) { saveScriptsToStorage(); }
        else {
            localStorage.removeItem('ks_executor_tabs');
            localStorage.removeItem('ks_executor_currentTab');
            localStorage.removeItem('ks_executor_tabCounter');
        }
    }

    saveSettingsToStorage();
    sendToHost('settingsChanged', { settings: settings });
    logToConsole(`[INFO] Setting "${key}" changed to: ${value}`, 'info');
}

// ==================== CUSTOM BACKGROUND ====================
function selectBgImage() {
    sendToHost('selectBgImage', {});
}

function removeBgImage() {
    customBgData = '';
    settings.customBgFileName = '';

    const bgLayer = document.getElementById('customBgLayer');
    if (bgLayer) {
        bgLayer.style.backgroundImage = '';
        bgLayer.style.display = 'none';
    }
    document.body.classList.remove('has-custom-bg');

    const bgFileName = document.getElementById('bgFileName');
    if (bgFileName) bgFileName.textContent = getTranslation('setting_no_image');

    saveSettingsToStorage();
    sendToHost('settingsChanged', { settings: settings });
    logToConsole('[INFO] Background image removed', 'info');
}

function setBackgroundImage(base64DataUri, fileName) {
    if (!base64DataUri) return;

    customBgData = base64DataUri;
    settings.customBgFileName = fileName;

    applyBackgroundImage(base64DataUri);

    const bgFileName = document.getElementById('bgFileName');
    if (bgFileName) bgFileName.textContent = fileName;

    saveSettingsToStorage();
    sendToHost('settingsChanged', { settings: settings });
    logToConsole(`[INFO] Background image set: ${fileName}`, 'info');
}

function applyBackgroundImage(base64DataUri) {
    const bgLayer = document.getElementById('customBgLayer');
    if (!bgLayer || !base64DataUri) return;

    bgLayer.style.backgroundImage = `url(${base64DataUri})`;
    bgLayer.style.display = 'block';
    document.body.classList.add('has-custom-bg');
}

function removeBackgroundImageVisual() {
    const bgLayer = document.getElementById('customBgLayer');
    if (bgLayer) {
        bgLayer.style.backgroundImage = '';
        bgLayer.style.display = 'none';
    }
    document.body.classList.remove('has-custom-bg');
}

// ==================== APPLY ALL SETTINGS ====================
function applyAllSettings() {
    applyLanguage();

    if (customBgData) {
        applyBackgroundImage(customBgData);
    } else {
        removeBackgroundImageVisual();
    }

    if (settings.topMost) sendToHost('topMost', { enabled: true });
    if (settings.autoInject) sendToHost('autoAttach', { enabled: true });

    const autoAttachEl = document.getElementById('autoAttach');
    if (autoAttachEl) autoAttachEl.checked = settings.autoInject;
    const topMostEl = document.getElementById('topMost');
    if (topMostEl) topMostEl.checked = settings.topMost;

    sendToHost('settingsLoaded', { settings: settings });
}

// ==================== MONACO EDITOR ====================
require.config({ paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs' } });

require(['vs/editor/editor.main'], function () {
    monaco.languages.registerCompletionItemProvider('lua', {
        provideCompletionItems: function(model, position) {
            const word = model.getWordUntilPosition(position);
            const range = {
                startLineNumber: position.lineNumber, endLineNumber: position.lineNumber,
                startColumn: word.startColumn, endColumn: word.endColumn
            };
            const suggestions = [
                // ========== EXECUTOR FUNCTIONS ==========
                { label: 'loadstring', kind: monaco.languages.CompletionItemKind.Function, insertText: 'loadstring(game:HttpGet("${1:https://raw.githubusercontent.com/...}"))()', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] loadstring — URL via HttpGet' },
                { label: 'loadstring:url', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'loadstring(game:HttpGet("${1:https://raw.githubusercontent.com/...}"))()', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] loadstring — Remote URL (raw)' },
                { label: 'loadstring:rbx', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'loadstring(game:GetService("HttpService"):GetAsync("${1:URL}"))()', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] loadstring — via HttpService:GetAsync' },
                { label: 'loadstring:base64', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'loadstring(game:GetService("HttpService"):JSONDecode(\n\tgame:GetService("HttpService"):GetAsync("${1:URL}")\n).${2:script})()', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] loadstring — JSON-wrapped remote script' },
                { label: 'loadstring:local', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'local code = [[\n${1:-- paste code here}\n]]\nloadstring(code)()', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] loadstring — inline string block' },
                { label: 'loadstring:readfile', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'loadstring(readfile("${1:workspace/script.lua}"))()', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] loadstring — from local file' },
                { label: 'loadstring:pcall', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'local ok, err = pcall(loadstring(game:HttpGet("${1:URL}")))\nif not ok then warn("[loadstring] Error:", err) end', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] loadstring — with pcall error handling' },
                { label: 'printidentity', kind: monaco.languages.CompletionItemKind.Function, insertText: 'printidentity()', detail: '[Executor] Print current thread identity level (1–8)' },
                { label: 'identifyexecutor', kind: monaco.languages.CompletionItemKind.Function, insertText: 'identifyexecutor()', detail: '[Executor] Returns executor name and version string' },
                { label: 'print:identifyexecutor', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'print(identifyexecutor())', detail: '[Executor] Print executor name and version to output' },
                { label: 'print:identity', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'printidentity()\nprint("Executor:", identifyexecutor())', detail: '[Executor] Print identity level and executor info' },
                { label: 'getidentity', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getidentity()', detail: '[Executor] Get current thread identity level as number' },
                { label: 'setidentity', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setidentity(${1:8})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Set thread identity level (use with caution)' },
                { label: 'HttpGet', kind: monaco.languages.CompletionItemKind.Method, insertText: 'HttpGet("${1:https://example.com}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] GET request from URL' },
                { label: 'HttpPost', kind: monaco.languages.CompletionItemKind.Method, insertText: 'HttpPost("${1:https://example.com}", "${2:data}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] POST request to URL' },
                { label: 'getgenv', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getgenv()', detail: '[Executor] Get global executor environment' },
                { label: 'getrenv', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getrenv()', detail: '[Executor] Get Roblox environment' },
                { label: 'getsenv', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getsenv(${1:script})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get script environment' },
                { label: 'getfenv', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getfenv(${1:func})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get function environment' },
                { label: 'setfenv', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setfenv(${1:func}, ${2:env})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Set function environment' },
                { label: 'hookfunction', kind: monaco.languages.CompletionItemKind.Function, insertText: 'hookfunction(${1:original}, function(...)\n\t${2:-- hook}\n\treturn ${1:original}(...)\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Hook a function' },
                { label: 'hookmetamethod', kind: monaco.languages.CompletionItemKind.Function, insertText: 'hookmetamethod(${1:object}, "${2:__index}", function(...)\n\t${3}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Hook a metamethod' },
                { label: 'getrawmetatable', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getrawmetatable(${1:object})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get raw metatable' },
                { label: 'setrawmetatable', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setrawmetatable(${1:object}, ${2:metatable})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Set raw metatable' },
                { label: 'setreadonly', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setreadonly(${1:table}, ${2:false})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Toggle readonly on table' },
                { label: 'isreadonly', kind: monaco.languages.CompletionItemKind.Function, insertText: 'isreadonly(${1:table})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Check if table is readonly' },
                { label: 'fireclickdetector', kind: monaco.languages.CompletionItemKind.Function, insertText: 'fireclickdetector(${1:clickDetector})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Fire ClickDetector' },
                { label: 'fireproximityprompt', kind: monaco.languages.CompletionItemKind.Function, insertText: 'fireproximityprompt(${1:prompt})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Fire ProximityPrompt' },
                { label: 'firetouchinterest', kind: monaco.languages.CompletionItemKind.Function, insertText: 'firetouchinterest(${1:part}, ${2:otherPart}, ${3:0})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Fire touch interest' },
                { label: 'fireremoteevent', kind: monaco.languages.CompletionItemKind.Function, insertText: 'fireremoteevent(${1:remoteEvent}, ${2:...})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Fire RemoteEvent' },
                { label: 'invokeremotefunction', kind: monaco.languages.CompletionItemKind.Function, insertText: 'invokeremotefunction(${1:remoteFunction}, ${2:...})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Invoke RemoteFunction' },
                { label: 'getconnections', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getconnections(${1:signal})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get signal connections' },
                { label: 'getcallbackvalue', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getcallbackvalue(${1:instance}, "${2:property}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get callback value' },
                { label: 'getscriptclosure', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getscriptclosure(${1:script})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get script closure' },
                { label: 'getscripthash', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getscripthash(${1:script})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get script bytecode hash' },
                { label: 'getscripts', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getscripts()', detail: '[Executor] Get all scripts in game' },
                { label: 'getloadedmodules', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getloadedmodules()', detail: '[Executor] Get all loaded ModuleScripts' },
                { label: 'getrunningscripts', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getrunningscripts()', detail: '[Executor] Get all running scripts' },
                { label: 'decompile', kind: monaco.languages.CompletionItemKind.Function, insertText: 'decompile(${1:script})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Decompile a script' },
                { label: 'getproto', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getproto(${1:func}, ${2:index})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get function prototype' },
                { label: 'getprotos', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getprotos(${1:func})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get all function prototypes' },
                { label: 'getupvalue', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getupvalue(${1:func}, ${2:index})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get upvalue from function' },
                { label: 'setupvalue', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setupvalue(${1:func}, ${2:index}, ${3:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Set upvalue in function' },
                { label: 'getupvalues', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getupvalues(${1:func})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get all upvalues' },
                { label: 'getconstant', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getconstant(${1:func}, ${2:index})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get constant from function' },
                { label: 'setconstant', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setconstant(${1:func}, ${2:index}, ${3:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Set constant in function' },
                { label: 'getconstants', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getconstants(${1:func})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get all constants' },
                { label: 'newcclosure', kind: monaco.languages.CompletionItemKind.Function, insertText: 'newcclosure(function(${1:...})\n\t${2}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Create C closure' },
                { label: 'islclosure', kind: monaco.languages.CompletionItemKind.Function, insertText: 'islclosure(${1:func})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Check if Lua closure' },
                { label: 'iscclosure', kind: monaco.languages.CompletionItemKind.Function, insertText: 'iscclosure(${1:func})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Check if C closure' },
                { label: 'checkcaller', kind: monaco.languages.CompletionItemKind.Function, insertText: 'checkcaller()', detail: '[Executor] Check if called from executor' },
                { label: 'clonefunction', kind: monaco.languages.CompletionItemKind.Function, insertText: 'clonefunction(${1:func})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Clone a function' },
                { label: 'cloneref', kind: monaco.languages.CompletionItemKind.Function, insertText: 'cloneref(${1:instance})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Clone instance reference' },
                { label: 'compareinstances', kind: monaco.languages.CompletionItemKind.Function, insertText: 'compareinstances(${1:a}, ${2:b})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Compare two instances' },
                { label: 'getinstances', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getinstances()', detail: '[Executor] Get all instances in memory' },
                { label: 'getnilinstances', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getnilinstances()', detail: '[Executor] Get all nil-parented instances' },
                { label: 'isrbxactive', kind: monaco.languages.CompletionItemKind.Function, insertText: 'isrbxactive()', detail: '[Executor] Check if Roblox window is active' },
                { label: 'identifyexecutor', kind: monaco.languages.CompletionItemKind.Function, insertText: 'identifyexecutor()', detail: '[Executor] Get executor name and version' },
                { label: 'getexecutorname', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getexecutorname()', detail: '[Executor] Get executor name' },
                { label: 'writefile', kind: monaco.languages.CompletionItemKind.Function, insertText: 'writefile("${1:path}", "${2:content}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Write file to workspace' },
                { label: 'readfile', kind: monaco.languages.CompletionItemKind.Function, insertText: 'readfile("${1:path}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Read file from workspace' },
                { label: 'appendfile', kind: monaco.languages.CompletionItemKind.Function, insertText: 'appendfile("${1:path}", "${2:content}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Append to file' },
                { label: 'listfiles', kind: monaco.languages.CompletionItemKind.Function, insertText: 'listfiles("${1:path}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] List files in directory' },
                { label: 'isfile', kind: monaco.languages.CompletionItemKind.Function, insertText: 'isfile("${1:path}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Check if file exists' },
                { label: 'isfolder', kind: monaco.languages.CompletionItemKind.Function, insertText: 'isfolder("${1:path}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Check if folder exists' },
                { label: 'makefolder', kind: monaco.languages.CompletionItemKind.Function, insertText: 'makefolder("${1:path}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Create folder' },
                { label: 'deletefile', kind: monaco.languages.CompletionItemKind.Function, insertText: 'deletefile("${1:path}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Delete file' },
                { label: 'delfolder', kind: monaco.languages.CompletionItemKind.Function, insertText: 'delfolder("${1:path}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Delete folder' },
                { label: 'setclipboard', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setclipboard("${1:text}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Set clipboard content' },
                { label: 'getclipboard', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getclipboard()', detail: '[Executor] Get clipboard content' },
                { label: 'queue_on_teleport', kind: monaco.languages.CompletionItemKind.Function, insertText: 'queue_on_teleport("${1:script}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Queue script on teleport' },
                { label: 'messagebox', kind: monaco.languages.CompletionItemKind.Function, insertText: 'messagebox("${1:text}", "${2:caption}", ${3:0})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Show message box' },
                { label: 'setfflag', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setfflag("${1:flag}", "${2:value}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Set FFlag value' },
                { label: 'getfflag', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getfflag("${1:flag}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get FFlag value' },
                { label: 'Drawing.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Drawing.new("${1:Circle|Line|Square|Triangle|Text|Image|Quad}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Create Drawing object' },
                { label: 'getrendersteplist', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getrendersteplist()', detail: '[Executor] Get render step bindings list' },
                { label: 'gethiddenproperty', kind: monaco.languages.CompletionItemKind.Function, insertText: 'gethiddenproperty(${1:instance}, "${2:property}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get hidden property value' },
                { label: 'sethiddenproperty', kind: monaco.languages.CompletionItemKind.Function, insertText: 'sethiddenproperty(${1:instance}, "${2:property}", ${3:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Set hidden property value' },
                { label: 'getspecialinfo', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getspecialinfo(${1:instance})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Executor] Get special instance info' },

                // ========== ROBLOX LUAU — CORE ==========
                { label: 'game', kind: monaco.languages.CompletionItemKind.Variable, insertText: 'game', detail: '[Roblox] Root DataModel instance' },
                { label: 'workspace', kind: monaco.languages.CompletionItemKind.Variable, insertText: 'workspace', detail: '[Roblox] Workspace service' },
                { label: 'script', kind: monaco.languages.CompletionItemKind.Variable, insertText: 'script', detail: '[Roblox] Current script instance' },
                { label: 'print', kind: monaco.languages.CompletionItemKind.Function, insertText: 'print(${1:"message"})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Print to output' },
                { label: 'warn', kind: monaco.languages.CompletionItemKind.Function, insertText: 'warn(${1:"message"})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Print warning (yellow)' },
                { label: 'error', kind: monaco.languages.CompletionItemKind.Function, insertText: 'error(${1:"message"}, ${2:2})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Throw error' },
                { label: 'assert', kind: monaco.languages.CompletionItemKind.Function, insertText: 'assert(${1:condition}, "${2:message}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Assert condition' },
                { label: 'pcall', kind: monaco.languages.CompletionItemKind.Function, insertText: 'pcall(function()\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Protected call — returns ok, result' },
                { label: 'xpcall', kind: monaco.languages.CompletionItemKind.Function, insertText: 'xpcall(function()\n\t${1}\nend, function(err)\n\t${2:warn(err)}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Extended protected call' },
                { label: 'type', kind: monaco.languages.CompletionItemKind.Function, insertText: 'type(${1:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Get type as string' },
                { label: 'typeof', kind: monaco.languages.CompletionItemKind.Function, insertText: 'typeof(${1:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Get Roblox type as string' },
                { label: 'tostring', kind: monaco.languages.CompletionItemKind.Function, insertText: 'tostring(${1:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Convert to string' },
                { label: 'tonumber', kind: monaco.languages.CompletionItemKind.Function, insertText: 'tonumber(${1:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Convert to number' },
                { label: 'ipairs', kind: monaco.languages.CompletionItemKind.Function, insertText: 'ipairs(${1:table})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Iterate array with index' },
                { label: 'pairs', kind: monaco.languages.CompletionItemKind.Function, insertText: 'pairs(${1:table})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Iterate table key-value' },
                { label: 'next', kind: monaco.languages.CompletionItemKind.Function, insertText: 'next(${1:table}, ${2:key})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Get next table entry' },
                { label: 'select', kind: monaco.languages.CompletionItemKind.Function, insertText: 'select(${1:index}, ${2:...})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Select from varargs' },
                { label: 'unpack', kind: monaco.languages.CompletionItemKind.Function, insertText: 'unpack(${1:table})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Unpack table into args' },
                { label: 'rawget', kind: monaco.languages.CompletionItemKind.Function, insertText: 'rawget(${1:table}, ${2:key})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Raw table get (bypass metamethod)' },
                { label: 'rawset', kind: monaco.languages.CompletionItemKind.Function, insertText: 'rawset(${1:table}, ${2:key}, ${3:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Raw table set (bypass metamethod)' },
                { label: 'rawequal', kind: monaco.languages.CompletionItemKind.Function, insertText: 'rawequal(${1:a}, ${2:b})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Raw equality check' },
                { label: 'rawlen', kind: monaco.languages.CompletionItemKind.Function, insertText: 'rawlen(${1:table})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Raw length' },
                { label: 'setmetatable', kind: monaco.languages.CompletionItemKind.Function, insertText: 'setmetatable(${1:table}, ${2:metatable})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Set metatable' },
                { label: 'getmetatable', kind: monaco.languages.CompletionItemKind.Function, insertText: 'getmetatable(${1:object})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Get metatable' },
                { label: 'collectgarbage', kind: monaco.languages.CompletionItemKind.Function, insertText: 'collectgarbage("${1:count}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[LuaU] Garbage collection info' },

                // ========== TASK LIBRARY ==========
                { label: 'task.wait', kind: monaco.languages.CompletionItemKind.Function, insertText: 'task.wait(${1:0})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[task] Yield thread for n seconds' },
                { label: 'task.spawn', kind: monaco.languages.CompletionItemKind.Function, insertText: 'task.spawn(function()\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[task] Spawn new thread immediately' },
                { label: 'task.defer', kind: monaco.languages.CompletionItemKind.Function, insertText: 'task.defer(function()\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[task] Defer thread to next frame' },
                { label: 'task.delay', kind: monaco.languages.CompletionItemKind.Function, insertText: 'task.delay(${1:0}, function()\n\t${2}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[task] Delayed thread execution' },
                { label: 'task.cancel', kind: monaco.languages.CompletionItemKind.Function, insertText: 'task.cancel(${1:thread})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[task] Cancel a scheduled task' },
                { label: 'task.synchronize', kind: monaco.languages.CompletionItemKind.Function, insertText: 'task.synchronize()', detail: '[task] Synchronize thread to heartbeat' },
                { label: 'task.desynchronize', kind: monaco.languages.CompletionItemKind.Function, insertText: 'task.desynchronize()', detail: '[task] Desynchronize thread for parallel' },

                // ========== ROBLOX SERVICES ==========
                { label: 'Players', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("Players")', detail: '[Service] Players Service' },
                { label: 'ReplicatedStorage', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("ReplicatedStorage")', detail: '[Service] ReplicatedStorage' },
                { label: 'ServerStorage', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("ServerStorage")', detail: '[Service] ServerStorage' },
                { label: 'ServerScriptService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("ServerScriptService")', detail: '[Service] ServerScriptService' },
                { label: 'RunService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("RunService")', detail: '[Service] RunService' },
                { label: 'UserInputService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("UserInputService")', detail: '[Service] UserInputService' },
                { label: 'TweenService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("TweenService")', detail: '[Service] TweenService' },
                { label: 'HttpService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("HttpService")', detail: '[Service] HttpService' },
                { label: 'MarketplaceService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("MarketplaceService")', detail: '[Service] MarketplaceService' },
                { label: 'StarterGui', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("StarterGui")', detail: '[Service] StarterGui' },
                { label: 'StarterPack', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("StarterPack")', detail: '[Service] StarterPack' },
                { label: 'Lighting', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("Lighting")', detail: '[Service] Lighting' },
                { label: 'SoundService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("SoundService")', detail: '[Service] SoundService' },
                { label: 'ChatService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("Chat")', detail: '[Service] Chat service' },
                { label: 'TextChatService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("TextChatService")', detail: '[Service] TextChatService' },
                { label: 'ContextActionService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("ContextActionService")', detail: '[Service] ContextActionService' },
                { label: 'GuiService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("GuiService")', detail: '[Service] GuiService' },
                { label: 'PathfindingService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("PathfindingService")', detail: '[Service] PathfindingService' },
                { label: 'PhysicsService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("PhysicsService")', detail: '[Service] PhysicsService' },
                { label: 'CollectionService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("CollectionService")', detail: '[Service] CollectionService — tags' },
                { label: 'Debris', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("Debris")', detail: '[Service] Debris — auto-remove instances' },
                { label: 'InsertService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("InsertService")', detail: '[Service] InsertService' },
                { label: 'AnalyticsService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("AnalyticsService")', detail: '[Service] AnalyticsService' },
                { label: 'DataStoreService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("DataStoreService")', detail: '[Service] DataStoreService' },
                { label: 'VirtualInputManager', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("VirtualInputManager")', detail: '[Service] VirtualInputManager' },
                { label: 'VRService', kind: monaco.languages.CompletionItemKind.Class, insertText: 'game:GetService("VRService")', detail: '[Service] VRService' },

                // ========== PLAYER / CHARACTER ==========
                { label: 'LocalPlayer', kind: monaco.languages.CompletionItemKind.Property, insertText: 'game:GetService("Players").LocalPlayer', detail: '[Roblox] Local player instance' },
                { label: 'Character', kind: monaco.languages.CompletionItemKind.Property, insertText: 'game:GetService("Players").LocalPlayer.Character', detail: '[Roblox] Player character model' },
                { label: 'CharacterAdded', kind: monaco.languages.CompletionItemKind.Event, insertText: 'game:GetService("Players").LocalPlayer.CharacterAdded:Connect(function(char)\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] CharacterAdded event' },
                { label: 'HumanoidRootPart', kind: monaco.languages.CompletionItemKind.Property, insertText: 'game:GetService("Players").LocalPlayer.Character:WaitForChild("HumanoidRootPart")', detail: '[Roblox] Player HumanoidRootPart' },
                { label: 'Humanoid', kind: monaco.languages.CompletionItemKind.Property, insertText: 'game:GetService("Players").LocalPlayer.Character:WaitForChild("Humanoid")', detail: '[Roblox] Player Humanoid' },
                { label: 'PlayerGui', kind: monaco.languages.CompletionItemKind.Property, insertText: 'game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui")', detail: '[Roblox] PlayerGui container' },
                { label: 'Backpack', kind: monaco.languages.CompletionItemKind.Property, insertText: 'game:GetService("Players").LocalPlayer:WaitForChild("Backpack")', detail: '[Roblox] Player backpack' },

                // ========== INSTANCE METHODS ==========
                { label: 'FindFirstChild', kind: monaco.languages.CompletionItemKind.Method, insertText: 'FindFirstChild("${1:name}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Find first child by name' },
                { label: 'FindFirstChildOfClass', kind: monaco.languages.CompletionItemKind.Method, insertText: 'FindFirstChildOfClass("${1:className}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Find first child of class' },
                { label: 'FindFirstChildWhichIsA', kind: monaco.languages.CompletionItemKind.Method, insertText: 'FindFirstChildWhichIsA("${1:className}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Find first child that IsA class' },
                { label: 'FindFirstAncestor', kind: monaco.languages.CompletionItemKind.Method, insertText: 'FindFirstAncestor("${1:name}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Find first ancestor by name' },
                { label: 'FindFirstAncestorOfClass', kind: monaco.languages.CompletionItemKind.Method, insertText: 'FindFirstAncestorOfClass("${1:className}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Find first ancestor of class' },
                { label: 'WaitForChild', kind: monaco.languages.CompletionItemKind.Method, insertText: 'WaitForChild("${1:name}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Wait until child exists' },
                { label: 'GetChildren', kind: monaco.languages.CompletionItemKind.Method, insertText: 'GetChildren()', detail: '[Instance] Get array of all children' },
                { label: 'GetDescendants', kind: monaco.languages.CompletionItemKind.Method, insertText: 'GetDescendants()', detail: '[Instance] Get array of all descendants' },
                { label: 'GetFullName', kind: monaco.languages.CompletionItemKind.Method, insertText: 'GetFullName()', detail: '[Instance] Get full path as string' },
                { label: 'IsA', kind: monaco.languages.CompletionItemKind.Method, insertText: 'IsA("${1:className}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Check class inheritance' },
                { label: 'IsDescendantOf', kind: monaco.languages.CompletionItemKind.Method, insertText: 'IsDescendantOf(${1:ancestor})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Check descendant relationship' },
                { label: 'IsAncestorOf', kind: monaco.languages.CompletionItemKind.Method, insertText: 'IsAncestorOf(${1:descendant})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Check ancestor relationship' },
                { label: 'Destroy', kind: monaco.languages.CompletionItemKind.Method, insertText: 'Destroy()', detail: '[Instance] Destroy instance permanently' },
                { label: 'Clone', kind: monaco.languages.CompletionItemKind.Method, insertText: 'Clone()', detail: '[Instance] Clone instance' },
                { label: 'Connect', kind: monaco.languages.CompletionItemKind.Method, insertText: 'Connect(function(${1:args})\n\t${2}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Connect to event' },
                { label: 'Once', kind: monaco.languages.CompletionItemKind.Method, insertText: 'Once(function(${1:args})\n\t${2}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Connect once and disconnect' },
                { label: 'Wait', kind: monaco.languages.CompletionItemKind.Method, insertText: 'Wait()', detail: '[Instance] Yield until event fires' },
                { label: 'GetPropertyChangedSignal', kind: monaco.languages.CompletionItemKind.Method, insertText: 'GetPropertyChangedSignal("${1:property}"):Connect(function()\n\t${2}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Property changed signal' },
                { label: 'GetAttribute', kind: monaco.languages.CompletionItemKind.Method, insertText: 'GetAttribute("${1:attribute}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Get attribute value' },
                { label: 'SetAttribute', kind: monaco.languages.CompletionItemKind.Method, insertText: 'SetAttribute("${1:attribute}", ${2:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Instance] Set attribute value' },
                { label: 'GetAttributes', kind: monaco.languages.CompletionItemKind.Method, insertText: 'GetAttributes()', detail: '[Instance] Get all attributes as table' },

                // ========== RUNSERVICE ==========
                { label: 'RenderStepped', kind: monaco.languages.CompletionItemKind.Event, insertText: 'game:GetService("RunService").RenderStepped:Connect(function(dt)\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[RunService] Before frame render' },
                { label: 'Heartbeat', kind: monaco.languages.CompletionItemKind.Event, insertText: 'game:GetService("RunService").Heartbeat:Connect(function(dt)\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[RunService] After physics — every frame' },
                { label: 'Stepped', kind: monaco.languages.CompletionItemKind.Event, insertText: 'game:GetService("RunService").Stepped:Connect(function(time, dt)\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[RunService] Before physics simulation' },
                { label: 'IsStudio', kind: monaco.languages.CompletionItemKind.Method, insertText: 'game:GetService("RunService"):IsStudio()', detail: '[RunService] Check if running in Studio' },
                { label: 'IsClient', kind: monaco.languages.CompletionItemKind.Method, insertText: 'game:GetService("RunService"):IsClient()', detail: '[RunService] Check if client context' },
                { label: 'IsServer', kind: monaco.languages.CompletionItemKind.Method, insertText: 'game:GetService("RunService"):IsServer()', detail: '[RunService] Check if server context' },

                // ========== TWEEN ==========
                { label: 'TweenInfo.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'TweenInfo.new(${1:1}, Enum.EasingStyle.${2:Quad}, Enum.EasingDirection.${3:Out}, ${4:0}, ${5:false}, ${6:0})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Tween] Create TweenInfo' },
                { label: 'TweenService:Create', kind: monaco.languages.CompletionItemKind.Method, insertText: 'game:GetService("TweenService"):Create(${1:instance}, TweenInfo.new(${2:1}), {${3:property = value}})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Tween] Create a Tween' },

                // ========== DATATYPES ==========
                { label: 'Vector3.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Vector3.new(${1:x}, ${2:y}, ${3:z})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create Vector3' },
                { label: 'Vector2.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Vector2.new(${1:x}, ${2:y})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create Vector2' },
                { label: 'CFrame.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'CFrame.new(${1:x}, ${2:y}, ${3:z})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create CFrame position' },
                { label: 'CFrame.lookAt', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'CFrame.lookAt(${1:from}, ${2:lookAt})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] CFrame looking at target' },
                { label: 'CFrame.Angles', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'CFrame.Angles(${1:rx}, ${2:ry}, ${3:rz})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] CFrame from Euler angles (radians)' },
                { label: 'Color3.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Color3.new(${1:r}, ${2:g}, ${3:b})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create Color3 (0–1)' },
                { label: 'Color3.fromRGB', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Color3.fromRGB(${1:r}, ${2:g}, ${3:b})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create Color3 from 0–255' },
                { label: 'Color3.fromHSV', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Color3.fromHSV(${1:h}, ${2:s}, ${3:v})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create Color3 from HSV' },
                { label: 'UDim2.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'UDim2.new(${1:xScale}, ${2:xOffset}, ${3:yScale}, ${4:yOffset})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create UDim2' },
                { label: 'UDim2.fromScale', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'UDim2.fromScale(${1:x}, ${2:y})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] UDim2 from scale only' },
                { label: 'UDim2.fromOffset', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'UDim2.fromOffset(${1:x}, ${2:y})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] UDim2 from offset only' },
                { label: 'UDim.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'UDim.new(${1:scale}, ${2:offset})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create UDim' },
                { label: 'Rect.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Rect.new(${1:minX}, ${2:minY}, ${3:maxX}, ${4:maxY})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create Rect' },
                { label: 'Ray.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Ray.new(${1:origin}, ${2:direction})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create Ray' },
                { label: 'Instance.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'Instance.new("${1:ClassName}", ${2:parent})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Create new Instance' },
                { label: 'Enum', kind: monaco.languages.CompletionItemKind.Module, insertText: 'Enum.${1:EnumType}.${2:Value}', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] Enum access' },
                { label: 'BrickColor.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'BrickColor.new("${1:Bright red}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create BrickColor by name' },
                { label: 'PhysicalProperties.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'PhysicalProperties.new(${1:density}, ${2:friction}, ${3:elasticity})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create PhysicalProperties' },
                { label: 'NumberSequence.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'NumberSequence.new(${1:0})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create NumberSequence' },
                { label: 'ColorSequence.new', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'ColorSequence.new(Color3.new(${1:1},${2:1},${3:1}))', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[DataType] Create ColorSequence' },

                // ========== USERINPUTSERVICE ==========
                { label: 'InputBegan', kind: monaco.languages.CompletionItemKind.Event, insertText: 'game:GetService("UserInputService").InputBegan:Connect(function(input, gpe)\n\tif gpe then return end\n\tif input.KeyCode == Enum.KeyCode.${1:E} then\n\t\t${2}\n\tend\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[UIS] Key/input began event' },
                { label: 'InputEnded', kind: monaco.languages.CompletionItemKind.Event, insertText: 'game:GetService("UserInputService").InputEnded:Connect(function(input, gpe)\n\tif gpe then return end\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[UIS] Key/input ended event' },
                { label: 'GetMouseLocation', kind: monaco.languages.CompletionItemKind.Method, insertText: 'game:GetService("UserInputService"):GetMouseLocation()', detail: '[UIS] Get mouse screen position Vector2' },
                { label: 'IsKeyDown', kind: monaco.languages.CompletionItemKind.Method, insertText: 'game:GetService("UserInputService"):IsKeyDown(Enum.KeyCode.${1:E})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[UIS] Check if key is held' },
                { label: 'IsMouseButtonPressed', kind: monaco.languages.CompletionItemKind.Method, insertText: 'game:GetService("UserInputService"):IsMouseButtonPressed(Enum.UserInputType.${1:MouseButton1})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[UIS] Check if mouse button held' },

                // ========== TABLE LIBRARY ==========
                { label: 'table.insert', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.insert(${1:tbl}, ${2:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Insert value at end or position' },
                { label: 'table.remove', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.remove(${1:tbl}, ${2:pos})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Remove value at position' },
                { label: 'table.find', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.find(${1:tbl}, ${2:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Find value in array' },
                { label: 'table.sort', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.sort(${1:tbl}, function(a, b) return a ${2:<} b end)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Sort table in-place' },
                { label: 'table.concat', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.concat(${1:tbl}, "${2:, }")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Concatenate array to string' },
                { label: 'table.unpack', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.unpack(${1:tbl})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Unpack array into values' },
                { label: 'table.move', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.move(${1:a1}, ${2:f}, ${3:e}, ${4:t}, ${5:a2})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Move elements between tables' },
                { label: 'table.create', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.create(${1:count}, ${2:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Pre-allocate array with value' },
                { label: 'table.clear', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.clear(${1:tbl})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Clear all entries from table' },
                { label: 'table.freeze', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.freeze(${1:tbl})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Freeze table (immutable)' },
                { label: 'table.clone', kind: monaco.languages.CompletionItemKind.Function, insertText: 'table.clone(${1:tbl})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[table] Shallow clone of table' },

                // ========== STRING LIBRARY ==========
                { label: 'string.format', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.format("${1:%s}", ${2:value})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Format string' },
                { label: 'string.find', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.find(${1:str}, "${2:pattern}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Find pattern in string' },
                { label: 'string.match', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.match(${1:str}, "${2:pattern}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Match pattern in string' },
                { label: 'string.gmatch', kind: monaco.languages.CompletionItemKind.Function, insertText: 'for ${1:w} in string.gmatch(${2:str}, "${3:pattern}") do\n\t${4}\nend', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Iterate pattern matches' },
                { label: 'string.gsub', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.gsub(${1:str}, "${2:pattern}", "${3:replacement}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Replace pattern in string' },
                { label: 'string.sub', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.sub(${1:str}, ${2:start}, ${3:end})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Substring by positions' },
                { label: 'string.len', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.len(${1:str})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Get string length' },
                { label: 'string.rep', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.rep("${1:str}", ${2:n})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Repeat string n times' },
                { label: 'string.reverse', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.reverse(${1:str})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Reverse string' },
                { label: 'string.upper', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.upper(${1:str})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Convert to uppercase' },
                { label: 'string.lower', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.lower(${1:str})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Convert to lowercase' },
                { label: 'string.byte', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.byte(${1:str}, ${2:pos})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Get byte value of character' },
                { label: 'string.char', kind: monaco.languages.CompletionItemKind.Function, insertText: 'string.char(${1:byte})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Get character from byte value' },
                { label: 'string.split', kind: monaco.languages.CompletionItemKind.Function, insertText: '("${1:string}"):split("${2:separator}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[string] Split string by separator' },

                // ========== MATH LIBRARY ==========
                { label: 'math.random', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.random(${1:min}, ${2:max})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Random integer in range' },
                { label: 'math.randomseed', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.randomseed(${1:tick()})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Seed random number generator' },
                { label: 'math.floor', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.floor(${1:n})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Round down' },
                { label: 'math.ceil', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.ceil(${1:n})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Round up' },
                { label: 'math.round', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.round(${1:n})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Round to nearest integer' },
                { label: 'math.abs', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.abs(${1:n})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Absolute value' },
                { label: 'math.max', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.max(${1:a}, ${2:b})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Maximum value' },
                { label: 'math.min', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.min(${1:a}, ${2:b})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Minimum value' },
                { label: 'math.clamp', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.clamp(${1:n}, ${2:min}, ${3:max})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Clamp value between min and max' },
                { label: 'math.sqrt', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.sqrt(${1:n})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Square root' },
                { label: 'math.pow', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.pow(${1:base}, ${2:exp})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Power' },
                { label: 'math.sin', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.sin(${1:angle})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Sine (radians)' },
                { label: 'math.cos', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.cos(${1:angle})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Cosine (radians)' },
                { label: 'math.atan2', kind: monaco.languages.CompletionItemKind.Function, insertText: 'math.atan2(${1:y}, ${2:x})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[math] Arc tangent of y/x' },
                { label: 'math.huge', kind: monaco.languages.CompletionItemKind.Constant, insertText: 'math.huge', detail: '[math] Infinity constant' },
                { label: 'math.pi', kind: monaco.languages.CompletionItemKind.Constant, insertText: 'math.pi', detail: '[math] Pi constant (3.14159...)' },

                // ========== OS / OS.CLOCK ==========
                { label: 'os.clock', kind: monaco.languages.CompletionItemKind.Function, insertText: 'os.clock()', detail: '[os] CPU time used' },
                { label: 'os.time', kind: monaco.languages.CompletionItemKind.Function, insertText: 'os.time()', detail: '[os] Unix timestamp' },
                { label: 'os.date', kind: monaco.languages.CompletionItemKind.Function, insertText: 'os.date("${1:*t}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[os] Formatted date/time' },
                { label: 'tick', kind: monaco.languages.CompletionItemKind.Function, insertText: 'tick()', detail: '[Roblox] Time since Unix epoch (float)' },
                { label: 'time', kind: monaco.languages.CompletionItemKind.Function, insertText: 'time()', detail: '[Roblox] Time since game start' },
                { label: 'elapsedTime', kind: monaco.languages.CompletionItemKind.Function, insertText: 'elapsedTime()', detail: '[Roblox] Elapsed server time' },
                { label: 'DateTime.now', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'DateTime.now()', detail: '[Roblox] Current DateTime object' },
                { label: 'DateTime.fromUnixTimestamp', kind: monaco.languages.CompletionItemKind.Constructor, insertText: 'DateTime.fromUnixTimestamp(${1:timestamp})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Roblox] DateTime from Unix timestamp' },

                // ========== COROUTINE ==========
                { label: 'coroutine.create', kind: monaco.languages.CompletionItemKind.Function, insertText: 'coroutine.create(function(${1})\n\t${2}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[coroutine] Create coroutine' },
                { label: 'coroutine.wrap', kind: monaco.languages.CompletionItemKind.Function, insertText: 'coroutine.wrap(function(${1})\n\t${2}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[coroutine] Wrap coroutine as function' },
                { label: 'coroutine.resume', kind: monaco.languages.CompletionItemKind.Function, insertText: 'coroutine.resume(${1:co}, ${2:...})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[coroutine] Resume coroutine' },
                { label: 'coroutine.yield', kind: monaco.languages.CompletionItemKind.Function, insertText: 'coroutine.yield(${1:...})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[coroutine] Yield coroutine' },
                { label: 'coroutine.status', kind: monaco.languages.CompletionItemKind.Function, insertText: 'coroutine.status(${1:co})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[coroutine] Get coroutine status' },
                { label: 'coroutine.running', kind: monaco.languages.CompletionItemKind.Function, insertText: 'coroutine.running()', detail: '[coroutine] Get current coroutine' },
                { label: 'coroutine.isyieldable', kind: monaco.languages.CompletionItemKind.Function, insertText: 'coroutine.isyieldable()', detail: '[coroutine] Check if current thread can yield' },

                // ========== COMMON ROBLOX SNIPPETS ==========
                { label: 'snip:getservice', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'local ${1:Players} = game:GetService("${1:Players}")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Snippet] GetService shorthand' },
                { label: 'snip:localplayer', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'local Players = game:GetService("Players")\nlocal player = Players.LocalPlayer\nlocal character = player.Character or player.CharacterAdded:Wait()\nlocal humanoid = character:WaitForChild("Humanoid")\nlocal rootPart = character:WaitForChild("HumanoidRootPart")', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Snippet] Full LocalPlayer setup' },
                { label: 'snip:loop', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'game:GetService("RunService").Heartbeat:Connect(function(dt)\n\t${1}\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Snippet] Heartbeat game loop' },
                { label: 'snip:remote', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'local remote = game:GetService("ReplicatedStorage"):WaitForChild("${1:RemoteName}")\nremote:FireServer(${2:...})', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Snippet] Fire RemoteEvent to server' },
                { label: 'snip:gui', kind: monaco.languages.CompletionItemKind.Snippet, insertText: 'local sg = Instance.new("ScreenGui")\nsg.Name = "${1:MyGui}"\nsg.ResetOnSpawn = false\nsg.Parent = game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui")\n\nlocal frame = Instance.new("Frame")\nframe.Size = UDim2.fromScale(${2:0.3}, ${3:0.3})\nframe.Position = UDim2.fromScale(${4:0.35}, ${5:0.35})\nframe.BackgroundColor3 = Color3.fromRGB(${6:30}, ${7:30}, ${8:30})\nframe.Parent = sg', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Snippet] Basic ScreenGui + Frame' },
                { label: 'snip:esp', kind: monaco.languages.CompletionItemKind.Snippet, insertText: '-- Basic ESP via Drawing\nlocal Players = game:GetService("Players")\nlocal RunService = game:GetService("RunService")\nlocal camera = workspace.CurrentCamera\n\nRunService.RenderStepped:Connect(function()\n\tfor _, plr in ipairs(Players:GetPlayers()) do\n\t\tif plr ~= Players.LocalPlayer and plr.Character then\n\t\t\tlocal hrp = plr.Character:FindFirstChild("HumanoidRootPart")\n\t\t\tif hrp then\n\t\t\t\tlocal pos, onScreen = camera:WorldToViewportPoint(hrp.Position)\n\t\t\t\tif onScreen then\n\t\t\t\t\t-- Draw ESP here\n\t\t\t\tend\n\t\t\tend\n\t\tend\n\tend\nend)', insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, detail: '[Snippet] Basic ESP framework' },
            ];
            return { suggestions: suggestions.map(s => ({ ...s, range })) };
        }
    });

    monaco.editor.defineTheme('ks-premium', {
        base: 'vs-dark', inherit: true,
        rules: [
            { token: 'comment', foreground: '737373', fontStyle: 'italic' },
            { token: 'keyword', foreground: 'ffffff', fontStyle: 'bold' },
            { token: 'string', foreground: 'b4b4b4' },
            { token: 'number', foreground: 'd4d4d4' },
            { token: 'function', foreground: 'ffffff' },
            { token: 'variable', foreground: 'e5e5e5' },
            { token: 'type', foreground: 'c4c4c4' },
            { token: 'operator', foreground: 'a4a4a4' },
        ],
        colors: {
            'editor.background': '#00000000',
            'editor.foreground': '#ffffff',
            'editorLineNumber.foreground': '#525252',
            'editorLineNumber.activeForeground': '#ffffff',
            'editor.lineHighlightBackground': '#0a0a0a80',
            'editorCursor.foreground': '#ffffff',
            'editor.selectionBackground': '#262626',
            'editor.selectionHighlightBackground': '#1a1a1a',
            'editorIndentGuide.background': '#1a1a1a',
            'editorIndentGuide.activeBackground': '#404040',
            'editorBracketMatch.background': '#262626',
            'editorBracketMatch.border': '#ffffff',
            'editorSuggestWidget.background': '#141414',
            'editorSuggestWidget.border': '#262626',
            'editorSuggestWidget.foreground': '#ffffff',
            'editorSuggestWidget.selectedBackground': '#262626',
            'list.hoverBackground': '#1a1a1a',
        }
    });

    editor = monaco.editor.create(document.getElementById('editorContainer'), {
        value: '-- KS Executor v2.0 \n\nlocal Players = game:GetService("Players")\nlocal player = Players.LocalPlayer\n\nprint("Hello, " .. player.Name .. "!")',
        language: 'lua', theme: 'ks-premium', fontSize: 13,
        fontFamily: "'SF Mono', 'Cascadia Code', 'JetBrains Mono', 'Fira Code', Consolas, monospace",
        fontLigatures: true,
        minimap: { enabled: true, scale: 1, showSlider: 'mouseover', renderCharacters: false },
        scrollBeyondLastLine: false, automaticLayout: true, lineNumbers: 'on',
        roundedSelection: true, cursorBlinking: 'smooth', cursorSmoothCaretAnimation: 'on',
        smoothScrolling: true, padding: { top: 20, bottom: 20 },
        renderLineHighlight: 'all', renderWhitespace: 'selection',
        folding: true, foldingHighlight: true,
        bracketPairColorization: { enabled: true },
        guides: { bracketPairs: true, indentation: true },
        suggest: { showKeywords: true, showSnippets: true, showFunctions: true, showVariables: true, showClasses: true, showMethods: true, showProperties: true, showEvents: true, showConstants: true, insertMode: 'replace', snippetsPreventQuickSuggestions: false, filterGraceful: true, showStatusBar: true },
        quickSuggestions: { other: true, comments: false, strings: true },
        suggestOnTriggerCharacters: true, acceptSuggestionOnCommitCharacter: true,
        acceptSuggestionOnEnter: 'on', tabCompletion: 'on',
        wordBasedSuggestions: 'matchingDocuments',
        parameterHints: { enabled: true, cycle: true },
        autoClosingBrackets: 'always', autoClosingQuotes: 'always', autoIndent: 'full',
        formatOnPaste: true, formatOnType: true, lightbulb: { enabled: true }
    });

    tabs[1] = { name: 'Script 1', content: editor.getValue() };

    editor.onDidChangeModelContent(() => {
        if (tabs[currentTabId]) tabs[currentTabId].content = editor.getValue();
        if (settings.saveScript) saveScriptsToStorage();
    });

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, function() { saveFile(); });
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyE, function() { execute(); });

    loadSettingsFromStorage();
    loadScriptsFromStorage();
    applyAllSettings();

    logToConsole('[SYSTEM] KS Executor v2.0 initialized', 'system');
});

// ==================== HOST COMMUNICATION ====================
function isHostAvailable() {
    return typeof window.chrome !== 'undefined' && typeof window.chrome.webview !== 'undefined';
}

function sendToHost(action, data) {
    if (isHostAvailable()) {
        window.chrome.webview.postMessage({ action: action, data: data });
    } else {
        logToConsole(`[DEBUG] Action: ${action}`, 'system');
    }
}

// ==================== EXECUTOR FUNCTIONS ====================
async function inject() {
    logToConsole('[INFO] Attaching to Roblox...', 'info');
    updateStatus(getTranslation('status_attaching'), false);
    sendToHost('inject', {});
    animateButton('.inject-btn');
}

function execute() {
    const script = editor.getValue();
    if (!script.trim()) { logToConsole('[WARNING] Cannot execute empty script', 'warning'); return; }
    logToConsole('[INFO] Executing script...', 'info');
    sendToHost('execute', { script: script });
    animateButton('.execute-btn');
}

function clearEditor() {
    editor.setValue('');
    logToConsole('[INFO] Editor cleared', 'info');
    animateButton('.clear-btn');
}

function killRoblox() {
    logToConsole('[INFO] Terminating Roblox process...', 'info');
    sendToHost('killRoblox', {});
    animateButton('.kill-btn');
}

function toggleAutoAttach() {
    const checked = document.getElementById('autoAttach').checked;
    settings.autoInject = checked;
    const el = document.getElementById('settingAutoInject');
    if (el) el.checked = checked;
    sendToHost('autoAttach', { enabled: checked });
    saveSettingsToStorage();
    logToConsole(`[INFO] Auto-attach ${checked ? 'enabled' : 'disabled'}`, 'info');
}

function toggleTopMost() {
    const checked = document.getElementById('topMost').checked;
    settings.topMost = checked;
    const el = document.getElementById('settingTopMost');
    if (el) el.checked = checked;
    sendToHost('topMost', { enabled: checked });
    saveSettingsToStorage();
    logToConsole(`[INFO] Always on top ${checked ? 'enabled' : 'disabled'}`, 'info');
}

function openFile() { sendToHost('openFile', {}); animateButton('.open-btn'); }
function saveFile() {
    const content = editor.getValue();
    sendToHost('saveFile', { content: content });
    logToConsole('[INFO] Saving file...', 'info');
    animateButton('.save-btn');
}

// ==================== TAB MANAGEMENT ====================

// Get the next available tab number (fills gaps)
function getNextTabNumber() {
    const existingNumbers = Object.values(tabs).map(t => {
        const match = t.name.match(/^Script (\d+)$/);
        return match ? parseInt(match[1]) : 0;
    });
    let num = 1;
    while (existingNumbers.includes(num)) {
        num++;
    }
    return num;
}

// Renumber all tabs sequentially starting from 1
function renumberTabs() {
    const sortedIds = Object.keys(tabs).map(Number).sort((a, b) => a - b);
    let num = 1;
    sortedIds.forEach(id => {
        tabs[id].name = `Script ${num}`;
        const tabNameEl = document.querySelector(`.tab[data-tab="${id}"] .tab-name`);
        if (tabNameEl) tabNameEl.textContent = `Script ${num}`;
        num++;
    });
}

function addNewTab() {
    tabCounter++;
    const newTabId = tabCounter;
    const tabNumber = getNextTabNumber();

    tabs[newTabId] = { name: `Script ${tabNumber}`, content: '-- New Script\n' };

    document.getElementById('tabsContainer').insertAdjacentHTML('beforeend', `
        <div class="tab" data-tab="${newTabId}" onclick="switchTab(${newTabId})">
            <i data-feather="file"></i>
            <span class="tab-name">Script ${tabNumber}</span>
            <span class="tab-close" onclick="closeTab(event, ${newTabId})"><i data-feather="x"></i></span>
        </div>
    `);
    feather.replace();
    switchTab(newTabId);
    logToConsole(`[INFO] Created new tab: Script ${tabNumber}`, 'info');
}

function switchTab(tabId) {
    if (tabs[currentTabId]) tabs[currentTabId].content = editor.getValue();
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
        if (parseInt(tab.dataset.tab) === tabId) tab.classList.add('active');
    });
    currentTabId = tabId;
    if (tabs[tabId]) editor.setValue(tabs[tabId].content);
}

function closeTab(event, tabId) {
    event.stopPropagation();
    if (Object.keys(tabs).length <= 1) { logToConsole('[WARNING] Cannot close last tab', 'warning'); return; }

    const closedName = tabs[tabId].name;
    delete tabs[tabId];
    const tabEl = document.querySelector(`.tab[data-tab="${tabId}"]`);
    if (tabEl) tabEl.remove();

    if (currentTabId === tabId) {
        const remaining = Object.keys(tabs);
        if (remaining.length > 0) switchTab(parseInt(remaining[0]));
    }

    // Renumber remaining tabs sequentially
    renumberTabs();

    logToConsole(`[INFO] Closed tab: ${closedName}`, 'info');
}

function loadScript(scriptName) {
    const scripts = {
        'Infinite Yield': 'loadstring(game:HttpGet("https://raw.githubusercontent.com/EdgeIY/infiniteyield/master/source"))()',
        'Dex Explorer': 'loadstring(game:HttpGet("https://raw.githubusercontent.com/infyiff/backup/main/dex.lua"))()',
        'Remote Spy': 'loadstring(game:HttpGet("https://raw.githubusercontent.com/78n/SimpleSpy/main/SimpleSpySource.lua"))()'
    };
    if (scripts[scriptName]) { editor.setValue(scripts[scriptName]); logToConsole(`[INFO] Loaded: ${scriptName}`, 'info'); }
}

// ==================== STATUS & CONSOLE ====================
function updateStatus(text, attached) {
    const statusText = document.querySelector('.status-text');
    const statusDot = document.querySelector('.status-dot');
    statusText.textContent = text;
    if (attached) statusDot.classList.add('attached');
    else statusDot.classList.remove('attached');
}

function logToConsole(message, type) {
    const cc = document.getElementById('consoleContent');
    if (!cc) return;
    const ts = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const entry = document.createElement('div');
    entry.className = `log-${type || 'info'}`;
    entry.innerHTML = `<span style="opacity:0.5">[${ts}]</span> ${message}`;
    cc.appendChild(entry);
    cc.scrollTop = cc.scrollHeight;
}

function addLog(message, colorHex) {
    const cc = document.getElementById('consoleContent');
    if (!cc) return;
    const ts = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const entry = document.createElement('div');
    entry.style.color = colorHex || '#b4b4b4';
    entry.innerHTML = `<span style="opacity:0.5">[${ts}]</span> ${message.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}`;
    cc.appendChild(entry);
    cc.scrollTop = cc.scrollHeight;
}

function clearConsole() {
    document.getElementById('consoleContent').innerHTML = '';
    logToConsole('[SYSTEM] Console cleared', 'system');
}

function copyConsoleContent() {
    const cc = document.getElementById('consoleContent');
    if (!cc) return;
    const text = cc.innerText;
    if (!text.trim()) { logToConsole('[WARNING] Console is empty', 'warning'); return; }
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => logToConsole('[SUCCESS] Copied to clipboard', 'success')).catch(() => fallbackCopy(text));
    } else fallbackCopy(text);
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); logToConsole('[SUCCESS] Copied to clipboard', 'success'); }
    catch (e) { logToConsole('[ERROR] Failed to copy', 'error'); }
    document.body.removeChild(ta);
}

function scrollTabs(dir) {
    const tc = document.getElementById('tabsContainer');
    if (tc) tc.scrollBy({ left: dir === 'left' ? -150 : 150, behavior: 'smooth' });
}

function animateButton(sel) {
    const btn = document.querySelector(sel);
    if (!btn) return;
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => { btn.style.transform = ''; }, 100);
}

function minimizeWindow() { sendToHost('minimize', {}); }
function closeWindow() { sendToHost('close', {}); }

// ==================== API SWITCHER ====================
function toggleApiDropdown() {
    const dropdown = document.getElementById('apiDropdown');
    const chevron = document.getElementById('apiChevron');
    if (!dropdown) return;
    const isOpen = dropdown.classList.contains('open');
    if (isOpen) {
        dropdown.classList.remove('open');
        if (chevron) chevron.classList.remove('open');
    } else {
        dropdown.classList.add('open');
        if (chevron) chevron.classList.add('open');
        if (typeof feather !== 'undefined') feather.replace();
    }
}

function closeApiDropdown() {
    const dropdown = document.getElementById('apiDropdown');
    const chevron = document.getElementById('apiChevron');
    if (dropdown) dropdown.classList.remove('open');
    if (chevron) chevron.classList.remove('open');
}

function switchApi(apiName) {
    if (apiName === currentApi) { closeApiDropdown(); return; }

    currentApi = apiName;
    closeApiDropdown();

    const labelEl = document.getElementById('apiLabel');
    const btnEl = document.getElementById('apiSwitcherBtn');
    const checkV = document.getElementById('checkVelocity');
    const checkQ = document.getElementById('checkQuorum');
    const optV = document.getElementById('apiOptVelocity');
    const optQ = document.getElementById('apiOptQuorum');
    const banner = document.getElementById('apiModeBanner');
    const autoInjectItem = document.getElementById('settingsAutoInjectItem');
    const sidebarAutoAttach = document.getElementById('sidebarAutoAttachItem');

    // Settings API tab — selector items
    const apiItemV = document.getElementById('apiItemVelocity');
    const apiItemX = document.getElementById('apiItemXeno');
    const checkApiV = document.getElementById('checkApiVelocity');
    const checkApiX = document.getElementById('checkApiXeno');

    // API button icon SVG paths
    const apiBtnIcon = document.getElementById('apiBtnIcon');
    const velocityPath = 'M13 2L4.5 13.5H11.5L11 22L19.5 10.5H12.5L13 2Z';
    const xenoPath = 'M12 2L3 7V12C3 16.418 7.03 20.567 12 22C16.97 20.567 21 16.418 21 12V7L12 2Z';

    if (apiName === 'quorum') {
        // Button
        if (labelEl) labelEl.textContent = 'Xeno';
        if (btnEl) btnEl.classList.add('quorum-active');
        if (apiBtnIcon) apiBtnIcon.innerHTML = `<path d="${xenoPath}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 12 11 14 15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

        // Dropdown checkmarks
        if (checkV) checkV.style.display = 'none';
        if (checkQ) { checkQ.style.display = 'flex'; }
        if (optV) optV.classList.remove('api-option-active');
        if (optQ) optQ.classList.add('api-option-active');

        // Settings General banner
        if (banner) banner.style.display = 'flex';

        // Hide velocity-only UI
        if (autoInjectItem) autoInjectItem.style.display = 'none';
        if (sidebarAutoAttach) sidebarAutoAttach.style.display = 'none';

        // Settings API tab selector
        if (apiItemV) apiItemV.classList.remove('selected');
        if (apiItemX) apiItemX.classList.add('selected');
        if (checkApiV) checkApiV.style.display = 'none';
        if (checkApiX) checkApiX.style.display = '';

    } else {
        // Velocity
        if (labelEl) labelEl.textContent = 'Velocity';
        if (btnEl) btnEl.classList.remove('quorum-active');
        if (apiBtnIcon) apiBtnIcon.innerHTML = `<path d="${velocityPath}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

        if (checkV) { checkV.style.display = 'flex'; }
        if (checkQ) checkQ.style.display = 'none';
        if (optV) optV.classList.add('api-option-active');
        if (optQ) optQ.classList.remove('api-option-active');

        if (banner) banner.style.display = 'none';
        if (autoInjectItem) autoInjectItem.style.display = '';
        if (sidebarAutoAttach) sidebarAutoAttach.style.display = '';

        // Settings API tab selector
        if (apiItemV) apiItemV.classList.add('selected');
        if (apiItemX) apiItemX.classList.remove('selected');
        if (checkApiV) checkApiV.style.display = '';
        if (checkApiX) checkApiX.style.display = 'none';
    }

    // Notify C# host
    sendToHost('switchApi', { api: apiName });

    const apiDisplay = apiName === 'quorum' ? 'Xeno (QuorumAPI)' : 'Velocity';
    logToConsole(`[INFO] Switched to ${apiDisplay}`, 'info');

    updateStatus(getTranslation('status_not_attached'), false);

    if (typeof feather !== 'undefined') feather.replace();
}

// Settings API tab card click handler
function switchApiFromSettings(apiName) {
    switchApi(apiName);
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
    const switcher = document.getElementById('apiSwitcher');
    if (switcher && !switcher.contains(e.target)) closeApiDropdown();
});

// ==================== DOM READY ====================
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    if (header) {
        header.addEventListener('mousedown', function(e) {
            if (e.button === 0 && (e.target === header || e.target.closest('.logo'))) sendToHost('dragWindow', {});
        });
    }
    if (typeof feather !== 'undefined') feather.replace();
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeSettings(); });
});

// ==================== C# CALLABLE FUNCTIONS ====================
function setScript(s) { if (editor) editor.setValue(s); }
function getScript() { return editor ? editor.getValue() : ''; }

function onAttached() {
    updateStatus(getTranslation('status_attached'), true);
    logToConsole('[SUCCESS] Successfully attached to Roblox!', 'success');
    if (settings.autoExecute && editor) {
        const s = editor.getValue();
        if (s.trim()) {
            logToConsole('[INFO] Auto-executing script...', 'info');
            setTimeout(() => sendToHost('execute', { script: s }), 500);
        }
    }
}

function onDetached() {
    updateStatus(getTranslation('status_not_attached'), false);
    logToConsole('[WARNING] Detached from Roblox', 'warning');
}

function onExecuteResult(success, message) {
    logToConsole(success ? `[SUCCESS] ${message}` : `[ERROR] ${message}`, success ? 'success' : 'error');
}

function onLog(message, colorHex) { addLog(message, colorHex); }

function setSystemLanguage(langCode) {
    if (settings.language === 'system') applyLanguage();
}

function applySettingsFromHost(settingsJson) {
    try {
        const parsed = typeof settingsJson === 'string' ? JSON.parse(settingsJson) : settingsJson;
        settings = Object.assign({}, defaultSettings, parsed);
        applyAllSettings();
        syncSettingsUI();
    } catch (e) { console.warn('applySettingsFromHost error:', e); }
}