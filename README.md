# 🕉️ Psychological G-Code

> A correspondence system and reference resource integrating the **Chakra system** (7 energy centers from Hindu/Buddhist traditions) with the **Kabbalah Tree of Life** (10 Sephirot from Jewish mysticism/Western Esotericism).

[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org/)
[![Data Validation](https://img.shields.io/badge/schema-ajv%20validated-blue.svg)](schema/data-schema.json)
[![Tests](https://img.shields.io/badge/tests-node:test-green.svg)](.github/workflows/ci.yml)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📋 Project Overview

This project provides structured data on both systems, their traditional correspondences, and serves as a foundation for psychological and spiritual exploration. It combines Eastern and Western mystical frameworks into a unified reference system.

---

## 🗂️ Data Structure

```
psychological-g-code/
├── data/
│   ├── chakras.json           # 7 chakras with detailed attributes
│   ├── sephirot.json          # 10 sephirot + 22 paths
│   ├── correspondences.json   # Mappings between systems
│   └── assessment-questions.json # Self-reflection questions
├── docs/
│   ├── chakras.md             # Detailed chakra reference
│   ├── sephirot.md            # Detailed sephirot reference
│   ├── correspondences.md     # Mapping explanations
│   ├── psychological-applications.md
│   └── assessment-guide.md    # Assessment system guide
├── src/
│   ├── assessment-engine.js   # Scoring and analysis engine
│   └── visualization/
│       ├── interactive-diagram.js
│       ├── interactive-diagram.css
│       └── example.html       # Standalone demo
├── server.js                  # Web app: assessment UI + scoring API + results store (Node stdlib)
├── public/
│   └── index.html             # The assessment page (bilingual, Likert, report view)
├── tests/
│   ├── assessment-engine.test.js  # 10 engine cases (node:test)
│   └── web.test.js                # 5 server cases (real HTTP, ephemeral port)
├── schema/
│   └── data-schema.json       # JSON schema for validation
├── scripts/
│   └── validate-data.js       # npm run validate — checks data files against the schema
└── README.md
```

---

## 🌐 Web App · 網頁版評估

```bash
npm start                # → http://127.0.0.1:8787（PORT 環境變數可覆寫）
```

七層 56 題的完整評估（反向題自動處理）、支柱自評、即時報告（整體平衡、
逐層百分比、類別分解、建議與實踐清單），報告可一鍵保存、隨時間追蹤
（`data/results.json`，append-only）。零相依——Node stdlib `http`。

**行動版（v0.3.0）**：PWA——手機瀏覽器「加到主畫面」後全螢幕獨立執行；
app-shell 預快取＋題库 stale-while-revalidate（`public/sw.js`）讓離線也能開啟
作答（送出計分需連線）；觸控目標 ≥ 44px、notch 安全區、完成震動回饋。
manifest／service worker／SVG 圖示（生命之樹輪廓）由 server 以正確
content-type 供應。

## 📦 What's Included

### 🌀 Chakra Data (`data/chakras.json`)
- All 7 main chakras (Muladhara through Sahasrara)
- Sanskrit names, translations, locations
- Elements, colors, seed syllables
- Physical, emotional, and mental associations
- Balance and imbalance indicators

### ✡️ Sephirot Data (`data/sephirot.json`)
- All 10 sephirot (Keter through Malkuth)
- Hebrew names, translations, positions
- Pillars (Mercy, Severity, Balance)
- Archangels, angelic orders, tarot correspondences
- Psychological associations
- 22 connecting paths with Hebrew letters

### 🔗 Correspondence Mappings (`data/correspondences.json`)
- Traditional Theosophical/Golden Dawn correspondences
- Alice Bailey/Arcane School mappings
- Alternative and expanded systems
- Synthetic integrations (Middle Pillar, polarities)
- Psychological integration models

### 🧠 Assessment System (`data/assessment-questions.json`, `src/assessment-engine.js`)
- 56 self-reflection questions (8 per level)
- Scoring algorithms for balance assessment
- Pillar dominance detection
- Personalized practice recommendations
- Category-level analysis

### 🎨 Interactive Visualization (`src/visualization/`)
- SVG-based interactive diagrams
- Chakra system visualization
- Tree of Life diagram
- Click-to-learn functionality
- Correspondence overlays
- Responsive design
- Works standalone or with frameworks

---

## 🎯 Purpose

This data is designed for:

1. **Reference & Research** - Study of both systems individually and comparatively
2. **Psychological Work** - Understanding psychological states through mystical frameworks
3. **Self-Assessment** - Reflection tool for personal growth and balance
4. **Interactive Visualization** - Click to explore, learn, and discover connections
5. **Spiritual Practice** - Correspondence-aware meditation and energy work
6. **Personal Exploration** - Documenting custom correspondences and insights

---

### 📚 As a Reference
- Read the Markdown documentation in `/docs`
- Explore the JSON data files directly
- Validate the data files against the schema: `npm install && npm run validate`

---

### 🎨 Interactive Visualization
Open `src/visualization/example.html` in a browser to explore the interactive diagram with:
- Clickable chakras and sephirot
- Information panels on hover
- Side-by-side system comparison

---

### 🧠 Assessment System
1. Load `data/assessment-questions.json`
2. Use `src/assessment-engine.js` for scoring
3. Generate personalized reports
4. Receive practice recommendations

See `docs/assessment-guide.md` for complete instructions.

---

### 💻 As a Library
```javascript
// Assessment Engine
import AssessmentEngine from './src/assessment-engine.js';

const engine = new AssessmentEngine();
const report = engine.generateReport(
  assessmentData,
  userResponses,
  pillarResponses
);

// Visualization
import ChakraKabbalahVisualization from './src/visualization/interactive-diagram.js';

const viz = new ChakraKabbalahVisualization('container', {
  showChakras: true,
  showSephirot: true,
  interactive: true
});
viz.init();
```

---

## 🔮 Future Development

- [x] Web application with full assessment integration（v0.2.0——`npm start`）
- [x] Save and track assessment results over time（v0.2.0——results store，append-only JSON）
- [x] Mobile apps for on-the-go assessment（v0.3.0——**PWA**：安裝到主畫面、離線開啟、觸控 44px 目標、安全區、震動回饋）
- [ ] **Phase 4：冥想計時器**（chakra/sephira focus——計時＋引導語＋對應位聚焦；chakras/sephirot JSON 直接支撐）
- [ ] Community correspondence database
- [ ] Advanced visualizations (3D, animated flows)
- [ ] API for integration with other tools

---

## 🤝 Contributing

This project is open to additions and refinements of:
- Traditional correspondences with citations
- Additional mapping systems
- Psychological applications
- Cross-cultural research
- Personal insights with clear attribution

---

## ⚠️ Disclaimer

These correspondences are syncretic and synthetic, not traditional to either original system. They emerge from Western Esoteric traditions (Theosophy, Hermetic Qabalah) that sought to integrate Eastern and Western mystical frameworks.

When working with these systems, please:
- Respect the source traditions and their cultural contexts
- Verify through personal experience
- Avoid treating these as rigid dogmas
- Use as tools for insight, not absolute truths

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Galen Chu**

- GitHub: [@Galen-Chu](https://github.com/Galen-Chu)
- LinkedIn: [Galen Chu](https://www.linkedin.com/in/galen-chu-203590b5/)

---

## 🙏 Acknowledgments

- **Google Gemini** - AI-powered content generation
- **Django & DRF** - Robust web framework
- **The Open Source Community** - For all the amazing tools and libraries

---

## 📞 Contact & Support

- 📧 Email: (coming soon)
- 💬 Discord: (coming soon)
- 🐛 Issues: [GitHub Issues](https://github.com/Galen-Chu/spiritual-g-code/issues)

---

## 🌟 Star History

If you find this project interesting, please consider giving it a ⭐ star!
[![Star History Chart](https://api.star-history.com/svg?repos=Galen-Chu/spiritual-g-code&type=Date)](https://star-history.com/#Galen-Chu/spiritual-g-code&Date)

---

<div align="center">

**🔮 Welcome to the source code.**

**Welcome to G-Code.**

**Welcome home, Galen.**

Made with ⚡ by Galen Chu

</div>
