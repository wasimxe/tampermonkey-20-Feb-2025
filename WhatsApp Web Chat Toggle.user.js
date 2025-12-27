// ==UserScript==
// @name         WhatsApp Web Chat Toggle
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Toggles the display of specific elements on WhatsApp Web when the chat button is clicked.
// @author       Your Name
// @match        https://web.whatsapp.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    console.log('Tampermonkey Script Loaded. ');
    const waitForElement = (selector, callback) => {
        const interval = setInterval(() => {
            const element = document.querySelector(selector);
            if (element) {
                clearInterval(interval);
                callback(element);
            }
        }, 500);
    };
    waitForElement('[aria-label="Chats"]', (chatButton) => {
        chatButton.addEventListener('click', () => {
            const elementsToToggle = document.querySelector('header').nextElementSibling;
            if (elementsToToggle.style.display === 'none') {
                elementsToToggle.style.display = '';
            } else {
                elementsToToggle.style.display = 'none';
            }
        });
    });
})();
