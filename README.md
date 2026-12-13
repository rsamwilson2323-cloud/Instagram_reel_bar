# 🚀 Instagram Reel Bar – Instagram Reel Controls

> **Take control of Instagram Reels — adjust playback speed and seek through videos with a floating control bar.**

# Instagram Reel Bar is a lightweight, browser-based JavaScript utility that enhances the Instagram Reels viewing experience by adding a floating video control panel.

It automatically detects the currently visible Reel and provides playback speed controls, video seeking, and real-time playback information. The selected playback speed is automatically maintained when scrolling between Reels.

## ✨ Features

- **Automatic Reel Detection** – Detects the currently visible video on the Instagram page.
- **Floating Control Bar** – Adds a compact, modern control panel at the bottom of the browser window.
- **Playback Speed Control** – Switches between 1x, 2x, and 4x playback speeds.
- **Video Seeking** – Allows users to jump to any position in the current Reel using a seek slider.
- **Live Time Display** – Shows the current playback time and total video duration in MM\:SS format.
- **Automatic Speed Persistence** – Maintains the selected playback speed when scrolling to another Reel.
- **Real-Time Synchronization** – Updates the time display and seek slider automatically.
- **Active Video Selection** – Identifies the most visible video in the viewport.
- **Automatic Control Visibility** – Hides the floating control bar when no suitable video is detected.
- **Duplicate Instance Protection** – Prevents multiple instances of the control panel from being created.
- **Modern UI Design** – Features a dark glass-style floating interface with a red-accented seek slider.
- **Lightweight Execution** – Runs directly in the browser without requiring additional libraries or dependencies.

## 🎮 Available Controls

| Control      | Function                                   |
| ------------ | ------------------------------------------ |
| Time Display | Shows current time and total duration      |
| Seek Slider  | Moves forward or backward through the Reel |
| 1x           | Normal playback speed                      |
| 2x           | Double playback speed                      |
| 4x           | Four times playback speed                  |

### Playback Speed Cycle

The speed button follows this sequence:

`1x → 2x → 4x → 1x`

The selected speed is automatically applied to the currently active Reel.

## 🖥️ User Interface

The floating control bar contains:

- Current playback time
- Total video duration
- Interactive progress slider
- Playback speed toggle button

The interface uses a dark translucent background, backdrop blur, rounded corners, and a compact layout to complement Instagram's viewing experience.

## 🚀 How to Use

### Requirements

- Desktop Google Chrome or Microsoft Edge
- An active Instagram session
- Access to Instagram Reels
- JavaScript enabled in the browser

### Step 1 – Open Instagram

Open Instagram in your desktop browser:

```text
https://www.instagram.com/
```

Log in to your account.

### Step 2 – Open Reels

Navigate to Instagram Reels:

```text
https://www.instagram.com/reels/
```

### Step 3 – Open Developer Console

Press:

```text
F12
```

Select the **Console** tab.

### Step 4 – Run the Script

Open `Instagram_reel_bar.js`, copy its complete contents, paste them into the browser console, and press Enter.

### Step 5 – Start Using InstaReelX

Once executed, the floating control bar will appear when a suitable Reel video is detected.

You can now:

1. Click the speed button to switch between 1x, 2x, and 4x.
2. Drag the progress slider to seek through the video.
3. Monitor the current playback time and total duration.
4. Scroll to another Reel and retain your selected playback speed.

## ⚙️ Technical Implementation

| Component            | Technology / API                |
| -------------------- | ------------------------------- |
| Video Detection      | DOM API                         |
| Video Selection      | `getBoundingClientRect()`       |
| Playback Speed       | HTMLVideoElement `playbackRate` |
| Video Seeking        | HTMLVideoElement `currentTime`  |
| Video Duration       | HTMLVideoElement `duration`     |
| Time Synchronization | JavaScript `setInterval()`      |
| User Interface       | DOM Manipulation                |
| Event Handling       | JavaScript Event Listeners      |
| Styling              | CSS Inline Styles               |

## 📂 Project Structure

```text
Instagram_reel_bar/
│
├── Instagram_reel_bar.js
│
└── README.md
```

## ⚠️ Important Notes

- This utility is designed for desktop browsers.
- The script must be executed again after a full page reload.
- Instagram may change its website structure, which can affect video detection.
- Playback controls work with accessible HTML video elements.
- Some videos may not expose their duration immediately.
- The tool detects videos based on their visible area in the browser viewport.
- The script does not download, record, or modify Instagram media.
- This is an independent browser utility and is not affiliated with, endorsed by, or sponsored by Instagram or Meta.

## 🛠️ Technologies Used

- JavaScript (ES6+)
- HTML DOM API
- HTML5 Video API
- CSS
- Browser Developer Console

## 📌 Repository

**GitHub Repository:**

[https://github.com/rsamwilson2323-cloud/Instagram_reel_bar](https://github.com/rsamwilson2323-cloud/Instagram_reel_bar)

**Clone the repository:**

```bash
git clone https://github.com/rsamwilson2323-cloud/Instagram_reel_bar.git
```

## 📄 License

This project is distributed under the license included in this repository.

---

**InstaReelX – Take Control. Watch at Your Speed. 🚀**
