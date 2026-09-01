# Global Ascent

Build a luxury, modern, cinematic landing page for a premium Visa & Immigration Consultancy. The design should feel like an Apple product launch combined with a high-end airline advertisement.

Overall Theme

 Minimalistic

 Premium

 Elegant

 Luxury travel

 Dark cabin aesthetic

 Smooth cinematic animations

 Large typography

 Plenty of whitespace

 Apple-inspired UI

 Glassmorphism used subtly

 Rounded corners

 No flashy gradients

 Professional corporate feel

Hero Section

The entire first viewport is occupied by a large airplane window placed exactly at the center of the screen.

The airplane window uses the provided transparent PNG overlay.

Behind the transparent window is a video that only plays inside the window opening.

The cabin wall around the window remains completely static.

Hero Animation

Inside the airplane window, an autoplay muted video plays.

The scenery represents a passenger looking outside a real commercial airplane.

Countries appear one at a time in this order:

🇺🇸 USA

↓

Clouds completely cover the window

↓

🇨🇦 Canada

↓

Clouds completely cover the window

↓

🇬🇧 United Kingdom

↓

Clouds completely cover the window

↓

🇯🇵 Japan

↓

Clouds completely cover the window

↓

🇪🇺 Europe (Paris)

↓

Clouds completely fill the window

Every transition is a smooth cloud wipe.

Only one country is visible at a time.

No carousel arrows.

No indicators.

The transitions are automatic.

Scroll Interaction

As soon as the user starts scrolling,

the airplane window remains pinned to the center.

The video continues playing until the final cloud scene.

When the clouds completely fill the airplane window,

the entire window slowly scales up.

The camera appears to fly into the clouds.

The airplane frame gradually disappears.

Eventually the clouds occupy the entire viewport.

This transition should feel identical to premium cinematic websites like Koenigsegg.

Navigation

Transparent navigation bar.

Logo on the left.

Menu on the right:

 Home

 Countries

 Services

 About

 Contact

CTA Button:

Apply Now

Rounded pill button.

Hero Content

Position the text on the left side of the hero.

Large headline:

Your Journey Begins Before You Fly

Subheading:

"Premium visa solutions for the USA, Canada, United Kingdom, Japan, Europe, and more."

Primary Button:

Start Your Visa Application

Secondary Button:

Explore Destinations

Background

Dark luxurious aircraft cabin.

Soft vignette.

Subtle ambient lighting.

No distracting textures.

Motion

 Smooth easing

 GSAP-quality animations

 Scroll-driven transitions

 No abrupt movement

 Premium cinematic timing

 Slow elegant fades

 Smooth scaling

 Cloud transitions should feel soft and realistic

Responsive

Desktop-first.

Maintain the airplane window at the center on all screen sizes.

On mobile, reduce the window size while preserving proportions.

Tech Stack

 React

 Vite

 Tailwind CSS

 GSAP + ScrollTrigger

 Framer Motion where appropriate

 Fully responsive

 Clean component structure

 Optimized for performance

Important Notes

 The airplane window is not animated; it acts as a static frame.

 Only the video visible through the transparent center changes.

 The hero section should feel immersive and luxurious, creating the sensation of looking out of an aircraft window while showcasing destinations before transitioning seamlessly into the rest of the website.
both window and ending cloud zoomed in picture i have provided

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
