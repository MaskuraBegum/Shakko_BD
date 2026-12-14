const Section = ({ title, sub, big, children }) => (
  <section className={`mx-auto w-full ${big ? "max-w-5xl" : "max-w-3xl"} px-3 py-2 text-center`}>
    <div className="panel px-4 py-6 sm:px-10">
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      <p className="hand mt-1 mb-5 text-2xl" style={{color:"var(--gold)"}}>{sub}</p>
      {children}
    </div>
  </section>
);

export default Section;