import React from 'react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const faqs = [
    {
      question: "Do you offer vegan or gluten-free options?",
      answer: "Yes! We offer a variety of plant-based milks for our coffees, and our signature momos can be made with a delicious vegan filling upon request."
    },
    {
      question: "How does the loyalty program work?",
      answer: "Every time you order through your registered account, you earn points. Collect 10 points and your next coffee or side of momos is completely on us!"
    },
    {
      question: "Do you roast your own coffee beans?",
      answer: "Absolutely. We source our beans globally and roast them in-house weekly to ensure your cup is always as fresh as possible."
    },
    {
      question: "Can I place a bulk order for an event?",
      answer: "We love catering! For orders over 50 momos or large coffee carafes, please reach out via our Contact Us page at least 48 hours in advance."
    }
  ];

  return (
    <div className="min-h-screen bg-amber-50 py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Frequently Asked <span className="text-orange-600">Questions</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 font-medium">
            Everything you need to know about The Coffee House.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-md border border-amber-100 hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.question}</h3>
              <p className="text-gray-600 font-medium leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 font-medium mb-4">Still have questions?</p>
          <Link to="/contact" className="inline-block bg-orange-600 text-white font-bold py-3 px-8 rounded-full hover:bg-orange-700 transition duration-300 shadow-md">
            Contact Us
          </Link>
        </div>

      </div>
    </div>
  );
};

export default FAQ;