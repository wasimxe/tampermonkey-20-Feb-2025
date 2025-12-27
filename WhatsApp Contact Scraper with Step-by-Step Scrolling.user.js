// ==UserScript==
// @name         WhatsApp Contact Scraper with Step-by-Step Scrolling
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Scrapes WhatsApp contacts, scrolls step by step, and saves them to clipboard when the group container is visible
// @author       You
// @match        https://web.whatsapp.com/*
// @grant        GM_setClipboard
// ==/UserScript==

(function () {
    'use strict';

    const contacts = new Set();
    let buttonCreated = false;

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const scrapeContacts = (container) => {
        if (!container) return;
        const texts = Array.from(container.querySelectorAll('span[dir="auto"]'))
            .map(span => span.textContent.trim())
            .filter(text => text.startsWith('+92'))
            .map(text => text.replace(/\s+/g, '').replace('+92', '0'));

        texts.forEach(text => contacts.add(text));
        console.log([...contacts]);
    };

    const stepByStepScroll = async (container) => {
        if (!container) return;
        let lastScrollTop = 0;

        while (true) {
            scrapeContacts(container); // Scrape contacts in the currently visible area
            container.scrollTop += 400; // Scroll step by step (adjustable)
            await sleep(100); // Wait for new elements to load

            if (container.scrollTop === lastScrollTop) break; // Stop if no more scrolling is possible
            lastScrollTop = container.scrollTop;
        }
    };

    const createButton = (headerElement) => {
        if (buttonCreated || !headerElement) return;
        buttonCreated = true;

        const button = document.createElement('button');
        button.textContent = 'Start Scraping Contacts';
        button.style.marginLeft = '10px';
        button.style.padding = '5px 10px';
        button.style.fontSize = '14px';
        button.style.backgroundColor = '#25d366';
        button.style.color = 'white';
        button.style.border = 'none';
        button.style.borderRadius = '5px';
        button.style.cursor = 'pointer';

        button.addEventListener('click', async () => {
            const groupContactContainer = findGroupContactContainer();
            await stepByStepScroll(groupContactContainer);
            const contactList = [...contacts];
            GM_setClipboard(JSON.stringify(contactList));
            alert('Contacts have been saved to the clipboard!');
        });

        const firstDiv = headerElement.querySelector('div');
        if (firstDiv) {
            firstDiv.appendChild(button);
        }
    };

    const findGroupContactContainer = () => {
        const h1Element = [...document.querySelectorAll('h1')].find(h1 => h1.textContent.includes('Search members'));
        return h1Element?.closest('header')?.nextElementSibling?.nextElementSibling || null;
    };

    const observeGroupContainer = () => {
        const observer = new MutationObserver(() => {
            const h1Element = [...document.querySelectorAll('h1')].find(h1 => h1.textContent.includes('Search members'));
            const headerElement = h1Element?.closest('header');

            if (headerElement && !buttonCreated) {
                createButton(headerElement);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    };

    observeGroupContainer();

})();
