# Beautiful 3D To-Do

這是一個使用 **React Three Fiber** 和 **Vite** 建構的極簡風格 3D 待辦事項應用程式。

它結合了玻璃擬態 (Glassmorphism) 設計、真實的 3D 互動按鈕，以及流暢的動畫效果，旨在提供一種高級且令人愉悅的任務管理體驗。

## ✨ 特色

-   **極簡美學 (Clean Aesthetic)**: 採用啞光黑背景與水晶般清晰的磨砂玻璃材質。
-   **真實 3D 互動 (True 3D Interactions)**: 所有的操作按鈕（完成、刪除）皆為 3D 實體，點擊時具有物理反饋動畫。
-   **混合式 UI (Hybrid UI)**: 結合了 3D 場景與無障礙的 HTML/CSS 介面（如懸浮輸入框）。
-   **現代技術堆疊**:
    -   React 19
    -   TypeScript
    -   React Three Fiber (R3F) + Drei
    -   Tailwind CSS v4
    -   Zustand (狀態管理)

## 🚀 快速開始

### 前置需求

確保您的電腦已安裝 [Node.js](https://nodejs.org/) (建議 v18 以上)。

### 安裝

1.  克隆此專案：
    ```bash
    git clone https://github.com/kevintsai1202/beautiful_todo.git
    cd beautiful_todo
    ```

2.  安裝依賴套件：
    ```bash
    npm install
    ```

### 開發模式

啟動本地開發伺服器：

```bash
npm run dev
```

開啟瀏覽器並訪問 `http://localhost:5173`。

### 建置生產版本

```bash
npm run build
```

## 🛠️ 專案結構

-   `src/components/canvas`: 所有 3D 相關組件 (R3F)
    -   `Experience.tsx`: 主場景設定 (光照、控制)
    -   `TodoContainer.tsx`: 玻璃容器與列表邏輯
    -   `TodoItem.tsx`: 單個待辦事項的 3D 呈現
-   `src/components/ui`: 2D HTML 介面組件
    -   `TodoInput.tsx`: 懸浮輸入框
-   `src/store`: Zustand 狀態管理

## 授權

MIT License
