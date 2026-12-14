// Timings are in seconds on the 600 × 490 SVG artboard. A single set of
// Web Animations runs on the document clock without per-frame React updates.
type Cue = [number, Keyframe];
const settle = "cubic-bezier(.19,1,.28,1)";
const spring = "cubic-bezier(.25,1.35,.35,1)";
const slide = "cubic-bezier(.64,0,.2,1)";
const move = (x: number, y: number, scale = 1) =>
  `translate(${x / 6}%,${y / 4.9}%) scale(${scale})`;

export function createCrmFilm(root: HTMLElement) {
  const full = root.dataset.business === "cleaning";
  const modules = full ? 10.75 : 0;
  const ready = modules + 4.9;
  const contacts = ready + 2.3;
  const pipeline = contacts + 3.1;
  const booking = pipeline + 3.4;
  const followUp = booking + 3.4;
  const result = followUp + 3.5;
  const end = result + 2.15;
  const animations: Animation[] = [];
  const part = (name: string) =>
    root.querySelector<SVGElement>(`[data-track="${name}"]`)!;
  const items = (name: string) =>
    Array.from(root.querySelectorAll<SVGElement>(`[data-${name}]`));

  function track(target: Element, ...cues: Cue[]) {
    const frames = cues.map(([time, frame]) => ({
      easing: settle,
      ...frame,
      offset: time / end,
    }));
    // Extend both holds, so an element never drifts toward its CSS value.
    if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0 });
    if (frames[frames.length - 1].offset < 1)
      frames.push({ ...frames[frames.length - 1], offset: 1 });
    const animation = target.animate(frames, {
      duration: end * 1000,
      iterations: Infinity,
      fill: "both",
    });
    animation.pause();
    animations.push(animation);
    return animation;
  }

  function reveal(target: Element, start: number, until?: number, rise = 18) {
    const cues: Cue[] = [
      [start, { opacity: 0, transform: move(0, rise), easing: settle }],
      [start + 0.53, { opacity: 1, transform: move(0, 0) }],
    ];
    if (until !== undefined)
      cues.push(
        [until - 0.38, { opacity: 1, transform: move(0, 0), easing: slide }],
        [until + 0.02, { opacity: 0, transform: move(0, -rise) }],
      );
    track(target, ...cues);
  }

  const times = [
    ...(full ? [0, 5.65] : []),
    modules,
    ready,
    contacts,
    pipeline,
    booking,
    followUp,
    result,
  ];
  items("title").forEach((title, index) => {
    const inAt = times[index],
      outAt = times[index + 1] ?? end - 0.04;
    reveal(title, inAt, outAt, 22);
    // A short stagger resolves the headline one word at a time.
    title.querySelectorAll("tspan").forEach((word, i) => {
      track(
        word,
        [inAt + 0.065 * i, { opacity: 0 }],
        [inAt + 0.48 + 0.065 * i, { opacity: 1 }],
      );
    });
  });

  // Pull the same workspace apart into the Axis Engine's three planes,
  // then reunite them as the selected modules dock in the sidebar.
  const flat = move(0, 0);
  const layers = (depth: number) =>
    `translateY(${depth / 4.9}%) skewX(-9deg) scale(.88,.72)`;
  const assemble = (node: Element, depth: number, face: boolean) => {
    const opacity = face ? 1 : 0;
    track(
      node,
      [0.1, { opacity: 0, transform: move(0, 4, 0.78) }],
      [0.64, { opacity, transform: flat }],
      [ready - 0.95, { opacity, transform: flat, easing: slide }],
      [ready - 0.19, { opacity: 1, transform: layers(depth) }],
      [ready + 0.1, { opacity: 1, transform: layers(depth), easing: slide }],
      [ready + 0.8, { opacity: 1, transform: move(0, 0, 1.016) }],
      [ready + 1.16, { opacity, transform: flat }],
      [end - 0.44, { opacity, transform: flat, easing: slide }],
      [end - 0.06, { opacity: 0, transform: move(0, -9, 0.8) }],
    );
  };
  items("plate").forEach((plate, i) => assemble(plate, 35 - 35 * i, false));
  assemble(part("window"), -35, true);

  // The axis is the shared frame at both ends. There is no timer or
  // remount at the seam, so all tracks pause and repeat together.
  track(
    part("pivot"),
    [0, { opacity: 1, transform: "scale(1)" }],
    [0.33, { opacity: 0, transform: "scale(1.26)" }],
    [end - 0.31, { opacity: 0, transform: "scale(.72)" }],
    [end, { opacity: 1, transform: "scale(1)" }],
  );
  track(
    part("shine"),
    [ready + 0.12, { opacity: 0, transform: move(-50, 0) }],
    [ready + 0.27, { opacity: 1, transform: move(45, 0), easing: "linear" }],
    [ready + 0.91, { opacity: 1, transform: move(550, 0) }],
    [ready + 1.1, { opacity: 0, transform: move(650, 0) }],
  );

  const pointer: Cue[] = [];
  const taps: Cue[] = [];
  function press(time: number, x: number, y: number) {
    const at = move(x, y);
    pointer.push(
      [
        time - 0.6,
        { opacity: 0, transform: move(x + 44, y + 24), easing: settle },
      ],
      [time - 0.16, { opacity: 1, transform: at }],
      [time + 0.08, { opacity: 1, transform: at }],
      [time + 0.42, { opacity: 0, transform: move(x + 6, y + 2) }],
    );
    taps.push(
      [time - 0.15, { transform: "scale(1)", opacity: 1 }],
      [time, { transform: "scale(.64)", opacity: 1 }],
      [time + 0.38, { transform: "scale(2.15)", opacity: 0 }],
      [time + 0.41, { transform: "scale(1)", opacity: 0 }],
    );
  }

  if (full) {
    reveal(part("profile-title"), 0, 5.65);
    reveal(part("profile"), 0.1, 5.65);
    track(
      part("business"),
      [5.31, { opacity: 0, transform: move(154, 64) }],
      [5.4, { opacity: 1, transform: move(154, 64), easing: slide }],
      [5.99, { opacity: 1, transform: move(0, 0) }],
    );
    reveal(part("industry"), 5.65, modules);
    // Each list reacts to the same input caret. Keep the chosen row in the
    // DOM while it moves from the third suggestion into the first slot.
    track(part("placeholder"), [6.79, { opacity: 1 }], [6.98, { opacity: 0 }]);
    const queryTimes = [6.95, 7.06, 7.22, 7.38, 7.55, 8.52, 8.74, 8.94];
    items("suggestion").forEach((row, index) => {
      const slot = index % 4;
      if (index < 4) {
        reveal(
          row,
          5.82 + slot * 0.07,
          queryTimes[1] + 0.23 + slot * 0.045,
          11,
        );
      } else if (index === 6) {
        track(
          row,
          [7.41, { opacity: 0, transform: move(0, 16) }],
          [7.86, { opacity: 1, transform: move(0, 0) }],
          [8.76, { opacity: 1, transform: move(0, 0), easing: slide }],
          [9.24, { opacity: 1, transform: move(0, -105) }],
          [9.42, { opacity: 1, transform: move(0, -102) }],
          [10.21, { opacity: 1, transform: move(0, -102) }],
          [10.42, { opacity: 0, transform: move(0, -109) }],
        );
      } else {
        reveal(row, 7.27 + slot * 0.07, 8.96 + slot * 0.035, 12);
      }
    });
    press(9.76, 466, 268);
    track(
      part("choice"),
      [9.35, { opacity: 0 }],
      [9.73, { opacity: 0.72 }],
      [9.86, { opacity: 1 }],
    );
    track(part("chosen-arrow"), [9.42, { opacity: 1 }], [9.74, { opacity: 0 }]);
    reveal(part("industry-check"), 9.78, undefined, 7);
    track(
      part("industry-tag"),
      [10.28, { opacity: 0, transform: move(-286, 139) }],
      [10.41, { opacity: 1, transform: move(-269, 133), easing: slide }],
      [10.96, { opacity: 1, transform: move(0, 0) }],
    );

    const typing = [
      [0.65, 1.58],
      [1.78, 2.48],
      [2.68, 3.14],
      [3.32, 3.78],
      [3.98, 4.9],
      [queryTimes[0], queryTimes[queryTimes.length - 1]],
    ];
    const carets = items("caret"),
      ticks = items("tick"),
      focus = items("focus");
    items("type").forEach((node, i) => {
      const text = node as SVGTextElement;
      const [start, stop] = typing[i];
      const isQuery = i === typing.length - 1;
      const count = isQuery ? queryTimes.length - 1 : text.getNumberOfChars();
      const width = text.getComputedTextLength();
      if (!width || !count) return;
      const letters: Cue[] = [];
      const cursor: Cue[] = [
        [start - 0.06, { opacity: 0, transform: move(0, 0) }],
      ];
      for (let n = 0; n <= count; n++) {
        const length = n ? text.getSubStringLength(0, n) : 0;
        const t = isQuery
          ? queryTimes[n]
          : start + ((stop - start) * n) / count;
        letters.push([
          t,
          {
            clipPath: `inset(0 ${100 * (1 - length / width)}% 0 0) fill-box`,
            easing: "steps(1,end)",
          },
        ]);
        cursor.push([
          t,
          {
            opacity: 1,
            transform: move(length + 2, 0),
            easing: "steps(1,end)",
          },
        ]);
      }
      cursor.push([stop + 0.1, { opacity: 0, transform: move(width + 2, 0) }]);
      // Accept the suggestion in one step, completing the partial query.
      if (isQuery)
        letters.push([9.76, { clipPath: "inset(0 0 0 0) fill-box" }]);
      track(text, ...letters);
      // Hand the typed business name to the header without two visible copies.
      if (i === 0) track(text, [5.28, { opacity: 1 }], [5.36, { opacity: 0 }]);
      track(carets[i], ...cursor);
      if (ticks[i]) {
        reveal(ticks[i], stop, undefined, 6);
        track(
          focus[i],
          [start - 0.14, { opacity: 0 }],
          [start + 0.08, { opacity: 0.74 }],
          [stop, { opacity: 0.74 }],
          [stop + 0.35, { opacity: 0 }],
        );
      }
    });
  } else {
    reveal(part("business"), 0);
    reveal(part("industry-tag"), 0);
  }

  // The four icons travel from the picker to their final sidebar positions.
  // Keep the second half of the tour identical in both business examples.
  reveal(part("groups"), modules, ready);
  const expanded = items("full"),
    compact = items("compact"),
    toggles = items("toggle");
  const yDelta = [24, 5, 39, 20];
  items("module").forEach((module, i) => {
    const y = yDelta[i],
      start = modules + 0.12 + i * 0.09;
    track(
      module,
      [start, { opacity: 0, transform: move(9, y + 16) }],
      [start + 0.44, { opacity: 1, transform: move(9, y) }],
      [
        ready - 0.22 + i * 0.055,
        { opacity: 1, transform: move(9, y), easing: slide },
      ],
      [ready + 0.52 + i * 0.055, { opacity: 1, transform: move(0, 0) }],
    );
    track(
      expanded[i],
      [ready - 0.36, { opacity: 1 }],
      [ready + 0.05, { opacity: 0 }],
    );
    reveal(compact[i], ready + 0.12 + i * 0.04, undefined, 6);
    const checkAt = modules + [0.5, 0.69, 1.9, 3.15][i];
    track(
      toggles[i],
      [checkAt, { opacity: 0, transform: "scale(.15)", easing: spring }],
      [checkAt + 0.43, { opacity: 1, transform: "scale(1)" }],
    );
  });
  press(modules + 1.9, 528, 370);
  press(modules + 3.15, 528, 414);
  track(part("pointer"), ...pointer);
  track(part("touch"), ...taps);
  reveal(part("divider"), ready + 0.12);
  reveal(part("contact"), ready + 0.35);
  reveal(part("message"), ready + 0.63, pipeline);
  reveal(part("saved"), contacts + 0.52, pipeline, 10);
  const stops = [contacts, pipeline, booking, followUp];
  const nav: Cue[] = [[contacts - 0.45, { opacity: 0, transform: move(0, 0) }]];
  stops.forEach((time, i) => {
    nav.push([time + 0.28, { opacity: 1, transform: move(0, i * 63) }]);
    nav.push([
      (stops[i + 1] ?? result) - 0.36,
      { opacity: 1, transform: move(0, i * 63), easing: slide },
    ]);
  });
  nav.push([result, { opacity: 0, transform: move(0, 189) }]);
  track(part("active"), ...nav);

  reveal(part("pipeline"), pipeline, booking);
  items("stage").forEach((row, i) =>
    reveal(row, pipeline + 0.19 + i * 0.73, undefined, 9),
  );
  track(
    part("connect"),
    [pipeline + 0.3, { transform: "scaleY(0)", easing: "linear" }],
    [pipeline + 1.76, { transform: "scaleY(1)" }],
  );
  reveal(part("calendar"), booking, followUp);
  track(
    part("day"),
    [booking + 0.46, { opacity: 0, transform: "scale(.5)", easing: spring }],
    [booking + 0.94, { opacity: 1, transform: "scale(1)" }],
  );
  // Expand the selected day into the actual reservation.
  track(
    part("appointment"),
    [booking + 0.88, { opacity: 0, transform: move(0, -20, 0.19) }],
    [booking + 1.51, { opacity: 1, transform: move(0, 2, 1.025) }],
    [booking + 1.78, { opacity: 1, transform: flat }],
  );
  reveal(part("outreach"), followUp, result);
  track(
    part("bubble"),
    [
      followUp + 0.44,
      { transform: move(0, 15, 0.77), opacity: 0, easing: spring },
    ],
    [followUp + 1.1, { transform: move(0, 0), opacity: 1 }],
  );
  reveal(part("sent"), followUp + 1.34, undefined, 7);
  track(
    part("plane"),
    [followUp + 1.27, { transform: move(-90, -14, 0.55) + " rotate(-24deg)" }],
    [followUp + 1.93, { transform: flat + " rotate(0deg)" }],
  );
  reveal(part("result"), result);
  items("result").forEach((row, i) =>
    reveal(row, result + 0.1 + i * 0.16, undefined, 11),
  );

  const cues = Array.from(
    root.parentElement!.querySelectorAll<HTMLButtonElement>(".chapter-cue"),
  );
  const chapters = [
    ...(full ? [[0, 4.7]] : []),
    [modules, ready - 0.7],
    [ready, contacts + 1.6],
    [booking, booking + 2.2],
    [followUp, followUp + 2.2],
  ];
  // The rails share the film clock, including on pause, seek and loop.
  cues.forEach((cue, i) => {
    const start = chapters[i][0];
    const stop = chapters[i + 1]?.[0] ?? end;
    track(
      cue.querySelector("rect")!,
      [start, { transform: "scaleX(0)", easing: "linear" }],
      [stop, { transform: "scaleX(1)" }],
    );
  });
  function sync() {
    const time = (Number(animations[0].currentTime) / 1000) % end;
    cues.forEach((cue, i) => {
      const selected =
        time >= chapters[i][0] && time < (chapters[i + 1]?.[0] ?? end);
      if (cue.hasAttribute("aria-current") !== selected) {
        if (selected) cue.setAttribute("aria-current", "step");
        else cue.removeAttribute("aria-current");
      }
    });
  }
  let timer: number | undefined;
  return {
    seek(index: number, still: boolean) {
      const [start, snapshot] = chapters[index];
      animations.forEach((a) => {
        a.currentTime = (still ? snapshot : start + 0.42) * 1000;
      });
      sync();
    },
    play() {
      sync();
      timer ??= window.setInterval(sync, 200);
      animations.forEach((a) => a.play());
    },
    pause() {
      window.clearInterval(timer);
      timer = undefined;
      animations.forEach((a) => a.pause());
    },
    cancel() {
      window.clearInterval(timer);
      animations.forEach((a) => a.cancel());
    },
  };
}
