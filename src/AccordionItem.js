import React, { useState } from 'react';

// You will apply CSS classes to style this visually (dark background, white text, padding, borders, etc.)

function AccordionItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="accordion-item">
      {/* Question and Toggle Button */}
      <button className="accordion-header" onClick={toggleAccordion}>
        <span className="question-text">{question}</span>
        <span className="toggle-icon">{isOpen ? '−' : '+'}</span>
      </button>

      {/* Answer Content - Only visible when isOpen is true */}
      {isOpen && (
        <div className="accordion-content">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default AccordionItem;