localStorage.clear();
npm cache clean --force


localStorage.clear();
// alert("localStorage cleared!");
location.reload();


npm run dev
http://localhost:5173/

11月24日に特別日設定すると11月25日

←2025年mm月→の右に




開発中 → npm run dev （Vite dev server が最適）

本番用 → npm run build → npm start （Express で dist/ を配信）


npm run build
npm run build:server
npm start
http://localhost:3000/



typescripts用
npm install express
npm install -D typescript ts-node @types/express @types/node
npm install -D nodemon ts-node



フロント（Vite）＋ サーバー（Express + TS）を同時起動
npm start

サーバーだけ（開発）
npm run dev:server

フロントだけ（開発）
npm run dev

本番ビルド
npm run build
npm run build:server


npm run build
npm run build:server
npm start