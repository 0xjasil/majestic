"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type MenuAddOn = {
  label: string;
  price: string;
};

type MenuItem = {
  name: string;
  price: string;
  description?: ReactNode;
  addOns?: MenuAddOn[];
};

type MenuCategory = {
  id: string;
  label: string;
  caption?: ReactNode;
  items: MenuItem[];
  sideTitle?: string;
  sideAddOns?: MenuAddOn[];
  footnote?: ReactNode;
};

const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "happy-hour",
    label: "Happy Hour",
    items: [
      {
        name: "Onion Rings",
        price: "6",
        description: (<>
            <p>Served with a side of herb aioli. <br /> <em>Dangerously addicting!</em></p>
          </>),
      },
      {
        name: "Nashville Hot Fries",
        price: "6",
        description: (<>
            <p>Served with a side of ranch.</p>
          </>),
      },
      {
        name: "Enchilada Chips",
        price: "6",
        description: (<>
            <p>House made enchilada sauce, red onion, cilantro, and queso fresco on a bed of chips.</p>
          </>),
      },
      {
        name: "Salsa & Chips",
        price: "6",
        description: (<>
            <p>House made salsa with chips.</p>
          </>),
      },
      {
        name: "Pretzel Bites",
        price: "6",
        description: (<>
            <p>Served with a side of queso blanco dip.</p>
          </>),
      },
    ],
  },
  {
    id: "snacks",
    label: "Snacks",
    caption: (<>
            <p>Great for sharing!</p>
          </>),
    items: [
      {
        name: "Beer Brined Wings",
        price: "13/23",
        description: (<>
            <p><strong>Choose from:</strong> buffalo, honey garlic BBQ, hoisin sambal, or mango habanero.</p> <p><em>Served with buttermilk ranch or blue cheese dipping sauce.</em></p>
          </>),
      },
      {
        name: "Crispy Cauliflower",
        price: "11",
        description: (<>
            <p><strong>Choose from:</strong> buffalo, honey garlic BBQ, hoisin sambal, or mango habanero. Served with side of buttermilk ranch or blue cheese dipping sauce.</p>
          </>),
      },
      {
        name: "Elote Salsa & Chips",
        price: "11",
        description: (<>
            <p>Fire roasted sweet corn, pico de gallo, cilantro lime crema, Tajín, and queso fresco served with house made corn tortilla chips.</p>
          </>),
      },
      {
        name: "Garbage Nachos",
        price: "15/21",
        description: (<>
            <p>Grilled chipotle lime chicken, slow roasted pork belly, cheese, pico de gallo, guacamole, and cilantro lime crema loaded on house made corn tortilla chips.</p>
          </>),
      },
      {
        name: "Quesadilla",
        price: "10",
        description: (<>
            <p>Served with side of pico de gallo, guacamole, and cilantro lime crema.</p>
          </>),
        addOns: [
          { label: "Add diablo shrimp", price: "+6" },
          { label: "Add seasoned ground beef", price: "+4" },
          { label: "Add grilled chipotle lime chicken", price: "+4" },
        ],
      },
      {
        name: "Queso Blanco Dip & Chips",
        price: "9",
        description: (<>
            <p>Hatch green chile queso blanco sauce and house made tortilla chips.</p>
          </>),
      },
      {
        name: "Guacamole & Chips",
        price: "11",
        description: (<>
            <p>Fresh-made guacamole with house made tortilla chips</p>
          </>),
      },
      {
        name: "Pretzel Bites",
        price: "9",
        description: (<>
            <p>Served with a side of queso blanco sauce.</p>
          </>),
      },
      {
        name: "TJ Dog",
        price: "10",
        description: (<>
            <p>1/4 lb all-beef dog, fajitas, bacon, queso fresco, and cilantro-lime crema. Served with a side of roasted salsa.</p>
          </>),
      },
    ],
  },
  {
    id: "tacos",
    label: "Tacos",
    caption: (<>
            <p>Two tacos per order.</p>
          </>),
    items: [
      {
        name: "Chicken Tikka Masala Tacos",
        price: "10",
        description: (<>
            <p>Chipotle chicken stewed in tikka masala sauce, shaved cabbage, pickled red onion, and cilantro.</p>
          </>),
      },
      {
        name: "Baja Fish Tacos",
        price: "11",
        description: (<>
            <p>Fresh beer battered swai, cabbage, pico de gallo, guacamole, and cilantro lime crema. <br /> <em>Served with a side of fire roasted salsa. The perfect Pilsner companion!</em></p>
          </>),
      },
      {
        name: "Diablo Shrimp Tacos",
        price: "10",
        description: (<>
            <p>Adobo chipotle shrimp, cabbage, pico de gallo, guacamole, and cilantro lime crema.</p>
          </>),
      },
      {
        name: "Pork Belly Tacos",
        price: "11",
        description: (<>
            <p>Slow roasted hoisin sambal glazed pork belly, cabbage, pickled Fresno chilies, crispy onion, herb aioli, and cilantro. <br /> <em>Get your taste buds ready!</em></p>
          </>),
      },
    ],
    sideTitle: "Add a side to any order",
    sideAddOns: [
      { label: "Fries or salad", price: "+6" },
      { label: "Onion rings", price: "+7" },
    ],
  },
  {
    id: "fries",
    label: "Fries",
    items: [
      {
        name: "Side of Fries",
        price: "6",
        description: (<>
            <p>Kennebec potatoes cooked ’til golden brown and delicious. Served with a side of fry sauce.</p>
          </>),
      },
      {
        name: "Side of Onion Rings",
        price: "7",
        description: (<>
            <p>Served with a side of buttermilk ranch.</p>
          </>),
      },
      {
        name: "Tikka Masala Fries",
        price: "12/17",
        description: (<>
            <p>Oaxaca cheese, pickled red onion, tikka masala sauce, and cilantro smothered over a bed of crispy golden-brown French fries.</p>
          </>),
        addOns: [
          { label: "Add diablo shrimp", price: "+6" },
          { label: "Add seasoned ground beef", price: "+4" },
          { label: "Add grilled chipotle lime chicken", price: "+4" },
        ],
      },
      {
        name: "Pastrami Cheese Fries",
        price: "15/23",
        description: (<>
            <p>Shaved Pastrami, oaxaca cheese, pickled red onions, pickled fresno chilies, and dijonaise, on a bed of golden-brown French fries.</p>
          </>),
      },
      {
        name: "Hangover Fries",
        price: "12/19",
        description: (<>
            <p>Seasoned chopped burger, American cheese, pickled Fresno chilies, and fry sauce loaded on a bed of crispy golden-brown French fries.</p>
          </>),
      },
      {
        name: "Philly Cheesesteak Fries",
        price: "14/22",
        description: (<>
            <p>Shaved sirloin, sauteed onions &amp; peppers, provolone cheese sauce on a bed of golden-brown French fries.</p>
          </>),
      },
      {
        name: "Garbage Fries",
        price: "14/22",
        description: (<>
            <p>Grilled chipotle lime chicken, slow roasted pork belly, cheese, pico de gallo, guacamole, and cilantro lime crema loaded on a bed of golden-brown French fries.</p>
          </>),
      },
    ],
  },
  {
    id: "burgers-sandwiches",
    label: "Burgers & Sandwiches",
    caption: (<>
            <p>Proudly serving bánh mì sandwiches, again!</p>
          </>),
    items: [
      {
        name: "Crispy Chicken Sandwich",
        price: "13",
        description: (<>
            <p>Lettuce, tomatoes, pickles, and mayo. <br /> <strong>Choose from:</strong> buffalo, mango habanero, honey garlic bbq, dry, or nashville hot if you like it spicy! <br /> <em>Warning: Nashville Hot is VERY spicy. Not for the faint of heart.</em></p>
          </>),
        addOns: [
          { label: "Add avocado, fried egg or bacon", price: "+2" },
        ],
      },
      {
        name: "Craft Burger*",
        price: "14",
        description: (<>
            <p>American cheese, Lettuce, tomatoes, pickles, caramelized onion, and fry sauce. Cooked to medium-well unless requested otherwise.</p>
          </>),
        addOns: [
          { label: "Add avocado, fried egg or bacon", price: "+2" },
        ],
      },
      {
        name: "BBQ Bacon Burger*",
        price: "15",
        description: (<>
            <p>American cheese, candied bacon, crispy onion rings, and BBQ sauce. Cooked to medium-well unless requested otherwise.</p>
          </>),
        addOns: [
          { label: "Add avocado, fried egg or bacon", price: "+2" },
        ],
      },
      {
        name: "Hot Pastrami Sandwich",
        price: "18",
        description: (<>
            <p>1/2 lb shaved pastrami, Oaxaca cheese, pickled red onion, dill pickles, Dijonnaise, and pickled Fresno chilies. <br /> <em>Explosion of flavors in every bite!</em></p>
          </>),
      },
      {
        name: "Signature BBQ Pork Bánh Mì**",
        price: "14",
        description: (<>
            <p>Lemongrass honey soy glazed pork, pickled veggies, fresh cucumber, cilantro, jalapeno, and mayo.</p>
          </>),
      },
      {
        name: "Crispy Cauliflower Bánh Mì",
        price: "13",
        description: (<>
            <p>Sweet chili glazed cauliflower, pickled veggies, fresh cucumber, cilantro, jalapeño, and mayo.</p>
          </>),
      },
      {
        name: "Philly Cheesesteak",
        price: "18",
        description: (<>
            <p>1/2 lb of shaved sirloin, sauteed onions &amp; peppers, and provolone cheese sauce.</p>
          </>),
      },
      {
        name: "BLTA",
        price: "12",
        description: (<>
            <p>Thick-cut bacon, lettuce, tomatoes, avocado, pickled Fresno chilies, and mayo.</p>
          </>),
      },
    ],
    sideTitle: "Add a side",
    sideAddOns: [
      { label: "Fries or salad", price: "+6" },
    ],
    footnote: (<>
            <p>* Thoroughly cooking foods of animal origin such as beef, eggs, fish, lamb, milk, poultry, or shellfish reduces the risk of foodborne illness. Individuals with certain health conditions may be at a higher risk if these foods are consumed raw or undercooked. <br /> **contains fish sauce</p>
          </>),
  },
  {
    id: "salads",
    label: "Salads",
    items: [
      {
        name: "Classic Wedge Salad",
        price: "13",
        description: (<>
            <p>Iceberg, cherry tomatoes, blue cheese, pickled red onion, and slow roasted pork belly lardons.</p>
          </>),
      },
      {
        name: "Chef's Cobb Salad",
        price: "15",
        description: (<>
            <p>Chopped romaine, bacon, cherry tomatoes, cucumber, carrots, soft boiled egg, and blue cheese.</p>
          </>),
      },
      {
        name: "Taco Salad",
        price: "17",
        description: (<>
            <p>Chopped romaine, house cheese blend, pico de gallo, guacamole, cilantro lime crema, fire roasted salsa, and crispy corn tortilla strips with choice of chipotle chicken or seasoned ground beef.</p>
          </>),
      },
    ],
    sideTitle: "Add to any salad",
    sideAddOns: [
      { label: "Soft-boiled egg", price: "+2.5" },
      { label: "Thick-cut bacon", price: "+2.5" },
      { label: "Grilled chipotle chicken", price: "+4" },
      { label: "Seasoned ground beef", price: "+4" },
      { label: "Diablo shrimp", price: "+6" },
      { label: "Slow roasted pork belly", price: "+6" },
    ],
  },
  {
    id: "rice-bowls",
    label: "Rice Bowls",
    caption: (<>
            <p>Served with a scoop of Hawaiian-style mac salad, green onion, shaved cabbage, and calrose rice unless noted otherwise.</p>
          </>),
    items: [
      {
        name: "Teriyaki Chicken Rice Bowl",
        price: "17",
      },
      {
        name: "Sweet Chili Crispy Cauliflower Rice Bowl",
        price: "15",
      },
      {
        name: "Hoisin Sambal Glazed Pork Belly Rice Bowl",
        price: "18",
      },
      {
        name: "Enchilada Rice Bowl",
        price: "12",
        description: (<>
            <p>Enchilada sauce, pico de gallo, iceberg lettuce, cilantro lime crema, green onion, on a bed of fluffy rice.</p>
          </>),
        addOns: [
          { label: "Add diablo shrimp", price: "+6" },
          { label: "Add seasoned ground beef", price: "+4" },
          { label: "Add grilled chipotle lime chicken", price: "+4" },
        ],
      },
      {
        name: "Tikka Masala Rice Bowl",
        price: "17",
        description: (<>
            <p>Coconut tikka-masala curry over a bed of fluffy rice. Choice of chicken or paneer and spinach.</p>
          </>),
      },
    ],
    sideTitle: "Add to any rice bowl",
    sideAddOns: [
      { label: "Fried egg or avocado", price: "+2" },
    ],
  },
 ];

