# 🚀 Instagram Reel Bar – Instagram Reel Bar

> **Take Control. Watch at Your Speed.**
>
> An enhanced Instagram Reels playback controller featuring speed adjustment, audio management, video navigation, and a floating control interface.

**Instagram Reel Bar** is a lightweight, browser-based JavaScript utility designed to improve the Instagram Reels viewing experience. It introduces a floating video control panel that provides convenient access to essential playback functions.

The utility automatically detects the most visible Reel and synchronizes its controls with the active video. It also manages inactive video audio and maintains the selected playback speed while navigating between Reels.

## ✨ Features

- **Automatic Reel Detection** – Identifies the most visible video in the browser viewport.
- **Floating Control Bar** – Adds a compact, dark glass-style playback interface.
- **Play / Pause Control** – Plays or pauses the currently active Reel.
- **Playback Speed Control** – Switches between 1x, 2x, and 4x playback speeds.
- **Audio Management** – Mutes or unmutes the active Reel.
- **Inactive Video Muting** – Automatically mutes other detected videos while keeping the active video's audio preference.
- **Video Seeking** – Allows users to jump to any position using an interactive progress slider.
- **5-Second Rewind** – Moves the active video backward by five seconds.
- **5-Second Forward** – Skips forward by five seconds.
- **Live Time Display** – Shows the current playback time and total video duration.
- **Automatic Speed Persistence** – Maintains the selected playback speed when scrolling between Reels.
- **Real-Time Synchronization** – Updates playback status, audio icons, time display, and progress slider.
- **Collapsible Control Bar** – Expands or minimizes the control interface using the toggle button.
- **Safe Video Seeking** – Prevents seeking beyond the available video duration.
- **Duplicate Instance Protection** – Prevents multiple control panels from being created.
- **Automatic Control Visibility** – Hides the interface when no suitable video is detected.

## 🎮 Available Controls

| Button | Function |
|---|---|
| ▶ / ⏸ | Play or pause the active Reel |
| -5s | Rewind five seconds |
| +5s | Forward five seconds |
| 🔊 / 🔇 | Unmute or mute the active Reel |
| 1x / 2x / 4x | Change playback speed |
| Seek Slider | Navigate through the video |
| — / + | Collapse or expand the control panel |

### Playback Speed Cycle

The speed button follows this sequence:

`1x → 2x → 4x → 1x`

The selected speed is automatically applied to the currently active Reel.

### Audio Management

InstaReelX provides active video audio management:

- Unmuting enables audio for the active Reel.
- Muting disables audio for the active Reel.
- Other detected videos are automatically muted.
- The audio preference is maintained while switching between Reels.

### Video Navigation

Users can navigate through Reels without relying entirely on Instagram's default playback controls.

- Rewind by five seconds.
- Forward by five seconds.
- Drag the progress slider to a desired position.
- View the current playback time and total duration.

## 🖥️ User Interface

The floating control panel features:

- Dark translucent background.
- Glassmorphism effect with backdrop blur.
- Rounded control buttons.
- Red-accented progress slider.
- Compact playback information.
- Expandable and collapsible layout.
- Automatic visibility based on video detection.

## 🚀 How to Use

### Requirements

- Desktop Google Chrome or Microsoft Edge.
- An active Instagram session.
- Access to Instagram Reels.
- JavaScript enabled in the browser.

### Step 1 – Open Instagram

Visit:

```text
https://www.instagram.com/
```

Log in to your account.

### Step 2 – Open Reels

Navigate to:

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

Open `Instagram_reel_bar.js`, copy the complete JavaScript code, paste it into the browser console, and press Enter.

### Step 5 – Start Using InstaReelX

Once executed, the floating control bar will appear when a suitable Reel is detected.

You can now:

1. Play or pause the current Reel.
2. Rewind or skip forward by five seconds.
3. Mute or unmute the active video.
4. Switch between 1x, 2x, and 4x speeds.
5. Drag the slider to navigate through the video.
6. Collapse or expand the control panel.
7. Scroll to another Reel while retaining your selected speed.

## ⚙️ Technical Implementation

| Component | Technology / API |
|---|---|
| Video Detection | DOM API |
| Active Video Selection | `getBoundingClientRect()` |
| Playback Control | HTMLVideoElement `play()` / `pause()` |
| Playback Speed | `playbackRate` |
| Audio Management | `muted` |
| Video Seeking | `currentTime` |
| Video Duration | `duration` |
| Time Formatting | JavaScript |
| UI Creation | DOM Manipulation |
| Event Handling | JavaScript Event Listeners |
| UI Synchronization | `setInterval()` |
| Interface Styling | Inline CSS |

## 📂 Project Structure

```text
Instagram_reel_bar/
│
├── Instagram_reel_bar.js
│
└── README.md
```

## ⚠️ Important Notes

- This utility is designed primarily for desktop browsers.
- The script must be executed again after a full page reload.
- Instagram may change its website structure, which can affect video detection.
- Playback controls operate on accessible HTML video elements.
- Some videos may not expose their duration immediately.
- Audio management applies to detected video elements on the page.
- Playback speed and audio preferences are maintained during the current script session.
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

https://github.com/rsamwilson2323-cloud/Instagram_reel_bar

**Clone the repository:**

```bash
git clone https://github.com/rsamwilson2323-cloud/Instagram_reel_bar.git
```

## 📄 License

This project is distributed under the license included in this repository.

---

**InstaReelX – Your Reels. Your Speed. Your Control. 🚀**
