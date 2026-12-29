"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Where the punch hole sits on the card image, as a fraction of its size. */
const HOLE_X = 0.5;
const HOLE_Y = 0.048;
const RATIO = 2888 / 1600;

/** Physics, in px and seconds. */
const GRAVITY = 4200;
const SWING_DAMPING = 0.9;
const ROPE_STIFFNESS = 60;
const ROPE_DAMPING = 9;
const CARD_STIFFNESS = 140;
const CARD_DAMPING = 5;

/**
 * The ID tag hangs on a rope from the top of the page. On load it is
 * released from the top right corner and swings down into place.
 * The visitor can grab it and give it another swing.
 */
export function HangingCard() {
  const slotRef = useRef<HTMLDivElement>(null);
  const pivotRef = useRef<HTMLDivElement>(null);
  const armRef = useRef<HTMLDivElement>(null);
  const ropeRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slot = slotRef.current;
    const pivot = pivotRef.current;
    const arm = armRef.current;
    const rope = ropeRef.current;
    const card = cardRef.current;
    if (!slot || !pivot || !arm || !rope || !card) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Rope length at rest: from the top of the page to the card's hole.
    let restLength = 0;
    let cardHeight = 0;

    // State: rope angle (rad, 0 = straight down, negative = to the right),
    // rope length, and the card's own tilt around the hole.
    let angle = 0;
    let angleVel = 0;
    let length = 0;
    let lengthVel = 0;
    let tilt = 0;
    let tiltVel = 0;

    let dragging = false;
    let lastDragAngle = 0;
    let lastDragTime = 0;
    let frame = 0;
    let lastTime = 0;
    let settled = false;

    function measure() {
      const rect = slot!.getBoundingClientRect();
      const pageTop = rect.top + window.scrollY;
      cardHeight = rect.width * RATIO;
      restLength = pageTop + cardHeight * HOLE_Y;
      pivot!.style.top = `${-pageTop}px`;
    }

    function render() {
      arm!.style.transform = `rotate(${angle}rad)`;
      rope!.style.height = `${length}px`;
      card!.style.transform = `translate(-${HOLE_X * 100}%, ${
        length - cardHeight * HOLE_Y
      }px) rotate(${tilt}rad)`;
    }

    function step(time: number) {
      const dt = Math.min((time - lastTime) / 1000, 1 / 30);
      lastTime = time;

      if (!dragging) {
        // Pendulum with a stretchy rope that reels out to its rest length.
        const lengthAcc =
          ROPE_STIFFNESS * (restLength - length) - ROPE_DAMPING * lengthVel;
        lengthVel += lengthAcc * dt;
        length += lengthVel * dt;

        const angleAcc =
          -(GRAVITY / length) * Math.sin(angle) -
          (2 * lengthVel * angleVel) / length -
          SWING_DAMPING * angleVel;
        angleVel += angleAcc * dt;
        angle += angleVel * dt;

        // The card lags behind the rope a little, then catches up.
        const tiltAcc =
          -CARD_STIFFNESS * tilt - CARD_DAMPING * tiltVel - angleAcc * 0.35;
        tiltVel += tiltAcc * dt;
        tilt += tiltVel * dt;
      }

      render();

      settled =
        !dragging &&
        Math.abs(angle) < 0.0005 &&
        Math.abs(angleVel) < 0.0005 &&
        Math.abs(tilt) < 0.0005 &&
        Math.abs(restLength - length) < 0.2 &&
        Math.abs(lengthVel) < 0.2;

      frame = settled ? 0 : requestAnimationFrame(step);
    }

    function start() {
      if (frame) return;
      settled = false;
      lastTime = performance.now();
      frame = requestAnimationFrame(step);
    }

    measure();

    if (reduceMotion) {
      length = restLength;
      render();
    } else {
      // Released from the top right corner.
      length = restLength * 0.55;
      angle = -1.35;
      tilt = 0.4;
      render();
      start();
    }
    card.style.visibility = "visible";

    function onResize() {
      measure();
      if (reduceMotion || settled) {
        length = restLength;
        render();
      }
    }

    function pointerAngle(event: PointerEvent) {
      const rect = pivot!.getBoundingClientRect();
      return Math.atan2(rect.left - event.clientX, event.clientY - rect.top);
    }

    function onPointerDown(event: PointerEvent) {
      if (reduceMotion) return;
      dragging = true;
      card!.setPointerCapture(event.pointerId);
      lastDragAngle = pointerAngle(event);
      lastDragTime = performance.now();
      angleVel = 0;
      start();
    }

    function onPointerMove(event: PointerEvent) {
      if (!dragging) return;
      const now = performance.now();
      const next = Math.max(-1.2, Math.min(1.2, pointerAngle(event)));
      const dt = Math.max((now - lastDragTime) / 1000, 1 / 120);
      angleVel = (next - lastDragAngle) / dt;
      tilt = -angleVel * 0.02;
      angle = next;
      lastDragAngle = next;
      lastDragTime = now;
    }

    function onPointerUp() {
      if (!dragging) return;
      dragging = false;
      angleVel = Math.max(-6, Math.min(6, angleVel));
      start();
    }

    window.addEventListener("resize", onResize);
    card.addEventListener("pointerdown", onPointerDown);
    card.addEventListener("pointermove", onPointerMove);
    card.addEventListener("pointerup", onPointerUp);
    card.addEventListener("pointercancel", onPointerUp);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      card.removeEventListener("pointerdown", onPointerDown);
      card.removeEventListener("pointermove", onPointerMove);
      card.removeEventListener("pointerup", onPointerUp);
      card.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <div
      ref={slotRef}
      className="relative aspect-[1600/2888] w-[clamp(6.5rem,calc((100svh_-_38rem)*0.554),10rem)] sm:w-[clamp(7rem,calc((100svh_-_34rem)*0.554),11rem)]"
    >
      {/* Pivot: pinned to the very top of the page, above the card. */}
      <div ref={pivotRef} className="absolute left-1/2 size-0">
        <div ref={armRef} className="absolute top-0 left-0 origin-top-left">
          <div
            ref={ropeRef}
            aria-hidden
            className="pointer-events-none absolute top-0 -left-px w-0.5 rounded-full bg-ink"
          />
          <div
            ref={cardRef}
            className="invisible absolute top-0 left-0 w-[clamp(6.5rem,calc((100svh_-_38rem)*0.554),10rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:w-[clamp(7rem,calc((100svh_-_34rem)*0.554),11rem)]"
            style={{ transformOrigin: `${HOLE_X * 100}% ${HOLE_Y * 100}%` }}
          >
            <Image
              src="/james-victor-card.png"
              alt="ID tag reading “Bring me the problem”, with a photo of James Victor. Name: James Victor. Work: Product engineer. Based in: Abuja, Nigeria."
              width={1600}
              height={2888}
              preload
              draggable={false}
              sizes="176px"
              className="pointer-events-none h-auto w-full drop-shadow-[0_18px_24px_rgb(25_24_20/0.18)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
