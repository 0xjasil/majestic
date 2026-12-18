export default function TheBrewery() {
  return (
    <>
      <section
        id="the-brewery"
        className="my-120 first:mt-0 last:mb-0 md:my-200 relative"
        aria-labelledby="the-brewery-title"
        data-section=""
      >
        <div className="page-container">
          <div className="relative -mx-30 md:mx-0" data-reveal="brewery-images">
            <figure
              className="transition-none relative mx-auto overflow-hidden proportional-200/280 w-330 md:proportional-635/890 md:w-890"
              data-brewery-large-image=""
              data-reveal-part="large-image"
            >
              <img
                src="https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=800&fit=max&auto=format"
                srcSet="https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/cf5fe91e9e3f260036410eb82bcc0fd378c0534f-1425x1015.jpg?w=1425&fit=max&auto=format 1425w"
                sizes="(min-width: 56.25em) 55.625vw, 88vw"
                width="1425"
                height="1015"
                alt="Row of stainless steel fermentation tanks along an orange floor inside the Able Baker brewery"
                loading="lazy"
                decoding="async"
                className="transition-opacity duration-slow fade-pending:opacity-0 fade-pending:transition-none absolute inset-0 w-full h-full object-cover"
                data-image=""
                data-fade-in=""
                data-parallax="-0.5"
                style={{
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              />
            </figure>
            <figure
              className="transition-none absolute overflow-hidden proportional-120/180 right-0 top-140 w-210 md:proportional-310/470 md:top-205 md:w-470"
              data-reveal-part="small-image"
              data-parallax="1"
              style={{
                translate: "none",
                rotate: "none",
                scale: "none",
                transform: "translate(0px, 0px)",
              }}
            >
              <img
                src="https://cdn.sanity.io/images/mao4npwn/production/e39fac9b48d67237b89f5f1c021955d62a4ad372-750x495.jpg?w=750&fit=max&auto=format"
                srcSet="https://cdn.sanity.io/images/mao4npwn/production/e39fac9b48d67237b89f5f1c021955d62a4ad372-750x495.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/e39fac9b48d67237b89f5f1c021955d62a4ad372-750x495.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/e39fac9b48d67237b89f5f1c021955d62a4ad372-750x495.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/e39fac9b48d67237b89f5f1c021955d62a4ad372-750x495.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/e39fac9b48d67237b89f5f1c021955d62a4ad372-750x495.jpg?w=750&fit=max&auto=format 750w"
                sizes="(min-width: 56.25em) 29.375vw, 56vw"
                width="750"
                height="495"
                alt="Able Baker Brewing Company storefront with its open front and railed patio"
                loading="lazy"
                decoding="async"
                className="transition-opacity duration-slow fade-pending:opacity-0 fade-pending:transition-none absolute inset-0 w-full h-full object-cover"
                data-image=""
                data-fade-in=""
              />
            </figure>
            <div
              className="transition-none bg-gold relative z-1 flex items-center justify-center proportional-210/235 w-275 md:proportional-210/230 md:left-310 md:-mb-145 md:-top-145 md:w-230"
              data-reveal-part="logo"
            >
              <img
                src="/Majestic Crown Gold Emblem.png"
                alt="Majestic Restaurant"
                className="w-160 md:w-140 h-auto"
              />
            </div>
            <div
              className="transition-none bg-tan hidden absolute z-below origin-left md:block md:proportional-335/235 md:left-120 md:-top-50 md:w-235"
              data-reveal-part="shape"
            ></div>
          </div>
          <div
            className="mt-40 relative md:ml-375 md:mr-285"
            data-reveal="brewery-content"
          >
            <h2
              id="the-brewery-title"
              className="brewery-title transition-none uppercase text-gold relative text-44"
              data-reveal-part="headline"
            >
              Our Locations
            </h2>
            <div
              className="rich-text transition-none mt-30 md:mt-40"
              data-reveal-part="content"
            >
              <p>
                Majestic Restaurant has four locations across Kerala. Visit us
                in Valanchery, Vettichira, Kodumudi or Valiyakunnu.
              </p>
              <p>
                Our Vettichira location is at Kurumbathur, Keralam 676552. All
                locations are open daily from 11:00 AM to 12:30 AM.
              </p>
            </div>
            <div
              className="transition-none mt-40 text-center md:text-left md:mt-45 md:flex md:items-center"
              data-brewery-buttons=""
              data-reveal-part="buttons"
            >
              <div className="md:inline-block">
                <a
                  href="tel:09946715715"
                  className="button inline-block relative overflow-hidden whitespace-nowrap border-solid font-tertiary text-16 tracking-1.45 pt-8 px-20 pb-7 md:text-22 md:tracking-2 md:pt-10 md:px-30 md:pb-9 border-gold text-gold hover:text-black hover-active:border-tan hover-active:text-black"
                >
                  <span className="relative z-1">Call 099467 15715</span>{" "}
                </a>
              </div>
              <div className="mt-40 md:inline-block md:mt-0 md:ml-40">
                <a
                  href="#contact"
                  className="button underline-link inline-flex relative overflow-hidden whitespace-nowrap font-secondary text-gold text-12 tracking-1 pb-5 transition-color duration-slow md:text-14 md:pb-6 hover:text-white hover-active:text-tan"
                  data-variant="underline"
                >
                  <span className="uppercase">View Locations</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          className="hidden md:block md:absolute md:top-0 md:left-0 md:h-830 md:w-140 md:mt-190"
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
