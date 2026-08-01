function Contact() {
  return (
    <section
      id="contact"
      className="py-40 px-12 bg-[#fafafa]"
    >

      <div className="max-w-4xl mx-auto text-center">

        <p className="uppercase tracking-[0.35em] text-sm font-semibold text-emerald-700">
          Get In Touch
        </p>

        <p className="mt-10 text-xl text-gray-600 leading-9">
          If you'd like to discuss GIS, remote sensing,
          spatial analysis or software engineering,
          get in touch. I like a chat!
        </p>

        <a
          href="mailto:nicola.elisabeta.rosca@gmail.com"
          className="inline-block mt-16 text-2xl font-semibold text-emerald-700 hover:underline"
        >
          nicola.elisabeta.rosca@gmail.com
        </a>

      </div>

    </section>
  );
}

export default Contact;