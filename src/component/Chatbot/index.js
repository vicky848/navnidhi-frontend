
import React, { useEffect, useRef, useState } from "react";
import {
  FaWhatsapp,
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaRedo,
  FaCheckCircle,
  FaChevronDown,
} from "react-icons/fa";
import "./index.css";

const INITIAL_MESSAGES = [
  {
    sender: "bot",
    text: "Namaste! 👋 Welcome to Navnidhi Special School.",
  },
  {
    sender: "bot",
    text: "I'm your virtual support assistant. May I know your name?",
  },
];

const ENQUIRY_OPTIONS = [
  "Admission Enquiry",
  "School Facilities",
  "Fees & Charges",
  "School Visit",
  "Other Enquiry",
];

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("name");
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const [userData, setUserData] = useState({
    name: "",
    phone: "",
    enquiry: "",
    details: "",
  });

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, open]);

  useEffect(() => {
    if (open && step !== "topic" && step !== "done") {
      inputRef.current?.focus();
    }
  }, [open, step]);

  const addMessages = (...newMessages) => {
    setMessages((previous) => [...previous, ...newMessages]);
  };

  const sendMessage = () => {
    const value = input.trim();

    if (!value) return;

    setError("");

    if (step === "name") {
      if (value.length < 2) {
        setError("Please enter your name correctly.");
        return;
      }

      setUserData((previous) => ({
        ...previous,
        name: value,
      }));

      addMessages(
        { sender: "user", text: value },
        {
          sender: "bot",
          text: `Nice to meet you, ${value}! 😊 Please enter your 10-digit mobile number.`,
        }
      );

      setStep("phone");
    } else if (step === "phone") {
      const phone = value.replace(/\D/g, "");

      if (!/^[6-9]\d{9}$/.test(phone)) {
        setError("Please enter a valid 10-digit Indian mobile number.");
        return;
      }

      setUserData((previous) => ({
        ...previous,
        phone,
      }));

      addMessages(
        { sender: "user", text: phone },
        {
          sender: "bot",
          text: "Thank you! What would you like to know about our school?",
        }
      );

      setStep("topic");
    } else if (step === "details") {
      setUserData((previous) => ({
        ...previous,
        details: value,
      }));

      addMessages(
        { sender: "user", text: value },
        {
          sender: "bot",
          text: "Thank you! Your enquiry details are ready. Please continue on WhatsApp to contact our school team. 💚",
        }
      );

      setStep("done");
    }

    setInput("");
  };

  const selectEnquiry = (option) => {
    setUserData((previous) => ({
      ...previous,
      enquiry: option,
    }));

    addMessages(
      { sender: "user", text: option },
      {
        sender: "bot",
        text: "Sure! Please briefly tell us what you would like to know. You can also skip this step.",
      }
    );

    setStep("details");
  };

  const skipDetails = () => {
    addMessages({
      sender: "bot",
      text: "No problem! Your enquiry is ready. Continue on WhatsApp to connect with our team. 😊",
    });

    setStep("done");
  };

  const resetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setStep("name");
    setInput("");
    setError("");
    setUserData({
      name: "",
      phone: "",
      enquiry: "",
      details: "",
    });
  };

  const whatsappMessage = [
    "Hello Navnidhi Special School,",
    "",
    `My name is ${userData.name}.`,
    `Mobile Number: ${userData.phone}.`,
    `Enquiry: ${userData.enquiry}.`,
    userData.details ? `Message: ${userData.details}` : "",
    "",
    "I would like to know more. Please contact me.",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/918294647101?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="np-chat">
      {/* Floating Chat Button */}
      {!open && (
        <button
          type="button"
          className="np-chat-toggle"
          onClick={() => setOpen(true)}
          aria-label="Open school enquiry chat"
        >
          <span className="np-chat-toggle-icon">
            <FaRobot />
            <span className="np-chat-online-dot" />
          </span>

          <span className="np-chat-toggle-text">
            <strong>Need Help?</strong>
            <small>Chat with us</small>
          </span>
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <section
          className="np-chat-window"
          aria-label="Navnidhi school enquiry assistant"
        >
          {/* Header */}
          <div className="np-chat-header">
            <div className="np-chat-profile">
              <div className="np-chat-avatar">
                <FaRobot />
                <span />
              </div>

              <div className="np-chat-profile-info">
                <h3>Navnidhi Assistant</h3>
                <p>
                  <span className="np-chat-status-dot" />
                  Online · Here to help
                </p>
              </div>
            </div>

            <div className="np-chat-header-actions">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Start a new conversation"
                title="New conversation"
              >
                <FaRedo />
              </button>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Minimize chat"
                title="Minimize"
              >
                <FaChevronDown />
              </button>
            </div>
          </div>

          {/* Welcome Strip */}
          <div className="np-chat-welcome">
            <span>💙</span>
            <div>
              <strong>We're happy to help!</strong>
              <small>Tell us how we can assist you.</small>
            </div>
          </div>

          {/* Messages */}
          <div className="np-chat-body">
            <div className="np-chat-date">TODAY</div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`np-chat-message ${message.sender}`}
              >
                {message.sender === "bot" && (
                  <div className="np-chat-message-avatar">
                    <FaRobot />
                  </div>
                )}

                <div className="np-chat-message-content">
                  <div className="np-chat-bubble">{message.text}</div>
                  <small>
                    {message.sender === "bot" ? "Navnidhi Assistant" : "You"}
                  </small>
                </div>
              </div>
            ))}

            {/* Enquiry Options */}
            {step === "topic" && (
              <div className="np-chat-options">
                <p>Please select an enquiry:</p>

                {ENQUIRY_OPTIONS.map((option) => (
                  <button
                    type="button"
                    key={option}
                    onClick={() => selectEnquiry(option)}
                  >
                    {option}
                    <span>›</span>
                  </button>
                ))}
              </div>
            )}

            {/* Skip Details */}
            {step === "details" && (
              <button
                type="button"
                className="np-chat-skip"
                onClick={skipDetails}
              >
                Skip this step
              </button>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Error */}
          {error && (
            <div className="np-chat-error" role="alert">
              {error}
            </div>
          )}

          {/* Input */}
          {step !== "topic" && step !== "done" && (
            <div className="np-chat-input-area">
              <div className="np-chat-input-box">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) => {
                    setInput(event.target.value);
                    setError("");
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    step === "name"
                      ? "Enter your name..."
                      : step === "phone"
                      ? "Enter mobile number..."
                      : "Write your enquiry..."
                  }
                  maxLength={step === "phone" ? 10 : 300}
                  aria-label="Type your message"
                />

                <button
                  type="button"
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  aria-label="Send message"
                >
                  <FaPaperPlane />
                </button>
              </div>

              <p className="np-chat-input-hint">
                Press Enter to send
              </p>
            </div>
          )}

          {/* WhatsApp CTA */}
          {step === "done" && (
            <div className="np-chat-whatsapp-area">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="np-chat-whatsapp"
              >
                <FaWhatsapp />
                Continue on WhatsApp
              </a>

              <p>
                <FaCheckCircle />
                Your enquiry is ready to share with our team.
              </p>
            </div>
          )}

          {/* Footer */}
          <div className="np-chat-footer">
            <span>Powered by Navnidhi Special School</span>
          </div>
        </section>
      )}

      {/* Mobile / Desktop Minimized Button */}
      {open && (
        <button
          type="button"
          className="np-chat-minimized-button"
          onClick={() => setOpen(false)}
          aria-label="Close chat window"
        >
          <FaTimes />
        </button>
      )}
    </div>
  );
};

export default Chatbot;
