
// --- KNOWLEDGE BASE ---
const collegeInfo = {
    name: "AWH Engineering College",
    description: "AWH Engineering College (AWHEC), established in 2001, is a premier self-financing college in Kozhikode, Kerala, managed by the Association for Welfare of Handicapped (AWH). We are a co-educational institution affiliated with APJ Abdul Kalam Technological University (KTU) and approved by AICTE. We are located on a 28-acre serene campus near Kuttikkattoor, 26km from Calicut Airport.",
    vision: "To mould competent, socially committed Engineering professionals through Quality Education.",
    mission: "1. Provide a sound basis for engineering principles through innovative capabilities.\n2. Impart employability skills through training and extracurricular activities.\n3. Inculcate human values and leadership qualities through social outreach.",
    principal: "Dr. Sabeena M V (Ph.D from NIT Calicut) has been serving as the Principal since May 2018. She has 26 years of experience in teaching and industry.",
    location: "Kuttikkattoor, Kozhikode, Kerala, India",
    departments: [
        "Computer Science & Engineering",
        "Artificial Intelligence & Data Science",
        "Electronics & Communication Engineering",
        "Electrical & Electronics Engineering",
        "Mechanical Engineering",
        "Civil Engineering",
        "MCA"
    ],
    courses: "We offer B.Tech programs in all our engineering departments (CSE, AI&DS, ECE, EEE, ME, CE) and a Master of Computer Applications (MCA) program.",
    events: {
        saaya: {
            name: "Saaya Cultural Fest",
            date: "February 5 & 6",
            description: "Saaya is the annual arts festival of AWH Engineering College. It is a vibrant celebration of creativity, talent, and expression, featuring dance, music, and various cultural performances.",
            link: "https://awhengg.org/website-social-view/1/"
        },
        athma: {
            name: "ATHMA Technical Fest",
            date: "February 7",
            description: "ATHMA is our annual technical fest. It is a platform for innovation featuring robotics, coding competitions, hackathons, and technical workshops.",
            link: "https://awhengg.org/website-activity-view/7/"
        }
    }
};

const welcomeMessage = `Hello!  😊
Welcome to AWH Engineering College. 
I can help you with: 
• Departments 
• Courses 
• Events 
• Location 
Shoot your queries!  ✌️`;

// --- CONFIGURATION ---
const GEMINI_API_KEY = "AIzaSyB0aFShlb0vtlJavY1P45D0xkX76ADX0Yw"; // User API Key Restored
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// --- SELECTION ---
const messagesArea = document.getElementById('messagesArea');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');

// --- INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
    // Initial bot welcome
    addMessage(welcomeMessage, 'bot');

    // Show "How can I help you?" initially
    setTimeout(() => {
        chatLauncher.classList.add('expanded');
    }, 500); // Small delay to ensuring transition plays

    // Collapse after 4 seconds
    setTimeout(() => {
        chatLauncher.classList.remove('expanded');
    }, 4500);
});

// --- EVENT LISTENERS ---
sendBtn.addEventListener('click', handleUserMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserMessage();
});

// Minimize & Maximize Logic
const minimizeBtn = document.getElementById('minimizeBtn');
const chatLauncher = document.getElementById('chatLauncher');
const chatContainer = document.querySelector('.chat-container');

let isChatOpen = false; // Track state

minimizeBtn.addEventListener('click', () => {
    toggleChat(false);
});

chatLauncher.addEventListener('click', () => {
    // Toggle state: if open -> close, if closed -> open
    toggleChat(!isChatOpen);
});

function toggleChat(show) {
    isChatOpen = show;
    if (show) {
        chatContainer.classList.remove('hidden');
        // Launcher tracks state via class if needed, but stays visible
        chatLauncher.classList.add('active');
    } else {
        chatContainer.classList.add('hidden');
        chatLauncher.classList.remove('active');
    }
}

// Event Delegation for Quick Replies
const quickRepliesContainer = document.getElementById('quickReplies');
quickRepliesContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('chip')) {
        const query = e.target.getAttribute('data-query');
        processMessage(query);
    }
});

// --- CORE LOGIC ---

function handleUserMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    processMessage(text);
    userInput.value = '';
}

