import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollController = {
  scrollTop: (value?: number) => number | void;
  scrollTo: (target: string | null, smooth?: boolean, position?: string) => void;
  paused: (value?: boolean) => boolean | void;
};

export const smoother: SmoothScrollController = {
  scrollTop(value?: number) {
    if (typeof value === "number") {
      window.scrollTo({ top: value, behavior: "auto" });
      return;
    }
    return window.scrollY;
  },
  scrollTo(target: string | null, smooth = true) {
    if (!target) return;
    document.querySelector(target)?.scrollIntoView({
      behavior: smooth ? "smooth" : "auto",
      block: "start",
    });
  },
  paused() {
    return false;
  },
};

const Navbar = () => {
  useEffect(() => {
    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const elem = e.currentTarget as HTMLAnchorElement;
          const section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollTrigger.refresh(true);
    });
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Ashwin Raj
        </a>
        <a
          href="mailto:ar6936376@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          ar6936376@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
