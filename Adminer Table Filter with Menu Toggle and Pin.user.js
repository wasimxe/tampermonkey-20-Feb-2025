// ==UserScript==
// @name         Adminer Table Filter with Menu Toggle and Pin
// @namespace    http://tampermonkey.net/
// @version      1.9
// @description  Add multi-term search filter functionality to Adminer tables list with exact match support, toggle menu visibility, and pin/unpin menu functionality.
// @author       Your Name
// @match        *://*/adminer*
// @match        *://*/*adminer*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const STORAGE_KEY = 'adminerTableFilter';
    const PINNED_KEY = 'menuPinned';
    let isMouseOverMenu = false;
    let isPinned = JSON.parse(localStorage.getItem(PINNED_KEY) || 'false');

    function saveSearchValue(value) {
        localStorage.setItem(STORAGE_KEY, value);
    }

    function getSearchValue() {
        return localStorage.getItem(STORAGE_KEY) || '';
    }

    function savePinState(pinned) {
        localStorage.setItem(PINNED_KEY, JSON.stringify(pinned));
    }

    function parseSearchTerms(searchValue) {
        const rawTerms = searchValue.split(/[,;]/).map(term => term.trim());
        return rawTerms.map(term => {
            const exact = term.startsWith('"') || term.startsWith("'");
            const value = term.replace(/^["']|["']$/g, '').toLowerCase();
            return { value, exact };
        });
    }

    function filterTables(tablesList, searchInput) {
        const searchValue = searchInput.value.trim();
        const searchTerms = searchValue === '' ? [] : parseSearchTerms(searchValue);

        const tableItems = tablesList.getElementsByTagName('li');

        Array.from(tableItems).forEach(item => {
            const tableText = item.textContent.trim().toLowerCase().replace("select ", "");
            const isVisible = searchTerms.length === 0 || searchTerms.some(term => {
                if (term.exact) {
                    return tableText === term.value;
                } else {
                    return tableText.includes(term.value);
                }
            });

            item.style.display = isVisible ? '' : 'none';
        });

        saveSearchValue(searchValue);
    }

    function createClearButton(searchInput, tablesList) {
        const clearButton = document.createElement('button');
        clearButton.textContent = 'x';
        clearButton.style.cssText = `
        background-color: #f5f5f5;
        border: 1px solid #ccc;
        border-radius: 4px;
        cursor: pointer;
    `;

        clearButton.addEventListener('click', function () {
            searchInput.value = '';
            saveSearchValue('');
            filterTables(tablesList, searchInput);
            searchInput.focus();
        });

        return clearButton;
    }

    function createSearchInput() {
        const tablesList = document.getElementById('tables');
        if (!tablesList) return;

        const searchContainer = document.createElement('div');
        searchContainer.style.cssText = 'margin: 10px 0; padding: 5px; display: flex; align-items: center;';

        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Filter tables (use quotes for exact match, separate terms with comma)...';
        searchInput.style.cssText = `
        flex-grow: 1;
        padding: 8px;
        border: 1px solid #ccc;
        border-radius: 4px;
        font-size: 14px;
        box-sizing: border-box;
    `;

        const savedValue = getSearchValue();
        searchInput.value = savedValue;

        searchInput.addEventListener('input', function () {
            filterTables(tablesList, searchInput);
        });

        const clearButton = createClearButton(searchInput, tablesList);
        searchContainer.appendChild(searchInput);
        searchContainer.appendChild(clearButton);
        tablesList.parentNode.insertBefore(searchContainer, tablesList);

        if (savedValue) {
            filterTables(tablesList, searchInput);
        }

        searchInput.focus();
    }

    function toggleMenuVisibility() {
        const menu = document.getElementById('menu');
        const content = document.getElementById('content');
        if (!menu || !content) return;

        const pinIcon = document.createElement('div');
        pinIcon.textContent = isPinned ? '📌' : '📍'; // Use different icons for pin/unpin
        pinIcon.style.cssText = `
            position: absolute;
            top: 1px;
            right: -1px;
            cursor: pointer;
            font-size: 18px;
            z-index: 1000;
        `;
        menu.appendChild(pinIcon);

        const updateMenuDisplay = () => {
            if (isPinned) {
                menu.style.display = '';
                menu.style.zIndex = '10000'; // Ensure menu stays in front
                content.style.marginLeft = ''; // Adjust content to remove left margin
            } else {
                menu.style.zIndex = ''; // Reset z-index for default behavior
                menu.style.display = isMouseOverMenu ? '' : 'none';
                content.style.marginLeft = '0'; // Reset content margin to default
            }
        };

        if (!isPinned) {
            menu.style.display = 'none';
            content.style.marginLeft = ''; // Ensure content margin is normal
        } else {
            menu.style.display = '';
            menu.style.zIndex = '10000';
            content.style.marginLeft = '0';
        }

        updateMenuDisplay();
        menu.addEventListener('mouseenter', function () {
            isMouseOverMenu = true;
            updateMenuDisplay();
        });

        menu.addEventListener('mouseleave', function () {
            isMouseOverMenu = false;
            updateMenuDisplay();
        });

        // Handle pin icon click
        pinIcon.addEventListener('click', function () {
            isPinned = !isPinned;
            pinIcon.textContent = isPinned ? '📌' : '📍';
            savePinState(isPinned);
            updateMenuDisplay();
        });

        document.addEventListener('mousemove', function (event) {
            if (!isPinned) {
                if (event.clientX <= 10) {
                    isMouseOverMenu = true;
                    menu.style.display = '';
                } else if (!isMouseOverMenu) {
                    menu.style.display = 'none';
                }
            }
        });
    }

    document.addEventListener('change', function (event) {
        let table, checkboxes;

        // Check if the clicked element matches #check-all, #check-tables, or #check-data
        if (event.target.matches('#check-all, #check-tables, #check-data, #all-page')) {
            // Find the closest table to the clicked checkbox
            table = event.target.closest('table');

            if (table) {
                // Get all checkboxes in the table
                checkboxes = table.querySelectorAll('input[type="checkbox"]');

                if (event.target.matches('#check-all') || event.target.matches('#all-page')) {
                    // Toggle all checkboxes based on #check-all
                    checkboxes.forEach(checkbox => {
                        checkbox.checked = event.target.checked;
                    });
                } else if (event.target.matches('#check-data')) {
                    // Toggle even checkboxes (1-based index)
                    checkboxes.forEach((checkbox, index) => {
                        if ((index + 1) % 2 === 0) {
                            checkbox.checked = event.target.checked; // Toggle based on #check-tables
                        }
                    });
                } else if (event.target.matches('#check-tables')) {
                    // Toggle odd checkboxes (1-based index)
                    checkboxes.forEach((checkbox, index) => {
                        if ((index + 1) % 2 !== 0) {
                            checkbox.checked = event.target.checked; // Toggle based on #check-data
                        }
                    });
                }
            }
        }
    });
    function init() {
        createSearchInput();
        toggleMenuVisibility();
        function getUrlParam(name) {
            const urlParams = new URLSearchParams(window.location.search);
            return urlParams.get(name);
        }

        function createTruncateButton(tableName) {
            const token = document.querySelector('.logout input[name=token]').value;
            const username = getUrlParam('username');
            const db = getUrlParam('db');
            const linksContainer = document.querySelector('p.links');
            if (!linksContainer) return;

            const button = document.createElement('button');
            button.textContent = 'Truncate Table';
            button.style.cssText = `
        margin-left: 10px;
        padding: 5px 10px;
        border: 1px solid #d9534f;
        background-color: #d9534f;
        color: white;
        border-radius: 4px;
        cursor: pointer;
    `;

            button.addEventListener('click', function (event) {
                event.preventDefault(); // Prevent default form submission

                if (!confirm(`Are you sure you want to truncate ${tableName}?`)) return;

                const formData = new FormData();
                formData.append('query', '');
                formData.append('tables[]', tableName);
                formData.append('truncate', 'Truncate');
                formData.append('target', db);
                formData.append('all', '');
                formData.append('token', token);

                fetch(`?username=${username}&db=${db}`, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest'
                    }
                })
                    .then(response => response.text())
                    .then(() => {
                    location.reload(); // Reload the page after successful execution
                })
                    .catch(error => {
                    alert('Failed to truncate table: ' + error);
                });
            });

            linksContainer.appendChild(button);
        }

        const tableParam = getUrlParam('select');
        if (tableParam) {
            createTruncateButton(tableParam);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
