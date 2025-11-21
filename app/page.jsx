"use client";
import { useState, useEffect, useRef } from "react";

const content = {
  "headline": "Book Your Darshan Tickets Online for Tirumala Tirupati",
  "subheadline": "Experience hassle-free bookings, secure payments, and instant ticket confirmation.",
  "cta_primary": "Book Now",
  "cta_secondary": "Learn More",
  "_meta": {
    "components": [
      {
        "type": "auth",
        "priority": "primary",
        "functionality": "Allow users to log in and sign up for an account to manage bookings.",
        "requires_state": true
      },
      {
        "type": "form",
        "priority": "primary",
        "functionality": "Collect user details (name, ID, contact information, etc.) and booking preferences (date, time slot, number of tickets).",
        "requires_state": true
      },
      {
        "type": "calendar",
        "priority": "primary",
        "functionality": "Allow users to pick their desired date for booking tickets.",
        "requires_state": true
      },
      {
        "type": "search",
        "priority": "primary",
        "functionality": "Enable users to search for available slots by date, time, or other filters.",
        "requires_state": true
      },
      {
        "type": "data_table",
        "priority": "primary",
        "functionality": "Display available slots, ticket details, and booking history in a sortable and filterable format.",
        "requires_state": true
      },
      {
        "type": "dashboard",
        "priority": "secondary",
        "functionality": "Show users a summary of their bookings, payment history, and upcoming events.",
        "requires_state": true
      },
      {
        "type": "upload",
        "priority": "secondary",
        "functionality": "Allow users to upload identification documents required for ticket confirmation.",
        "requires_state": true
      },
      {
        "type": "chatbot",
        "priority": "secondary",
        "functionality": "Provide real-time assistance to users with queries or issues related to ticket booking.",
        "requires_state": true
      },
      {
        "type": "payment_gateway",
        "priority": "primary",
        "functionality": "Process online payments for ticket bookings securely.",
        "requires_state": true
      }
    ],
    "app_type": "functional",
    "interactive_level": "high"
  }
};
const design = {
  "colors": {
    "primary": "#6366f1",
    "secondary": "#ec4899",
    "accent": "#f59e0b",
    "background": "#0f172a",
    "surface": "#1e293b",
    "text": "#f1f5f9",
    "text_secondary": "#94a3b8",
    "border": "#334155",
    "success": "#10b981",
    "error": "#ef4444",
    "warning": "#f59e0b"
  },
  "typography": {
    "heading_font": "font-sans",
    "body_font": "font-sans",
    "scale": "normal"
  },
  "spacing": {
    "scale": "normal",
    "section_padding": "py-20",
    "element_gap": "gap-6"
  },
  "borders": {
    "radius": "rounded-xl",
    "width": "border"
  },
  "shadows": {
    "card": "shadow-lg",
    "button": "shadow-md",
    "hover": "hover:shadow-xl"
  },
  "animations": {
    "speed": "normal",
    "style": "smooth"
  },
  "layout": {
    "max_width": "max-w-6xl",
    "grid_cols": "3",
    "style": "centered"
  }
};


function ContactForm() {
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const fields = [{"label": "Name", "type": "text", "placeholder": "Enter your name", "required": true}, {"label": "Email", "type": "email", "placeholder": "your@email.com", "required": true}];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    fields.forEach(field => {
      if (field.required && !formData[field.label]) {
        newErrors[field.label] = 'This field is required';
      }
    });

    if (Object.keys(newErrors).length === 0) {
      // Success!
      setSubmitted(true);
      console.log('Form submitted:', formData);
    } else {
      setErrors(newErrors);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 text-center rounded-xl shadow-lg"
           style={{ background: '#1e293b' }}>
        <div className="text-6xl mb-4">✅</div>
        <h3 className="text-2xl font-bold mb-2">Thank you!</h3>
        <p className="opacity-70">We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <div className="p-8 rounded-xl shadow-lg"
         style={{ background: '#1e293b' }}>
      <h3 className="text-2xl font-bold mb-2">📝 Contact Us</h3>
      <p className="opacity-70 mb-6">Fill out the form below</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field, i) => (
          <div key={i}>
            <label className="block text-sm font-medium mb-2">
              {field.label} {field.required && <span style={{color: '#ef4444'}}>*</span>}
            </label>
            <input
              type={field.type}
              placeholder={field.placeholder}
              value={formData[field.label] || ''}
              onChange={(e) => setFormData(prev => ({...prev, [field.label]: e.target.value}))}
              className="w-full px-4 py-3 rounded-xl border outline-none transition"
              style={{
                background: '#0f172a',
                borderColor: errors[field.label] ? '#ef4444' : '#334155',
                color: '#f1f5f9'
              }}
            />
            {errors[field.label] && (
              <p className="text-sm mt-1" style={{color: '#ef4444'}}>
                {errors[field.label]}
              </p>
            ))}
          </div>
        ))}

        <button
          type="submit"
          className="w-full py-4 rounded-xl font-bold text-lg shadow-md hover:opacity-90 transition"
          style={{ background: '#6366f1' }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}


