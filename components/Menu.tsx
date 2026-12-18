export default function Menu() {
  return (
    <>
      <section
        id="menu"
        className="my-120 first:mt-0 last:mb-0 md:my-200 relative"
        aria-labelledby="menu-title"
        data-section=""
      >
        <div data-reveal="menu-intro">
          <div className="page-container md:flex" data-variant="medium">
            <div className="relative md:mr-70 md:w-705">
              <figure
                className="transition-none relative ml-auto z-1 overflow-hidden proportional-240/185 -mr-10 w-215 md:proportional-605/470 md:mr-0 md:w-470"
                data-reveal-part="primary-image"
                data-menu-intro-image=""
              >
                <img
                  src="https://cdn.sanity.io/images/mao4npwn/production/c876104681a0ae29d0d3af8f7d32acca04c72e2b-750x965.jpg?w=750&fit=max&auto=format"
                  srcSet="https://cdn.sanity.io/images/mao4npwn/production/c876104681a0ae29d0d3af8f7d32acca04c72e2b-750x965.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/c876104681a0ae29d0d3af8f7d32acca04c72e2b-750x965.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/c876104681a0ae29d0d3af8f7d32acca04c72e2b-750x965.jpg?w=480&fit=max&auto=format 480w, https://cdn.sanity.io/images/mao4npwn/production/c876104681a0ae29d0d3af8f7d32acca04c72e2b-750x965.jpg?w=640&fit=max&auto=format 640w, https://cdn.sanity.io/images/mao4npwn/production/c876104681a0ae29d0d3af8f7d32acca04c72e2b-750x965.jpg?w=750&fit=max&auto=format 750w"
                  sizes="(min-width: 56.25em) 29.375vw, 57.3333vw"
                  width="750"
                  height="965"
                  alt="Cheeseburger and fries next to a pint of beer in an Able Baker Brewing glass"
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
                className="transition-none absolute left-0 z-2 overflow-hidden proportional-165/110 -ml-10 top-15 w-135 md:proportional-415/275 md:ml-0 md:top-40 md:w-275"
                data-reveal-part="secondary-image"
                data-parallax="-1"
                style={{
                  translate: "none",
                  rotate: "none",
                  scale: "none",
                  transform: "translate(0px, 0px)",
                }}
              >
                <img
                  src="https://cdn.sanity.io/images/mao4npwn/production/d9cc853aafebc0ffbd7fb337d54fc7e2a8e8ced9-435x660.jpg?w=435&fit=max&auto=format"
                  srcSet="https://cdn.sanity.io/images/mao4npwn/production/d9cc853aafebc0ffbd7fb337d54fc7e2a8e8ced9-435x660.jpg?w=240&fit=max&auto=format 240w, https://cdn.sanity.io/images/mao4npwn/production/d9cc853aafebc0ffbd7fb337d54fc7e2a8e8ced9-435x660.jpg?w=320&fit=max&auto=format 320w, https://cdn.sanity.io/images/mao4npwn/production/d9cc853aafebc0ffbd7fb337d54fc7e2a8e8ced9-435x660.jpg?w=435&fit=max&auto=format 435w"
                  sizes="(min-width: 56.25em) 17.1875vw, 36vw"
                  width="435"
                  height="660"
                  alt="Pork bánh mì with cilantro, jalapeño and pickled carrot on a wooden board"
                  loading="lazy"
                  decoding="async"
                  className="transition-opacity duration-slow fade-pending:opacity-0 fade-pending:transition-none absolute inset-0 w-full h-full object-cover"
                  data-image=""
                  data-fade-in=""
                  data-loaded=""
                />
              </figure>
              <div
                className="transition-none bg-gold absolute origin-left proportional-1/1 left-60 -top-25 w-140 md:left-160 md:-top-60 md:w-310"
                data-reveal-part="shape"
              ></div>
            </div>
            <div className="mt-30 md:flex-1 md:mt-60">
              <h2
                className="menu-intro-title transition-none uppercase text-gold relative z-1 text-40 md:max-w-270"
                data-reveal-part="headline"
              >
                Perfect Pint Partners
              </h2>
              <div
                className="rich-text transition-none mt-30 md:mt-40"
                data-reveal-part="content"
              >
                <p>
                  Majestic Restaurant serves{" "}
                  <em>
                    <span className="text-tan">
                      <strong>pub food with Southeast Asian flavors</strong>
                    </span>
                  </em>{" "}
                  inside Able Baker Brewing in the Las Vegas Arts District. Pair
                  a local beer with our Signature BBQ Pork Bánh Mì, Craft Burger
                  or Baja Fish Tacos.
                </p>
                <p>
                  Our small bites are{" "}
                  <span className="text-tan">
                    <strong>perfect for sharing</strong>
                  </span>{" "}
                  while our sandwiches are hearty enough to satisfy the
                  insatiable. You can enjoy our food the same whether you’re
                  here for a quick lunch or enjoying a casual night out with
                  friends and family.  Be present and talk to each other!
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          className="mt-80 md:mt-100"
          data-reveal="menu-content"
          data-menu-start=""
        >
          <div className="page-container" data-variant="small">
            <div
              className="transition-none flex items-end md:justify-between"
              data-reveal-part="header"
            >
              <h2
                id="menu-title"
                className="uppercase text-gold text-44 w-285 md:text-right md:w-170"
              >
                Menu
              </h2>
            </div>
            <div className="mt-50 md:flex md:mt-80">
              <div className="overflow-hidden -mx-30 no-js:hidden md:ml-0 md:mr-60 md:w-170 md:no-js:block md:no-js:invisible">
                <div
                  className="transition-none scrollbar-none flex items-end -mb-scrollbar overflow-x-auto overflow-y-hidden pb-scrollbar pl-30 pr-30 md:block md:mb-0 md:overflow-visible md:pb-0 md:pl-0 md:pr-0"
                  data-reveal-part="menu-list"
                  role="tablist"
                  aria-labelledby="menu-title"
                  data-menu-tabs=""
                  aria-orientation="vertical"
                >
                  <div
                    className="pr-30 shrink-0 mt-desktop-40 md:pr-0 md:first:mt-0"
                    role="presentation"
                  >
                    <button
                      className="menu-tab focus-visible:outline-inset uppercase font-bold text-left relative overflow-hidden pb-10 text-grey-dark-8 text-18 tracking-1.8 leading-1.2 max-w-155 transition-color duration-slow not-aria-selected:hover:text-white not-aria-selected:hover-active:text-gold aria-selected:text-tan md:pb-0 md:w-full md:text-right md:relative md:text-16 md:max-w-none"
                      type="button"
                      role="tab"
                      id="menu-tab-happy-hour"
                      aria-selected="true"
                      aria-controls="menu-panel-happy-hour"
                      tabIndex="0"
                    >
                      <span className="bg-black md:pl-15">Happy Hour</span>
                    </button>
                  </div>
                  <div
                    className="pr-30 shrink-0 mt-desktop-40 md:pr-0 md:first:mt-0"
                    role="presentation"
                  >
                    <button
                      className="menu-tab focus-visible:outline-inset uppercase font-bold text-left relative overflow-hidden pb-10 text-grey-dark-8 text-18 tracking-1.8 leading-1.2 max-w-155 transition-color duration-slow not-aria-selected:hover:text-white not-aria-selected:hover-active:text-gold aria-selected:text-tan md:pb-0 md:w-full md:text-right md:relative md:text-16 md:max-w-none"
                      type="button"
                      role="tab"
                      id="menu-tab-snacks"
                      aria-selected="false"
                      aria-controls="menu-panel-snacks"
                      tabIndex="-1"
                    >
                      <span className="bg-black md:pl-15">Snacks</span>
                    </button>
                  </div>
                  <div
                    className="pr-30 shrink-0 mt-desktop-40 md:pr-0 md:first:mt-0"
                    role="presentation"
                  >
                    <button
                      className="menu-tab focus-visible:outline-inset uppercase font-bold text-left relative overflow-hidden pb-10 text-grey-dark-8 text-18 tracking-1.8 leading-1.2 max-w-155 transition-color duration-slow not-aria-selected:hover:text-white not-aria-selected:hover-active:text-gold aria-selected:text-tan md:pb-0 md:w-full md:text-right md:relative md:text-16 md:max-w-none"
                      type="button"
                      role="tab"
                      id="menu-tab-tacos"
                      aria-selected="false"
                      aria-controls="menu-panel-tacos"
                      tabIndex="-1"
                    >
                      <span className="bg-black md:pl-15">Tacos</span>
                    </button>
                  </div>
                  <div
                    className="pr-30 shrink-0 mt-desktop-40 md:pr-0 md:first:mt-0"
                    role="presentation"
                  >
                    <button
                      className="menu-tab focus-visible:outline-inset uppercase font-bold text-left relative overflow-hidden pb-10 text-grey-dark-8 text-18 tracking-1.8 leading-1.2 max-w-155 transition-color duration-slow not-aria-selected:hover:text-white not-aria-selected:hover-active:text-gold aria-selected:text-tan md:pb-0 md:w-full md:text-right md:relative md:text-16 md:max-w-none"
                      type="button"
                      role="tab"
                      id="menu-tab-fries"
                      aria-selected="false"
                      aria-controls="menu-panel-fries"
                      tabIndex="-1"
                    >
                      <span className="bg-black md:pl-15">Fries</span>
                    </button>
                  </div>
                  <div
                    className="pr-30 shrink-0 mt-desktop-40 md:pr-0 md:first:mt-0"
                    role="presentation"
                  >
                    <button
                      className="menu-tab focus-visible:outline-inset uppercase font-bold text-left relative overflow-hidden pb-10 text-grey-dark-8 text-18 tracking-1.8 leading-1.2 max-w-155 transition-color duration-slow not-aria-selected:hover:text-white not-aria-selected:hover-active:text-gold aria-selected:text-tan md:pb-0 md:w-full md:text-right md:relative md:text-16 md:max-w-none"
                      type="button"
                      role="tab"
                      id="menu-tab-burgers-sandwiches"
                      aria-selected="false"
                      aria-controls="menu-panel-burgers-sandwiches"
                      tabIndex="-1"
                    >
                      <span className="bg-black md:pl-15">
                        Burgers &amp; Sandwiches
                      </span>
                    </button>
                  </div>
                  <div
                    className="pr-30 shrink-0 mt-desktop-40 md:pr-0 md:first:mt-0"
                    role="presentation"
                  >
                    <button
                      className="menu-tab focus-visible:outline-inset uppercase font-bold text-left relative overflow-hidden pb-10 text-grey-dark-8 text-18 tracking-1.8 leading-1.2 max-w-155 transition-color duration-slow not-aria-selected:hover:text-white not-aria-selected:hover-active:text-gold aria-selected:text-tan md:pb-0 md:w-full md:text-right md:relative md:text-16 md:max-w-none"
                      type="button"
                      role="tab"
                      id="menu-tab-salads"
                      aria-selected="false"
                      aria-controls="menu-panel-salads"
                      tabIndex="-1"
                    >
                      <span className="bg-black md:pl-15">Salads</span>
                    </button>
                  </div>
                  <div
                    className="pr-30 shrink-0 mt-desktop-40 md:pr-0 md:first:mt-0"
                    role="presentation"
                  >
                    <button
                      className="menu-tab focus-visible:outline-inset uppercase font-bold text-left relative overflow-hidden pb-10 text-grey-dark-8 text-18 tracking-1.8 leading-1.2 max-w-155 transition-color duration-slow not-aria-selected:hover:text-white not-aria-selected:hover-active:text-gold aria-selected:text-tan md:pb-0 md:w-full md:text-right md:relative md:text-16 md:max-w-none"
                      type="button"
                      role="tab"
                      id="menu-tab-rice-bowls"
                      aria-selected="false"
                      aria-controls="menu-panel-rice-bowls"
                      tabIndex="-1"
                    >
                      <span className="bg-black md:pl-15">Rice Bowls</span>
                    </button>
                  </div>
                </div>
                <p
                  className="transition-none px-30 md:hidden"
                  data-reveal-part="menu-note"
                >
                  Swipe right/left to see additional menu categories.
                </p>
              </div>
              <div
                className="mt-50 md:mt-0 flex-1 relative"
                data-menu-panels=""
              >
                <div
                  className="absolute top-0 w-fit opacity-0 pointer-events-none state-active:relative state-active:flow-root state-active:opacity-100 state-active:pointer-events-auto no-js:relative no-js:flow-root no-js:opacity-100 no-js:pointer-events-auto no-js:mt-60 no-js:first:mt-0 js-inactive:invisible"
                  role="tabpanel"
                  id="menu-panel-happy-hour"
                  aria-labelledby="menu-tab-happy-hour"
                  data-state="active"
                  data-menu-panel=""
                  tabIndex="0"
                >
                  <h2
                    className="hidden no-js:block uppercase font-bold text-tan text-18 tracking-1.8 leading-1.2 mb-30 md:text-16"
                    data-menu-category=""
                  >
                    Happy Hour
                  </h2>
                  <div
                    className="rich-text mb-30 text-grey-dark-8 text-12 -mt-5 md:text-14 transition-none"
                    data-reveal-part="menu-caption"
                    data-menu-item=""
                  >
                    <p>Available Mon–Thu, 3–6 pm. $6 each, dine-in only.</p>
                  </div>
                  <div className="transition-none" data-reveal-part="menu">
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/562d25bcd55085572d92a513be0ce7410978216d-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/562d25bcd55085572d92a513be0ce7410978216d-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Golden battered onion rings piled in a paper-lined basket"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Onion Rings, view photo"
                            data-photo-button=""
                          >
                            Onion Rings
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          6
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Served with a side of herb aioli.
                          <br />
                          <em>Dangerously addicting!</em>
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/60824a144dcb040255b3d19e4b3d70b4b1dcdfd4-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/60824a144dcb040255b3d19e4b3d70b4b1dcdfd4-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Fries dusted with red Nashville hot seasoning, with a cup of ranch behind them"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Nashville Hot Fries, view photo"
                            data-photo-button=""
                          >
                            Nashville Hot Fries
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          6
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>Served with a side of ranch.</p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/b8ca50972e3308a518f37333388e5ac4a8b76d14-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/b8ca50972e3308a518f37333388e5ac4a8b76d14-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Tortilla chips covered in red enchilada sauce, crema, crumbled cheese, red onion and cilantro"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Enchilada Chips, view photo"
                            data-photo-button=""
                          >
                            Enchilada Chips
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          6
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          House made enchilada sauce, red onion, cilantro, and
                          queso fresco on a bed of chips.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/f0da8258a7c0a4a8ccc84820c90fd17f74c0d233-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/f0da8258a7c0a4a8ccc84820c90fd17f74c0d233-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Tortilla chips piled in a metal bowl beside a bowl of green salsa topped with cilantro"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Salsa & Chips, view photo"
                            data-photo-button=""
                          >
                            Salsa &amp; Chips
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          6
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>House made salsa with chips.</p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/aec3494feaa3af5b4ff80b52172a0ebdfb1221a6-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/aec3494feaa3af5b4ff80b52172a0ebdfb1221a6-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Soft pretzel bites sprinkled with coarse salt in a metal bowl"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Pretzel Bites, view photo"
                            data-photo-button=""
                          >
                            Pretzel Bites
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          6
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>Served with a side of queso blanco dip.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute top-0 w-fit opacity-0 pointer-events-none state-active:relative state-active:flow-root state-active:opacity-100 state-active:pointer-events-auto no-js:relative no-js:flow-root no-js:opacity-100 no-js:pointer-events-auto no-js:mt-60 no-js:first:mt-0 js-inactive:invisible"
                  role="tabpanel"
                  id="menu-panel-snacks"
                  aria-labelledby="menu-tab-snacks"
                  data-state="inactive"
                  data-menu-panel=""
                  inert
                >
                  <h2
                    className="hidden no-js:block uppercase font-bold text-tan text-18 tracking-1.8 leading-1.2 mb-30 md:text-16"
                    data-menu-category=""
                  >
                    Snacks
                  </h2>
                  <div
                    className="rich-text mb-30 text-grey-dark-8 text-12 -mt-5 md:text-14"
                    data-menu-item=""
                  >
                    <p>Great for sharing!</p>
                  </div>
                  <div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/fa950edc572360f386a42b373d68b36a94766dcf-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/fa950edc572360f386a42b373d68b36a94766dcf-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Glazed chicken wings piled in a paper-lined metal basket"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Beer Brined Wings, view photo"
                            data-photo-button=""
                          >
                            Beer Brined Wings
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          13/23
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          <strong>Choose from:</strong> buffalo, honey garlic
                          BBQ, hoisin sambal, or mango habanero.
                        </p>
                        <p>
                          <em>
                            Served with buttermilk ranch or blue cheese dipping
                            sauce.
                          </em>
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/510b8777506522885f92626ea00b58f32c7f1465-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/510b8777506522885f92626ea00b58f32c7f1465-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Crispy cauliflower in a white bowl with celery sticks, ranch and a red dipping sauce"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Crispy Cauliflower, view photo"
                            data-photo-button=""
                          >
                            Crispy Cauliflower
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          11
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          <strong>Choose from:</strong> buffalo, honey garlic
                          BBQ, hoisin sambal, or mango habanero. Served with
                          side of buttermilk ranch or blue cheese dipping sauce.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/982b499b5d0d2a6e6fa1998bcc3ddc0413582ed8-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/982b499b5d0d2a6e6fa1998bcc3ddc0413582ed8-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Grilled corn elote salsa topped with cheese and chili, served with tortilla chips"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Elote Salsa & Chips, view photo"
                            data-photo-button=""
                          >
                            Elote Salsa &amp; Chips
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          11
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Fire roasted sweet corn, pico de gallo, cilantro lime
                          crema, Tajín, and queso fresco served with house made
                          corn tortilla chips.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/13ea26e80bb8f5212b66f05d57feb1994d1ffdea-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/13ea26e80bb8f5212b66f05d57feb1994d1ffdea-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Tray of loaded nachos with chicken, melted cheese, pico de gallo, guacamole and crema"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Garbage Nachos, view photo"
                            data-photo-button=""
                          >
                            Garbage Nachos
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          15/21
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Grilled chipotle lime chicken, slow roasted pork
                          belly, cheese, pico de gallo, guacamole, and cilantro
                          lime crema loaded on house made corn tortilla chips.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/739db77e71cc4137ede7a00c3e915ff9fb7405f5-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/739db77e71cc4137ede7a00c3e915ff9fb7405f5-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Hand holding four quesadilla wedges topped with a drizzle of sauce and cilantro"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Quesadilla, view photo"
                            data-photo-button=""
                          >
                            Quesadilla
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          10
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Served with side of pico de gallo, guacamole, and
                          cilantro lime crema.
                        </p>
                      </div>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add diablo shrimp
                        <span className="text-tan whitespace-nowrap"> +6</span>
                      </p>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add seasoned ground beef
                        <span className="text-tan whitespace-nowrap"> +4</span>
                      </p>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add grilled chipotle lime chicken
                        <span className="text-tan whitespace-nowrap"> +4</span>
                      </p>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/42f25f32c3d6792f131cd410d92ae37d7f0ea38b-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/42f25f32c3d6792f131cd410d92ae37d7f0ea38b-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Hand dipping a tortilla chip into queso blanco topped with green onion, with salsa and guacamole beside it"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Queso Blanco Dip & Chips, view photo"
                            data-photo-button=""
                          >
                            Queso Blanco Dip &amp; Chips
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          9
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Hatch green chile queso blanco sauce and house made
                          tortilla chips.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/c40499743cbc8281aa30080f850774b8aa40c49b-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/c40499743cbc8281aa30080f850774b8aa40c49b-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Tortilla chips piled in a metal bowl beside a bowl of guacamole"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Guacamole & Chips, view photo"
                            data-photo-button=""
                          >
                            Guacamole &amp; Chips
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          11
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Fresh-made guacamole with house made tortilla chips
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/aec3494feaa3af5b4ff80b52172a0ebdfb1221a6-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/aec3494feaa3af5b4ff80b52172a0ebdfb1221a6-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Soft pretzel bites sprinkled with coarse salt in a metal bowl"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Pretzel Bites, view photo"
                            data-photo-button=""
                          >
                            Pretzel Bites
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          9
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>Served with a side of queso blanco sauce.</p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/3ba2e739bbb3c65b8497e1e29c348dcb39d85c7c-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/3ba2e739bbb3c65b8497e1e29c348dcb39d85c7c-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Hot dog in a toasted bun loaded with toppings, crumbled cheese and cilantro, on a metal tray"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="TJ Dog, view photo"
                            data-photo-button=""
                          >
                            TJ Dog
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          10
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          1/4 lb all-beef dog, fajitas, bacon, queso fresco, and
                          cilantro-lime crema. Served with a side of roasted
                          salsa.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute top-0 w-fit opacity-0 pointer-events-none state-active:relative state-active:flow-root state-active:opacity-100 state-active:pointer-events-auto no-js:relative no-js:flow-root no-js:opacity-100 no-js:pointer-events-auto no-js:mt-60 no-js:first:mt-0 js-inactive:invisible"
                  role="tabpanel"
                  id="menu-panel-tacos"
                  aria-labelledby="menu-tab-tacos"
                  data-state="inactive"
                  data-menu-panel=""
                  inert
                >
                  <h2
                    className="hidden no-js:block uppercase font-bold text-tan text-18 tracking-1.8 leading-1.2 mb-30 md:text-16"
                    data-menu-category=""
                  >
                    Tacos
                  </h2>
                  <div
                    className="rich-text mb-30 text-grey-dark-8 text-12 -mt-5 md:text-14"
                    data-menu-item=""
                  >
                    <p>Two tacos per order.</p>
                  </div>
                  <div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/137f13157a4352cc9bd9b14ae2ccd6f43b3a89c9-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/137f13157a4352cc9bd9b14ae2ccd6f43b3a89c9-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Chicken tikka masala taco topped with pickled red onion and cilantro, in a metal taco holder"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Chicken Tikka Masala Tacos, view photo"
                            data-photo-button=""
                          >
                            Chicken Tikka Masala Tacos
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          10
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Chipotle chicken stewed in tikka masala sauce, shaved
                          cabbage, pickled red onion, and cilantro.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/1937a21c77e819284e12e260a823d573788164df-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/1937a21c77e819284e12e260a823d573788164df-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Two battered fish tacos in yellow corn shells, topped with pico de gallo, cilantro and white sauce"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Baja Fish Tacos, view photo"
                            data-photo-button=""
                          >
                            Baja Fish Tacos
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          11
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Fresh beer battered swai, cabbage, pico de gallo,
                          guacamole, and cilantro lime crema.
                          <br />
                          <em>
                            Served with a side of fire roasted salsa.  The
                            perfect Pilsner companion!
                          </em>
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/8029b56b1bc8357773e91c6a906fd1fed8231413-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/8029b56b1bc8357773e91c6a906fd1fed8231413-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Grilled shrimp tacos in flour tortillas with guacamole, crema and cilantro"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Diablo Shrimp Tacos, view photo"
                            data-photo-button=""
                          >
                            Diablo Shrimp Tacos
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          10
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Adobo chipotle shrimp, cabbage, pico de gallo,
                          guacamole, and cilantro lime crema.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/77faa2c74216aae4073f1689b48c7cb8be8d3734-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/77faa2c74216aae4073f1689b48c7cb8be8d3734-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Pork belly taco topped with red chili rings, crispy shallots and cilantro"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Pork Belly Tacos, view photo"
                            data-photo-button=""
                          >
                            Pork Belly Tacos
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          11
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Slow roasted hoisin sambal glazed pork belly, cabbage,
                          pickled Fresno chilies, crispy onion, herb aioli, and
                          cilantro.
                          <br />
                          <em>Get your taste buds ready!</em>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="mt-30 w-0 min-w-full"
                    data-menu-item=""
                    data-menu-add-ons=""
                  >
                    <div
                      className="h-1 bg-grey-dark-3 mb-20"
                      aria-hidden="true"
                    ></div>
                    <p className="my-0 font-secondary uppercase text-tan text-12 tracking-1 md:text-14">
                      Add a side to any order
                    </p>
                    <ul
                      role="list"
                      className="list-none flex flex-wrap ml-0 mt-10 mb-0 gap-x-25 gap-y-5 leading-1.3 text-white text-14 md:text-16"
                    >
                      <li className="m-0">
                        Fries or salad
                        <span className="font-bold text-tan whitespace-nowrap">
                           +6
                        </span>
                      </li>
                      <li className="m-0">
                        Onion rings
                        <span className="font-bold text-tan whitespace-nowrap">
                           +7
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="absolute top-0 w-fit opacity-0 pointer-events-none state-active:relative state-active:flow-root state-active:opacity-100 state-active:pointer-events-auto no-js:relative no-js:flow-root no-js:opacity-100 no-js:pointer-events-auto no-js:mt-60 no-js:first:mt-0 js-inactive:invisible"
                  role="tabpanel"
                  id="menu-panel-fries"
                  aria-labelledby="menu-tab-fries"
                  data-state="inactive"
                  data-menu-panel=""
                  inert
                >
                  <h2
                    className="hidden no-js:block uppercase font-bold text-tan text-18 tracking-1.8 leading-1.2 mb-30 md:text-16"
                    data-menu-category=""
                  >
                    Fries
                  </h2>
                  <div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/5d95f80070c1ecdc11e1ab75c07655135decf1b9-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/5d95f80070c1ecdc11e1ab75c07655135decf1b9-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Seasoned fries in a paper boat on a metal tray, with a cup of dipping sauce"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Side of Fries, view photo"
                            data-photo-button=""
                          >
                            Side of Fries
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          6
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Kennebec potatoes cooked ’til golden brown and
                          delicious.  Served with a side of fry sauce.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/562d25bcd55085572d92a513be0ce7410978216d-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/562d25bcd55085572d92a513be0ce7410978216d-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Golden battered onion rings piled in a paper-lined basket"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Side of Onion Rings, view photo"
                            data-photo-button=""
                          >
                            Side of Onion Rings
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          7
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>Served with a side of buttermilk ranch.</p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/4b1a021381560430e0ebbf2aad0acf22fb04a378-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/4b1a021381560430e0ebbf2aad0acf22fb04a378-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Fries covered in tikka masala sauce, topped with pickled red onion and cilantro"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Tikka Masala Fries, view photo"
                            data-photo-button=""
                          >
                            Tikka Masala Fries
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          12/17
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Oaxaca cheese, pickled red onion, tikka masala sauce,
                          and cilantro smothered over a bed of crispy
                          golden-brown French fries.
                        </p>
                      </div>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add diablo shrimp
                        <span className="text-tan whitespace-nowrap"> +6</span>
                      </p>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add seasoned ground beef
                        <span className="text-tan whitespace-nowrap"> +4</span>
                      </p>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add grilled chipotle lime chicken
                        <span className="text-tan whitespace-nowrap"> +4</span>
                      </p>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/bcc76ca0e1ab42aa8f95da44509fd02980a304ab-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/bcc76ca0e1ab42aa8f95da44509fd02980a304ab-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Pan of fries with pastrami, pickled onion and peppers, a forkful lifted with strings of melted cheese"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Pastrami Cheese Fries, view photo"
                            data-photo-button=""
                          >
                            Pastrami Cheese Fries
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          15/23
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Shaved Pastrami, oaxaca cheese, pickled red onions,
                          pickled fresno chilies, and dijonaise, on a bed of
                          golden-brown French fries.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/9dc9c0ee587b950a89497a5beabb9ddf0cdab725-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/9dc9c0ee587b950a89497a5beabb9ddf0cdab725-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Fries loaded with ground meat, creamy sauce, green onion and red chili, a forkful lifted"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Hangover Fries, view photo"
                            data-photo-button=""
                          >
                            Hangover Fries
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          12/19
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Seasoned chopped burger, American cheese, pickled
                          Fresno chilies, and fry sauce loaded on a bed of
                          crispy golden-brown French fries.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/9c2b9155fc78b8f74bd59d95a76580b1837cd6fc-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/9c2b9155fc78b8f74bd59d95a76580b1837cd6fc-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Fries piled with chopped steak, grilled onions and peppers and melted cheese in a metal bowl"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Philly Cheesesteak Fries, view photo"
                            data-photo-button=""
                          >
                            Philly Cheesesteak Fries
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          14/22
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Shaved sirloin, sauteed onions &amp; peppers,
                          provolone cheese sauce on a bed of golden-brown French
                          fries.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/de67ae12571e3235b802b5ad3a6cf960ed27ff4c-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/de67ae12571e3235b802b5ad3a6cf960ed27ff4c-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Fries loaded with seasoned meat, pico de gallo and a creamy drizzle, topped with a scoop of guacamole"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Garbage Fries, view photo"
                            data-photo-button=""
                          >
                            Garbage Fries
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          14/22
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Grilled chipotle lime chicken, slow roasted pork
                          belly, cheese, pico de gallo, guacamole, and cilantro
                          lime crema loaded on a bed of golden-brown French
                          fries.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute top-0 w-fit opacity-0 pointer-events-none state-active:relative state-active:flow-root state-active:opacity-100 state-active:pointer-events-auto no-js:relative no-js:flow-root no-js:opacity-100 no-js:pointer-events-auto no-js:mt-60 no-js:first:mt-0 js-inactive:invisible"
                  role="tabpanel"
                  id="menu-panel-burgers-sandwiches"
                  aria-labelledby="menu-tab-burgers-sandwiches"
                  data-state="inactive"
                  data-menu-panel=""
                  inert
                >
                  <h2
                    className="hidden no-js:block uppercase font-bold text-tan text-18 tracking-1.8 leading-1.2 mb-30 md:text-16"
                    data-menu-category=""
                  >
                    Burgers &amp; Sandwiches
                  </h2>
                  <div
                    className="rich-text mb-30 text-grey-dark-8 text-12 -mt-5 md:text-14"
                    data-menu-item=""
                  >
                    <p>Proudly serving bánh mì sandwiches, again!</p>
                  </div>
                  <div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/8ffc66ef15be00c78cf9dbae6a042a90aad2b6a2-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/8ffc66ef15be00c78cf9dbae6a042a90aad2b6a2-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Crispy chicken sandwich with shredded lettuce and tomato on a brioche bun"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Crispy Chicken Sandwich, view photo"
                            data-photo-button=""
                          >
                            Crispy Chicken Sandwich
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          13
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Lettuce, tomatoes, pickles, and mayo.
                          <br />
                          <strong>Choose from:</strong> buffalo, mango habanero,
                          honey garlic bbq, dry, or nashville hot if you like it
                          spicy!
                          <br />
                          <em>
                            Warning:  Nashville Hot is VERY spicy. Not for the
                            faint of heart.
                          </em>
                        </p>
                      </div>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add avocado, fried egg or bacon
                        <span className="text-tan whitespace-nowrap"> +2</span>
                      </p>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/5f8ef62089e24050b563a6dae24af16dd48e408b-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/5f8ef62089e24050b563a6dae24af16dd48e408b-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Cheeseburger with melted cheese, grilled onions, lettuce and tomato on a brioche bun"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Craft Burger*, view photo"
                            data-photo-button=""
                          >
                            Craft Burger*
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          14
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          American cheese, Lettuce, tomatoes, pickles,
                          caramelized onion, and fry sauce.  Cooked to
                          medium-well unless requested otherwise.
                        </p>
                      </div>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add avocado, fried egg or bacon
                        <span className="text-tan whitespace-nowrap"> +2</span>
                      </p>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/1b00eae4599df093e97c275c75a3a7c20e59c85e-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/1b00eae4599df093e97c275c75a3a7c20e59c85e-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Burger stacked with an onion ring, bacon and melted cheddar on a brioche bun, with fries beside it"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="BBQ Bacon Burger*, view photo"
                            data-photo-button=""
                          >
                            BBQ Bacon Burger*
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          15
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          American cheese, candied bacon, crispy onion rings,
                          and BBQ sauce. Cooked to medium-well unless requested
                          otherwise.
                        </p>
                      </div>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add avocado, fried egg or bacon
                        <span className="text-tan whitespace-nowrap"> +2</span>
                      </p>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/1ad3208799f0ae9eb51bd22f4c91801277ce92e9-1440x1008.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/1ad3208799f0ae9eb51bd22f4c91801277ce92e9-1440x1008.jpg?w=1440&fit=max&auto=format"
                      data-photo-alt="Hot pastrami sandwich halves stacked on a metal tray, piled with pastrami on toasted bread"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Hot Pastrami Sandwich, view photo"
                            data-photo-button=""
                          >
                            Hot Pastrami Sandwich
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          18
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          1/2 lb shaved pastrami, Oaxaca cheese, pickled red
                          onion, dill pickles, Dijonnaise, and pickled Fresno
                          chilies.
                          <br />
                          <em>Explosion of flavors in every bite!</em>
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/208a8e4d5981a883b3a6028149043886fa249d24-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/208a8e4d5981a883b3a6028149043886fa249d24-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="BBQ pork bánh mì halves stacked, with pickled carrot and daikon, cucumber and cilantro"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Signature BBQ Pork Bánh Mì**, view photo"
                            data-photo-button=""
                          >
                            Signature BBQ Pork Bánh Mì**
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          14
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Lemongrass honey soy glazed pork, pickled veggies,
                          fresh cucumber, cilantro, jalapeno, and mayo.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/6c7b0519c31d1553b40d6daa66a617df72d5ab61-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/6c7b0519c31d1553b40d6daa66a617df72d5ab61-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Crispy cauliflower bánh mì with pickled carrot, cucumber and chili on a metal tray, with a cup of sauce"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Crispy Cauliflower Bánh Mì, view photo"
                            data-photo-button=""
                          >
                            Crispy Cauliflower Bánh Mì
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          13
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Sweet chili glazed cauliflower, pickled veggies, fresh
                          cucumber, cilantro, jalapeño, and mayo.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/8b9f32d83b26c7ab85d36842864cdd92fb480c20-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/8b9f32d83b26c7ab85d36842864cdd92fb480c20-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Philly cheesesteak with chopped steak and creamy cheese sauce in a toasted roll"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Philly Cheesesteak, view photo"
                            data-photo-button=""
                          >
                            Philly Cheesesteak
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          18
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          1/2 lb of shaved sirloin, sauteed onions &amp;
                          peppers, and provolone cheese sauce.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/1f4f1ea66a08a9430337f8211afb0109a85b5909-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/1f4f1ea66a08a9430337f8211afb0109a85b5909-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Hand holding a BLT with avocado, crisp bacon, shredded lettuce and tomato on a brioche bun"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="BLTA, view photo"
                            data-photo-button=""
                          >
                            BLTA
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          12
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Thick-cut bacon, lettuce, tomatoes, avocado, pickled
                          Fresno chilies, and mayo.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="mt-30 w-0 min-w-full"
                    data-menu-item=""
                    data-menu-add-ons=""
                  >
                    <div
                      className="h-1 bg-grey-dark-3 mb-20"
                      aria-hidden="true"
                    ></div>
                    <p className="my-0 font-secondary uppercase text-tan text-12 tracking-1 md:text-14">
                      Add a side
                    </p>
                    <ul
                      role="list"
                      className="list-none flex flex-wrap ml-0 mt-10 mb-0 gap-x-25 gap-y-5 leading-1.3 text-white text-14 md:text-16"
                    >
                      <li className="m-0">
                        Fries or salad
                        <span className="font-bold text-tan whitespace-nowrap">
                           +6
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div
                    className="rich-text mt-30 text-grey-dark-8 text-12 md:text-14 md:w-495"
                    data-menu-item=""
                  >
                    <p>
                      * Thoroughly cooking foods of animal origin such as beef,
                      eggs, fish, lamb, milk, poultry, or shellfish reduces the
                      risk of foodborne illness. Individuals with certain health
                      conditions may be at a higher risk if these foods are
                      consumed raw or undercooked.
                      <br />
                      **contains fish sauce
                    </p>
                  </div>
                </div>
                <div
                  className="absolute top-0 w-fit opacity-0 pointer-events-none state-active:relative state-active:flow-root state-active:opacity-100 state-active:pointer-events-auto no-js:relative no-js:flow-root no-js:opacity-100 no-js:pointer-events-auto no-js:mt-60 no-js:first:mt-0 js-inactive:invisible"
                  role="tabpanel"
                  id="menu-panel-salads"
                  aria-labelledby="menu-tab-salads"
                  data-state="inactive"
                  data-menu-panel=""
                  inert
                >
                  <h2
                    className="hidden no-js:block uppercase font-bold text-tan text-18 tracking-1.8 leading-1.2 mb-30 md:text-16"
                    data-menu-category=""
                  >
                    Salads
                  </h2>
                  <div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/3cc434581e65cb99628fb1953ef6ae88e824e63f-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/3cc434581e65cb99628fb1953ef6ae88e824e63f-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Iceberg wedge salad with blue cheese, cherry tomatoes, pickled red onion and chunks of bacon"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Classic Wedge Salad, view photo"
                            data-photo-button=""
                          >
                            Classic Wedge Salad
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          13
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Iceberg, cherry tomatoes, blue cheese, pickled red
                          onion, and slow roasted pork belly lardons.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/bd2829ccefe29428fac5705ff4dc38e586c23356-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/bd2829ccefe29428fac5705ff4dc38e586c23356-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Cobb salad with halved soft-boiled eggs, cucumber ribbons, chopped bacon and cherry tomatoes on greens"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Chef's Cobb Salad, view photo"
                            data-photo-button=""
                          >
                            Chef's Cobb Salad
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          15
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Chopped romaine, bacon, cherry tomatoes, cucumber,
                          carrots, soft boiled egg, and blue cheese.
                        </p>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/12f7f143c51b562405d61e90dbe52d98788a1120-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/12f7f143c51b562405d61e90dbe52d98788a1120-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Taco salad with a scoop of guacamole on crispy tortilla strips over seasoned ground beef"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Taco Salad, view photo"
                            data-photo-button=""
                          >
                            Taco Salad
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          17
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Chopped romaine, house cheese blend, pico de gallo,
                          guacamole, cilantro lime crema, fire roasted salsa,
                          and crispy corn tortilla strips with choice of
                          chipotle chicken or seasoned ground beef.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="mt-30 w-0 min-w-full"
                    data-menu-item=""
                    data-menu-add-ons=""
                  >
                    <div
                      className="h-1 bg-grey-dark-3 mb-20"
                      aria-hidden="true"
                    ></div>
                    <p className="my-0 font-secondary uppercase text-tan text-12 tracking-1 md:text-14">
                      Add to any salad
                    </p>
                    <ul
                      role="list"
                      className="list-none flex flex-wrap ml-0 mt-10 mb-0 gap-x-25 gap-y-5 leading-1.3 text-white text-14 md:text-16"
                    >
                      <li className="m-0">
                        Soft-boiled egg
                        <span className="font-bold text-tan whitespace-nowrap">
                           +2.5
                        </span>
                      </li>
                      <li className="m-0">
                        Thick-cut bacon
                        <span className="font-bold text-tan whitespace-nowrap">
                           +2.5
                        </span>
                      </li>
                      <li className="m-0">
                        Grilled chipotle chicken
                        <span className="font-bold text-tan whitespace-nowrap">
                           +4
                        </span>
                      </li>
                      <li className="m-0">
                        Seasoned ground beef
                        <span className="font-bold text-tan whitespace-nowrap">
                           +4
                        </span>
                      </li>
                      <li className="m-0">
                        Diablo shrimp
                        <span className="font-bold text-tan whitespace-nowrap">
                           +6
                        </span>
                      </li>
                      <li className="m-0">
                        Slow roasted pork belly
                        <span className="font-bold text-tan whitespace-nowrap">
                           +6
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="absolute top-0 w-fit opacity-0 pointer-events-none state-active:relative state-active:flow-root state-active:opacity-100 state-active:pointer-events-auto no-js:relative no-js:flow-root no-js:opacity-100 no-js:pointer-events-auto no-js:mt-60 no-js:first:mt-0 js-inactive:invisible"
                  role="tabpanel"
                  id="menu-panel-rice-bowls"
                  aria-labelledby="menu-tab-rice-bowls"
                  data-state="inactive"
                  data-menu-panel=""
                  inert
                >
                  <h2
                    className="hidden no-js:block uppercase font-bold text-tan text-18 tracking-1.8 leading-1.2 mb-30 md:text-16"
                    data-menu-category=""
                  >
                    Rice Bowls
                  </h2>
                  <div
                    className="rich-text mb-30 text-grey-dark-8 text-12 -mt-5 md:text-14"
                    data-menu-item=""
                  >
                    <p>
                      Served with a scoop of Hawaiian-style mac salad, green
                      onion, shaved cabbage, and calrose rice unless noted
                      otherwise.
                    </p>
                  </div>
                  <div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/8c89f5915f830a34e527d6eeb8c415849cc8dfa7-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/8c89f5915f830a34e527d6eeb8c415849cc8dfa7-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Teriyaki-glazed chicken with green onion beside white rice and mac salad in a bowl"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Teriyaki Chicken Rice Bowl, view photo"
                            data-photo-button=""
                          >
                            Teriyaki Chicken Rice Bowl
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          17
                        </span>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/a41fce8e6e92786539980131e94b6f6b5713b9b3-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/a41fce8e6e92786539980131e94b6f6b5713b9b3-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Sweet chili glazed crispy cauliflower with green onion beside white rice and mac salad in a metal bowl"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Sweet Chili Crispy Cauliflower Rice Bowl, view photo"
                            data-photo-button=""
                          >
                            Sweet Chili Crispy Cauliflower Rice Bowl
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          15
                        </span>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/94bf5c924619116fb45a9bcc88bcaafdd26a7f1d-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/94bf5c924619116fb45a9bcc88bcaafdd26a7f1d-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Charred, glazed pork belly cubes with green onion beside white rice topped with furikake"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Hoisin Sambal Glazed Pork Belly Rice Bowl, view photo"
                            data-photo-button=""
                          >
                            Hoisin Sambal Glazed Pork Belly Rice Bowl
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          18
                        </span>
                      </div>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/796dc8a0e45b88bafb212e95344a8aa070890f18-1500x1050.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/796dc8a0e45b88bafb212e95344a8aa070890f18-1500x1050.jpg?w=1500&fit=max&auto=format"
                      data-photo-alt="Enchilada rice bowl with pico de gallo, green onion and a creamy drizzle over shredded lettuce"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Enchilada Rice Bowl, view photo"
                            data-photo-button=""
                          >
                            Enchilada Rice Bowl
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          12
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Enchilada sauce, pico de gallo, iceberg lettuce,
                          cilantro lime crema, green onion, on a bed of fluffy
                          rice.
                        </p>
                      </div>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add diablo shrimp
                        <span className="text-tan whitespace-nowrap"> +6</span>
                      </p>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add seasoned ground beef
                        <span className="text-tan whitespace-nowrap"> +4</span>
                      </p>
                      <p
                        className="mt-5 mb-0 max-w-270 font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
                        data-menu-add-on=""
                      >
                        Add grilled chipotle lime chicken
                        <span className="text-tan whitespace-nowrap"> +4</span>
                      </p>
                    </div>
                    <div
                      className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item md:data-photo:can-hover:cursor-pointer"
                      data-menu-item=""
                      data-photo=""
                      data-photo-src="https://cdn.sanity.io/images/mao4npwn/production/9d8026e723df6cae5a28f788a283a84d259f72b7-1080x756.jpg?w=600&fit=max&auto=format"
                      data-photo-large="https://cdn.sanity.io/images/mao4npwn/production/9d8026e723df6cae5a28f788a283a84d259f72b7-1080x756.jpg?w=1080&fit=max&auto=format"
                      data-photo-alt="Tikka masala topped with pickled red onion and cilantro, beside white rice in a metal bowl"
                    >
                      <div className="flex">
                        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-gold mr-25 text-24 w-250 md:mr-30 md:w-495 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          <button
                            className="type-inherit text-left outline-inset"
                            aria-haspopup="dialog"
                            aria-label="Tikka Masala Rice Bowl, view photo"
                            data-photo-button=""
                          >
                            Tikka Masala Rice Bowl
                          </button>
                        </h3>
                        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                          17
                        </span>
                      </div>
                      <div className="-mt-10 max-w-270 md:max-w-440 *:last:mb-0 md:transition-color md:duration-slow md:group-data-photo/item:group-hover/item:text-white md:group-data-photo/item:group-state-active/item:can-hover:text-white">
                        <p>
                          Coconut tikka-masala curry over a bed of fluffy rice.
                          Choice of chicken or paneer and spinach.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="mt-30 w-0 min-w-full"
                    data-menu-item=""
                    data-menu-add-ons=""
                  >
                    <div
                      className="h-1 bg-grey-dark-3 mb-20"
                      aria-hidden="true"
                    ></div>
                    <p className="my-0 font-secondary uppercase text-tan text-12 tracking-1 md:text-14">
                      Add to any rice bowl
                    </p>
                    <ul
                      role="list"
                      className="list-none flex flex-wrap ml-0 mt-10 mb-0 gap-x-25 gap-y-5 leading-1.3 text-white text-14 md:text-16"
                    >
                      <li className="m-0">
                        Fried egg or avocado
                        <span className="font-bold text-tan whitespace-nowrap">
                           +2
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="menu-hover-image hidden opacity-0 bg-grey-dark-2 z-below md:can-hover:block md:fixed md:left-0 md:top-0 md:overflow-hidden md:proportional-1050/1500 md:pointer-events-none md:w-350"
          aria-hidden="true"
          data-menu-hover-image=""
        ></div>
        <div
          className="hidden cursor-pointer z-6 md:fixed md:inset-0"
          role="dialog"
          aria-modal="true"
          aria-label="Menu photo"
          tabIndex="-1"
          data-menu-lightbox=""
        >
          <div className="z-1 md:absolute md:inset-0">
            <div
              className="opacity-0 transition-none proportional-1050/1500 md:absolute md:top-0 md:left-0 md:overflow-hidden"
              data-lightbox-image-container=""
            >
              <figure
                className="absolute bg-black md:top-0 md:left-0 md:-right-bleed md:-bottom-bleed"
                data-lightbox-figure=""
              >
                <img
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  data-lightbox-image=""
                />
              </figure>
            </div>
          </div>
          <div
            className="opacity-0 transition-none md:absolute md:inset-0 md:bg-black/85"
            data-lightbox-bg=""
          ></div>
          <p
            className="opacity-0 transition-none absolute z-2 top-0 left-0 my-0 pt-10 font-secondary uppercase text-center text-white text-12 tracking-1 md:pt-15 md:text-14"
            aria-live="polite"
            data-lightbox-caption=""
          ></p>
        </div>
        <div
          className="hidden md:block md:absolute md:top-0 md:left-0 md:h-830 md:w-140 md:-mt-400"
          aria-hidden="true"
        >
          <span className="bg-maroon rounded-circle md:block md:absolute md:top-0 md:right-0 md:blur-10 md:h-28 md:w-7"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-10 md:h-19 md:right-40 md:top-120 md:w-18"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-6 md:h-28 md:right-60 md:top-240 md:w-12"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-10 md:h-17 md:right-55 md:top-300 md:w-11"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:blur-10 md:h-45 md:right-30 md:top-490 md:w-27"></span>
          <span className="bg-maroon rounded-circle md:block md:absolute md:bottom-0 md:left-0 md:blur-21 md:h-45 md:w-27"></span>
        </div>
        <div
          className="hidden md:block md:absolute md:top-0 md:right-0 md:h-965 md:w-190 md:mt-600"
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
