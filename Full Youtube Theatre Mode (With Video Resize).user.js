// ==UserScript==
// @name        Full Youtube Theatre Mode (With Video Resize)
// @namespace   https://github.com/adeFuLoDgu/Full-Youtube-Theatre-Mode
// @version     1.0
// @description Enlarges the media player & video element to fill the entire screen in theatre mode, with a toggle button.
// @author      adeFuLoDgu
// @match       https://www.youtube.com/*
// @updateURL   https://github.com/adeFuLoDgu/Full-Youtube-Theatre-Mode/raw/main/FullYoutubeTheatreMode.user.js
// @downloadURL https://github.com/adeFuLoDgu/Full-Youtube-Theatre-Mode/raw/main/FullYoutubeTheatreMode.user.js
// @run-at      document-start
// @grant       none
// ==/UserScript==

(function() {
    'use strict';

    let isCustomMode = false;

    function getDynamicStyle() {
        const availableHeight = window.innerHeight - 60;
        return `
            ytd-watch-flexy[full-bleed-player] #full-bleed-container.ytd-watch-flexy {
                min-height: ${availableHeight}px !important;
            }

            .video-stream.html5-main-video {
                width: 100% !important;
                height: ${availableHeight}px !important;
                position: absolute !important;
                top: 0 !important;
                left: 0 !important;
                object-fit: cover !important; /* Ensures it fills the screen */
            }
        `;
    }

    function addStyle() {
        let styleElement = document.getElementById("youtubetheater");
        if (!styleElement) {
            styleElement = document.createElement("style");
            styleElement.setAttribute("id", "youtubetheater");
            document.head.appendChild(styleElement);
        }
        styleElement.textContent = getDynamicStyle();
    }

    function applyCustomMode() {
        addStyle();
        isCustomMode = true;
    }

    function resetCustomMode() {
        let existingStyle = document.getElementById("youtubetheater");
        if (existingStyle) existingStyle.remove();
        isCustomMode = false;
    }

    function toggleCustomMode() {
        if (isCustomMode) {
            resetCustomMode();
        } else {
            applyCustomMode();
        }
    }

    function createCustomButton() {
        if (document.getElementById("custom-theater-button")) return;

        const controls = document.querySelector(".ytp-right-controls");
        if (!controls) return;

        const button = document.createElement("button");
        button.id = "custom-theater-button";
        button.className = "ytp-button";
        button.setAttribute("title", "Toggle Full Theatre Mode");

        // Create SVG icon
        const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        icon.setAttribute("height", "100%");
        icon.setAttribute("width", "100%");
        icon.setAttribute("viewBox", "0 0 36 36");

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("fill", "#fff");
        path.setAttribute("d", "M12 12h12v12h-12zM4 4h8v2h-6v6h-2zM24 4h8v8h-2v-6h-6zM4 24h2v6h6v2h-8zM24 30v-2h6v-6h2v8z");

        icon.appendChild(path);
        button.appendChild(icon);

        button.addEventListener("click", toggleCustomMode);
        controls.appendChild(button);
    }

    function updateCssOnResize() {
        if (isCustomMode) {
            addStyle();
        }
    }

    function waitForControls() {
        const checkExist = setInterval(() => {
            const controls = document.querySelector(".ytp-right-controls");
            if (controls) {
                clearInterval(checkExist);
                createCustomButton();
            }
        }, 500);
    }

    // Listen for page changes (for YouTube's SPA navigation)
    window.addEventListener("yt-navigate-finish", () => {
        if (isCustomMode) {
            applyCustomMode();
        }
    }, true);

    window.addEventListener("resize", updateCssOnResize);
    window.addEventListener("load", waitForControls);
})();
