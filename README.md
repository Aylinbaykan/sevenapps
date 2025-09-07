# 🎥 SevenApps React Native Video Diary App

This is the **Video Diary App** developed as part of the **SevenApps React Native Case Study**. The app allows users to import videos, crop exactly 5 seconds, add metadata (name & description), and save these cropped videos to a list for future reference.

---

## 🚀 Features

- Select Video from Gallery or Files
- Trim Video to Exact 5 Seconds
- Add Metadata (Name & Description)
- Save Cropped Video to Persistent Storage (SQLite)
- Display List of Saved Videos
- Edit Name & Description for Saved Videos
- Persistent Storage with **Expo SQLite**
- Navigation with **Expo Router**
- State Management with **Zustand**
- Video Processing with **FFmpeg (via ffmpeg-kit-react-native)**

---

## 🛠️ Tech Stack

| Area | Technology |
|---|---|
| Framework | Expo SDK 49 (Managed Workflow) |
| Navigation | Expo Router |
| State Management | Zustand |
| Video Processing | FFmpeg (ffmpeg-kit-react-native) |
| Persistent Storage | Expo SQLite |
| Video Player | Expo Video |
| Styling | NativeWind (Tailwind for RN) |
| Form Validation | (Optional) Zod/Yup (Future enhancement) |

---

## 📂 Folder Structure
```
/components - Reusable UI components (VideoPlayer, FormInput, PrimaryButton)
/screens - Main screens (HomeScreen, VideoPlayerScreen, DetailsScreen)
/store - Zustand store for videos
/utils - Utility functions (video cropper, thumbnail generator)
/global.css - Tailwind styles
```

---

## 📱 Screens Overview

### 1️⃣ Home Screen
- Lists saved videos with name & description.
- Floating button to add new video.

### 2️⃣ Video Player Screen
- Displays selected video.
- Allows trimming exact **5 seconds** using `MultiSlider`.
- After trimming, allows entering metadata (name, description).
- Saves video & metadata to SQLite via Zustand state.

### 3️⃣ Details Screen
- Shows saved video’s name & description.
- Allows editing the name & description.

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <repo-url>
cd video-diary-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npx expo start
```

### 4. Run on device (iOS/Android)
- Use Expo Go (for basic testing without FFmpeg).
- To test FFmpeg features (cropping), build the app locally or use `eas build`.

---

## 🔗 Core Workflow

1. User selects video from **Gallery** or **Files**.
2. App displays video player with a **5-second selection slider**.
3. User selects the exact 5-second segment.
4. User enters **Name** and **Description**.
5. FFmpeg crops the selected segment.
6. Cropped video + metadata saved to **SQLite**.
7. Home screen displays the list of saved videos.

---

## 🐛 Known Issues

- On iOS, iCloud videos might fail to load if they are not downloaded locally.
- FFmpeg requires a full **EAS Build** to work correctly in production (Expo Go does not support it).
- Keyboard overlap issue is handled using `KeyboardAvoidingView` and `ScrollView` on the **VideoPlayerScreen**.

---

## 🖼️ Screenshots

| Screen | Image |
|---|---|
| Home Screen | ![Home](./assets/screenshots/home.png) |
| Action Sheet | ![ActionSheet](./assets//screenshots/actionsheet.png) |
| Video Crop Screen | ![Crop](./assets/screenshots/crop.png) |
| Metadata Screen | ![Metadata](./assets/screenshots/metadata.png) |

**Screenshots Explanation:**
1. Home Screen: List of saved videos.
2. Action Sheet: Choice to select video from gallery or files.
3. Video Crop Screen: Video player with trimming slider.
4. Metadata Screen: Form to enter name & description.

---

## ✅ Case Study Requirements Checklist

| Requirement | Status |
|---|---|
| Import Videos | ✅ |
| Crop to Exact 5 Seconds | ✅ |
| Add Name & Description | ✅ |
| Save to Persistent Storage | ✅ |
| Display Saved Videos | ✅ |
| Edit Video Metadata | ✅ |
| Persistent Storage with SQLite | ✅ |
| State Management with Zustand | ✅ |
| FFmpeg Cropping | ✅ |
| Clean & Modern UI | ✅ |
| Documentation | ✅ |

---

## 🗳️ Notes

- The app uses **KeyboardAvoidingView** and `ScrollView` to handle keyboard overlaps in `VideoPlayerScreen`.
- Components are extracted for reusability (`PrimaryButton`, `FormInput`).
- Database layer is separated in `videoDB.ts` to follow clean architecture.
- The video player auto-adjusts to orientation changes.
- Action Sheet supports both **Gallery** and **File Picker**.

---

## 💡 Future Enhancements
- Add **form validation** with Zod/Yup.
- Improve cropping UX with **frame preview**.
- Add thumbnail previews to home screen list.
- Support for **deleting videos**.
- Enhance animations with **Reanimated**.

---

## 📧 Contact
For any questions, feel free to reach out via [your contact info - GitHub, LinkedIn, etc.]

