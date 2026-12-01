# Career Guide AI – Frontend 💻

An interactive and responsive AI-powered career guidance interface developed using React.js and Vite. The application enables users to explore career opportunities and receive personalized guidance through backend API integration.

## ✨ Features

- Interactive career guidance interface.
- User-friendly career input form.
- AI-generated career recommendations.
- Dynamic API integration with the backend.
- Light and dark theme support.
- Loading states and response handling.
- Downloadable career guidance reports using jsPDF.
- Responsive user interface.

## 🛠️ Tech Stack

- **Frontend:** React.js
- **Build Tool:** Vite
- **Language:** JavaScript
- **Styling:** CSS3
- **API Integration:** Axios
- **PDF Generation:** jsPDF

## 📁 Project Structure

```text
career-guide-ai-frontend/
│
├── public/
├── src/
│   ├── components/
│   │   ├── CareerForm.jsx
│   │   ├── ResultSkeleton.jsx
│   │   └── SkeletonCard.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── api.js
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/Rahi022/career-guide-ai-frontend.git
cd career-guide-ai-frontend
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure backend API URL**

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:8000
```

For production, replace the URL with your deployed backend URL.

**4. Start the development server**

```bash
npm run dev
```

Open: `http://localhost:5173`

**5. Create production build**

```bash
npm run build
```

## 🌐 Deployment

- **Platform:** Vercel
- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

## 🔗 Related Repository

[Career Guide AI – Backend](https://github.com/Rahi022/career-guide-ai-backend)

## 👨‍💻 Developer

**Rahi Patel**

GitHub: [@Rahi022](https://github.com/Rahi022)
