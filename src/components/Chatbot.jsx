import React, { useEffect, useRef, useState } from 'react';
import { ChatCircleDots, PaperPlaneTilt, X } from '@phosphor-icons/react';
import { API_BASE_URL } from '../config';
import './Chatbot.css';

const SUGGESTIONS = [
  'What are your core technical skills?',
  'Tell me about the Tick-It project.',
  'Are you open to internships?',
];

function getTimestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I'm Lana, Harish's AI assistant. Ask me anything about his projects, skills, or background.",
      time: getTimestamp(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const nextIdRef = useRef(2);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSendMessage = async (text) => {
    if (!text.trim() || isTyping) return;

    setMessages((prev) => [
      ...prev,
      {
        id: nextIdRef.current++,
        sender: 'user',
        text,
        time: getTimestamp(),
      },
    ]);
    setInputValue('');
    setIsTyping(true);

    try {
      const endpoints = [
        `${API_BASE_URL}/api/v1/chat/send`,
        '/api/v1/chat/send',
        `${API_BASE_URL}/v1/chat/send`,
        `${API_BASE_URL}/api/chat/send`,
      ];

      let response;
      for (const url of endpoints) {
        try {
          const res = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: text }),
          });
          if (res.ok) {
            response = res;
            break;
          }
          response = res;
        } catch {
          // Network error, try next candidate
        }
      }

      if (!response) {
        throw new Error('Network failure: Unable to reach assistant server.');
      }

      let botResponseText = '';
      if (!response.ok) {
        await response.text().catch(() => '');
        botResponseText = 'Sorry, unable to process request right now. Please try again.';
      } else {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const data = await response.json();
          if (typeof data === 'string') {
            botResponseText = data;
          } else if (data && typeof data === 'object') {
            botResponseText =
              data.message ||
              data.response ||
              data.reply ||
              data.answer ||
              data.content ||
              data.result ||
              JSON.stringify(data);
          }
        } else {
          botResponseText = await response.text();
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          sender: 'bot',
          text: botResponseText || 'No response received. Please try again.',
          time: getTimestamp(),
        },
      ]);
    } catch (err) {
      console.error('AI Chat backend error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          sender: 'bot',
          text: 'Sorry, I am currently unable to process your request. Please try again later.',
          time: getTimestamp(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  return (
    <div className="lana-chat-wrap no-print">
      {isOpen && (
        <div
          className="lana-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Lana AI Assistant"
        >
          <div className="lana-chat-head">
            <div>
              <strong>Lana</strong>
              <span className="mono-meta mono-meta--accent">AI ASSISTANT</span>
            </div>
            <button
              type="button"
              className="lana-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="lana-chat-messages" data-lenis-prevent aria-live="polite">
            {messages.map((msg) => (
              <div key={msg.id} className={`lana-chat-msg is-${msg.sender}`}>
                <div className="lana-chat-bubble">{msg.text}</div>
                <span className="lana-chat-time">{msg.time}</span>
              </div>
            ))}

            {isTyping && (
              <div className="lana-chat-msg is-bot">
                <div className="lana-chat-bubble lana-chat-typing" aria-label="Lana is typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="lana-chat-suggestions">
            {SUGGESTIONS.map((sug) => (
              <button
                key={sug}
                type="button"
                className="lana-chat-chip"
                onClick={() => handleSendMessage(sug)}
                disabled={isTyping}
              >
                {sug}
              </button>
            ))}
          </div>

          <div className="lana-chat-input-row">
            <input
              ref={inputRef}
              type="text"
              className="lana-chat-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about skills, projects, contact..."
              disabled={isTyping}
            />
            <button
              type="button"
              className="lana-chat-send"
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message"
            >
              <PaperPlaneTilt size={15} weight="regular" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`lana-chat-trigger ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Toggle Lana AI Assistant Chat"
      >
        {isOpen ? (
          <X size={17} weight="regular" aria-hidden="true" />
        ) : (
          <ChatCircleDots size={17} weight="regular" aria-hidden="true" />
        )}
        <span>{isOpen ? 'Close' : 'Lana AI'}</span>
      </button>
    </div>
  );
}
