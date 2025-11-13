import React from 'react';
import AccordionItem from './AccordionItem';

function FAQSection() {
  const faqData = [
    {
      id: 1,
      question: "What is Netflix?",
      answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial - all for one low monthly price. There's always something new to discover and new TV shows and movies are added every week!"
    },
    {
      id: 2,
      question: "How much does Netflix cost?",
      answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from USD$7.99 to USD$11.99 a month. No extra costs, no contracts."
    },
    {
      id: 3,
      question: "Where can I watch?",
      answer: "You can watch all over the world, on almost any device!"
    },
    {
      id: 4,
      question: "How do I cancel?",
      answer: "Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks."
    },
  ];

  return (
    <div className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="accordion-list">
        {faqData.map(item => (
          <AccordionItem
            key={item.id}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>

      {/* Final Call to Action Section (Email Input and Button) */}
      <div className="cta-section">
        <p>Ready to watch? Enter your email to create or restart your membership.</p>
        <div className="email-form">
          <input type="email" placeholder="Email address" className="email-input" />
          <button className="try-button">TRY 30 DAYS FREE &gt;</button>
        </div>
      </div>
    </div>
  );
}

export default FAQSection;