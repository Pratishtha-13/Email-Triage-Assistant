# Email Triage Assistant

AI-powered email management assistant that reads your entire mailbox, categorizes emails, determines priorities, and suggests smart replies.

## � Core Concept

1. **Connect Email** - User authenticates with Gmail or Outlook
2. **AI Analysis** - System reads and analyzes ALL emails
3. **Priority Detection** - AI determines which emails need replies and their urgency level
4. **Smart Replies** - Generate context-aware responses based on priority

## �🎨 Design

**Professional Trust Color Scheme:**
- Primary (Ocean Blue): #0F6CBD - Conveys professionalism and trust
- Secondary (Slate Gray): #475569 - Clean, professional interface
- Accent (Amber): #F59E0B - Highlights important actions
- Success (Emerald): #10B981 - Positive feedback
- Urgent (Rose): #F43F5E - Critical priority alerts

## ✨ Features

### Email Analysis & Categorization
- **Automatic Email Analysis** - AI scans every email to detect if it needs a response
- **Smart Categorization** - Groups emails into Meeting, Financial, Report, Support, and General categories
- **Smart Summaries** - AI-powered email summaries for quick understanding

### Priority System
Emails are classified by urgency:
- 🚨 **Urgent** - Reply immediately
- ⚠️ **High Priority** - Reply within hours
- ⏰ **Medium Priority** - Reply within a day
- ✓ **Low Priority** - Reply when convenient

### Reply & Compose
- **AI-Generated Replies** - Context-aware draft responses for each priority level
- **Quick Reply Options** - One-click replies for common scenarios (acknowledge, yes/no, questions)
- **Response Time Estimates** - Estimated time needed to reply to each email
- **Compose Email** - Create new emails with AI-powered suggestions

### Dashboard & Tools
- **Analytics Dashboard** - Monitor email processing insights, track reply patterns and response times
- **Settings Panel** - Customize notifications, processing, and privacy preferences
- **Keyboard Shortcuts** - Navigate faster with intuitive shortcuts
- **Advanced Search** - Filter and search through emails efficiently

## 🚀 Tech Stack

- React 18 with Hooks
- Tailwind CSS for modern, responsive design
- React Router v6
- Context API for state management
- Heroicons for icons
- Recharts for analytics
- Axios for API calls

## ⌨️ Keyboard Shortcuts

- **C** - Compose new email
- **R** - Refresh emails
- **A** - Navigate to Analytics
- **S** - Navigate to Settings
- **H or Esc** - Go to Home/Inbox
- **Ctrl/⌘ + K** - Focus search bar
- **?** - Show keyboard shortcuts help  

## Quick Start

### Installation

```bash
cd frontend
npm install
```

### Run the App

```bash
npm start
```

The app will open at `http://localhost:3000`

## How to Use

1. **Start Email Triage** - Click the button on the landing page
2. **Connect Mailbox** - Enter your email address to simulate reading your mailbox
3. **View Emails** - See all emails automatically categorized and prioritized
4. **Compose Email** - Click Compose button to create new emails with AI assistance
5. **Open Email** - Click any email to see details and AI-generated reply suggestions
6. **View Analytics** - Navigate to Analytics to see email processing insights
7. **Customize Settings** - Go to Settings to configure your preferences

## Tech Stack

- React 18
- Tailwind CSS (Custom Professional Theme)
- React Router v6
- Heroicons
- Axios
- Recharts (for analytics visualizations)

## Project Structure

```
frontend/
  ├── public/
  ├── src/
  │   ├── components/     # React components
  │   │   ├── Analytics.js
  │   │   ├── ComposeEmail.js
  │   │   ├── EmailDetail.js
  │   │   ├── EmailList.js
  │   │   ├── KeyboardShortcutsHelp.js
  │   │   ├── PrivateRoute.js
  │   │   ├── Settings.js
  │   │   └── Sidebar.js
  │   ├── context/        # React Context
  │   │   ├── AuthContext.js
  │   │   └── EmailContext.js
  │   ├── hooks/          # Custom React Hooks
  │   │   └── useKeyboardShortcuts.js
  │   ├── pages/          # Page components
  │   │   ├── Dashboard.js
  │   │   └── Login.js
  │   └── App.js          # Main app component
  └── package.json
```

## Features Demo

The app currently works with sample data demonstrating:
- 25 realistic emails across all categories
- Real-looking email addresses
- Complete email content
- AI-powered priority detection
- Smart categorization
- Reply time estimation
- Email composition with AI suggestions
- Analytics dashboard with charts
- Customizable settings
- Keyboard shortcuts for productivity

## Navigation

- **Home/Inbox** - View all emails with filters and search
- **Analytics** - Email volume, priority distribution, and activity tracking
- **Settings** - Configure notifications, processing, and privacy options

## Future Enhancements

- Real Gmail/Outlook integration
- Backend API for email providers
- Database for email storage
- Advanced AI reply generation with GPT
- Calendar integration for meetings
- Email threading and conversations
- Dark mode toggle
- Mobile responsive design improvements
- Email templates library
- Bulk actions (select multiple emails)
- Email snooze and scheduling
- Advanced filtering and rules

## License

ISC
# Email-Triage-Assistant
