# 🚀 Advanced Tampermonkey Scripts Collection

[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-Userscripts-00485B?style=for-the-badge&logo=tampermonkey)](https://www.tampermonkey.net/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

A curated collection of powerful browser automation scripts designed to enhance productivity and user experience across popular web platforms. These scripts demonstrate advanced DOM manipulation, event handling, async operations, and dynamic UI injection techniques.

---

## 📋 Table of Contents

- [Scripts Overview](#-scripts-overview)
- [Key Features](#-key-features)
- [Installation](#-installation)
- [Technical Highlights](#-technical-highlights)
- [Scripts Documentation](#-scripts-documentation)
- [Use Cases](#-use-cases)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Scripts Overview

| Script | Platform | Category | Key Features |
|--------|----------|----------|--------------|
| **WhatsApp Web Chat Toggle** | WhatsApp Web | UI Enhancement | Dynamic element visibility control |
| **Custom Font for ChatGPT** | ChatGPT | Typography | Multi-font support, responsive design |
| **WhatsApp Contact Scraper** | WhatsApp Web | Data Extraction | Intelligent scrolling, clipboard integration |
| **Full YouTube Theatre Mode** | YouTube | Media Enhancement | Responsive video scaling, custom controls |
| **Adminer Table Filter** | Adminer | Database Tools | Advanced filtering, persistent state |

---

## ✨ Key Features

### 🎨 **UI/UX Enhancements**
- Dynamic element manipulation and visibility toggling
- Custom button injection with native-looking UI components
- Responsive design that adapts to viewport changes
- Persistent user preferences using LocalStorage

### ⚙️ **Advanced Functionality**
- Asynchronous operations with intelligent waiting mechanisms
- DOM mutation observers for dynamic content detection
- Event-driven architecture with proper cleanup
- Cross-session state persistence

### 🔧 **Developer Best Practices**
- Clean, maintainable ES6+ JavaScript
- Modular function design with single responsibility
- Efficient DOM querying and manipulation
- Error handling and graceful fallbacks

---

## 📦 Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- [Tampermonkey Extension](https://www.tampermonkey.net/) installed

### Quick Start

1. **Install Tampermonkey**
   ```
   Chrome:   https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo
   Firefox:  https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/
   Edge:     https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd
   ```

2. **Install Scripts**
   - Click on the Tampermonkey icon in your browser
   - Select "Create a new script"
   - Copy and paste the desired script content
   - Save (Ctrl+S / Cmd+S)

3. **Activate and Enjoy**
   - Navigate to the target website
   - The script will automatically activate

---

## 🛠️ Technical Highlights

### Advanced JavaScript Techniques

```javascript
// Mutation Observer Pattern
const observer = new MutationObserver(callback);
observer.observe(document.body, { childList: true, subtree: true });

// Async/Await with Promises
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Dynamic CSS Injection
GM_addStyle(`/* custom styles */`);

// Event Delegation
document.addEventListener('click', handleClick);
```

### Performance Optimizations
- **Debouncing** for search input handlers
- **Lazy loading** with interval-based element detection
- **Memory management** with proper event listener cleanup
- **Efficient DOM traversal** using modern selector APIs

---

## 📚 Scripts Documentation

### 1️⃣ WhatsApp Web Chat Toggle

**Purpose:** Streamlines WhatsApp Web interface by toggling chat list visibility with a single click.

**Features:**
- 🎯 One-click chat list toggle
- 🔄 Persistent state across sessions
- ⚡ Instant DOM manipulation
- 🎨 Seamless integration with WhatsApp UI

**Technical Implementation:**
- Element polling with `setInterval` cleanup
- Event listener attachment on dynamic elements
- Direct DOM style manipulation for immediate effect

**Use Case:** Ideal for users who need more screen real estate for conversations while maintaining quick access to chat list.

---

### 2️⃣ Custom Font for ChatGPT (Gulzar & Noto Nastaliq Urdu)

**Purpose:** Enhances ChatGPT's typography for better readability, specifically optimized for Urdu/Persian script rendering.

**Features:**
- 🔤 Dual font support (Gulzar & Noto Nastaliq Urdu)
- 📏 Optimized font size (18px) and line height (1.3)
- 📱 Responsive layout with 100% max-width
- 🌐 Google Fonts integration via CDN

**Technical Implementation:**
- `GM_addStyle` for CSS injection
- Google Fonts API integration
- CSS specificity with `!important` overrides
- Universal selector targeting for comprehensive coverage

**Use Case:** Essential for multilingual users, content creators, or developers working with right-to-left languages requiring proper calligraphic rendering.

---

### 3️⃣ WhatsApp Contact Scraper with Step-by-Step Scrolling

**Purpose:** Automated contact extraction from WhatsApp group members with intelligent infinite-scroll handling.

**Features:**
- 📊 Automated step-by-step scrolling
- 🔢 Phone number extraction and formatting (+92 to 0 conversion)
- 📋 Clipboard integration with `GM_setClipboard`
- 🎛️ Custom UI button injection in group header
- 🧹 Duplicate removal using Set data structure
- ⏸️ Configurable scroll speed and step size

**Technical Implementation:**
- Async/await pattern for scroll operations
- Regular expression-based text extraction
- Set collection for deduplication
- Mutation observer for dynamic header detection
- DOM traversal for precise element targeting

**Use Case:** Perfect for marketing professionals, community managers, or researchers needing to extract contact lists from large WhatsApp groups efficiently.

---

### 4️⃣ Full YouTube Theatre Mode (With Video Resize)

**Purpose:** Maximizes video viewing experience by expanding theatre mode to fill entire screen with proper aspect ratio handling.

**Features:**
- 🖥️ Dynamic viewport calculation (window height - 60px)
- 🎬 Object-fit cover for seamless video scaling
- 🔘 Custom toggle button in native YouTube controls
- 🔄 Real-time resize event handling
- 🧭 SPA navigation support with `yt-navigate-finish` event
- 🎨 SVG icon integration matching YouTube's design language

**Technical Implementation:**
- Dynamic CSS generation based on viewport dimensions
- Custom button injection into YouTube's control panel
- Event listener management for window resize
- Style element manipulation for toggle functionality
- Single Page Application (SPA) navigation awareness

**Use Case:** Ideal for content creators, video editors, or anyone seeking an immersive, distraction-free video viewing experience without entering fullscreen mode.

---

### 5️⃣ Adminer Table Filter with Menu Toggle and Pin

**Purpose:** Enterprise-grade database table filtering and UI enhancement for Adminer database management tool.

**Features:**
- 🔍 **Multi-term search** with comma/semicolon separation
- 🎯 **Exact match mode** using quote delimiters (`"table_name"`)
- 📌 **Pin/Unpin menu** functionality with emoji indicators
- 💾 **Persistent search** state using LocalStorage
- 🖱️ **Edge activation** - menu appears on mouse proximity to left edge
- ❌ **Clear button** for quick search reset
- 🗑️ **Truncate table button** with confirmation dialog
- ☑️ **Enhanced checkbox controls** (select all, tables, data)

**Technical Implementation:**
- LocalStorage for cross-session persistence
- Advanced string parsing with regex for quote detection
- Dynamic fetch API for table truncation without page reload
- Mouse proximity detection with clientX coordinates
- Z-index management for layered UI elements
- FormData API for AJAX operations
- URL parameter extraction and manipulation

**Use Case:** Essential for database administrators, backend developers, or data analysts who frequently work with large database schemas and need efficient table navigation and management.

---

## 💼 Use Cases

### For Developers
- ✅ Demonstrates proficiency in vanilla JavaScript DOM manipulation
- ✅ Shows understanding of browser extension development
- ✅ Exhibits problem-solving skills for real-world UX issues
- ✅ Proves ability to reverse-engineer and extend existing web applications

### For Productivity Enthusiasts
- ⚡ Automates repetitive tasks
- 🎨 Customizes interfaces to personal preferences
- 📊 Extracts data efficiently from web applications
- 🖥️ Enhances multimedia consumption experience

### For Portfolio/Job Applications
- 🎯 Showcases practical, user-facing solutions
- 🛠️ Demonstrates multiple programming paradigms
- 📈 Proves ability to ship production-ready code
- 🌐 Shows experience with popular web platforms

---

## 🔒 Security & Privacy

- ✅ All scripts run locally in your browser
- ✅ No data transmitted to external servers
- ✅ Source code fully auditable and transparent
- ✅ Minimal permissions requested (only what's necessary)
- ✅ No tracking or analytics included

---

## 🤝 Contributing

Contributions are welcome! If you have improvements or new scripts to add:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingScript`)
3. Commit your changes (`git commit -m 'Add amazing new script'`)
4. Push to the branch (`git push origin feature/AmazingScript`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Your Name**
- Portfolio: [Your Website]
- LinkedIn: [Your Profile]
- GitHub: [@yourusername](https://github.com/yourusername)

---

## 🌟 Acknowledgments

- Tampermonkey team for the excellent userscript manager
- Open-source community for inspiration and best practices
- Users who provided feedback and feature requests

---

## 📊 Statistics

- **Total Scripts:** 5
- **Lines of Code:** ~600+
- **Supported Platforms:** 4 (WhatsApp, ChatGPT, YouTube, Adminer)
- **Technologies:** JavaScript ES6+, DOM API, CSS3, Browser Extensions API

---

## 🚀 Future Enhancements

- [ ] Add visual demos/GIFs for each script
- [ ] Create browser-specific installation guides
- [ ] Implement automated testing suite
- [ ] Add configuration UI for customizable parameters
- [ ] Develop Chrome Extension version for easier distribution
- [ ] Create documentation site with interactive examples

---

<div align="center">

**⭐ If you find these scripts helpful, please consider starring this repository! ⭐**

Made with ❤️ and JavaScript

</div>
