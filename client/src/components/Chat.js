import React, { useState, useEffect, useRef } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import socket from '../socket';

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function Chat({ user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    function onMessageHistory(history) {
      console.log('message_history received:', history);
      setMessages(history);
    }
    function onReceiveMessage(message) {
      console.log('receive_message received:', message);
      setMessages((prev) => [...prev, message]);
    }

    socket.on('connect', () => console.log('socket connected:', socket.id));
    socket.on('connect_error', (err) => console.log('connect error:', err.message));
    socket.on('disconnect', (reason) => console.log('socket disconnected:', reason));
    socket.on('message_history', onMessageHistory);
    socket.on('receive_message', onReceiveMessage);
    socket.connect();
    console.log('socket.connect() called, current state:', socket.connected);

    return () => {
      socket.off('connect');
      socket.off('connect_error');
      socket.off('disconnect');
      socket.off('message_history', onMessageHistory);
      socket.off('receive_message', onReceiveMessage);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    const message = {
      id: `${Date.now()}-${Math.random()}`,
      text,
      sender: {
        uid: user.uid,
        displayName: user.displayName || 'Anonymous',
        photoURL: user.photoURL || null,
      },
      timestamp: Date.now(),
    };

    socket.emit('send_message', message);
    setInput('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleSignOut = async () => {
    socket.disconnect();
    await signOut(auth);
  };

  const initials = (user.displayName || 'U').charAt(0).toUpperCase();

  return (
    <div className="chat-container">
      {/* ── Header ── */}
      <header className="chat-header">
        <div className="header-left">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt="avatar"
              className="header-avatar"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="header-avatar-placeholder">{initials}</div>
          )}
          <div className="header-info">
            <h2>{user.displayName || 'User'}</h2>
            <p>Online</p>
          </div>
        </div>
        <button className="signout-btn" onClick={handleSignOut}>
          Sign Out
        </button>
      </header>

      {/* ── Messages ── */}
      <div className="messages-area">
        {messages.length === 0 && (
          <div className="empty-state">
            {/* Chat icon */}
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
            </svg>
            <p>No messages yet — say hello!</p>
          </div>
        )}

        {messages.map((msg) => {
          const isSent = msg.sender.uid === user.uid;
          return (
            <div
              key={msg.id}
              className={`message-wrapper ${isSent ? 'sent' : 'received'}`}
            >
              {!isSent && (
                <span className="message-sender-name">
                  {msg.sender.displayName}
                </span>
              )}
              <div className="message-bubble">{msg.text}</div>
              <span className="message-time">{formatTime(msg.timestamp)}</span>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* ── Input ── */}
      <div className="input-area">
        <input
          ref={inputRef}
          className="message-input"
          type="text"
          placeholder="Type a message…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          autoComplete="off"
        />
        <button
          className="send-btn"
          onClick={sendMessage}
          disabled={!input.trim()}
          aria-label="Send message"
        >
          {/* Send / paper-plane icon */}
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
