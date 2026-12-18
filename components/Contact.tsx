'use client'
import { useEffect, useState } from "react";
export default function Contact() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <>
      <section
        id="contact"
        className="my-120 first:mt-0 last:mb-0 md:my-200 relative"
        aria-labelledby="contact-title"
        data-section=""
        data-reveal="contact"
      >
        <div className="page-container">
          <div className="relative">
            <div
              className="transition-none bg-grey-dark-15 -mx-30 z-1 md:absolute md:mx-0 md:right-0 md:top-150 md:w-895"
              data-contact-map=""
              data-reveal-part="map"
              data-parallax="-1"
              style={{
                translate: "none",
                rotate: "none",
                scale: "none",
                transform: "translate(0px, 0px)",
              }}
            >
              <div
                id="contact-map"
                className="proportional-260/320 md:proportional-530/895"
                data-map=""
                data-lat="10.8505"
                data-lng="76.0156"
                data-name="Majestic Restaurant"
                data-venue="Majestic Restaurant"
              ></div>
            </div>
            <div
              className="transition-none bg-grey-dark-2 -mx-30 p-30 md:mx-0 md:pt-60 md:pr-200 md:pb-60 md:pl-75 md:w-630"
              data-contact-text=""
              data-reveal-part="content-container"
            >
              <h2
                id="contact-title"
                className="contact-title transition-none uppercase text-gold relative text-44 md:ml-40"
                data-reveal-part="headline"
              >
                Contact
              </h2>
              <div className="transition-none" data-reveal-part="content">
                <div className="mt-40 flex md:mt-50">
                  <div className="mr-10 w-15 md:mr-20 md:w-20">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="text-gold"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M25,0a14,14,0,0,0-2.34,27.89v19.3l1.61,2.42a.88.88,0,0,0,1.46,0l1.61-2.42V27.89A14,14,0,0,0,25,0Zm0,23.44a9.38,9.38,0,1,1,9.38-9.38A9.39,9.39,0,0,1,25,23.44ZM25,7.81a6.26,6.26,0,0,0-6.25,6.25,1.56,1.56,0,1,0,3.12,0A3.13,3.13,0,0,1,25,10.94a1.57,1.57,0,0,0,0-3.13Z"></path>
                      </svg>
                    </svg>
                  </div>
                  <div className="rich-text flex-1 text-white *:leading-1.6">
                    <p data-address="">
                      Vettichira, Kurumbathur
                      <br />
                      Keralam 676552
                      <br />
                      Located in Vettichira, Kurumbathur
                    </p>
                  </div>
                </div>
                <div className="mt-30 flex">
                  <div className="mr-10 w-15 md:mr-20 md:w-20">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="text-gold"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M25,2.5A22.5,22.5,0,1,0,47.5,25,22.5,22.5,0,0,0,25,2.5Zm0,40.65A18.15,18.15,0,1,1,43.15,25,18.14,18.14,0,0,1,25,43.15Zm5.61-9.48L22.9,28.08a1.1,1.1,0,0,1-.44-.88V12.3a1.09,1.09,0,0,1,1.09-1.09h2.9a1.09,1.09,0,0,1,1.09,1.09V25.15l6.06,4.41a1.1,1.1,0,0,1,.24,1.53l-1.71,2.35a1.08,1.08,0,0,1-1.52.23Z"></path>
                      </svg>
                    </svg>
                  </div>
                  <div className="rich-text flex-1 text-white *:leading-1.6">
                    <p data-hours="">
                      <span className="text-tan">Daily:</span> 11 AM – 12:30 AM
                    </p>
                  </div>
                </div>
                <div className="mt-30 flex">
                  <div className="mr-10 w-15 md:mr-20 md:w-20">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="text-gold"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M44.4,4.5,36.11,2.59a4,4,0,0,0-4.6,2.34l-3.82,8.93a4,4,0,0,0,1.15,4.69l3.52,2.88A27.41,27.41,0,0,1,21.43,32.35l-2.88-3.52a4,4,0,0,0-4.7-1.15L4.92,31.51a4,4,0,0,0-2.34,4.6l1.9,8.28a4,4,0,0,0,3.93,3.13A39.1,39.1,0,0,0,47.53,8.42,4,4,0,0,0,44.4,4.5ZM8.58,43.3l-1.84-8,8.64-3.7,4.9,6C29,33.53,33.53,29,37.61,20.28l-6-4.9,3.7-8.64,8,1.84A34.88,34.88,0,0,1,8.58,43.3Z"></path>
                      </svg>
                    </svg>
                  </div>
                  <div className="rich-text flex-1 text-white *:leading-1.6">
                    <p>
                      <a href="tel:099467-15715" data-contact-link="">
                        099467 15715
                      </a>
                    </p>
                  </div>
                </div>
                <div className="mt-40 flex">
                  <div className="shrink-0 mr-10 w-15 md:mr-20 md:w-20">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="text-gold"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M25,3.13c-13.8,0-25,9.09-25,20.31A18,18,0,0,0,5.17,35.77,24.64,24.64,0,0,1,.64,42.92a2.34,2.34,0,0,0,1.71,3.95,23.68,23.68,0,0,0,13.58-4.52A30.11,30.11,0,0,0,25,43.75c13.81,0,25-9.09,25-20.31S38.81,3.13,25,3.13Zm0,35.93a25.41,25.41,0,0,1-7.65-1.18l-2.22-.7-1.9,1.34a21.13,21.13,0,0,1-5.62,2.84,24.39,24.39,0,0,0,2-3.93l1-2.74-2-2.13a13.43,13.43,0,0,1-3.89-9.12C4.69,14.83,13.8,7.81,25,7.81s20.31,7,20.31,15.63S36.2,39.06,25,39.06Z"></path>
                      </svg>
                    </svg>
                  </div>
                  <div className="flex-1 text-white">
                    <h5 className="font-secondary text-gold uppercase mt-5">
                      Message Us
                    </h5>
                    <form
                      data-contact-form=""
                      data-sending="Sending…"
                      method="post"
                      name="contact"
                      noValidate
                    >
                      <div hidden>
                        <input type="hidden" name="form-name" value="contact" />
                        <input
                          type="hidden"
                          name="subject"
                          value="Message From ADCK Website"
                          data-remove-prefix=""
                        />
                        <label>
                          Leave this empty{" "}
                          <input
                            name="bot-field"
                            tabIndex="-1"
                            autoComplete="off"
                          />
                        </label>
                      </div>
                      <p className="leading-1.6">
                        <span className="relative">
                          <input
                            type="text"
                            name="full-name"
                            placeholder="Name"
                            aria-label="Name"
                            autoComplete="name"
                            required
                            className="mt-20 w-full md:mt-15 aria-invalid:border-red forced-colors:aria-invalid:border-highlight"
                            data-contact-field=""
                          />
                        </span>
                        <br />
                        <span className="relative">
                          <input
                            type="tel"
                            name="phone-number"
                            placeholder="Phone Number"
                            aria-label="Phone Number"
                            autoComplete="tel"
                            pattern="\\s*\\+?(\\([0-9]+\\)|[0-9])([ .\\/\\-]*(\\([0-9]+\\)|[0-9]))*\\s*"
                            required
                            className="mt-20 w-full md:mt-15 aria-invalid:border-red forced-colors:aria-invalid:border-highlight"
                            data-contact-field=""
                          />
                        </span>
                        <br />
                        <span className="relative">
                          <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            aria-label="Email Address"
                            autoComplete="email"
                            required
                            className="mt-20 w-full md:mt-15 aria-invalid:border-red forced-colors:aria-invalid:border-highlight"
                            data-contact-field=""
                          />
                        </span>
                        <br />
                        <span className="relative">
                          <textarea
                            name="message"
                            placeholder="Message"
                            aria-label="Message"
                            required
                            rows="10"
                            className="mt-20 w-full md:mt-15 aria-invalid:border-red forced-colors:aria-invalid:border-highlight h-100"
                            data-contact-field=""
                          ></textarea>
                        </span>
                        <br />
                        <input
                          type="submit"
                          value="Send Message"
                          className="button inline-block relative overflow-hidden whitespace-nowrap border-solid font-tertiary text-16 tracking-1.45 pt-8 px-20 pb-7 md:text-22 md:tracking-2 md:pt-10 md:px-30 md:pb-9 cursor-pointer border-gold text-gold hover:bg-gold hover:text-black hover-active:bg-tan hover-active:border-tan hover-active:text-black mt-30 md:mt-40"
                          data-variant="input"
                        />
                      </p>
                      <div
                        id="contact-status"
                        className="text-red-light text-14 leading-1.3 mt-30 empty:mt-0 tone-sent:text-tan"
                        aria-live="polite"
                        data-contact-status=""
                        data-message-sent="Thanks! Your message is on its way, and we’ll get back to you soon."
                        data-message-failed="Your message couldn't be sent. Please call 099467 15715 or email contact@adcraftandkitchen.com."
                      ></div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="hidden md:block md:absolute md:top-0 md:right-0 md:h-965 md:w-190 md:-mt-175"
          aria-hidden="true"
        >
          <span className="bg-maroon rounded-circle md:block md:absolute md:top-0 md:blur-10 md:h-25 md:right-40 md:w-12"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-21 md:h-50 md:right-55 md:top-175 md:w-38"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:right-0 md:blur-56 md:h-14 md:top-240 md:w-23"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute ember-turn-back md:blur-6 md:h-36 md:right-60 md:top-430 md:w-15"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:left-0 md:blur-10 md:h-33 md:top-815 md:w-28"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute ember-turn md:bottom-0 md:blur-16 md:h-15 md:right-40 md:w-38"></span>
        </div>
        <template data-map-popup="">
          <div className="bg-white text-center">
            <h3 className="uppercase text-grey-dark-2 leading-0.8">
              Majestic Restaurant
            </h3>
            <div className="rich-text text-black mt-10 text-11 md:text-12 *:leading-1.3">
              <p>
                Vettichira, Kurumbathur
                <br />
                Keralam 676552
                <br />
                Located inside of{" "}
                <a
                  href="https://maps.google.com/?cid=2860167515254557272"
                  target="_blank"
                  rel="noopener"
                  className="hover:text-black hover-active:text-gold"
                >
                  Able Baker Brewing
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </div>
        </template>
      </section>
    </>
  )
}
