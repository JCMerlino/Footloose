# Google Calendar Website

A beautiful website that integrates Google Calendar to display your events.

## Features

- Sign in with Google
- Display upcoming events from your Google Calendar
- Embedded calendar view
- Responsive design
- Modern UI with gradient backgrounds

## Setup Instructions

### 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the **Google Calendar API**
4. Create OAuth 2.0 credentials (OAuth consent screen + credentials)

### 2. Get Your Credentials

1. In Google Cloud Console, go to **Credentials**
2. Create an **OAuth 2.0 Client ID** (Web application)
3. Add `http://localhost` and your domain to authorized redirect URIs
4. Copy your **Client ID** and **API Key**

### 3. Configure the Website

1. Open `app.js`
2. Replace the following placeholder values:
   - `YOUR_CLIENT_ID_HERE` - Replace with your OAuth 2.0 Client ID
   - `YOUR_API_KEY_HERE` - Replace with your API Key
   - `YOUR_CALENDAR_ID` - Replace with your calendar ID (found in Calendar settings)

### 4. Run the Website

You can run this website using a simple HTTP server. For example:

**Using Python 3:**
```bash
python -m http.server 8000
```

**Using Node.js (with http-server):**
```bash
npx http-server
```

Then open `http://localhost:8000` in your browser.

## File Structure

- `index.html` - Main HTML file
- `style.css` - Styling
- `app.js` - JavaScript logic for Google Calendar integration
- `README.md` - This file

## How It Works

1. User clicks "Sign in with Google"
2. Google OAuth popup appears
3. User grants calendar access
4. Website displays:
   - Embedded Google Calendar
   - List of upcoming events

## Troubleshooting

- **"Failed to initialize Google API"** - Check your API key is correct
- **No events showing** - Ensure your calendar ID is correct and you have granted permission
- **Calendar not loading** - Verify your calendar is public or properly shared

## Notes

- The calendar must be shared publicly or with the authenticated user to display in the embedded view
- Events are fetched from the primary calendar by default
- The website uses the Google Calendar API v3

## License

MIT
