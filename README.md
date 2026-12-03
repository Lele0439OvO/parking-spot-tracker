# Parking Spot Tracker

A lightweight, offline-capable cross-platform mobile application built with **React Native** and **Expo** for the **COMP10013 Dynamic Web Technologies (CW01)** module at the University of the West of Scotland.

## Overview
**Parking Spot Tracker** helps drivers quickly record, manage, and relocate their parked vehicles in unfamiliar cities or large outdoor car parks. It combines local persistent storage, native device hardware APIs, an interactive street map, and one-tap external navigation into a standalone Android APK.

## Core Features
- **Full CRUD & Persistent Storage (`AsyncStorage`)**: Create new parking records with optional notes and timestamps, view saved history in a card list, update vehicle status (`Parked` -> `Retrieved`), and delete old entries. All data persists after closing and reopening the app.
- **Geolocation API (`expo-location`)**: Handles runtime foreground location permissions and captures exact GPS latitude and longitude coordinates.
- **Camera API (`expo-image-picker`)**: Handles runtime camera permissions and launches the native camera to capture landmark photos of the parking spot.
- **Interactive Map (`components/ParkingMap.js`)**: A reusable `WebView` component embedding Leaflet.js with free Esri street map tiles to display saved parking locations as interactive markers without requiring proprietary billing or API keys.
- **Turn-by-Turn Navigation (`Linking`)**: Launches the native Google Maps app directly with the stored coordinates for walking directions back to the vehicle.

## Project Structure

    parking-spot-tracker/
    ├── App.js                   # Root navigation setup (React Navigation Stack)
    ├── app.json                 # Expo app configuration and custom Android icon
    ├── eas.json                 # EAS Build configuration for standalone Android APK
    ├── assets/                  # App icon and static visual assets
    ├── components/
    │   └── ParkingMap.js        # Reusable interactive Leaflet/Esri WebView map component
    └── screens/
        ├── HomeScreen.js        # Map display, parking history list, Update/Delete & Navigation
        └── AddScreen.js         # Note input, GPS capture, Camera capture & Create logic

## Prerequisites & Setup Notes
- **Node.js** (LTS version) and **npm** installed on your computer.
- **Expo Go** installed on a physical Android/iOS device (for development preview), or an Android device for installing the standalone `.apk`.
- Grant **Location** and **Camera** permissions when prompted on the mobile device.

## Setup & Installation

### 1. Clone the repository

    git clone https://github.com/Lele0439OvO/parking-spot-tracker.git
    cd parking-spot-tracker

### 2. Install dependencies

    npm install

### 3. Run in development (Expo Go)

    npx expo start

Scan the generated QR code using the **Expo Go** app on a physical mobile device.

### 4. Build standalone Android APK (EAS Build)

    npx eas-cli build -p android --profile preview

## Usage Guide
1. **Record a Parking Spot**: Tap **Record New Parking Spot** on the home screen, enter an optional note, tap **Get GPS Location** and/or **Take Landmark Photo**, then tap **Save Parking Record**.
2. **Interactive Map**: All saved GPS records automatically appear as clickable pins on the top map showing the note, timestamp, and status.
3. **Navigate to Car**: Tap **Navigate** on any saved card to open walking directions in Google Maps.
4. **Update & Delete**: Tap **Retrieved** to mark the vehicle as collected, or tap **Delete** to remove the entry from both the list and the map.

## Author
- **Name**: Le Xi
- **Banner ID**: B01857680
- **Module**: COMP10013 - Dynamic Web Technologies
