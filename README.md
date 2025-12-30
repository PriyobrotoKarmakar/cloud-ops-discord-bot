# ☁️ Cloud & DevOps AI Bot

An intelligent Discord bot powered by **Google's Gemini 1.5 Flash**, designed to assist communities with Cloud Computing, DevOps, and Infrastructure-as-Code queries.

![Cloud Ops Bot Preview](preview.png)

## 🚀 Features

- **AI-Powered Chat**: Uses Gemini 1.5 Flash for fast, context-aware responses.
- **DevOps Persona**: Specialized system instructions to act as a Senior Cloud Engineer.
- **Topics Covered**: AWS, Azure, Google Cloud, Docker, Kubernetes, CI/CD, Linux, and more.
- **Smart Splitting**: Automatically handles Discord's 2000-character message limit for long explanations.

## 🛠️ Built With

- [Node.js](https://nodejs.org/)
- [discord.js](https://discord.js.org/)
- [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai)
- [dotenv](https://www.npmjs.com/package/dotenv)

## 📋 Prerequisites

- Node.js (v16.11.0 or higher)
- A Discord Bot Token ([Get one here](https://discord.com/developers/applications))
- A Google Gemini API Key ([Get one here](https://aistudio.google.com/))

## ⚙️ Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/yourusername/cloud-devops-bot.git
    cd cloud-devops-bot
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Configure Environment**
    Create a `.env` file in the root directory:

    ```env
    DISCORD_TOKEN=your_discord_bot_token_here
    GEMINI_API_KEY=your_gemini_api_key_here
    ```

4.  **Run the Bot**
    ```bash
    npm start
    ```

## 🤝 Contributing

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