function Dashboard() {
  const metrics = [{"label": "Total Users", "value": "1,234", "change": "+12%", "icon": "\ud83d\udc65"}, {"label": "Revenue", "value": "$45.2K", "change": "+8%", "icon": "\ud83d\udcb0"}, {"label": "Active Now", "value": "856", "change": "+23%", "icon": "\u26a1"}];
  
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">📊 Dashboard</h2>
      
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, i) => (
          <div key={i} className="p-6 rounded-xl shadow-lg"
               style={{ background: '#1e293b' }}>
            <div className="flex justify-between items-start mb-4">
              <div className="text-3xl">{metric.icon}</div>
              <span className="text-sm font-medium px-2 py-1 rounded-xl"
                    style={{ background: '#10b98120', color: '#10b981' }}>
                {metric.change}
              </span>
            </div>
            <p className="text-sm opacity-60 mb-1">{metric.label}</p>
            <p className="text-3xl font-bold">{metric.value}</p>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="p-8 rounded-xl shadow-lg"
           style={{ background: '#1e293b' }}>
        <h3 className="text-xl font-bold mb-4">Activity Over Time</h3>
        <div className="h-64 flex items-end justify-around gap-2">
          {[40, 65, 55, 80, 70, 90, 75].map((height, i) => (
            <div key={i} className="flex-1 rounded-xl transition-all hover:opacity-80"
                 style={{ 
                   height: `${height}%`,
                   background: `linear-gradient(to top, #6366f1, #f59e0b)`
                 }}>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


function ChatBot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! How can I help you today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const samplePrompts = ["Tell me more", "How does it work?", "What can you do?"];

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    
    const userMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const botMessage = {
        role: 'assistant',
        content: `You said: "${text}". This is a demo response. Integrate with your backend API for real responses!`
      };
      setMessages(prev => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[600px] rounded-xl overflow-hidden shadow-lg"
         style={{ background: '#1e293b' }}>
      
      {/* Header */}
      <div className="p-4 border-b" style={{ borderColor: '#334155' }}>
        <h3 className="text-xl font-bold">💬 Chat</h3>
        <p className="text-sm opacity-60">AI Assistant</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-4 py-3 rounded-xl`}
                 style={{
                   background: msg.role === 'user' 
                     ? '#6366f1' 
                     : '#0f172a',
                   color: '#f1f5f9'
                 }}>
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-xl"
                 style={{ background: '#0f172a' }}>
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Sample Prompts */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex flex-wrap gap-2">
          {samplePrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => sendMessage(prompt)}
              className="px-3 py-1 text-sm rounded-xl border hover:opacity-80 transition"
              style={{ borderColor: '#334155' }}
            >
              {prompt}
            </button>
          ))}
        </div>
      ))}

      {/* Input */}
      <div className="p-4 border-t" style={{ borderColor: '#334155' }}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 rounded-xl border outline-none"
            style={{
              background: '#0f172a',
              borderColor: '#334155',
              color: '#f1f5f9'
            }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="px-6 py-3 rounded-xl font-semibold disabled:opacity-50 transition shadow-md"
            style={{ background: '#6366f1' }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}


export default function Page() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b"
           style={{borderColor: design.colors.border, background: `${design.colors.background}dd`}} >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-sans text-2xl font-bold">
            {content.app_name || 'App'}
          </h1>
          <button className="rounded-xl px-6 py-2 font-semibold shadow-md hover:opacity-90 transition"
                  style={{background: design.colors.primary}} >
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        <ContactForm />
<Dashboard />
<ChatBot />
      </main>

      {/* Footer */}
      <footer className="border-t py-12 text-center opacity-60"
              style={{borderColor: design.colors.border}} >
        <p>© 2024 {content.app_name} • Built with AI</p>
        <p className="text-sm mt-2">App Type: functional • Interactive Level: high</p>
      </footer>
    </div>
  );
}
