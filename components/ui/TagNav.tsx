"use client";

import Link from "next/link";
import { useState, type MouseEvent, type PointerEvent } from "react";
import { sectionTabs } from "@/lib/sections";
import "./tag-nav.css";

/**
 * Clothing-label navigation that hangs from the top of the viewport.
 * Ported from the dependency-free tag-nav component so the toggle, hover
 * peek, and fold-away links all run through React state instead of a
 * separate script.
 */
export function TagNav() {
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);

  const toggle = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;

    // Clicking a link navigates and folds the label, matching the original.
    if (target.closest("a")) {
      setOpen(false);
      return;
    }

    // The terminal is an overlay, not a route: ask the Terminal to open and
    // keep the label unrolled so focus has somewhere to return to.
    if (target.closest(".tag-nav__terminal")) {
      window.dispatchEvent(new Event("terminal:open"));
      return;
    }

    setOpen((current) => !current);
  };

  const enter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    setPeek(true);
  };

  return (
    <div className="tag-nav">
      <nav
        className="tag-nav__tag"
        data-open={open}
        data-peek={peek}
        aria-label="Main"
        onClick={toggle}
        onPointerEnter={enter}
        onPointerLeave={() => setPeek(false)}
      >
        {/* Dashed stitch line + scissors */}
        <div className="tag-nav__stitch" aria-hidden="true">
          <svg width="140" height="1" viewBox="0 0 140 1" fill="none">
            <line
              x1="140"
              y1="0.5"
              x2="0"
              y2="0.5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeDasharray="7"
            />
          </svg>
          <svg
            width="18"
            height="17"
            viewBox="0 0 18 17"
            fill="none"
            className="tag-nav__scissors"
          >
            <path
              d="M11.0237 9.60507L17.0995 8.41542C17.169 8.40179 17.2346 8.37285 17.2914 8.33069C17.3483 8.28853 17.395 8.23422 17.4282 8.17171C17.4614 8.1092 17.4803 8.04008 17.4834 7.96936C17.4865 7.89865 17.4738 7.82813 17.4462 7.76295L16.9311 6.55854C16.7848 6.22154 16.5333 5.94101 16.2142 5.75902C15.8952 5.57702 15.5257 5.50335 15.1612 5.54906L8.40991 6.4115L7.70752 4.58082C8.20237 4.1659 8.52462 3.58129 8.61124 2.94134C8.69786 2.30139 8.54261 1.65214 8.17586 1.1206C7.80912 0.589062 7.25726 0.213466 6.62823 0.067287C5.99921 -0.0788922 5.33828 0.0148611 4.77472 0.330208C4.21117 0.645555 3.78553 1.15981 3.58108 1.77237C3.37662 2.38494 3.40806 3.05175 3.66923 3.64236C3.93041 4.23298 4.40253 4.70491 4.99325 4.96584C5.58397 5.22677 6.25079 5.25794 6.86328 5.05323L7.43403 6.51424L4.85703 6.8686C4.52839 6.30865 4.00269 5.89143 3.38273 5.69854C2.76278 5.50565 2.09316 5.55096 1.50485 5.82561C0.916531 6.10027 0.451829 6.58451 0.201624 7.18363C-0.0485806 7.78276 -0.0662913 8.45367 0.151955 9.06516C0.370203 9.67665 0.808709 10.1847 1.38172 10.49C1.95472 10.7954 2.62101 10.8759 3.25028 10.716C3.87955 10.5561 4.42654 10.1672 4.78426 9.62537C5.14198 9.08354 5.28472 8.42774 5.18455 7.78625L15.2796 6.48994C15.4397 6.47025 15.6019 6.5029 15.7419 6.58303C15.8819 6.66315 15.9922 6.78644 16.0564 6.93446L16.3389 7.59639L9.81775 8.87725L11.6855 15.2485L10.9678 15.3021C10.8069 15.3133 10.6466 15.2721 10.5111 15.1846C10.3755 15.0971 10.2719 14.9682 10.2157 14.817L8.16806 9.19959L7.22597 9.38414L9.33821 15.1243C9.46508 15.4701 9.70092 15.7654 10.0102 15.9655C10.3194 16.1656 10.6854 16.2598 11.0528 16.2338L12.3592 16.1372C12.4298 16.1317 12.4982 16.1105 12.5596 16.0752C12.6209 16.0399 12.6736 15.9914 12.7139 15.9331C12.7541 15.8749 12.7808 15.8084 12.7921 15.7385C12.8034 15.6686 12.7989 15.5971 12.779 15.5292L11.0237 9.60507ZM4.53055 3.30701C4.66873 3.60212 4.89136 3.84959 5.17026 4.01809C5.54332 4.24349 5.99053 4.31176 6.41384 4.20796C6.83716 4.10415 7.20205 3.83674 7.42852 3.46433C7.59783 3.18592 7.68072 2.86352 7.6667 2.53797C7.65268 2.21242 7.54238 1.89835 7.34976 1.63552C7.15714 1.3727 6.89087 1.17293 6.58465 1.06152C6.27843 0.950116 5.94605 0.932072 5.62957 1.00968C5.31309 1.08728 5.02676 1.25705 4.80682 1.49748C4.58688 1.73791 4.44323 2.0382 4.39405 2.36032C4.34487 2.68244 4.39237 3.01191 4.53055 3.30701ZM1.13815 8.88546C1.27633 9.18056 1.49896 9.42803 1.77786 9.59654C2.15092 9.82193 2.59813 9.89021 3.02145 9.78641C3.44476 9.6826 3.80965 9.41518 4.03612 9.04278C4.20543 8.76436 4.28832 8.44197 4.2743 8.11642C4.26028 7.79087 4.14998 7.4768 3.95736 7.21397C3.76474 6.95114 3.49847 6.75138 3.19225 6.63997C2.88604 6.52856 2.55365 6.51052 2.23717 6.58812C1.92069 6.66573 1.63436 6.83549 1.41442 7.07593C1.19448 7.31636 1.05083 7.61664 1.00165 7.93876C0.952471 8.26088 0.999976 8.59035 1.13815 8.88546Z"
              fillRule="evenodd"
              clipRule="evenodd"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* The visible "NAVIGATION" button */}
        <h2 className="tag-nav__heading">
          <button
            type="button"
            className="tag-nav__toggle"
            aria-label={open ? "Hide navigation links" : "Show navigation links"}
            aria-expanded={open}
            aria-controls="tag-nav-links"
          >
            NAVIGATION
          </button>
        </h2>

        {/* Links (inert until the label is opened) */}
        <ul id="tag-nav-links" className="tag-nav__links" inert={!open}>
          {sectionTabs.map((section) => (
            <li className="tag-nav__link" key={section.id}>
              <Link href={`/#${section.id}`}>{section.label.toLowerCase()}</Link>
            </li>
          ))}
          <li className="tag-nav__link">
            <button
              type="button"
              className="tag-nav__terminal"
              aria-haspopup="dialog"
            >
              terminal
            </button>
          </li>
        </ul>

        {/* Care-label icons */}
        <div className="tag-nav__icons" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <g clipPath="url(#tag-nav-clip-1)">
              <path
                d="M1.6665 3.74991C1.6665 3.74991 6.24984 7.08325 9.99984 3.74991C13.7498 0.416581 18.3332 3.74991 18.3332 3.74991"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
              <path
                d="M1.0415 0.625L2.70817 15.2083H17.2915L18.9582 0.625"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
              <path
                d="M2.8125 17.3959H17.1875"
                strokeWidth="1.04167"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
              <path
                d="M2.8125 19.4791H17.1875"
                strokeWidth="1.04167"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
            </g>
            <defs>
              <clipPath id="tag-nav-clip-1">
                <rect width="20" height="20" fill="white" />
              </clipPath>
            </defs>
          </svg>

          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <g clipPath="url(#tag-nav-clip-2)">
              <path
                d="M10 2.29163L19.375 17.7083H0.625L10 2.29163Z"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
              <path
                d="M7.5 10.625L12.5 15.625"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
              <path
                d="M12.5 10.625L7.5 15.625"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              />
            </g>
            <defs>
              <clipPath id="tag-nav-clip-2">
                <rect width="20" height="20" fill="white" />
              </clipPath>
            </defs>
          </svg>

          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M18.3332 9.99996C18.3332 14.6023 14.6022 18.3333 9.99984 18.3333C5.39746 18.3333 1.6665 14.6023 1.6665 9.99996C1.6665 5.39759 5.39746 1.66663 9.99984 1.66663C14.6022 1.66663 18.3332 5.39759 18.3332 9.99996Z"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
          </svg>

          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M2.7085 2.70837H17.2918V17.2917H2.7085V2.70837Z"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
            <path
              d="M17.2918 10C17.2918 14.0271 14.0272 17.2917 10.0002 17.2917C5.97309 17.2917 2.7085 14.0271 2.7085 10C2.7085 5.97296 5.97309 2.70837 10.0002 2.70837C14.0272 2.70837 17.2918 5.97296 17.2918 10Z"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
            <path
              d="M7.5 7.5L12.5 12.5"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
            <path
              d="M7.5 12.5L12.5 7.5"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
          </svg>

          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M16.25 7.08329H10C5 7.08329 2.5 12.0833 2.5 17.0833H17.5L15.8333 2.91663H6.66667"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="currentColor"
            />
            <path
              d="M10.4167 13.125C10.992 13.125 11.4583 12.6586 11.4583 12.0833C11.4583 11.508 10.992 11.0416 10.4167 11.0416C9.84137 11.0416 9.375 11.508 9.375 12.0833C9.375 12.6586 9.84137 13.125 10.4167 13.125Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <p className="tag-nav__origin" aria-hidden="true">
          Made in China
        </p>
      </nav>
    </div>
  );
}
