Plan: Add hero background video with overlay

- Update `src/components/Hero/HeroSection.jsx` to include a full-screen background video and a semi-transparent overlay between the video and the hero content.
- Add a `<video>` element inside the `section` before the content wrapper.
- Use both provided source URLs:
  - `https://cdn.prod.website-files.com/671a98f57a8159f0369ba23e%2F6725204f0d8f5d1de8e1392d_Scrap%20Clip1%20%281%29%20%281%29-transcode.webm`
  - `https://cdn.prod.website-files.com/671a98f57a8159f0369ba23e%2F6725204f0d8f5d1de8e1392d_Scrap%20Clip1%20%281%29%20%281%29-transcode.mp4`
- Set the video attributes: `autoPlay`, `muted`, `loop`, `playsInline`, and use Tailwind classes for full coverage.
- Add an absolute overlay `div` with a semi-transparent background (for example `bg-slate-950/60`) above the video and below the main content.
- Keep the existing decorative blurred circles and hero content wrapper unchanged.
- Ensure the video and overlay use `pointer-events-none` so the buttons and links stay clickable.
- No extra CSS file is needed unless a dedicated class is preferred.