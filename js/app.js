/**
 * SleepWell AI - JavaScript Application
 * Main application logic for chat functionality, UI interactions, and n8n integration
 */

class SleepWellAI {
    constructor() {
        this.n8nWebhookURL = 'https://your-n8n-instance.com/webhook/sleepwell-ai'; // Update with actual n8n webhook URL
        this.chatMessages = [];
        this.isTyping = false;
        this.currentTheme = localStorage.getItem('theme') || 'light';
        
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.setupEventListeners();
        this.setupTheme();
        this.setupSmoothScrolling();
        this.setupAnimations();
        this.loadChatHistory();
        
        console.log('🌙 SleepWell AI initialized successfully');
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        themeToggle?.addEventListener('click', () => this.toggleTheme());

        // Mobile menu toggle
        const hamburger = document.getElementById('hamburger');
        hamburger?.addEventListener('click', () => this.toggleMobileMenu());

        // Chat functionality
        const chatInput = document.getElementById('chatInput');
        const sendBtn = document.getElementById('sendBtn');
        
        chatInput?.addEventListener('input', (e) => this.handleInputChange(e));
        chatInput?.addEventListener('keydown', (e) => this.handleKeyDown(e));
        sendBtn?.addEventListener('click', () => this.sendMessage());

        // Quick action buttons
        const quickActions = document.querySelectorAll('.quick-action');
        quickActions.forEach(button => {
            button.addEventListener('click', () => {
                const message = button.getAttribute('data-message');
                this.sendQuickMessage(message);
            });
        });

        // Start chat button
        const startChatBtn = document.getElementById('startChatBtn');
        startChatBtn?.addEventListener('click', () => this.scrollToChat());

        // Smooth scroll for navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // Window scroll events
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Window resize events
        window.addEventListener('resize', () => this.handleResize());
    }

    /**
     * Setup theme functionality
     */
    setupTheme() {
        const body = document.body;
        const themeIcon = document.querySelector('.theme-icon');
        
        if (this.currentTheme === 'night') {
            body.setAttribute('data-theme', 'night');
            themeIcon.textContent = '☀️';
        } else {
            body.setAttribute('data-theme', 'light');
            themeIcon.textContent = '🌙';
        }
    }

    /**
     * Toggle between light and night themes
     */
    toggleTheme() {
        const body = document.body;
        const themeIcon = document.querySelector('.theme-icon');
        
        if (this.currentTheme === 'light') {
            this.currentTheme = 'night';
            body.setAttribute('data-theme', 'night');
            themeIcon.textContent = '☀️';
        } else {
            this.currentTheme = 'light';
            body.setAttribute('data-theme', 'light');
            themeIcon.textContent = '🌙';
        }
        
        localStorage.setItem('theme', this.currentTheme);
    }

