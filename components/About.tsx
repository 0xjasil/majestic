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
            <figure
              className="transition-none relative overflow-hidden proportional-280/320 md:proportional-700/935 md:w-935"
              data-reveal-part="large-image"
            >
              <img
                src="https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=800&fit=max&auto=format"
                srcSet="https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/56ed6e0189b0beabf069f5fbc34180dcdbeb8800-1495x1120.jpg?w=1495&fit=max&auto=format 1495w"
                sizes="(min-width: 56.25em) 58.4375vw, 100vw"
                width="1495"
                height="1120"
                alt="Shared plates from above: loaded nachos, chips with elote, glazed wings, tacos, a topped hot dog and crispy cauliflower"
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
                data-loaded=""
              />
            </figure>
            <figure
              className="transition-none absolute overflow-hidden proportional-215/160 left-40 top-150 w-185 md:proportional-555/415 md:left-245 md:top-420 md:w-415"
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
                src="https://cdn.sanity.io/images/mao4npwn/production/9e1118ad4b7f4b5f7a146946a19145ec3db085b9-665x890.jpg?w=665&fit=max&auto=format"
                srcSet="https://cdn.sanity.io/images/mao4npwn/production/9e1118ad4b7f4b5f7a146946a19145ec3db085b9-665x890.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/9e1118ad4b7f4b5f7a146946a19145ec3db085b9-665x890.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/9e1118ad4b7f4b5f7a146946a19145ec3db085b9-665x890.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/9e1118ad4b7f4b5f7a146946a19145ec3db085b9-665x890.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/9e1118ad4b7f4b5f7a146946a19145ec3db085b9-665x890.jpg?w=665&fit=max&auto=format 665w"
                sizes="(min-width: 56.25em) 25.9375vw, 49.3333vw"
                width="665"
                height="890"
                alt="Two paper boats of glazed chicken wings with green onion and a side of ranch"
                loading="lazy"
                decoding="async"
                className="transition-opacity duration-slow fade-pending:opacity-0 fade-pending:transition-none absolute inset-0 w-full h-full object-cover"
                data-image=""
                data-fade-in=""
                data-loaded=""
              />
            </figure>
            <img
              src="/Majestic Crown Gold Emblem.png"
              alt="Majestic Restaurant"
              style={{ width: "60px", height: "auto" }}
            />
          </div>
          <div
            className="transition-none md:relative md:pt-230"
            data-reveal-part="content-container"
          >
            <div className="mt-30 bg-black md:mt-0 md:ml-auto md:mr-80 md:pl-110 md:pt-110 md:w-550">
              <h2
                id="about-title"
                className="about-title transition-none uppercase text-gold relative text-44"
                data-reveal-part="headline"
              >
                Who We Are
              </h2>
              <div
                className="rich-text transition-none mt-30 md:mt-40"
                data-reveal-part="content"
              >
                <p>
                  When we opened{" "}
                  <a
                    href="https://595craftandkitchen.com/"
                    target="_blank"
                    rel="noopener"
                  >
                    <strong>595 Craft and Kitchen</strong>
                    <span className="visually-hidden" data-new-tab-note="">
                      {" "}
                      (opens in a new tab)
                    </span>
                  </a>{" "}
                  in June 2017, our vision was to create an unassuming watering
                  hole for the locals. In a town with endless options for bars
                  and lounges, we found it challenging to find a friendly bar
                  with a solid craft beer list, good food, and
                  non-gaming/non-smoking. We wanted to provide friends and
                  neighbors alike with the original form of social networking; a
                  fun easy going bar, and a cold pint. Our staunch belief in
                  providing exceptional quality products with friendly service
                  in a clean and welcoming setting has helped us earn the
                  reputation among the locals as one of the best hidden gems in
                  Las Vegas.
                </p>
                <p>
                  <span className="text-tan">
                    <strong>Majestic Restaurant</strong>
                  </span>{" "}
                  is the culmination of giving our best to the community by
                  providing great food, service, and atmosphere. Tucked inside
                  one of the premier breweries in Nevada, this collaboration
                  project allows us another opportunity to create a memorable
                  setting for you to catch up with friends and make new ones
                  over tasty bites and a refreshing beer.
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
