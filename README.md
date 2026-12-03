# Parking Spot Tracker

Mobile application built with React Native and Expo for COMP10013 Dynamic Web Technologies (CW01) at UWS.

## About the Project
This app is used to save and find where a car is parked. Users can save GPS coordinates, take a photo of nearby landmarks, add a short note, and view saved spots on a map. All records are stored locally on the phone so they stay saved after closing the app.

## Main Features
- Save, view, update (Parked / Retrieved), and delete parking records using AsyncStorage.
- Get current GPS coordinates using expo-location with runtime permission checks.
- Take landmark photos using the phone camera via expo-image-picker.
- Show all saved GPS spots as markers on an interactive map (WebView + Leaflet.js + Esri tiles).
- Open Google Maps directly from a saved record to navigate back to the car.

## Project Files

    parking-spot-tracker/
    ├── App.js
    ├── app.json
    ├── eas.json
    ├── assets/
    ├── components/
    │   └── ParkingMap.js
    └── screens/
        ├── HomeScreen.js
        └── AddScreen.js

## Requirements
- Node.js and npm installed
- Expo Go app on an Android or iOS device (for testing), or an Android phone to install the APK
- Location and camera permissions need to be allowed when opening the features for the first time

## How to Install and Run

1. Clone the repo:

    git clone https://github.com/Lele0439OvO/parking-spot-tracker.git
    cd parking-spot-tracker

2. Install packages:

    npm install

3. Start the project with Expo Go:

    npx expo start

Scan the QR code in the terminal using Expo Go on your phone.

4. Build Android APK (optional, using EAS):

    npx eas-cli build -p android --profile preview

## How to Use
1. Tap "Record New Parking Spot" on the home screen.
2. Enter a note if needed, tap "1. Get GPS Location" and/or "2. Take Landmark Photo", then tap "3. Save Parking Record".
3. Saved spots will appear in the list below and as pins on the top map.
4. Tap "Navigate" to open Google Maps directions, "Retrieved" to update the status, or "Delete" to remove the record.

## Student Info
- Name: Le Xi
- Banner ID: B01857680
- Module: COMP10013 Dynamic Web Technologies
