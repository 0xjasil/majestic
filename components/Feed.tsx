'use client'
import { useEffect, useState } from "react";
export default function Feed() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <>
      <section
        id="feed"
        className="my-120 first:mt-0 last:mb-0 md:my-200 relative"
        aria-labelledby="feed-title"
        data-section=""
        data-reveal="feed"
      >
        <div className="page-container">
          <div
            className="transition-none anchor-none flex flex-col items-start md:flex-row md:items-stretch md:justify-between md:ml-390 md:mr-170"
            data-reveal-part="header"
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
          <div
            className="relative flex -mx-30 mt-50 md:mx-0 md:mt-70"
            data-feed=""
          >
            <div
              className="transition-none anchor-none w-187.5 md:w-235 md:ml-180 md:mt-115"
              data-reveal-part="column-1"
            >
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-08">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=1080&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Grilled Cheese & Tomato Soup"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="1080"
                    height="1080"
                    alt="Grilled cheese sandwich dipped into a bowl of tomato soup"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-15">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=1600&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Signature BBQ Pork Bánh Mì"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="2160"
                    height="2160"
                    alt="Hand holding two halves of a pork bánh mì with pickled carrot and cucumber, in front of a blue mural"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-08">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=1600&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Loaded Fries"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="2160"
                    height="2160"
                    alt="A forkful of loaded fries with melted cheese and chili lifted from the pan"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
            </div>
            <div
              className="transition-none anchor-none w-187.5 md:w-235 mt-80 md:mt-230"
              data-reveal-part="column-2"
            >
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-15">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=1080&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Chicharrones"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="1080"
                    height="1080"
                    alt="Bowl of puffed, seasoned chicharrones"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-08">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=1080&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Crispy Cauliflower"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="1080"
                    height="1080"
                    alt="Fingers dipping a crispy cauliflower bite into red sauce"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-15">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=1080&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Diablo Shrimp Tacos"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="1080"
                    height="1080"
                    alt="Grilled shrimp tacos topped with crema and pico de gallo, with a lime wedge"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
            </div>
            <div
              className="transition-none anchor-none w-187.5 md:w-235 hidden md:block"
              data-reveal-part="column-3"
            >
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-08">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=1600&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Beer Brined Wings"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="2160"
                    height="2160"
                    alt="Saucy red chicken wings in a metal bowl beside a pint of Able Baker beer"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-15">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=1080&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Pork Belly Rice Bowl"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="1080"
                    height="1080"
                    alt="Glazed pork belly cubes with green onion over rice"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-08">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=1080&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Elote Salsa & Chips"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="1080"
                    height="1080"
                    alt="Bowl of elote with crema, cotija, chili and cilantro beside tortilla chips"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
            </div>
            <div
              className="transition-none anchor-none w-187.5 md:w-235 hidden md:block md:mt-115"
              data-reveal-part="column-4"
            >
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-15">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=1080&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Pretzel Bites, Wings & More"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="1080"
                    height="1080"
                    alt="Pretzel bites, wings, a dip and a salad on metal trays, from above"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-08">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=1600&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Baja Fish Tacos"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="2160"
                    height="2160"
                    alt="Hand holding two battered fish tacos with slaw, pico de gallo and sauce, in front of a blue mural"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
              <div className="relative overflow-hidden proportional-1/1 bg-grey-dark-15">
                <a
                  href="https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=1080&fit=max&auto=format"
                  className="feed-tile group/tile absolute inset-0"
                  data-caption="Enchilada Burger"
                  data-feed-tile=""
                  aria-haspopup="dialog"
                >
                  <span className="feed-tile-overlay absolute inset-0 z-1 w-full h-full flex justify-center items-center bg-gold-65 opacity-0 group-hover/tile:opacity-100 can-hover:group-active/tile:bg-gold-85">
                    <svg
                      viewBox="0 0 50 50"
                      aria-hidden="true"
                      focusable="false"
                      className="feed-tile-icon w-40 transition-transform-only duration-slow can-hover:group-active/tile:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 50 50"
                      >
                        <path d="M49.7,23.73A27.86,27.86,0,0,0,25,8.33,27.86,27.86,0,0,0,.3,23.73a2.84,2.84,0,0,0,0,2.54A27.86,27.86,0,0,0,25,41.67a27.86,27.86,0,0,0,24.7-15.4A2.84,2.84,0,0,0,49.7,23.73ZM25,37.5A12.5,12.5,0,1,1,37.5,25,12.5,12.5,0,0,1,25,37.5Zm0-20.83a8.25,8.25,0,0,0-2.2.33A4.15,4.15,0,0,1,17,22.8,8.31,8.31,0,1,0,27.2,17,7.83,7.83,0,0,0,25,16.67Z"></path>
                      </svg>
                    </svg>
                  </span>
                  <img
                    src="https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=800&fit=max&auto=format"
                    srcSet="https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
                    sizes="(min-width: 56.25em) 14.6875vw, 50vw"
                    width="1080"
                    height="1080"
                    alt="Burger smothered in red enchilada sauce, topped with cotija, red onion and cilantro"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover backface-hidden"
                    data-image=""
                  />
                </a>
              </div>
            </div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-gold proportional-1/1 left-60 -top-20 w-145 md:proportional-325/195 md:bottom-35 md:left-105 md:top-auto md:w-195"
              data-reveal-part="shape-1"
            ></div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-grey-dark-19 proportional-110/145 -bottom-20 right-35 w-170 md:proportional-325/425 md:bottom-auto md:-left-20 md:right-auto md:top-250 md:w-425"
              data-reveal-part="shape-2"
            ></div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-tan hidden md:block md:proportional-325/195 md:right-170 md:-top-10 md:w-195"
              data-reveal-part="shape-3"
            ></div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-grey-dark-08 hidden md:block md:proportional-145/195 md:bottom-55 md:right-130 md:w-195"
              data-reveal-part="shape-4"
            ></div>
            <div
              className="transition-none anchor-none absolute z-below origin-left bg-grey-dark-19 hidden md:block md:proportional-325/425 md:bottom-140 md:-right-20 md:w-425"
              data-reveal-part="shape-5"
            ></div>
          </div>
        </div>
        <template data-feed-pool="">
