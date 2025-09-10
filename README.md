# Workout App – Expo Setup Guide

This is a [React Native](https://reactnative.dev/) project built with [Expo](https://expo.dev).  
Follow these steps to set up and run the app on your device or emulator.

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or newer recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)  
  Install globally if you don't have it:
  ```bash
  npm install -g expo-cli
  ```

---

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd workout
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Expo Go (for mobile testing)**
   - [Android: Expo Go on Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS: Expo Go on App Store](https://apps.apple.com/app/expo-go/id982107779)

4. **Start the development server**
   ```bash
   npx expo start
   ```
   - This will open Expo Dev Tools in your browser.

5. **Run the app**
   - **On your phone:**  
     - Scan the QR code in Expo Dev Tools using Expo Go.
   - **On an emulator:**  
     - Press `a` for Android emulator, `i` for iOS simulator (macOS only).

---

## File Structure

- `app/` – Main application code (screens, components, styles)
- `locales/` – Translation files
- `assets/` – Images, fonts, etc.

---

## Troubleshooting

- If you have issues with dependencies, try:
  ```bash
  rm -rf node_modules
  npm install
  ```
- For Expo-specific issues, see [Expo troubleshooting guide](https://docs.expo.dev/troubleshooting/common-issues/).

---

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Go](https://expo.dev/go)

---

## Community

- [Expo GitHub](https://github.com/expo/expo)
- [Expo Discord](https://chat.expo.dev)

---

Happy coding! 🚀