function processMessage(text) {
    // 1. Add User Message
    addMessage(text, 'user');

    // 2. Show Typing Indicator
    showTyping(true);

    // 3. Routing Logic (Hybrid)
    // Delay slightly to simulate thinking
    setTimeout(async () => {
        const lowerText = text.toLowerCase();
        let response = null;

        // STRATEGY: Hardcoded Keywords -> Gemini -> Fallback

        // --- LAYER 1: HARDCODED KNOWLEDGE (Strict Matches) ---
        // Only trigger if it looks like a direct request for a list/fact, NOT a sentence.
        const isDirectRequest = text.split(' ').length < 4; // Simple heuristic: Short queries are usually menu selections

        if (isDirectRequest && (lowerText.includes('department') || lowerText.includes('course') || lowerText.includes('program') || lowerText.includes('engineering') || lowerText.includes('cse'))) {
            response = formatDepartments();
        }
        else if (lowerText.includes('location') || lowerText.includes('where') || lowerText.includes('address')) {
            response = `📍 **Location**:\n${collegeInfo.location}`;
        }
        else if (lowerText.includes('saaya')) {
            response = formatSpecificEvent('saaya') + "\n\nHave you registered for the events yet? 🎫";
        }
        else if (lowerText.includes('athma')) {
            response = formatSpecificEvent('athma') + "\n\nWould you like to know about the Hackathon? 💻";
        }
        else if (lowerText.includes('event') || lowerText.includes('fest')) {
            response = formatEvents() + "\n\nWhich event are you interested in? Saaya 🎭 or Athma 🤖?";
        }
        else if (lowerText.includes('admission') || lowerText.includes('join')) {
            response = "📝 For admissions, please check the official website or contact the college office at Kuttikkattoor. 🏫";
        }
        else if (lowerText.includes('contact') || lowerText.includes('phone')) {
            response = "📞 You can contact the college office or Principal. \n☎️ Office: +91 94950 60633 \n📧 Email: info@awhengg.org";
        }
        else if (lowerText.includes('about') || lowerText.includes('college') || lowerText.includes('awh') || lowerText.includes('info')) {
            response = `🏫 **About Us**:\n${collegeInfo.description}\n\n**Vision**: ${collegeInfo.vision}`;
        }
        else if (lowerText.includes('principal') || lowerText.includes('head')) {
            response = `👤 **Principal**: ${collegeInfo.principal}`;
        }
        else if (lowerText.includes('vision') || lowerText.includes('mission')) {
            response = `🎯 **Vision**: ${collegeInfo.vision}\n\n🚀 **Mission**:\n${collegeInfo.mission}`;
        }

        // --- LAYER 1.2: NATURAL QUERY MATCHER (Smart Local) ---
        // Intercepts long questions like "Is there computer science?" before they hit the API
        else if (lowerText.includes('computer science') || lowerText.includes('cse')) {
            response = "Yes! 🖥️ We offer **Computer Science & Engineering (CSE)**. It is one of our most popular branches.";
        }
        else if (lowerText.includes('artificial intelligence') || lowerText.includes('data science') || lowerText.includes('ai') || lowerText.includes('ds')) {
            response = "Yes! 🤖 We offer **Artificial Intelligence & Data Science (AI&DS)**.";
        }
        else if (lowerText.includes('electronics') || lowerText.includes('ece')) {
            response = "Yes! 📡 We offer **Electronics & Communication Engineering (ECE)**.";
        }
        else if (lowerText.includes('electrical') || lowerText.includes('eee')) {
            response = "Yes! ⚡ We offer **Electrical & Electronics Engineering (EEE)**.";
        }
        else if (lowerText.includes('mechanical') || lowerText.includes('mech')) {
            response = "Yes! ⚙️ We offer **Mechanical Engineering (ME)**.";
        }
        else if (lowerText.includes('civil')) {
            response = "Yes! 🏗️ We offer **Civil Engineering (CE)**.";
        }
        else if (lowerText.includes('mca') || lowerText.includes('master')) {
            response = "Yes! 💻 We offer a **Master of Computer Applications (MCA)** program.";
        }

        // --- LAYER 1.5: HARDCODED 'MISSING' COURSES ---
        // Fallback for common queries if AI fails
        else if (lowerText.includes('chemical') || lowerText.includes('aeronautical') || lowerText.includes('marine') || lowerText.includes('automobile') || lowerText.includes('biomedical')) {
            response = "🚫 No, AWH Engineering College does not offer that course. We offer CSE, AI&DS, ECE, EEE, ME, CE, and MCA. 📚";
        }

        // --- LAYER 2: GEMINI AI (Casual / Greetings) ---
        if (!response) {
            try {
                // Check if it's likely a casual query or unrelated
                if (isCasual(lowerText)) {
                    response = await callGemini(text);
                } else {
                    // Strict Rule: Unrelated -> Polite Refusal
                    // We can try Gemini with strict prompt, or just block known non-college topics if we wanted.
                    // Let's use Gemini with the System Instruction to enforce the rule.
                    response = await callGemini(text);
                }
            } catch (error) {
                console.error("AI Error:", error);
                // Fallback if API fails (or key is missing)
                response = "I'm sorry, I couldn't connect to my AI brain. \n(Note: Ensure API Key is set in script.js)";
            }
        }

        showTyping(false);
        addMessage(response, 'bot');

    }, 600 + Math.random() * 500); // Random natural delay
}