function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <div className="group/item overflow-hidden py-15 first:pt-0 md:py-20 md:text-shadow-menu-item">
      <div className="flex">
        <h3 className="focus-visible:outline-inset font-quaternary uppercase text-white mr-25 text-24 min-w-0 flex-1 md:mr-30 md:w-495 md:flex-none">
          {item.name}
        </h3>
        <span className="font-quaternary text-gold shrink-0 text-24 leading-tight">
          {item.price}
        </span>
      </div>
      {item.description && (
        <div className="-mt-10 max-w-full md:max-w-440 *:last:mb-0">
          {item.description}
        </div>
      )}
      {item.addOns?.map((addOn) => (
        <p
          key={addOn.label}
          className="mt-5 mb-0 max-w-full font-bold text-grey-light-a text-12 md:max-w-440 md:text-14"
        >
          {addOn.label}
          <span className="text-tan whitespace-nowrap"> {addOn.price}</span>
        </p>
      ))}
    </div>
  );
}

function SideAddOns({
  title,
  addOns,
}: {
  title: string;
  addOns: MenuAddOn[];
}) {
  return (
    <div className="mt-30 w-0 min-w-full">
      <div className="h-1 bg-grey-dark-3 mb-20" aria-hidden="true"></div>
      <p className="my-0 font-secondary uppercase text-tan text-12 tracking-1 md:text-14">
        {title}
      </p>
      <ul
        role="list"
        className="list-none flex flex-wrap ml-0 mt-10 mb-0 gap-x-25 gap-y-5 leading-1.3 text-white text-14 md:text-16"
      >
        {addOns.map((addOn) => (
          <li key={addOn.label} className="m-0">
            {addOn.label}
            <span className="font-bold text-tan whitespace-nowrap">
              {" "}
              {addOn.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Menu() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const lastIndex = MENU_CATEGORIES.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveId(MENU_CATEGORIES[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <>
      <section
        id="menu"
        className="my-120 first:mt-0 last:mb-0 md:my-200 relative"
        aria-labelledby="menu-title"
        data-section=""
      >
        <div>
          <div className="page-container md:flex" data-variant="medium">
            <div className="relative md:mr-70 md:w-705">
              <figure
                className="relative ml-auto z-1 overflow-hidden proportional-240/185 -mr-10 w-215 md:proportional-605/470 md:mr-0 md:w-470 bg-grey-dark-2"
                aria-hidden="true"
              >
                <img src="/images/hero-mandi.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
              </figure>
              <figure
                className="absolute left-0 z-2 overflow-hidden proportional-165/110 -ml-10 top-15 w-135 md:proportional-415/275 md:ml-0 md:top-40 md:w-275 bg-grey-dark-2"
                aria-hidden="true"
              >
                <img src="/images/hero-biryani.jpg" alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
              </figure>
              <div
                className="menu-shape absolute origin-left proportional-1/1 left-60 -top-25 w-140 md:left-160 md:-top-60 md:w-310"
                aria-hidden="true"
              ></div>
            </div>
            <div className="mt-30 md:flex-1 md:mt-60">
              <h2 className="menu-intro-title uppercase text-gold relative z-1 text-40 md:max-w-270">
                Perfect Pint Partners
              </h2>
              <div className="rich-text mt-30 md:mt-40">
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
                  friends and family. Be present and talk to each other!
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-80 md:mt-100">
          <div className="page-container" data-variant="small">
            <div className="flex items-end md:justify-between">
              <h2
                id="menu-title"
                className="uppercase text-gold text-44 w-285 md:text-right md:w-170"
              >
                Menu
              </h2>
            </div>
            <div className="mt-50 md:flex md:mt-80">
              <div className="overflow-hidden -mx-30 md:ml-0 md:mr-60 md:w-170">
                <div
                  className="scrollbar-none flex items-end -mb-scrollbar overflow-x-auto overflow-y-hidden pb-scrollbar pl-30 pr-30 md:block md:mb-0 md:overflow-visible md:pb-0 md:pl-0 md:pr-0"
                  role="tablist"
                  aria-labelledby="menu-title"
                  aria-orientation="vertical"
                >
                  {MENU_CATEGORIES.map((category, index) => {
                    const isActive = category.id === activeId;
                    return (
                      <div
                        key={category.id}
                        className="pr-30 shrink-0 mt-desktop-40 md:pr-0 md:first:mt-0"
                        role="presentation"
                      >
                        <button
                          ref={(element) => {
                            tabRefs.current[index] = element;
                          }}
                          className="menu-tab focus-visible:outline-inset uppercase font-bold text-left relative overflow-hidden pb-10 text-grey-dark-8 text-18 tracking-1.8 leading-1.2 max-w-155 transition-color duration-slow not-aria-selected:hover:text-white not-aria-selected:hover-active:text-gold aria-selected:text-tan md:pb-0 md:w-full md:text-right md:relative md:text-16 md:max-w-none"
                          type="button"
                          role="tab"
                          id={`menu-tab-${category.id}`}
                          aria-selected={isActive}
                          aria-controls={`menu-panel-${category.id}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => setActiveId(category.id)}
                          onKeyDown={(event) => handleTabKeyDown(event, index)}
                        >
                          <span className="bg-black md:pl-15">
                            {category.label}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
                <p className="menu-swipe-hint px-30 md:hidden">Swipe</p>
              </div>
              <div className="mt-50 md:mt-0 flex-1 relative">
                {MENU_CATEGORIES.map((category) => {
                  const isActive = category.id === activeId;
                  return (
                    <div
                      key={category.id}
                      className={
                        isActive ? "relative w-full md:w-fit" : "hidden"
                      }
                      role="tabpanel"
                      id={`menu-panel-${category.id}`}
                      aria-labelledby={`menu-tab-${category.id}`}
                      tabIndex={0}
                    >
                      <h2 className="hidden uppercase font-bold text-tan text-18 tracking-1.8 leading-1.2 mb-30 md:text-16">
                        {category.label}
                      </h2>
                      {category.caption && (
                        <div className="menu-caption rich-text mb-30 text-grey-dark-8 text-12 -mt-5 md:text-14">
                          {category.caption}
                        </div>
                      )}
                      <div>
                        {category.items.map((item) => (
                          <MenuItemRow key={item.name} item={item} />
                        ))}
                      </div>
                      {category.sideTitle && category.sideAddOns && (
                        <SideAddOns
                          title={category.sideTitle}
                          addOns={category.sideAddOns}
                        />
                      )}
                      {category.footnote && (
                        <div className="rich-text mt-30 text-grey-dark-8 text-12 md:text-14 md:w-495">
                          {category.footnote}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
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
  );
}