<div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Grilled Cheese & Tomato Soup"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/1e6903d49a81f1083b72dcfba40cca59030a6452-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Grilled cheese sandwich dipped into a bowl of tomato soup"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Signature BBQ Pork Bánh Mì"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/ebae5d6715ca61fb03a06e81253b25445027285a-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="Hand holding two halves of a pork bánh mì with pickled carrot and cucumber, in front of a blue mural"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Loaded Fries"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/28fb117d67263e58f0844d8b75c93f5db53f5416-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="A forkful of loaded fries with melted cheese and chili lifted from the pan"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Chicharrones"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/fdf7f62b827a3d5aa24a4ea5ea5ee00b17fba35f-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Bowl of puffed, seasoned chicharrones"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Crispy Cauliflower"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/3131578c1821757696dfbf7d98256e243eaf6fee-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Fingers dipping a crispy cauliflower bite into red sauce"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Diablo Shrimp Tacos"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/678002530235558098f2644786d939b7a62a445b-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Grilled shrimp tacos topped with crema and pico de gallo, with a lime wedge"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Beer Brined Wings"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/956607113983ecd1c214b854ad1877a827977f25-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="Saucy red chicken wings in a metal bowl beside a pint of Able Baker beer"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Pork Belly Rice Bowl"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/203f6040d4cd5dd7024c6bb33d74e52138cbff7b-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Glazed pork belly cubes with green onion over rice"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Elote Salsa & Chips"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/bbbf757a19c01f043ebf453aed42982af7634ba7-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Bowl of elote with crema, cotija, chili and cilantro beside tortilla chips"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Pretzel Bites, Wings & More"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/ad309e35f4e749af4ab88413547fe5278ec2f76c-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Pretzel bites, wings, a dip and a salad on metal trays, from above"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Baja Fish Tacos"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/4e3cc8a1cd176688a3c9f788cb53efe65c071fa3-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="Hand holding two battered fish tacos with slaw, pico de gallo and sauce, in front of a blue mural"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Enchilada Burger"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/82e5103af28c37925940f3c85d5654c1efbab63c-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Burger smothered in red enchilada sauce, topped with cotija, red onion and cilantro"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Chef’s Cobb Salad & Nachos"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/c36647d9bee150e982ae18c4693aa5f5c62613d0-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="A pint of Able Baker beer beside a Cobb salad and a tray of nachos"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Hot Pastrami Sandwich"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/1853b6a64be7bd6ec3aa4ad378a5fe05321ded7b-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Pastrami sandwich piled with melted cheese and pickled red onion"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Garbage Nachos"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/44efaf2d541e32080d8b00a25bd09ba066c83287-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="Loaded nachos topped with guacamole, pico de gallo, crema and chicken"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="BBQ Bacon Burger"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/45353a045fb450c3daf780bfbd584f732bb15241-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="BBQ bacon burger with an onion ring and melted cheddar over fries, a beer behind it"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="In the Kitchen"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/8341de0863f8530d89ca8d10989bffcee1740e2f-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Vegetables tossed in a wok over open flames in a dark kitchen"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Elote Salsa, Made Fresh"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/db2d14b81e5aaa568e10acbf5be89531798a49b7-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Corn salsa tumbling from a mixing bowl into a serving dish in the kitchen"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Chef’s Cobb Salad"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/aa2673a08e568b8205bdc30ef77c8354e30e3691-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Cobb salad close up: soft-boiled eggs, cherry tomatoes, shredded carrot, bacon and blue cheese"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Crispy Chicken Sandwich"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/50527d8c34c4671ea925cf88c41dba858c04e48b-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="Hand holding a glazed crispy chicken sandwich with tomato and lettuce, in front of a blue mural"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=1440&fit=max&auto=format"
            data-caption="Craft Burger"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/927759efa2ddec908311c66bd74dc2832d81aa87-1440x1440.jpg?w=1440&fit=max&auto=format 1440w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1440"
              height="1440"
              alt="Two hands holding a cheeseburger with lettuce and tomato in front of the Able Baker Brewing sign"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Bruschetta Burger"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/3501068b1bb4f10149031ea5fe59c5978f145195-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Burger topped with bruschetta, melted cheese, cotija and basil"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Nachos & Pretzel Bites"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/03d615a41f48b4df0f0d35fcadb090080fef62b0-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="A bowl of nachos with red onion and cilantro beside a pint of beer and pretzel bites"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Onion Ring Bacon Burger"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/3e4e08d69086b0ec53042de9262a393aa47fa00d-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="Hand holding a stacked burger with onion rings, bacon and cheese, in front of a blue mural"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Classic Wedge Salad"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/13127778b353c44fe6d71ee971cdd043f6a5c979-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Wedge salad close up: cherry tomatoes, pickled red onion, blue cheese and pork belly"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=1017&fit=max&auto=format"
            data-caption="Enchilada Fries"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/fcdf3692194a0ae7084d2d44d92b170eb41469b4-1017x1017.jpg?w=1017&fit=max&auto=format 1017w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1017"
              height="1017"
              alt="Fries smothered in enchilada sauce with red onion and cilantro"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Bánh Mì, Made to Order"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/b9cbf514aeb563a40dbab88d0def12dea8dd2afa-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Gloved hands finishing a bánh mì with pickled carrot, cucumber and cilantro"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Pulled Pork Sandwich"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/eaa0f87d4da76edd9c077cb2cad7c5bdc9895d71-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Pulled pork sandwich with slaw beside fries, a cup of sauce and a bottle of Jarritos"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Chicken Rice Bowl"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/659310bda516f4ac9437a25b4791d90f44b8d41d-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="Rice bowl topped with chicken, pico de gallo, green onion and a drizzle of sauce"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Bacon Guacamole Burger"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/9a86a555c77882db8fd3f45fae5c25fc5734f4f5-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="Hand holding a burger with bacon, guacamole and shredded lettuce, in front of a blue mural"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=1080&fit=max&auto=format"
            data-caption="Pretzel Bites & Queso"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/0a77d8f1cdde36034e1266fb1c85026dca2f21b8-1080x1080.jpg?w=1080&fit=max&auto=format 1080w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="1080"
              height="1080"
              alt="A pretzel bite dipped into a bowl of white queso"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
          <div
            data-feed-photo=""
            data-large="https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=1600&fit=max&auto=format"
            data-caption="Craft Burger, Built to Order"
          >
            <img
              src="https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=800&fit=max&auto=format"
              srcSet="https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=800&fit=max&auto=format 800w, https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=960&fit=max&auto=format 960w, https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=1200&fit=max&auto=format 1200w, https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=1600&fit=max&auto=format 1600w, https://cdn.sanity.io/images/mao4npwn/production/ae00c4b739ed7fc99c3d66e74d983cfcde54fc31-2160x2160.jpg?w=2160&fit=max&auto=format 2160w"
              sizes="(min-width: 56.25em) 14.6875vw, 50vw"
              width="2160"
              height="2160"
              alt="Gloved hands setting the top bun on a burger on a cutting board"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover backface-hidden"
              data-image=""
            />
          </div>
        </template>
        <div
          className="hidden cursor-pointer fixed inset-0 z-6"
          role="dialog"
          aria-modal="true"
          aria-label="Photo"
          tabIndex="-1"
          data-feed-lightbox=""
        >
          <div className="absolute inset-0 z-1">
            <div
              className="opacity-0 transition-none absolute top-0 left-0 overflow-hidden proportional-1/1"
              data-lightbox-image-container=""
            >
              <figure className="absolute inset-0 bg-black">
                <img
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  data-lightbox-image=""
                />
              </figure>
            </div>
          </div>
          <div
            className="opacity-0 transition-none absolute inset-0 bg-black/85"
            data-lightbox-bg=""
          ></div>
          <p
            className="opacity-0 transition-none absolute z-2 top-0 left-0 my-0 pt-10 font-secondary uppercase text-center text-white text-12 tracking-1 md:pt-15 md:text-14"
            aria-live="polite"
            data-lightbox-caption=""
          ></p>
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
