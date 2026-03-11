// Google Calendar API configuration
const CLIENT_ID = 'YOUR_CLIENT_ID_HERE';
const API_KEY = 'YOUR_API_KEY_HERE';
const SCOPES = 'https://www.googleapis.com/auth/calendar.readonly';

let tokenClient;
let gapiInited = false;
let gisInited = false;

// Initialize the Google API
window.addEventListener('load', function() {
    gapiLoad();
});

function gapiLoad() {
    gapi.load('client', initializeGapiClient);
}

async function initializeGapiClient() {
    try {
        await gapi.client.init({
            apiKey: API_KEY,
            discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
        });
        gapiInited = true;
        maybeEnableButtons();
    } catch (err) {
        console.error('Error initializing GAPI:', err);
        showError('Failed to initialize Google API. Please check your API key.');
    }
}

function initializeGisClient() {
    tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback: '', // defined later
    });
    gisInited = true;
    maybeEnableButtons();
}

function maybeEnableButtons() {
    if (gapiInited && gisInited) {
        document.getElementById('authorize_button').style.display = 'inline-block';
    }
}

// Handle authorization
document.getElementById('authorize_button').addEventListener('click', handleAuthClick);
document.getElementById('signout_button').addEventListener('click', handleSignoutClick);

function handleAuthClick() {
    if (gapi.client.getToken() === null) {
        // Prompt the user to select a Google Account and ask for consent to access their calendar.
        tokenClient.callback = async (resp) => {
            if (resp.error !== undefined) {
                throw resp;
            }
            document.getElementById('authorize_button').classList.add('hidden');
            document.getElementById('signout_button').classList.remove('hidden');
            document.getElementById('content').classList.remove('hidden');
            listUpcomingEvents();
            loadCalendarEmbed();
        };

        if (gapi.client.getToken() === null) {
            // Prompt the user to select a Google Account and ask for consent to access their calendar.
            tokenClient.requestAccessToken({ prompt: 'consent' });
        } else {
            // Skip display of account chooser and consent dialog for an existing session.
            tokenClient.requestAccessToken({ prompt: '' });
        }
    }
}

function handleSignoutClick() {
    const token = gapi.client.getToken();
    if (token !== null) {
        google.accounts.oauth2.revoke(token.access_token);
        gapi.client.setToken(null);
        document.getElementById('authorize_button').classList.remove('hidden');
        document.getElementById('signout_button').classList.add('hidden');
        document.getElementById('content').classList.add('hidden');
        document.getElementById('eventsList').innerHTML = '';
    }
}

// Load upcoming events
async function listUpcomingEvents() {
    try {
        const response = await gapi.client.calendar.events.list({
            'calendarId': 'primary',
            'timeMin': new Date().toISOString(),
            'showDeleted': false,
            'singleEvents': true,
            'maxResults': 10,
            'orderBy': 'startTime',
        });

        const events = response.result.items;

        if (!events || events.length === 0) {
            document.getElementById('eventsList').innerHTML = '<p class="no-events">No upcoming events found.</p>';
            return;
        }

        let eventsHtml = '';
        events.forEach((event) => {
            const start = event.start.dateTime || event.start.date;
            const title = event.summary || '(No title)';
            const description = event.description || '';

            eventsHtml += `
                <div class="event-item">
                    <div class="event-title">${escapeHtml(title)}</div>
                    <div class="event-time">${formatEventTime(start)}</div>
                    ${description ? `<div class="event-description">${escapeHtml(description)}</div>` : ''}
                </div>
            `;
        });

        document.getElementById('eventsList').innerHTML = eventsHtml;
    } catch (err) {
        console.error('Error fetching events:', err);
        showError('Failed to load events. Please try again.');
    }
}

// Load embedded Google Calendar
function loadCalendarEmbed() {
    // For embedded calendar, you'll need to use the public calendar URL
    // Replace 'YOUR_CALENDAR_ID' with your actual calendar ID
    const calendarId = 'YOUR_CALENDAR_ID'; // or use 'primary' for the authenticated user
    const embedUrl = `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(calendarId)}&ctz=UTC`;
    document.getElementById('calendarFrame').src = embedUrl;
}

// Helper function to format event time
function formatEventTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

// Helper function to escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
}

// Show error message
function showError(message) {
    const errorHtml = `<div class="error">${escapeHtml(message)}</div>`;
    document.getElementById('eventsList').insertAdjacentHTML('beforebegin', errorHtml);
}

// Initialize GIS when page loads
window.addEventListener('load', function() {
    initializeGisClient();
});
