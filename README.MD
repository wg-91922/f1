<div align="center">

  <img src="./.github/assets/blue-saiyan-bg.png" alt="Logo" height="200">

  <h1 align="center"><strong>NODE BOILERPLATE - BLUE EDITION</strong></h1>

  <p align="center">
    Don't start a new Node project from zero!<br />
    Use this simple <b>Node.js</b> boilerplate with pre-configured <b>TypeScript</b> in a modern way.
  </p>

</div>

<br />

<!-- Badges -->
<div align="center">

  [![TypeScript version][ts-badge]][typescript]
  [![Node.js version][nodejs-badge]][nodejs]

</div>

---

# 🚀 Technologies

This project was developed using the following technologies:

### 📦 Dependencies

- [typescript][typescript-npm] - Superset for JavaScript
- [tsx][tsx-npm] - Run TypeScript directly in Node.js
- [tsup][tsup-npm] - Bundle TypeScript projects using esbuild
- [@types/node][@types/node-npm] - Type definitions for Node.js

---

### 📄 Files

- `.gitignore` - Ignored files (node_modules, dist, etc)
- `.env` - Environment variables
- `tsconfig.json` - TypeScript configuration

---

### ⚡ Scripts

- `npm run dist` → Compiles TypeScript to JavaScript in `dist/`
- `npm run start:dev` → Runs development server with `.env`
- `npm run start:watch` → Runs server with auto-reload
- `npm run start:dist` → Runs compiled code from `dist/`

---

# 👨‍💻 How to Use

Click on **Use this template** OR clone manually:

```bash
# Clone repository
git clone https://github.com/felipeAguiarCode/node-blue-boilerplate

# Enter folder
cd node-blue-boilerplate

# Install dependencies
npm install