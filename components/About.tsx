export default function About() {
  return (
    <>
      <section
        id="about"
        className="my-120 first:mt-0 last:mb-0 md:my-200 relative"
        aria-labelledby="about-title"
        data-section=""
        data-reveal="about"
      >
        <div className="page-container">
          <div className="relative -mx-30 md:absolute md:mx-0">
            <figure className="transition-none relative overflow-hidden proportional-280/320 md:proportional-700/935 md:w-935 bg-grey-dark-2" aria-hidden="true">
              <img src="/images/about-interior.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            </figure>
            <figure className="transition-none absolute overflow-hidden proportional-215/160 left-40 top-150 w-185 md:proportional-555/415 md:left-245 md:top-420 md:w-415 bg-grey-dark-2" aria-hidden="true">
              <img src="/images/about-grill.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            </figure>
          </div>
          <div
            className="transition-none md:relative md:pt-230"
            data-reveal-part="content-container"
          >
            <div className="about-card mt-30 bg-black md:mt-0 md:ml-auto md:mr-80 md:pl-110 md:pt-110 md:w-550">
              <h2
                id="about-title"
                className="about-title transition-none uppercase text-gold relative text-44"
                data-reveal-part="headline"
              >
                About Us
              </h2>
              <div
                className="rich-text transition-none mt-30 md:mt-40"
                data-reveal-part="content"
              >
                <p>
                  <strong>Great Food. Great Moments. Always Majestic.</strong>
                </p>
                <p>
                  At Majestic Restaurant, we bring together the rich, authentic
                  flavours of Arabic and Kerala cuisine for a memorable dining
                  experience. Every dish is prepared with care, authentic flavours
                  and a passion for good food.
                </p>
                <p>
                  <strong>Come hungry. Leave happy. Make every moment Majestic.</strong>
                </p>
                <h3 className="text-gold mt-30">Visit Us</h3>
                <p>
                  Valanchery – Vettichira, Kerala
                  <br />
                  +91 99469 71515
                  <br />
                  +91 99467 16716
                </p>
                <p>
                  <strong>Majestic Restaurant – Great Food. Great Moments. Always Majestic.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          className="hidden md:block md:absolute md:top-0 md:left-0 md:h-830 md:w-140 md:mt-600"
          aria-hidden="true"
        >
          <span className="bg-maroon rounded-circle md:block md:absolute md:top-0 md:right-0 md:blur-10 md:h-28 md:w-7"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-10 md:h-19 md:right-40 md:top-120 md:w-18"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-6 md:h-28 md:right-60 md:top-240 md:w-12"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-10 md:h-17 md:right-55 md:top-300 md:w-11"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-10 md:h-45 md:right-30 md:top-490 md:w-27"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:bottom-0 md:left-0 md:blur-21 md:h-45 md:w-27"></span>
        </div>
      </section>
    </>
  )
}
