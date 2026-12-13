const Section = ({ title, sub, children }) => (
  <section className="mx-auto max-w-3xl px-3 py-6 sm:py-10 text-center">
    <div className="panel px-4 py-12 sm:px-10">
      <h2 className="text-3xl sm:text-5xl">{title}</h2>
      <p className="hand mt-2 mb-10 text-2xl" style={{color:"var(--gold)"}}>{sub}</p>
      {children}
    </div>
  </section>
);

export default Section;
