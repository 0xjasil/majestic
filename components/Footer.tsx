export default function Footer() {
  return (
    <>
      <footer
        className="mt-150 mb-40 md:mt-200 md:mb-50"
        data-footer=""
        data-astro-transition-persist="footer"
      >
        <div className="page-container text-center">
          <a
            href="/"
            className="inline-block mx-auto text-gold w-260 hover:text-tan hover-active:text-white md:w-275"
            data-footer-logo=""
          >
            <img
              src="/Majestic Crown Gold Emblem.png"
              alt="Majestic Restaurant"
              style={{ width: "60px", height: "auto" }}
            />
            <span className="visually-hidden" data-footer-name="">
              Majestic Restaurant
            </span>
          </a>{" "}
          <span
            className="block text-tan text-14 w-4/5 mt-50 mx-auto"
            data-footer-text=""
            data-year=""
          >
            © 2026 Majestic Restaurant. All Rights Reserved.
          </span>{" "}
        </div>
      </footer>
    </>
  );
}
