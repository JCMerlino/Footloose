# Google Calendar Website

A beautiful website that integrates Google Calendar to display your events.

## Features

- Public embedded Google Calendar view
- Read-only visitor access
- Responsive design
- Modern UI with gradient backgrounds

## Setup Instructions

### 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the **Google Calendar API**
4. Create OAuth 2.0 credentials (OAuth consent screen + credentials)

### 2. Configure the Website

1. Open `index.html`
2. Replace `YOUR_CALENDAR_ID` in the iframe `src` URL with your calendar ID
   - Example: `src="https://calendar.google.com/calendar/embed?src=your_calendar_id%40group.calendar.google.com&ctz=UTC"`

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
- `README.md` - This file

## How It Works

1. Visitors open the page
2. The public calendar is loaded directly
3. Visitors can only view events in the embedded calendar

## Troubleshooting

-- **Calendar not loading** - Verify your calendar is public or properly shared

## Notes

- The calendar must be shared publicly to display in the embedded view
-- The website uses an embedded Google Calendar iframe

## License

MIT