// --- HELPER FUNCTIONS ---

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender);

    // Simple Markdown parsing (Bold, Newlines)
    const formattedText = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\n/g, '<br>'); // Newlines

    div.innerHTML = formattedText;

    messagesArea.appendChild(div);
    scrollToBottom();
}

function showTyping(show) {
    // Move indicator to bottom
    if (show) {
        messagesArea.appendChild(typingIndicator);
        typingIndicator.style.display = 'flex';
        scrollToBottom();
    } else {
        typingIndicator.style.display = 'none';
    }
}

function scrollToBottom() {
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// Formatters
function formatDepartments() {
    return `🎓 **Departments**:\n` +
        collegeInfo.departments.map(d => `• ${d}`).join('\n') +
        `\n\n**Courses**:\n${collegeInfo.courses}`;
}

function formatSpecificEvent(key) {
    const e = collegeInfo.events[key];
    return `🎉 **${e.name}** (${e.date})\n${e.description}\n[More Info](${e.link})`;
}

function formatEvents() {
    const s = collegeInfo.events.saaya;
    const a = collegeInfo.events.athma;
    return `🎉 **Upcoming Events**:\n\n` +
        `1. **${s.name}** (${s.date})\n${s.description}\n` +
        `2. **${a.name}** (${a.date})\n${a.description}`;
}

// Simple heuristic to save API calls (Optional optimization)
function isCasual(text) {
    const casualWords = ['hi', 'hello', 'hey', 'good morning', 'thanks', 'bye', 'who are you', 'help'];
    return casualWords.some(w => text.includes(w));
}

// --- GEMINI API INTEGRATION ---
async function callGemini(userPrompt) {
    // If Key is default, handle gracefully
    if (GEMINI_API_KEY === "YOUR_API_KEY") {
        return "I can answer greetings, but I need an API Key for that! \nFor now, ask me about Departments, Events, or Location.";
    }

    const systemPrompt = `You are a helpful and polite assistant for AWH Engineering College. 
    
    HARDCODED DATA (Source of Truth):
    ${JSON.stringify(collegeInfo)}

    RULES:
    1. Answer questions based PRIMARILY on the HARDCODED DATA above (Vision, Mission, Principal, Depts, etc.).
    2. If the user asks about specific Departments, Courses, or Events found in data, answer naturally with details.
    3. If the user asks about a Course/Department NOT in the data (e.g. Chemical, Aero), politely reply that we do not offer it.
    4. Handle greetings (Hi, Hello) and general compliments warmly.
    5. **LOOSENED RESTRICTIONS**: You MAY answer general questions about Engineering education, Career prospects in our courses, or the role of engineers, as long as you tie it back to AWH College.
    6. ONLY Refuse if the topic is COMPLETELY Unrelated (Movies, Politics, Celebrities, etc.).
    7. Keep answers professional, short, and crisp.`;

    const payload = {
        contents: [{
            parts: [{ text: systemPrompt + "\nUser: " + userPrompt }]
        }]
    };

    try {
        const response = await fetch(GEMINI_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        return data.candidates[0].content.parts[0].text;

    } catch (e) {
        console.error(e);
        // Better fallback if everything fails
        return "🤖 I am currently running in Offline Mode. I can still answer questions about Departments, Events, and Location! 🎓";
    }
}
