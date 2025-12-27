// ==UserScript==
// @name         Custom Font for ChatGPT (Gulzar & Noto Nastaliq Urdu)
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Apply Gulzar & Noto Nastaliq Urdu fonts to ChatGPT and increase text size
// @author       You
// @match        *://chatgpt.com/*
// @grant        GM_addStyle
// ==/UserScript==

(function () {
    'use strict';
    GM_addStyle(`@import url('https://fonts.googleapis.com/css2?family=Gulzar&family=Noto+Nastaliq+Urdu:wght@400..700&display=swap');`);
    GM_addStyle(`.text-base, .prose, .whitespace-pre-wrap {
        font-family: "Gulzar", "Noto Nastaliq Urdu", sans-serif !important;
        font-size: 18px !important;
        line-height: 1.3;
    }
    .text-base>div{
        max-width: 100% !important;
        margin: 0 auto !important;
    }`);
})();
