# ClarifAI

> Transform basic prompts into professional, engineered prompts using AI

A modern web application that automatically enhances user prompts with best practices in prompt engineering, powered by Llama 3.3 70B.

![ClarifAI Interface](https://via.placeholder.com/800x400/0a0a0a/00ff88?text=ClarifAI+Interface)

---

## 🚀 Features

- **AI-Powered Enhancement**: Leverages Llama 3.3 70B to optimize prompts
- **Clean Interface**: Minimal, developer-focused dark UI
- **Real-time Processing**: Instant feedback with loading states
- **Keyboard Shortcuts**: `Ctrl/Cmd + Enter` to enhance
- **Copy to Clipboard**: One-click copy of enhanced prompts
- **Responsive Design**: Works on desktop, tablet, and mobile

---

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3 (Custom dark theme)
- Vanilla JavaScript (No frameworks)

**Backend**
- Python 3.x
- Flask (Lightweight web framework)
- Llama 3.3 70B Versatile (AI model)

**No Dependencies** - Minimal setup required!

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Python 3.7+](https://www.python.org/downloads/)
- pip (Python package manager)

You'll also need:
- API key for Llama 3.3 70B (Groq, Together AI, or similar provider)

---

## ⚡ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/clarifai.git
cd clarifai
```

### 2. Install Python Dependencies

```bash
pip install flask
```

### 3. Configure API Key

Create a `.env` file in the root directory or set your API key in `app.py`:

```python
# In app.py, add your API configuration
API_KEY = "your-api-key-here"
API_ENDPOINT = "your-llama-endpoint"
```

### 4. Run the Backend

```bash
python app.py
```

The Flask server will start at `http://127.0.0.1:5000`

### 5. Open the Frontend

Open `index.html` in your browser, or use a local server:

```bash
# Option 1: Direct file
# Just double-click index.html

# Option 2: Python simple server
python -m http.server 3000
# Then visit http://localhost:3000
```

---

## 📁 Project Structure

```
clarifai/
│
├── index.html          # Main HTML structure
├── style.css           # Dark theme styling
├── script.js           # Frontend logic
├── app.py              # Flask backend
├── README.md           # Documentation
└── .gitignore          # Git ignore file
```

---

## 🎯 Usage

1. **Enter your prompt** in the input field
2. **Click "Enhance"** or press `Ctrl/Cmd + Enter`
3. **Wait for processing** (loading indicator appears)
4. **Review the enhanced prompt** in the output section
5. **Click "Copy"** to copy the enhanced prompt

### Example

**Input:**
```
write a story about space exploration
```

**Output:**
```
# Task
Write a comprehensive science fiction story exploring space exploration themes.

# Requirements
- Length: 1500-2000 words
- Include: technical accuracy, character development, world-building
- Perspective: Third-person limited or omniscient
- Tone: Thought-provoking and immersive
...
```

---

## 🔧 Configuration

### Backend API Endpoint

To change the backend URL, edit `script.js`:

```javascript
const BACKEND_URL = 'http://127.0.0.1:5000/enhance';
```

### CORS Settings

For production deployment, modify CORS settings in `app.py`:

```python
@app.after_request
def add_cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = 'https://yourdomain.com'
    return response
```

---

## 🚧 Future Features

- [ ] Support for multiple AI models (GPT-4, Claude, etc.)
- [ ] Prompt templates library
- [ ] Save/load prompt history
- [ ] Export enhanced prompts as markdown/text files
- [ ] User authentication and saved preferences
- [ ] Batch prompt enhancement
- [ ] Dark/Light theme toggle
- [ ] API rate limiting and quota display

---

## License

This project is licensed under the MIT License - see the LICENSE file for details.


---

## Acknowledgments

- Llama 3.3 70B by Meta AI
- Inspired by modern prompt engineering practices
- UI design influenced by Linear, Vercel, and GitHub

---