    /**
     * Toggle mobile menu
     */
    toggleMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        hamburger?.classList.toggle('active');
        navMenu?.classList.toggle('active');
    }

    /**
     * Handle input changes in chat
     */
    handleInputChange(e) {
        const input = e.target;
        const sendBtn = document.getElementById('sendBtn');
        
        if (input.value.trim().length > 0) {
            sendBtn?.removeAttribute('disabled');
        } else {
            sendBtn?.setAttribute('disabled', 'true');
        }
    }

    /**
     * Handle keyboard events in chat input
     */
    handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            this.sendMessage();
        }
    }

    /**
     * Send a regular message
     */
    async sendMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput?.value.trim();
        
        if (!message || this.isTyping) return;
        
        // Add user message to chat
        this.addMessageToChat(message, 'user');
        chatInput.value = '';
        this.handleInputChange({ target: chatInput });
        
        // Send to n8n and get response
        await this.sendToAI(message);
    }

    /**
     * Send a quick action message
     */
    async sendQuickMessage(message) {
        if (!message || this.isTyping) return;
        
        // Add user message to chat
        this.addMessageToChat(message, 'user');
        
        // Send to n8n and get response
        await this.sendToAI(message);
    }

    /**
     * Add message to chat interface
     */
    addMessageToChat(message, sender, timestamp = null) {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;
        
        const messageElement = document.createElement('div');
        messageElement.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? '👤' : '🤖';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const messageText = document.createElement('p');
        messageText.textContent = message;
        
        const timeElement = document.createElement('span');
        timeElement.className = 'message-time';
        timeElement.textContent = timestamp || this.getCurrentTime();
        
        content.appendChild(messageText);
        content.appendChild(timeElement);
        messageElement.appendChild(avatar);
        messageElement.appendChild(content);
        
        chatMessages.appendChild(messageElement);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Add to chat history
        this.chatMessages.push({
            message,
            sender,
            timestamp: timestamp || new Date().toISOString()
        });
        
        // Save to localStorage
        this.saveChatHistory();
        
        // Animate message appearance
        this.animateMessageEntry(messageElement);
    }

    /**
     * Send message to n8n webhook and handle response
     */
    async sendToAI(message) {
        this.isTyping = true;
        this.showTypingIndicator();
        
        try {
            const response = await fetch(this.n8nWebhookURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    userId: this.getUserId(),
                    timestamp: new Date().toISOString(),
                    context: {
                        theme: this.currentTheme,
                        userAgent: navigator.userAgent,
                        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
                    }
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // Remove typing indicator
            this.hideTypingIndicator();
            
            // Add AI response to chat
            const aiMessage = data.response || data.message || "I'm here to help with your sleep wellness. How can I assist you today?";
            this.addMessageToChat(aiMessage, 'bot');
            
        } catch (error) {
            console.error('Error communicating with AI:', error);
            this.hideTypingIndicator();
            
            // Add fallback message
            const fallbackMessage = this.getFallbackResponse(message);
            this.addMessageToChat(fallbackMessage, 'bot');
        } finally {
            this.isTyping = false;
        }
    }

    /**
     * Show typing indicator
     */
    showTypingIndicator() {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;
        
        const typingElement = document.createElement('div');
        typingElement.className = 'message bot-message typing-indicator';
        typingElement.id = 'typing-indicator';
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = '🤖';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const dots = document.createElement('div');
        dots.className = 'typing-dots';
        dots.innerHTML = '<span></span><span></span><span></span>';
        
        content.appendChild(dots);
        typingElement.appendChild(avatar);
        typingElement.appendChild(content);
        
        chatMessages.appendChild(typingElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    /**
     * Hide typing indicator
     */
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        typingIndicator?.remove();
    }

    /**
     * Get fallback response for when AI is unavailable
     */
    getFallbackResponse(userMessage) {
        const fallbackResponses = [
            "I'm having trouble connecting right now, but I'm here to help with your sleep wellness. Try asking me about bedtime routines, sleep hygiene, or relaxation techniques.",
            "Thanks for your message! While I reconnect, remember that good sleep starts with a consistent schedule and a calming environment.",
            "I apologize for the delay. In the meantime, consider limiting screen time before bed and creating a relaxing bedtime routine.",
            "I'm working on getting back online. Sleep tip: Try keeping your bedroom cool, dark, and quiet for better rest!",
            "Connection issues aside, I'd love to help you improve your sleep. What specific sleep challenges are you facing?"
        ];
        
        return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }

    /**
     * Generate or retrieve user ID
     */
    getUserId() {
        let userId = localStorage.getItem('sleepwell-user-id');
        if (!userId) {
            userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('sleepwell-user-id', userId);
        }
        return userId;
    }

    /**
     * Get current time formatted
     */
    getCurrentTime() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    /**
     * Save chat history to localStorage
     */
    saveChatHistory() {
        try {
            localStorage.setItem('sleepwell-chat-history', JSON.stringify(this.chatMessages));
        } catch (error) {
            console.warn('Could not save chat history:', error);
        }
    }

    /**
     * Load chat history from localStorage
     */
    loadChatHistory() {
        try {
            const saved = localStorage.getItem('sleepwell-chat-history');
            if (saved) {
                this.chatMessages = JSON.parse(saved);
                // Don't reload old messages to keep chat fresh
                // this.chatMessages.forEach(msg => {
                //     this.addMessageToChat(msg.message, msg.sender, new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                // });
            }
        } catch (error) {
            console.warn('Could not load chat history:', error);
            this.chatMessages = [];
        }
    }

    /**
     * Setup smooth scrolling for navigation
     */
    setupSmoothScrolling() {
        // Already handled by CSS scroll-behavior: smooth
    }

    /**
     * Handle navigation link clicks
     */
    handleNavClick(e) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu if open
        this.closeMobileMenu();
    }

    /**
     * Close mobile menu
     */
    closeMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    }

    /**
     * Scroll to chat section
     */
    scrollToChat() {
        const chatSection = document.getElementById('chat');
        if (chatSection) {
            const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
            const targetPosition = chatSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Focus on chat input after scrolling
            setTimeout(() => {
                document.getElementById('chatInput')?.focus();
            }, 1000);
        }
    }

    /**
     * Handle window scroll events
     */
    handleScroll() {
        const header = document.querySelector('.header');
        if (!header) return;
        
        if (window.scrollY > 100) {
            header.style.background = this.currentTheme === 'night' 
                ? 'rgba(45, 27, 105, 0.98)' 
                : 'rgba(250, 250, 250, 0.98)';
        } else {
            header.style.background = this.currentTheme === 'night' 
                ? 'rgba(45, 27, 105, 0.95)' 
                : 'rgba(250, 250, 250, 0.95)';
        }
    }

    /**
     * Handle window resize events
     */
    handleResize() {
        // Close mobile menu on resize to larger screen
        if (window.innerWidth > 768) {
            this.closeMobileMenu();
        }
    }

    /**
     * Setup entrance animations
     */
    setupAnimations() {
        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationDelay = Math.random() * 0.5 + 's';
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animatedElements = document.querySelectorAll(
            '.feature-card, .stat, .about-text, .hero-content'
        );
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }

    /**
     * Animate message entry
     */
    animateMessageEntry(messageElement) {
        messageElement.style.opacity = '0';
        messageElement.style.transform = 'translateY(20px)';
        
        requestAnimationFrame(() => {
            messageElement.style.transition = 'all 0.3s ease-out';
            messageElement.style.opacity = '1';
            messageElement.style.transform = 'translateY(0)';
        });
    }

    /**
     * Show loading overlay
     */
    showLoading() {
        const overlay = document.getElementById('loadingOverlay');
        overlay?.classList.add('active');
    }

    /**
     * Hide loading overlay
     */
    hideLoading() {
        const overlay = document.getElementById('loadingOverlay');
        overlay?.classList.remove('active');
    }

    /**
     * Utility method to debounce function calls
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Update n8n webhook URL (for configuration)
     */
    setWebhookURL(url) {
        this.n8nWebhookURL = url;
        console.log('🔗 Webhook URL updated:', url);
    }

    /**
     * Clear chat history
     */
    clearChatHistory() {
        this.chatMessages = [];
        localStorage.removeItem('sleepwell-chat-history');
        
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
            // Keep only the initial bot message
            const messages = chatMessages.querySelectorAll('.message:not(:first-child)');
            messages.forEach(msg => msg.remove());
        }
    }

    /**
     * Export chat history as JSON
     */
    exportChatHistory() {
        const data = {
            userId: this.getUserId(),
            exportDate: new Date().toISOString(),
            messages: this.chatMessages
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `sleepwell-chat-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Additional CSS for typing indicator (injected dynamically)
const typingCSS = `
.typing-dots {
    display: flex;
    gap: 4px;
    padding: 8px 0;
}

.typing-dots span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--text-light);
    animation: typing 1.4s infinite ease-in-out;
}

.typing-dots span:nth-child(1) { animation-delay: -0.32s; }
.typing-dots span:nth-child(2) { animation-delay: -0.16s; }

@keyframes typing {
    0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
    40% { transform: scale(1); opacity: 1; }
}
`;

// Inject typing CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = typingCSS;
document.head.appendChild(styleSheet);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.sleepWellAI = new SleepWellAI();
});

// Global functions for external access
window.SleepWellAPI = {
    setWebhookURL: (url) => window.sleepWellAI?.setWebhookURL(url),
    clearChat: () => window.sleepWellAI?.clearChatHistory(),
    exportChat: () => window.sleepWellAI?.exportChatHistory(),
    sendMessage: (message) => window.sleepWellAI?.sendQuickMessage(message)
};

// Service Worker registration (for PWA capabilities - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment if you add a service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(registrationError => console.log('SW registration failed'));
    });
}