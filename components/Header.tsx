export default function Header() {
  return (
    <>
      <header
        className="header group/header fixed top-0 left-0 z-5 w-full data-compact:bg-grey-dark-15"
        data-header=""
        data-astro-transition-persist="header"
        style={{
          transition: "none",
          opacity: "1",
          translate: "none",
          rotate: "none",
          scale: "none",
          transform: "none",
        }}
      >
        <div className="flex justify-between items-center h-80 px-30 transition-height duration-compact group-data-compact/header:h-60 md:h-170 md:px-40 md:group-data-compact/header:h-80">
          <div className="flex items-center">
            <h1 data-logo-wrapper="true">
              <a
                href="/"
                className="block relative text-0 text-tan w-75 hover:text-gold hover-active:text-tan md:w-160"
                data-header-logo=""
              >
                <img
                  src="/Majestic Crown Gold Emblem.png"
                  alt="Majestic Restaurant"
                  style={{ width: "60px", height: "auto" }}
                />
                <span className="visually-hidden">Majestic Restaurant</span>
              </a>
            </h1>
            <nav
              className="md:relative hidden md:block md:ml-50 md:-mt-50 md:transition-margin-top md:duration-compact md:group-data-compact/header:-mt-5"
              aria-label="Main"
              data-nav="header"
            >
              <ul className="leading-none m-0">
                <li className="md:inline-block md:my-0 md:mr-0 md:ml-45 md:first:ml-0">
                  <a
                    href="/"
                    className="inline-block font-primary uppercase text-white md:text-22 md:py-25 md:current:text-gold md:hover:text-gold md:hover-active:text-tan"
                    aria-current="page"
                  >
                    Home
                  </a>
                </li>{" "}
                <li className="md:inline-block md:my-0 md:mr-0 md:ml-45 md:first:ml-0">
                  <a
                    href="/#menu"
                    className="inline-block font-primary uppercase text-white md:text-22 md:py-25 md:current:text-gold md:hover:text-gold md:hover-active:text-tan"
                  >
                    Menu
                  </a>
                </li>{" "}
                <li className="md:inline-block md:my-0 md:mr-0 md:ml-45 md:first:ml-0">
                  <a
                    href="/#about"
                    className="inline-block font-primary uppercase text-white md:text-22 md:py-25 md:current:text-gold md:hover:text-gold md:hover-active:text-tan"
                  >
                    About
                  </a>
                </li>{" "}
                <li className="md:inline-block md:my-0 md:mr-0 md:ml-45 md:first:ml-0">
                  <a
                    href="/#the-brewery"
                    className="inline-block font-primary uppercase text-white md:text-22 md:py-25 md:current:text-gold md:hover:text-gold md:hover-active:text-tan"
                  >
                    Locations
                  </a>
                </li>{" "}
                <li className="md:inline-block md:my-0 md:mr-0 md:ml-45 md:first:ml-0">
                  <a
                    href="/#faq"
                    className="inline-block font-primary uppercase text-white md:text-22 md:py-25 md:current:text-gold md:hover:text-gold md:hover-active:text-tan"
                  >
                    FAQ
                  </a>
                </li>{" "}
                <li className="md:inline-block md:my-0 md:mr-0 md:ml-45 md:first:ml-0">
                  <a
                    href="/#contact"
                    className="inline-block font-primary uppercase text-white md:text-22 md:py-25 md:current:text-gold md:hover:text-gold md:hover-active:text-tan"
                  >
                    Contact
                  </a>
                </li>{" "}
              </ul>
              <span
                className="opacity-0 transition-none bg-gold rounded-circle md:inline-block md:absolute md:left-0 md:bottom-8 md:h-6 md:w-6 md:pointer-events-none"
                data-nav-marker=""
                style={{
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  opacity: "1",
                  transform: "translate(13.7188px, 0px)",
                }}
              ></span>
            </nav>
          </div>
          <div
            className="flex items-center md:-mt-45 md:transition-margin-top md:duration-compact md:group-data-compact/header:mt-0"
            data-header-right=""
          >
            <div
              className="hidden md:block md:mr-50"
              data-social-icons="header"
            >
              <ul className="list-none ml-0 flex leading-0 m-0">
                <li className="inline-block md:my-0 md:mr-0 md:ml-15 md:first:ml-0">
                  <a
                    href="https://www.instagram.com/artsdistrictkitchen/"
                    className="text-0 hover:text-white hover-active:text-gold md:inline-block md:w-22 md:text-tan"
                    target="_blank"
                    rel="noopener"
                    aria-label="Follow On Instagram (opens in a new tab)"
                    data-social-icon=""
                  >
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M25,10.42c4.75,0,5.31,0,7.19.1a9.94,9.94,0,0,1,3.3.61,5.86,5.86,0,0,1,3.38,3.38,10,10,0,0,1,.61,3.3c.09,1.88.1,2.44.1,7.19s0,5.31-.1,7.19a9.94,9.94,0,0,1-.61,3.3,5.72,5.72,0,0,1-1.33,2,5.59,5.59,0,0,1-2,1.33,9.94,9.94,0,0,1-3.3.61c-1.88.09-2.44.1-7.19.1s-5.31,0-7.19-.1a9.94,9.94,0,0,1-3.3-.61,5.59,5.59,0,0,1-2-1.33,5.72,5.72,0,0,1-1.33-2,9.94,9.94,0,0,1-.61-3.3c-.09-1.88-.1-2.44-.1-7.19s0-5.31.1-7.19a10,10,0,0,1,.61-3.3,5.86,5.86,0,0,1,3.38-3.38,9.94,9.94,0,0,1,3.3-.61c1.88-.09,2.44-.1,7.19-.1m0-3.21c-4.83,0-5.44,0-7.34.11a12.86,12.86,0,0,0-4.31.82,9.19,9.19,0,0,0-5.21,5.21,13.13,13.13,0,0,0-.82,4.32c-.09,1.89-.11,2.5-.11,7.33s0,5.44.11,7.33a13.13,13.13,0,0,0,.82,4.32,9.19,9.19,0,0,0,5.21,5.21,12.86,12.86,0,0,0,4.31.82c1.9.09,2.51.11,7.34.11s5.44,0,7.33-.11a12.88,12.88,0,0,0,4.32-.82,9.19,9.19,0,0,0,5.21-5.21,13.13,13.13,0,0,0,.82-4.32c.09-1.89.11-2.5.11-7.33s0-5.44-.11-7.33a13.13,13.13,0,0,0-.82-4.32,9.19,9.19,0,0,0-5.21-5.21,12.88,12.88,0,0,0-4.32-.82c-1.89-.09-2.5-.11-7.33-.11Z"></path>
                        <path d="M25,15.86A9.14,9.14,0,1,0,34.13,25,9.14,9.14,0,0,0,25,15.86Zm0,15.07A5.93,5.93,0,1,1,30.93,25,5.92,5.92,0,0,1,25,30.93Z"></path>
                        <path d="M36.63,15.5a2.14,2.14,0,1,1-2.13-2.13A2.13,2.13,0,0,1,36.63,15.5Z"></path>
                      </svg>
                    </svg>
                  </a>
                </li>
                <li className="inline-block md:my-0 md:mr-0 md:ml-15 md:first:ml-0">
                  <a
                    href="https://www.facebook.com/ArtsDistrictKitchen/"
                    className="text-0 hover:text-white hover-active:text-gold md:inline-block md:w-22 md:text-tan"
                    target="_blank"
                    rel="noopener"
                    aria-label="Like On Facebook (opens in a new tab)"
                    data-social-icon=""
                  >
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M20.29,43.74c0-.31-.05-.63-.05-.94V25H16.39V18.54h3.85c0-1.32,0-2.56,0-3.79a18.92,18.92,0,0,1,.12-2.92,5.9,5.9,0,0,1,5.68-5.32c2.47-.22,4.95-.18,7.49-.25V12.9H29.68c-1.4,0-1.8.34-1.86,1.73s0,2.52,0,3.88h5.81c-.19,2.18-.37,4.24-.56,6.36H27.79V42.8c0,.31,0,.63-.05.94Z"></path>
                      </svg>
                    </svg>
                  </a>
                </li>
                <li className="inline-block md:my-0 md:mr-0 md:ml-15 md:first:ml-0">
                  <a
                    href="https://www.yelp.com/biz/arts-district-kitchen-las-vegas-2"
                    className="text-0 hover:text-white hover-active:text-gold md:inline-block md:w-22 md:text-tan"
                    target="_blank"
                    rel="noopener"
                    aria-label="Review On Yelp (opens in a new tab)"
                    data-social-icon=""
                  >
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path
                          d="M12.65,23.7l8.27,4a1.89,1.89,0,0,1-.37,3.54L11.62,33.5a1.89,1.89,0,0,1-2.34-1.63A16.34,16.34,0,0,1,10,24.79,1.89,1.89,0,0,1,12.65,23.7Z"
                          fillRule="evenodd"
                        ></path>
                        <path
                          d="M16,40.72l6.16-6.84a1.9,1.9,0,0,1,3.3,1.34l-.32,9.19a1.9,1.9,0,0,1-2.21,1.81,16.43,16.43,0,0,1-6.59-2.67A1.9,1.9,0,0,1,16,40.72Z"
                          fillRule="evenodd"
                        ></path>
                        <path
                          d="M30.56,31.62l8.75,2.85a1.89,1.89,0,0,1,1.12,2.61,16.35,16.35,0,0,1-4.37,5.61,1.9,1.9,0,0,1-2.82-.46l-4.88-7.8A1.9,1.9,0,0,1,30.56,31.62Z"
                          fillRule="evenodd"
                        ></path>
                        <path
                          d="M39.45,26l-8.84,2.54a1.89,1.89,0,0,1-2.09-2.88l5.14-7.63a1.91,1.91,0,0,1,2.83-.37,16.48,16.48,0,0,1,4.18,5.76A1.89,1.89,0,0,1,39.45,26Z"
                          fillRule="evenodd"
                        ></path>
                        <path
                          d="M18.79,4.58a26.56,26.56,0,0,0-4.55,1.68,1.9,1.9,0,0,0-.82,2.66l8.65,15a1.89,1.89,0,0,0,3.53-.95V5.65a1.89,1.89,0,0,0-2-1.89A27.53,27.53,0,0,0,18.79,4.58Z"
                          fillRule="evenodd"
                        ></path>
                      </svg>
                    </svg>
                  </a>
                </li>
                <li className="inline-block md:my-0 md:mr-0 md:ml-15 md:first:ml-0">
                  <a
                    href="https://maps.google.com/?cid=3895225896714966161"
                    className="text-0 hover:text-white hover-active:text-gold md:inline-block md:w-22 md:text-tan"
                    target="_blank"
                    rel="noopener"
                    aria-label="Review On Google Business (opens in a new tab)"
                    data-social-icon=""
                  >
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M25.36,22.39v6.26H35.72c-.42,2.69-3.13,7.88-10.36,7.88a11.53,11.53,0,0,1,0-23.06,10.24,10.24,0,0,1,7.28,2.82l5-4.78A17.53,17.53,0,0,0,25.36,6.74a18.26,18.26,0,0,0,0,36.52c10.54,0,17.54-7.41,17.54-17.84a16.48,16.48,0,0,0-.29-3Zm0,0"></path>
                      </svg>
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
            <a
              href="tel:099467-15715"
              className="button inline-block relative overflow-hidden whitespace-nowrap border-solid font-tertiary text-16 tracking-1.45 pt-8 px-20 pb-7 md:text-22 md:tracking-2 md:pt-10 md:px-30 md:pb-9 border-gold text-gold hover:text-black hover-active:border-tan hover-active:text-black"
              data-header-cta="true"
            >
              <span className="relative z-1">099467 15715</span>{" "}
            </a>
            <button
              className="tap-area relative group/button flex justify-center items-center text-0 z-2 ml-20 h-50 w-50 -mr-12 md:hidden"
              type="button"
              aria-label="Toggle Mobile Menu"
              aria-expanded="false"
              aria-controls="mobile-menu"
              data-menu-button=""
            >
              <span
                className="inline-block absolute h-16 w-24"
                data-menu-icon=""
              >
                <span
                  className="block absolute h-2 bg-gold group-aria-expanded/button:bg-black menu-line right-0 top-0 w-full group-aria-expanded/button:w-0"
                  data-line="top"
                ></span>
                <span
                  className="block absolute h-2 bg-gold group-aria-expanded/button:bg-black menu-line left-1/2 top-1/2 w-full group-aria-expanded/button:w-0"
                  data-line="middle"
                ></span>
                <span
                  className="block absolute h-2 bg-gold group-aria-expanded/button:bg-black menu-line left-0 bottom-0 w-full group-aria-expanded/button:w-0"
                  data-line="bottom"
                ></span>
              </span>
              <span
                className="inline-block absolute h-24 w-24"
                data-close-icon=""
              >
                <span
                  className="block absolute h-2 bg-gold group-aria-expanded/button:bg-black close-line left-1/2 top-1/2 w-0 group-aria-expanded/button:w-full"
                  data-line="left"
                ></span>
                <span
                  className="block absolute h-2 bg-gold group-aria-expanded/button:bg-black close-line left-1/2 top-1/2 w-0 group-aria-expanded/button:w-full"
                  data-line="right"
                ></span>
              </span>
            </button>
          </div>
        </div>
        <div
          id="mobile-menu"
          className="mobile-menu group/menu fixed inset-0 z-1 h-0 overflow-hidden opacity-0 overscroll-contain state-open:h-full state-open:opacity-100 md:hidden"
          tabIndex="-1"
          role="dialog"
          aria-label="Menu"
          data-mobile-menu=""
          data-state="closed"
          inert
        >
          <div className="page-container flex flex-col h-full overflow-scroll">
            <div className="mt-20 group-data-compact/header:mt-10">
              <a
                href="tel:099467-15715"
                className="button inline-block relative overflow-hidden whitespace-nowrap border-solid font-tertiary text-16 tracking-1.45 pt-8 px-20 pb-7 md:text-22 md:tracking-2 md:pt-10 md:px-30 md:pb-9 border-black text-black hover:text-gold hover-active:border-grey-dark-3 hover-active:text-gold"
                data-variant="black"
                data-mobile-menu-cta="true"
              >
                <span className="relative z-1">099467 15715</span>{" "}
              </a>
            </div>
            <div className="flex flex-col justify-between flex-1 mt-50 mb-20">
              <div className="text-center">
                <nav aria-label="Mobile" data-nav="mobile-menu">
                  <ul className="leading-none m-0">
                    <li className="block mt-10 mb-0 first:mt-0">
                      <a
                        href="/"
                        className="inline-block font-primary uppercase text-white nav-star text-40 current:text-black hover:text-black hover-active:text-tan"
                        aria-current="page"
                      >
                        Home
                      </a>
                    </li>{" "}
                    <li className="block mt-10 mb-0 first:mt-0">
                      <a
                        href="/#menu"
                        className="inline-block font-primary uppercase text-white nav-star text-40 current:text-black hover:text-black hover-active:text-tan"
                      >
                        Menu
                      </a>
                    </li>{" "}
                    <li className="block mt-10 mb-0 first:mt-0">
                      <a
                        href="/#about"
                        className="inline-block font-primary uppercase text-white nav-star text-40 current:text-black hover:text-black hover-active:text-tan"
                      >
                        About
                      </a>
                    </li>{" "}
                    <li className="block mt-10 mb-0 first:mt-0">
                      <a
                        href="/#the-brewery"
                        className="inline-block font-primary uppercase text-white nav-star text-40 current:text-black hover:text-black hover-active:text-tan"
                      >
                        Locations
                      </a>
                    </li>{" "}
                    <li className="block mt-10 mb-0 first:mt-0">
                      <a
                        href="/#faq"
                        className="inline-block font-primary uppercase text-white nav-star text-40 current:text-black hover:text-black hover-active:text-tan"
                      >
                        FAQ
                      </a>
                    </li>{" "}
                    <li className="block mt-10 mb-0 first:mt-0">
                      <a
                        href="/#contact"
                        className="inline-block font-primary uppercase text-white nav-star text-40 current:text-black hover:text-black hover-active:text-tan"
                      >
                        Contact
                      </a>
                    </li>{" "}
                  </ul>
                </nav>
              </div>
              <div className="mt-20">
                <div data-social-icons="mobile-menu">
                  <ul className="list-none ml-0 flex leading-0 justify-center">
                    <li className="inline-block mx-10 my-0">
                      <a
                        href="https://www.instagram.com/artsdistrictkitchen/"
                        className="text-0 tap-area relative inline-block w-30 text-black hover:text-white hover-active:text-tan"
                        target="_blank"
                        rel="noopener"
                        aria-label="Follow On Instagram (opens in a new tab)"
                        data-social-icon=""
                      >
                        <svg
                          viewBox="0 0 50 50"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 50 50"
                          >
                            <path d="M25,10.42c4.75,0,5.31,0,7.19.1a9.94,9.94,0,0,1,3.3.61,5.86,5.86,0,0,1,3.38,3.38,10,10,0,0,1,.61,3.3c.09,1.88.1,2.44.1,7.19s0,5.31-.1,7.19a9.94,9.94,0,0,1-.61,3.3,5.72,5.72,0,0,1-1.33,2,5.59,5.59,0,0,1-2,1.33,9.94,9.94,0,0,1-3.3.61c-1.88.09-2.44.1-7.19.1s-5.31,0-7.19-.1a9.94,9.94,0,0,1-3.3-.61,5.59,5.59,0,0,1-2-1.33,5.72,5.72,0,0,1-1.33-2,9.94,9.94,0,0,1-.61-3.3c-.09-1.88-.1-2.44-.1-7.19s0-5.31.1-7.19a10,10,0,0,1,.61-3.3,5.86,5.86,0,0,1,3.38-3.38,9.94,9.94,0,0,1,3.3-.61c1.88-.09,2.44-.1,7.19-.1m0-3.21c-4.83,0-5.44,0-7.34.11a12.86,12.86,0,0,0-4.31.82,9.19,9.19,0,0,0-5.21,5.21,13.13,13.13,0,0,0-.82,4.32c-.09,1.89-.11,2.5-.11,7.33s0,5.44.11,7.33a13.13,13.13,0,0,0,.82,4.32,9.19,9.19,0,0,0,5.21,5.21,12.86,12.86,0,0,0,4.31.82c1.9.09,2.51.11,7.34.11s5.44,0,7.33-.11a12.88,12.88,0,0,0,4.32-.82,9.19,9.19,0,0,0,5.21-5.21,13.13,13.13,0,0,0,.82-4.32c.09-1.89.11-2.5.11-7.33s0-5.44-.11-7.33a13.13,13.13,0,0,0-.82-4.32,9.19,9.19,0,0,0-5.21-5.21,12.88,12.88,0,0,0-4.32-.82c-1.89-.09-2.5-.11-7.33-.11Z"></path>
                            <path d="M25,15.86A9.14,9.14,0,1,0,34.13,25,9.14,9.14,0,0,0,25,15.86Zm0,15.07A5.93,5.93,0,1,1,30.93,25,5.92,5.92,0,0,1,25,30.93Z"></path>
                            <path d="M36.63,15.5a2.14,2.14,0,1,1-2.13-2.13A2.13,2.13,0,0,1,36.63,15.5Z"></path>
                          </svg>
                        </svg>
                      </a>
                    </li>
                    <li className="inline-block mx-10 my-0">
                      <a
                        href="https://www.facebook.com/ArtsDistrictKitchen/"
                        className="text-0 tap-area relative inline-block w-30 text-black hover:text-white hover-active:text-tan"
                        target="_blank"
                        rel="noopener"
                        aria-label="Like On Facebook (opens in a new tab)"
                        data-social-icon=""
                      >
                        <svg
                          viewBox="0 0 50 50"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 50 50"
                          >
                            <path d="M20.29,43.74c0-.31-.05-.63-.05-.94V25H16.39V18.54h3.85c0-1.32,0-2.56,0-3.79a18.92,18.92,0,0,1,.12-2.92,5.9,5.9,0,0,1,5.68-5.32c2.47-.22,4.95-.18,7.49-.25V12.9H29.68c-1.4,0-1.8.34-1.86,1.73s0,2.52,0,3.88h5.81c-.19,2.18-.37,4.24-.56,6.36H27.79V42.8c0,.31,0,.63-.05.94Z"></path>
                          </svg>
                        </svg>
                      </a>
                    </li>
                    <li className="inline-block mx-10 my-0">
                      <a
                        href="https://www.yelp.com/biz/arts-district-kitchen-las-vegas-2"
                        className="text-0 tap-area relative inline-block w-30 text-black hover:text-white hover-active:text-tan"
                        target="_blank"
                        rel="noopener"
                        aria-label="Review On Yelp (opens in a new tab)"
                        data-social-icon=""
                      >
                        <svg
                          viewBox="0 0 50 50"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 50 50"
                          >
                            <path
                              d="M12.65,23.7l8.27,4a1.89,1.89,0,0,1-.37,3.54L11.62,33.5a1.89,1.89,0,0,1-2.34-1.63A16.34,16.34,0,0,1,10,24.79,1.89,1.89,0,0,1,12.65,23.7Z"
                              fillRule="evenodd"
                            ></path>
                            <path
                              d="M16,40.72l6.16-6.84a1.9,1.9,0,0,1,3.3,1.34l-.32,9.19a1.9,1.9,0,0,1-2.21,1.81,16.43,16.43,0,0,1-6.59-2.67A1.9,1.9,0,0,1,16,40.72Z"
                              fillRule="evenodd"
                            ></path>
                            <path
                              d="M30.56,31.62l8.75,2.85a1.89,1.89,0,0,1,1.12,2.61,16.35,16.35,0,0,1-4.37,5.61,1.9,1.9,0,0,1-2.82-.46l-4.88-7.8A1.9,1.9,0,0,1,30.56,31.62Z"
                              fillRule="evenodd"
                            ></path>
                            <path
                              d="M39.45,26l-8.84,2.54a1.89,1.89,0,0,1-2.09-2.88l5.14-7.63a1.91,1.91,0,0,1,2.83-.37,16.48,16.48,0,0,1,4.18,5.76A1.89,1.89,0,0,1,39.45,26Z"
                              fillRule="evenodd"
                            ></path>
                            <path
                              d="M18.79,4.58a26.56,26.56,0,0,0-4.55,1.68,1.9,1.9,0,0,0-.82,2.66l8.65,15a1.89,1.89,0,0,0,3.53-.95V5.65a1.89,1.89,0,0,0-2-1.89A27.53,27.53,0,0,0,18.79,4.58Z"
                              fillRule="evenodd"
                            ></path>
                          </svg>
                        </svg>
                      </a>
                    </li>
                    <li className="inline-block mx-10 my-0">
                      <a
                        href="https://maps.google.com/?cid=3895225896714966161"
                        className="text-0 tap-area relative inline-block w-30 text-black hover:text-white hover-active:text-tan"
                        target="_blank"
                        rel="noopener"
                        aria-label="Review On Google Business (opens in a new tab)"
                        data-social-icon=""
                      >
                        <svg
                          viewBox="0 0 50 50"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 50 50"
                          >
                            <path d="M25.36,22.39v6.26H35.72c-.42,2.69-3.13,7.88-10.36,7.88a11.53,11.53,0,0,1,0-23.06,10.24,10.24,0,0,1,7.28,2.82l5-4.78A17.53,17.53,0,0,0,25.36,6.74a18.26,18.26,0,0,0,0,36.52c10.54,0,17.54-7.41,17.54-17.84a16.48,16.48,0,0,0-.29-3Zm0,0"></path>
                          </svg>
                        </svg>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div
            className="mobile-menu-panel bg-gold absolute top-0 bottom-0 h-full w-1/2 z-below left-0"
            data-panel="1"
          ></div>
          <div
            className="mobile-menu-panel bg-gold absolute top-0 bottom-0 h-full w-1/2 z-below right-0"
            data-panel="2"
          ></div>
        </div>
      </header>
      <div data-content=""></div>
    </>
  )
}
