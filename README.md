・キャッシュを削除する方法
localStorage.clear();
npm cache clean --force
location.reload();

・起動仕組み
開発中 → npm run dev （Vite dev server が最適）
本番用 → npm run build → npm start （Express で dist/ を配信）

・Dev起動とURL
npm run build
npm run dev
http://localhost:5173/

・サーバーとプロンプト起動するコマンドとURL
npm run build
npm run build:server
npm start
http://localhost:3000/


typescripts用
npm install express
npm install -D typescript ts-node @types/express @types/node
npm install -D nodemon ts-node


・Gitのコマンド
git status
git add src/components/CalendarHeader.tsx
git commit -m "内容"
git push origin master