# Vineet Yadav · Portfolio

[Live portfolio](https://vineet-portfolio-two.vercel.app/) · [GitHub](https://github.com/xvineet888-bit) · [LinkedIn](https://www.linkedin.com/in/vineet18/)

My work in full-stack development, Python and computer vision. The site includes seven case studies with architecture, implementation decisions, experiments and limitations.

## Selected work

- [CineSoul](https://vineet-portfolio-two.vercel.app/projects/cinesoul/) explores movie recommendations by mood.
- [FaceID](https://vineet-portfolio-two.vercel.app/projects/faceid-facenet/) compares three recognition pipelines on a held-out image set.
- [MealMate](https://vineet-portfolio-two.vercel.app/projects/mealmate/) compares tiffin services and in-home cooking.
- [Jarvis Cinema](https://vineet-portfolio-two.vercel.app/projects/jarvis/) handles local voice commands on Windows.
- [Smart Attendance](https://vineet-portfolio-two.vercel.app/projects/smart-attendance/) covers live check-ins, corrections and eligibility.
- [Face Identification](https://vineet-portfolio-two.vercel.app/projects/face-identification/) uses dlib for webcam and image recognition.
- [FitnessPro](https://vineet-portfolio-two.vercel.app/projects/fitnesspro/) tracks workouts, meals and progress.

## Local preview

Serve the static files from the repository root with Python 3.

```sh
python -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000/). The site uses plain HTML, CSS and JavaScript with locally hosted fonts.

## Editing and deployment

Edit the homepage in `dist/index.html` and the gallery in `dist/projects.js`. The case studies use `source/original.json`, `source/studies.mjs` and the template in `source/build.mjs`. After editing the studies, regenerate their HTML with Node 22.12 or newer.

```sh
node source/build.mjs
```

Commit the generated pages along with the source. Vercel serves the checked-in `dist` directory using `vercel.json`. The theme preference is saved in the visitor's browser.
