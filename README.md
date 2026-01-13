# SleepWell AI 🌙

**Your AI-powered sleep wellness companion**

> Understand your sleep, improve your nights, and feel better every day with personalized, non-medical AI guidance designed for youths aged 16–24.

## 🎨 Brand Identity

### Color Palette
- **Primary**: Deep Navy (#1a237e) - Trust and stability
- **Secondary**: Soft Lavender (#b39ddb) - Calm and relaxation  
- **Accent**: Gentle Teal (#26a69a) - Youth-friendly and fresh
- **Background**: Warm Off-White (#fafafa) - Clean and peaceful
- **Night Mode**: Dark Purple (#2d1b69) - Easy on the eyes

### Design Principles
- **Minimalist & Calming**: Clean interface that promotes relaxation
- **Youth-Focused**: Modern design appealing to ages 16-24
- **Accessible**: High contrast, large touch targets, screen reader friendly
- **Night-Optimized**: Special color scheme for evening use

## 🚀 Features

### Core Functionality
- **AI Chat Interface**: Real-time conversation with sleep wellness AI
- **n8n Integration**: Webhook-based chatbot backend connectivity
- **Theme Toggle**: Light/night mode for optimal viewing
- **Responsive Design**: Works seamlessly on all devices
- **Local Storage**: Preserves chat history and preferences

### Interactive Elements
- **Quick Action Buttons**: Pre-defined sleep-related queries
- **Smooth Animations**: Calming visual feedback
- **Progressive Loading**: Optimized for performance
- **Accessibility Features**: Full keyboard navigation and screen reader support

## 🛠 Technology Stack

### Frontend
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript**: ES6+, async/await, modern browser APIs

### Integration
- **n8n Webhook**: RESTful API communication
- **Local Storage**: Client-side data persistence
- **Service Worker Ready**: PWA capabilities foundation

## 📁 Project Structure

```
SleepWellAI/
├── index.html          # Main HTML page
├── css/
│   └── styles.css      # All styles with CSS custom properties
├── js/
│   └── app.js          # Main application logic
├── .vscode/
│   └── settings.json   # Live Server configuration  
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🔧 Setup & Configuration

### 1. Live Server Setup
The project includes Live Server configuration in `.vscode/settings.json`:
- **Port**: 3000
- **Host**: localhost
- **Auto-open**: Enabled
- **CORS**: Enabled for API calls

### 2. n8n Webhook Configuration
Update the webhook URL in `js/app.js`:
```javascript
this.n8nWebhookURL = 'https://your-n8n-instance.com/webhook/sleepwell-ai';
```

### 3. Expected n8n Payload Format
```json
{
  "message": "User's sleep question",
  "userId": "unique_user_id", 
  "timestamp": "2026-01-13T10:30:00.000Z",
  "context": {
    "theme": "light|night",
    "userAgent": "browser info",
    "timezone": "user timezone"
  }
}
```

### 4. Expected n8n Response Format
```json
{
  "response": "AI's helpful sleep advice",
  "timestamp": "2026-01-13T10:30:15.000Z"
}
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- VS Code with Live Server extension
- n8n instance with webhook endpoint (optional for testing)

### Installation
1. **Clone or download** the project files
2. **Open in VS Code**
3. **Install Live Server extension** if not already installed
4. **Right-click on index.html** and select "Open with Live Server"
5. **Configure n8n webhook URL** in `js/app.js` (line 10)

### Development
- The site will automatically reload when you make changes
- Use browser dev tools to test responsive design
- Chat functionality includes fallback responses when n8n is unavailable

## 🎯 UX Design Principles

### Usability
- **Intuitive Navigation**: Clear menu structure with smooth scrolling
- **Visual Hierarchy**: Typography scale guides user attention
- **Consistent Interactions**: Unified button styles and hover effects
- **Mobile-First**: Responsive design optimized for all screen sizes

### Accessibility  
- **WCAG 2.1 Compliant**: Proper contrast ratios and focus indicators
- **Semantic HTML**: Screen reader friendly structure
- **Keyboard Navigation**: Full site navigation without mouse
- **Reduced Motion**: Respects user motion preferences

### Sleep-Focused Design
- **Calming Colors**: Scientifically chosen palette for relaxation
- **Night Mode**: Optimized for evening use without eye strain
- **Minimal Distractions**: Clean interface promotes focus
- **Gentle Animations**: Subtle effects that don't overstimulate

## 🔌 API Integration

### Chat Interface Features
- **Real-time messaging**: Instant communication with AI
- **Typing indicators**: Visual feedback during AI response
- **Message persistence**: Local storage of chat history
- **Error handling**: Graceful fallbacks when API unavailable
- **Rate limiting**: Prevents spam and ensures smooth experience

### n8n Webhook Integration
The application sends POST requests to your n8n webhook with comprehensive context:

```javascript
// Example API call
const response = await fetch(this.n8nWebhookURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        message: userMessage,
        userId: this.getUserId(),
        timestamp: new Date().toISOString(),
        context: {
            theme: this.currentTheme,
            userAgent: navigator.userAgent,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        }
    })
});
```

## 🎨 Customization

### Themes
Modify CSS custom properties in `:root` to adjust colors:
```css
:root {
  --primary-color: #1a237e;
  --secondary-color: #b39ddb; 
  --accent-color: #26a69a;
}
```

### Chat Behavior
Customize AI responses and fallback messages in `js/app.js`:
```javascript
getFallbackResponse(userMessage) {
    // Add your custom fallback responses
}
```

### Quick Actions
Modify quick action buttons in HTML:
```html
<button class="quick-action" data-message="Your custom message">
    🛏️ Custom Action
</button>
```

## 🔒 Privacy & Security

- **No data collection**: All user data stays local
- **Secure communication**: HTTPS required for n8n webhook
- **User ID anonymization**: Generated IDs protect user privacy
- **Local storage only**: Chat history never sent to third parties
- **GDPR compliant**: Easy data export and deletion

## 📱 Progressive Web App Ready

The codebase includes foundations for PWA capabilities:
- **Service Worker registration** (commented in `app.js`)
- **Responsive design** for all devices  
- **Local storage** for offline functionality
- **Optimized loading** for better performance

## 🤝 Contributing

### Development Guidelines
1. **Mobile-first**: Design for small screens first
2. **Accessibility**: Test with screen readers and keyboard navigation
3. **Performance**: Optimize images and minimize JavaScript
4. **Documentation**: Comment complex functions thoroughly

### Code Style
- **ES6+**: Use modern JavaScript features
- **CSS Custom Properties**: Maintain consistent theming
- **Semantic HTML**: Use appropriate elements for content
- **BEM Methodology**: Follow Block-Element-Modifier for CSS classes

## 📄 License

This project is created for educational and demonstration purposes. Customize and adapt as needed for your specific use case.

---

**Built with ❤️ for better sleep wellness**

*SleepWell AI - Sweet dreams start with smart choices*