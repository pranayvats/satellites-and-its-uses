# Satellites and Their Uses

A self-paced interactive presentation about satellites and orbits. The default page, [index.html](index.html), has all 15 slides, including the interactive orbit and constellation figures, the game’s tech stack, Top Pilot, and sources. The slides and videos work offline when served with their media. Top Pilot uses a live connection to load scores.

For a quick walkthrough, open [short.html](short.html). The five-slide version follows the two-minute guide below. It has three orbit figures and one muted relay animation. Back, Next, and the Left and Right arrow keys work in both versions.

On Vercel, use the Other preset with no build command.

## Full deck in two minutes

Use the arrows for slides only. Pick a speed on slide 3 or a star pattern on slide 10 with its own button. For a quick tour, read just the main prompt and point to the picture. The extra facts are for visitors who stay longer.

| Time | Slides | What to show |
| --- | --- | --- |
| 0–30 s | 1–4 | Watch Earth turn. Name the Moon, then compare the three launch speeds and orbit heights. |
| 30–62 s | 5–8 | Point to the GPS signals, storm, eight-second TV relay and star nursery. |
| 62–94 s | 9–12 | Explain the race, point out Orion’s belt, find north and name one spacecraft. |
| 94–120 s | 13–15 | Follow one controller press through the game, check the scores and leave the sources on screen. |

## Present on two screens

1. Connect the projector. On Windows, press Windows + P and choose **Extend**.
2. Open either deck on the laptop and choose **Presenter mode**. Allow pop-ups if prompted.
3. Drag the audience window to the projector. Double-click its slide for full screen.
4. Use Back, Next, the arrow keys or the figure buttons on the laptop. Arrow keys work with either window focused. The audience sees the slide without controls.
5. Choose **End presenter mode** on the laptop to close the audience window. Closing it manually also leaves the current slide in place.

## Speaking guide · about two minutes including the animations

### 1 · 20 seconds
Who saw the Moon last night? It’s a satellite! A satellite travels around another body in space. Nature gave Earth the Moon. People built another satellite big enough for astronauts to live in, the International Space Station. Can you spot India below?

### 2 · 35 seconds
Imagine throwing a ball sideways. Gravity pulls it down. In this first picture, our satellite falls to Earth too. What if we give it more speed?

[Circular orbit] Now Earth curves away underneath it as fast as it falls. It keeps missing the ground. That’s a circular orbit.

[Escape path] Faster still, and it can escape. See how gravity still bends the path? These pictures leave out air resistance.

### 3 · 25 seconds
Watch the yellow pulse. The dishes are too far apart to see each other. A satellite can see both. It receives a signal and sends it back down. Other satellites help us watch cyclones. Your phone uses timing signals from several satellites to work out where you are.

### 4 · 30 seconds
Now you’re the pilot near the space station! ORBIT makes steering simpler than real orbital flight. Your ship moves forward by itself. Nudge the left stick toward the glowing ring. R2 speeds up, L2 brakes and Triangle changes your view. TypeScript handles the rules, Three.js draws space and React shows the score. You have ninety seconds!

### 5 · 10 seconds
If you could send up a satellite, what job would you give it? What would it need to carry?
