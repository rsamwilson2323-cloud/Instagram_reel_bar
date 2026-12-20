# 🎬 Instagram Reel Bar – Custom Video Control Panel

> **Take control of Instagram Reels. Customize playback, adjust speed, and navigate videos with ease.**

Instagram Reel Bar is a lightweight browser-based JavaScript utility that adds a floating custom video control panel directly to Instagram. It provides additional playback controls for Instagram Reels, making video navigation and playback management more convenient.

The tool automatically detects the currently visible video and provides controls for play/pause, skipping forward or backward, muting, playback speed adjustment, and timeline navigation.

With its compact floating interface, automatic video detection, and synchronized playback controls, Instagram Reel Bar enhances the Instagram viewing experience without requiring any additional browser extensions or external libraries.

## ✨ Features

- **Floating Control Panel** – Adds a compact video control bar directly to Instagram.
- **Automatic Video Detection** – Identifies the most visible video currently displayed on the page.
- **Play / Pause Control** – Plays or pauses the active Reel.
- **5-Second Rewind** – Quickly moves backward by 5 seconds.
- **5-Second Forward** – Skips forward by 5 seconds.
- **Mute / Unmute** – Controls video audio with synchronized sound indicators.
- **Playback Speed Control** – Switches between 1x, 2x, and 4x playback speeds.
- **Interactive Timeline** – Displays video progress and allows seeking to specific positions.
- **Live Time Display** – Shows the current playback time and total video duration.
- **Collapsible Interface** – Expands or minimizes the control panel whenever needed.
- **Automatic Visibility** – Hides the control panel when no suitable video is detected.
- **Native Audio Synchronization** – Attempts to synchronize mute controls with Instagram's native audio button.
- **Automatic Playback Updates** – Continuously updates playback indicators and video information.
- **Duplicate Initialization Protection** – Prevents multiple control bars from being created when the script is executed again.
- **Lightweight Design** – Runs directly inside the browser without additional dependencies.

## 🛠️ Technologies Used

- JavaScript (ES6+)
- Browser DOM API
- HTML5 Video API
- CSS Styling (dynamically injected)
- Event Listeners
- Browser Window API
- JavaScript Timers
- DOM Element Detection

## 💻 Requirements

- Windows, macOS, or Linux desktop computer
- Google Chrome or Microsoft Edge
- Active internet connection
- Instagram account
- Access to Instagram through a desktop browser

**Note:** This utility is designed for Instagram's desktop website and works with accessible HTML5 video elements.

## 🚀 How to Use

### Step 1 – Open Instagram

1. Open Google Chrome or Microsoft Edge.
2. Visit [Instagram](https://www.instagram.com/).
3. Log in to your account.
4. Navigate to the Reels section.
5. Open any Reel and allow the video to load.

### Step 2 – Open Developer Console

1. Press `F12` to open Developer Tools.
2. Select the **Console** tab.
3. Open the `Instagram_reel_bar.js` file from this repository.
4. Copy the complete JavaScript code.
5. Paste it into the browser console.
6. Press `Enter` to execute the script.

### Step 3 – Use the Reel Controls

A floating control panel will appear at the bottom of the Instagram page when a suitable video is detected.

| Control | Function |
|---|---|
| ▶ / ⏸ | Play or pause the active video |
| -5s | Rewind 5 seconds |
| +5s | Forward 5 seconds |
| 🔊 / 🔇 | Mute or unmute the video |
| 1x / 2x / 4x | Change playback speed |
| Timeline Slider | Navigate through the video |
| Time Display | View current and total duration |
| — / + | Collapse or expand the control panel |

### Step 4 – Enjoy Custom Playback

Scroll through Instagram Reels as usual. The control panel automatically detects the most visible video and updates its controls accordingly.

## 🎛️ Playback Speed Options

Instagram Reel Bar provides three playback speed settings.

| Speed | Description |
|---|---|
| 1x | Normal playback speed |
| 2x | Double playback speed |
| 4x | Quadruple playback speed |

Click the speed button to cycle between the available playback speeds.

## ⚙️ How It Works

1. Checks whether the control panel has already been initialized.
2. Creates a floating video control interface.
3. Searches for accessible HTML5 video elements on the Instagram page.
4. Identifies the video with the greatest visible height.
5. Connects the control buttons to the active video.
6. Uses the HTML5 Video API to control playback, seeking, audio, and playback speed.
7. Synchronizes the timeline and playback information every 200 milliseconds.
8. Automatically hides the panel when no suitable video is detected.
9. Updates the controls as the user navigates between Reels.

## ⚠️ Important Notes

- This project modifies the Instagram webpage locally through browser JavaScript.
- The control panel works with accessible HTML5 video elements.
- Instagram may update its website structure, which could affect compatibility.
- Some playback controls may behave differently depending on the video and browser.
- Playback speed changes are applied directly to the active video element.
- The mute button attempts to interact with Instagram's native audio control to maintain synchronization.
- The control panel automatically follows the most visible suitable video.
- Re-executing the script does not create another control panel while the existing instance remains active.
- Use the latest version of Chrome or Edge for better compatibility.

## 🔐 Privacy & Responsible Use

Instagram Reel Bar operates locally inside your browser.

- No external libraries or third-party services are required.
- The script does not intentionally send personal information to external servers.
- It does not require your Instagram password or session cookies.
- Use the tool responsibly and respect Instagram's terms of service.

## 📜 License

This project is distributed under the license included in this repository. Please review the `LICENSE` file for details.

## 👨‍💻 Author

**Sam Wilson**

GitHub: [@rsamwilson2323-cloud](https://github.com/rsamwilson2323-cloud)

Project Repository: [Instagram Reel Bar](https://github.com/rsamwilson2323-cloud/Instagram_reel_bar)

---

⭐ If you find this project useful, consider giving the repository a star!
