# RepTrack

A mobile-first web app for following a 3-day muscle-gain plan (workouts, supplements and meals) every day and recording your progress. It's built from *Muscle Gain Plan with Suggestions*.

**Live app:** https://elchinfarhad.github.io/RepTrack/

## Features

- **Today**: shows the day's workout (Mon Push / Wed Pull / Fri Legs, other days are rest days). You can switch it if you train on a different day.
  - Warm-up checklist, including the shoulder warm-up.
  - **▶ How to do it**: every exercise has a tutorial video link. It opens a YouTube search for that exercise's proper form, or your own link if you set one.
  - Log weight and reps for each set. Your previous session is shown as a hint, and tapping ✓ fills it in.
  - A rest timer starts automatically after each set.
  - A "⬆ increase the load" hint appears when you hit the top of the rep range on every set last time.
  - Supplements checklist (D3, Magnesium, Zinc, Creatine, optional Whey).
  - Meals checklist with approximate kcal and protein against your 2,500–2,600 kcal and 110–130 g targets.
  - Morning weight, sleep, water and notes.
- **Progress**:
  - Weight chart with daily points, weekly average and target line.
  - kg/week trend, kg to go and an estimated number of weeks.
  - Automatic calorie advice using the plan's rule: add 150–200 kcal if the weekly average doesn't rise for 2 weeks.
  - Weekly consistency stats and a 5-week calendar.
  - A progress chart and history for each exercise.
- **Edit workouts** (Plan → *Add, edit or delete workouts*):
  - Add new workout types, such as Cardio or Upper body, or delete workouts.
  - Choose which days of the week each workout is on.
  - Add, delete or reorder exercises and change their sets, rep range, unit (reps / sec / min / each side) and type (weights / bodyweight / assisted).
  - Set your own tutorial link for an exercise.
  - Deleting something keeps your logged history, and you can reset to the original plan at any time.
  - Your edited workouts are saved and synced together with your data.
- **Plan**: the full document in collapsible sections (workouts, how to train, recovery, food plan, recipes, a shopping list you can tick off, supplements, weight tracking, suggestions).
- **Data**:
  - Profile (start, target, height).
  - **Save to a JSON file in a GitHub repo** so your data is backed up and the same on every device.
  - Download or restore a backup file.
- Works offline and can be installed on your home screen (PWA).

## Where your data is stored

1. **On your phone**, in the browser's local storage. This happens automatically and works offline.
2. **In a file on GitHub** (optional, recommended). In the app go to **Data → ☁ Cloud save**. The buttons there walk you through it:
   - Create a **private** repo, e.g. `reptrack-data`.
   - Create a fine-grained personal access token with access to only that repo and **Contents: Read and write**.
   - Paste the token and tap **Connect & save my data**. Your username is detected automatically.

   Every change is then committed to `data/reptrack-data.json` in that repo. If you use more than one device, changes are merged day by day. The token stays in your browser only.
3. **Backup file**: **Data → Download backup** gives you a `.json` file you can keep in Files or Drive.

> Keep your logged data in a **private** repo, not in this public app repo.

## iPhone app (iOS)

RepTrack is also a real iOS app. The `ios/` folder is an Xcode project made with [Capacitor](https://capacitorjs.com), which wraps this same web app. In the app:
- **Your data is stored inside the app**, plus a second copy in the app's native storage (iOS UserDefaults). Cloud save to GitHub works the same as on the web.
- **Rest-over notification:** when the rest timer ends while your phone is locked or you're in another app, you get a notification with sound.
- **Vibration** when the rest timer ends.
- **Beeps play even with the silent switch on**, and your music keeps playing.

### Install on your iPhone (Mac + free Apple ID)

You need a Mac with **Xcode** (free from the App Store) and **Node.js** (LTS from https://nodejs.org).

1. In Terminal:

   ```bash
   git clone https://github.com/ElchinFarhad/RepTrack.git
   cd RepTrack
   npm install
   npm run ios
   ```

   This builds the app and opens it in Xcode. The first time, Xcode downloads the Capacitor packages, which takes a minute.
2. In Xcode:
   - Click **App** in the left sidebar, then the **App** target, then the **Signing & Capabilities** tab.
   - Under **Team**, choose **Add an Account…** and sign in with your Apple ID, then pick **"(Your Name) (Personal Team)"**.
   - If Xcode says the bundle identifier isn't available, change it to something unique, e.g. `io.github.yourname.reptrack`.
3. Connect your iPhone with a cable, unlock it and tap **Trust**.
4. On the iPhone, go to **Settings → Privacy & Security → Developer Mode**, turn it **On** and restart the phone. (Developer Mode only appears after the iPhone has been connected to Xcode once.)
5. In Xcode, pick your iPhone at the top, then press **▶ Run**.
6. The first time, iPhone says *Untrusted Developer*. Go to **Settings → General → VPN & Device Management**, tap your Apple ID and choose **Trust**. Then open RepTrack.

**Free Apple ID:** the app stops opening after **7 days**. Connect the phone and press **▶ Run** in Xcode again. Your data is kept, because Xcode updates the app in place. Deleting the app deletes its data, unless you use Cloud save.

**Get updates:**

```bash
git pull
npm run ios
```

Then press **▶ Run** in Xcode.

**Moving your data from the web version:** the app and Safari keep separate storage. In the app, go to **Data → ☁ Cloud save** and connect with the same repo and token. Your data will load.

## Changing the plan

The easiest way to change your workouts is in the app: **Plan → Add, edit or delete workouts**. The original plan (exercises, meals, supplements and texts) is in [`js/plan.js`](js/plan.js). Your logged data is separate and isn't affected by changes to it.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. There's no build step; the app is plain HTML, CSS and JS.

## Deploy (GitHub Pages)

Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then choose the branch and `/ (root)`.

---

*General fitness information, not medical advice. Confirm the shoulder-loading exercises with your specialist.*
