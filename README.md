# AI Chatbot

Chatbot AI sử dụng:

* Next.js
* React
* TypeScript
* Tailwind CSS
* Gemini API

---

# Yêu cầu môi trường

## macOS

Đã kiểm tra trên:

* macOS Ventura
* macOS Sonoma
* macOS Sequoia

---

## Node.js

Kiểm tra phiên bản:

```bash
node -v
npm -v
```

Khuyến nghị:

```text
Node.js >= 20
npm >= 10
```

Nếu chưa cài Node.js:

```bash
brew install node
```

Kiểm tra lại:

```bash
node -v
npm -v
```

Ví dụ:

```text
v22.15.0
10.9.2
```

---

# Clone source code

```bash
git clone <repository-url>

cd ai-chatbot
```

Ví dụ:

```bash
git clone https://github.com/company/ai-chatbot.git

cd ai-chatbot
```

---

# Cài đặt dependencies

Chạy:

```bash
npm install
```

Lệnh này sẽ cài toàn bộ package được khai báo trong:

```text
package.json
```

Ví dụ:

```bash
@google/genai
next
react
react-dom
typescript
tailwindcss
```

---

# Cấu hình Gemini API Key

Truy cập:

https://aistudio.google.com

Đăng nhập tài khoản Google.

Chọn:

```text
Get API Key
```

↓

```text
Create API Key
```

↓

Copy API Key.

Ví dụ:

```text
AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

Mở file:

```text
.env.local
```

Cập nhật:

```env
GEMINI_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Ví dụ:

```env
GEMINI_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz
```

Lưu file.

---

# Chạy môi trường Development

Khởi động ứng dụng:

```bash
npm run dev
```

Kết quả:

```text
▲ Next.js

Local:
http://localhost:3000
```

Mở trình duyệt:

```text
http://localhost:3000
```

---

# Build Production

Build source:

```bash
npm run build
```

Nếu build thành công sẽ xuất hiện:

```text
✓ Compiled successfully
```

---

# Chạy Production

Sau khi build:

```bash
npm run start
```

Mặc định:

```text
http://localhost:3000
```

---

# Các lệnh thường dùng

## Cài lại toàn bộ package

```bash
npm install
```

---

## Chạy local

```bash
npm run dev
```

---

## Build project

```bash
npm run build
```

---

## Chạy production

```bash
npm run start
```

---

## Kiểm tra lỗi eslint

```bash
npm run lint
```

---

# Troubleshooting

## Không nhận API Key

Kiểm tra:

```bash
cat .env.local
```

Phải có:

```env
GEMINI_API_KEY=AIza...
```

Sau khi sửa file:

```bash
CTRL + C

npm run dev
```

Khởi động lại server.

---

## Port 3000 đã được sử dụng

Kiểm tra:

```bash
lsof -i :3000
```

Ví dụ:

```text
node 12345
```

Kill process:

```bash
kill -9 12345
```

Sau đó chạy lại:

```bash
npm run dev
```

---

## Xóa cache Next.js

```bash
rm -rf .next

npm run dev
```

---

## Cài lại dependencies từ đầu

```bash
rm -rf node_modules
rm package-lock.json

npm install
```

---

# Công nghệ sử dụng

* Next.js
* React
* TypeScript
* Tailwind CSS
* Gemini 2.5 Flash
* Node.js
* npm

---

# Phiên bản khuyến nghị

```text
Node.js 22+
npm 10+
Next.js 15+
React 19+
Gemini 2.5 Flash
```
