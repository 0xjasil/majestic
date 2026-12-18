const FEED_IMAGES = [
  "/images/hero-mandi.jpg",
  "/images/hero-biryani.jpg",
  "/images/about-grill.jpg",
  "/images/about-interior.jpg",
];

const FEED_COLUMNS = [
  "transition-none anchor-none w-187.5 md:w-235 md:ml-180 md:mt-115",
  "transition-none anchor-none w-187.5 md:w-235 mt-80 md:mt-230",
  "transition-none anchor-none w-187.5 md:w-235 hidden md:block",
  "transition-none anchor-none w-187.5 md:w-235 hidden md:block md:mt-115",
];

export default function Feed() {
  return (
    <>
      <section
        id="feed"
        className="my-120 first:mt-0 last:mb-0 md:my-200 relative"
        aria-labelledby="feed-title"
        data-section=""
      >
        <div className="page-container">
          <div
            className="transition-none anchor-none flex flex-col items-start md:flex-row md:items-stretch md:justify-between md:ml-390 md:mr-170"
          >
            <h2
              id="feed-title"
              className="feed-title uppercase text-gold text-44 -mt-8 md:relative md:text-right md:-mt-4"
            >
              Fresh From The Kitchen
            </h2>
            <a
              href="https://www.instagram.com/artsdistrictkitchen/"
              className="button inline-block relative overflow-hidden whitespace-nowrap border-solid font-tertiary text-16 tracking-1.45 pt-8 px-20 pb-7 md:text-22 md:tracking-2 md:pt-10 md:px-30 md:pb-9 border-gold text-gold hover:text-black hover-active:border-tan hover-active:text-black mt-20 md:mt-0"
              target="_blank"
              rel="noopener"
            >
              <span className="relative z-1">
                Follow Us{" "}
                <svg
                  viewBox="0 0 50 50"
                  aria-hidden="true"
                  focusable="false"
                  className="hidden md:inline-block md:w-27"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                    <path d="M25,10.42c4.75,0,5.31,0,7.19.1a9.94,9.94,0,0,1,3.3.61,5.86,5.86,0,0,1,3.38,3.38,10,10,0,0,1,.61,3.3c.09,1.88.1,2.44.1,7.19s0,5.31-.1,7.19a9.94,9.94,0,0,1-.61,3.3,5.72,5.72,0,0,1-1.33,2,5.59,5.59,0,0,1-2,1.33,9.94,9.94,0,0,1-3.3.61c-1.88.09-2.44.1-7.19.1s-5.31,0-7.19-.1a9.94,9.94,0,0,1-3.3-.61,5.59,5.59,0,0,1-2-1.33,5.72,5.72,0,0,1-1.33-2,9.94,9.94,0,0,1-.61-3.3c-.09-1.88-.1-2.44-.1-7.19s0-5.31.1-7.19a10,10,0,0,1,.61-3.3,5.86,5.86,0,0,1,3.38-3.38,9.94,9.94,0,0,1,3.3-.61c1.88-.09,2.44-.1,7.19-.1m0-3.21c-4.83,0-5.44,0-7.34.11a12.86,12.86,0,0,0-4.31.82,9.19,9.19,0,0,0-5.21,5.21,13.13,13.13,0,0,0-.82,4.32c-.09,1.89-.11,2.5-.11,7.33s0,5.44.11,7.33a13.13,13.13,0,0,0,.82,4.32,9.19,9.19,0,0,0,5.21,5.21,12.86,12.86,0,0,0,4.31.82c1.9.09,2.51.11,7.34.11s5.44,0,7.33-.11a12.88,12.88,0,0,0,4.32-.82,9.19,9.19,0,0,0,5.21-5.21,13.13,13.13,0,0,0,.82-4.32c.09-1.89.11-2.5.11-7.33s0-5.44-.11-7.33a13.13,13.13,0,0,0-.82-4.32,9.19,9.19,0,0,0-5.21-5.21,12.88,12.88,0,0,0-4.32-.82c-1.89-.09-2.5-.11-7.33-.11Z"></path>
                    <path d="M25,15.86A9.14,9.14,0,1,0,34.13,25,9.14,9.14,0,0,0,25,15.86Zm0,15.07A5.93,5.93,0,1,1,30.93,25,5.92,5.92,0,0,1,25,30.93Z"></path>
                    <path d="M36.63,15.5a2.14,2.14,0,1,1-2.13-2.13A2.13,2.13,0,0,1,36.63,15.5Z"></path>
                  </svg>
                </svg>
                <span className="visually-hidden" data-new-tab-note="">
                  {" "}
                  (opens in a new tab)
                </span>
              </span>{" "}
            </a>
          </div>
                    <div className="relative flex -mx-30 mt-50 md:mx-0 md:mt-70">
            {FEED_COLUMNS.map((column, columnIndex) => (
              <div key={columnIndex} className={column}>
                {/* Temporary layout image placeholders */}
                {[0, 1, 2].map((tileIndex) => {
                  const image =
                    FEED_IMAGES[
                      (columnIndex * 3 + tileIndex) % FEED_IMAGES.length
                    ];
                  return (
                    <div
                      key={tileIndex}
                      className="relative overflow-hidden proportional-1/1 bg-grey-dark-2"
                      aria-hidden="true"
                    >
                      <img
                        src={image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            ))}
            <div
              className="transition-none anchor-none absolute z-below origin-left menu-shape proportional-1/1 left-60 -top-20 w-145 md:proportional-325/195 md:bottom-35 md:left-105 md:top-auto md:w-195"
              aria-hidden="true"
            ></div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-grey-dark-19 proportional-110/145 -bottom-20 right-35 w-170 md:proportional-325/425 md:bottom-auto md:-left-20 md:right-auto md:top-250 md:w-425"
              aria-hidden="true"
            ></div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-tan hidden md:block md:proportional-325/195 md:right-170 md:-top-10 md:w-195"
              aria-hidden="true"
            ></div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-grey-dark-08 hidden md:block md:proportional-145/195 md:bottom-55 md:right-130 md:w-195"
              aria-hidden="true"
            ></div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-grey-dark-19 hidden md:block md:proportional-325/425 md:bottom-140 md:-right-20 md:w-425"
              aria-hidden="true"
            ></div>
          </div>
        </div>
<div
          className="hidden md:block md:absolute md:top-0 md:right-0 md:h-965 md:w-190 md:mt-400"
          aria-hidden="true"
        >
          <span className="bg-maroon rounded-circle md:block md:absolute md:top-0 md:blur-10 md:h-25 md:right-40 md:w-12"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-21 md:h-50 md:right-55 md:top-175 md:w-38"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:right-0 md:blur-56 md:h-14 md:top-240 md:w-23"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute ember-turn-back md:blur-6 md:h-36 md:right-60 md:top-430 md:w-15"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:left-0 md:blur-10 md:h-33 md:top-815 md:w-28"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute ember-turn md:bottom-0 md:blur-16 md:h-15 md:right-40 md:w-38"></span>
        </div>
      </section>
    </>
  )
}
