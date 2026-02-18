import { useState } from "react";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-wrap">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <article className={`faq-item${isOpen ? " open" : ""}`} key={item.question}>
            <button
              className="faq-trigger"
              type="button"
              onClick={() => setOpenIndex((prev) => (prev === index ? -1 : index))}
            >
              <span>{item.question}</span>
              <i className={`fa-solid ${isOpen ? "fa-minus" : "fa-plus"}`}></i>
            </button>
            <div className="faq-body" style={{ maxHeight: isOpen ? "160px" : "0px" }}>
              <p>{item.answer}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
