export default function FaqAccordion({ faqs }: {
  faqs: {
    question: string;
    answer: string;
  }[];
}) {
  return <div className="faq-list">{faqs.map(faq => <details key={faq.question}>
    <summary>{faq.question}<span aria-hidden="true" className="faq-sign">+</span>
    </summary>
    <p>{faq.answer}</p>
  </details>)}</div>;
}
