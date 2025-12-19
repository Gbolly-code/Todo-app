# React Native To-Do List App

A simple To-Do List application built with React Native (Expo) and TypeScript. The app allows users to manage tasks with voice input capabilities using OpenAI's Whisper API.

## Features

### Features

- **Add Tasks**: Create new tasks with title and optional description
- **Mark Complete/Incomplete**: Toggle task completion status with visual distinction
- **Delete Tasks**: Remove tasks with confirmation dialog
- **Task List Display**: View all tasks with completed tasks visually distinguished
- **Data Persistence**: Tasks are saved locally using AsyncStorage and persist between app launches
- **Navigation**: Two-screen navigation using React Navigation (Task List & Add Task screens)
- **Voice Input**: Floating Action Button (FAB) for voice input that transcribes speech to tasks using OpenAI Whisper API
- **Natural Language Processing**: Intelligently splits multiple tasks from natural language (e.g., "Buy groceries and call mom")
- **Light/Dark Theme Toggle**: Seamlessly switch between light and dark modes with persistent user preference
- **Due Dates & Smart Sorting**: Assign deadlines to tasks and view them automatically sorted by urgency
- **Search & Advanced Filtering**: Find tasks instantly and filter by status (All, Active, Completed)
- **Smooth Animations**: Fluid layout transitions and interactive feedback using React Native's Animation APIs
- **Unit Testing**: Comprehensive test coverage for core logic, services, and UI components using Jest and React Testing Library

### Technical Features

- Built with React Native (Expo) and TypeScript
- Clean, modular code structure
- Error handling for edge cases (empty tasks, network errors, etc.)
- Modern UI with professional animations and theme support
- **Automated Tests**: Validated logic for task parsing and storage persistence

## Prerequisites

Before running this app, make sure you have the following installed:

- Node.js (v14 or higher)
- npm or yarn
- Expo Go app on your iOS/Android device (for testing)
- OpenAI API key (for voice input feature)

## Installation

1. Clone or download this repository

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure OpenAI API Key for voice input:
   - Create a `.env` file in the root directory
   - Add your key: `EXPO_PUBLIC_OPENAI_API_KEY=your_actual_key_here`
   - Or modify `src/config/apiConfig.ts` directly for quick testing.

## Running the App

### Using Expo Go (Recommended for Testing)

1. Start the Expo development server:
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

2. Scan the QR code:
   - **iOS**: Open the Camera app and scan the QR code
   - **Android**: Open the Expo Go app and scan the QR code

3. Or press:
   - `i` to open in iOS simulator (requires macOS)
   - `a` to open in Android emulator
   - `w` to open in web browser

### Alternative: Run on Specific Platform

```bash
# Android
npm run android

# iOS (macOS only)
npm run ios

# Web
npm run web
```

### Running Tests

```bash
npm test
```

## Project Structure

```
src/
  ├── screens/
  │   ├── TaskListScreen.tsx      # Main screen with task list
  │   └── AddTaskScreen.tsx        # Screen to add/edit tasks
  ├── components/
  │   ├── TaskItem.tsx             # Individual task component
  │   └── VoiceFAB.tsx             # Floating Action Button with voice input
  ├── navigation/
  │   └── AppNavigator.tsx         # Navigation configuration
  ├── services/
  │   ├── storage.ts               # AsyncStorage operations
  │   └── voiceService.ts          # Voice recognition service
  ├── utils/
  │   └── taskParser.ts            # Parse natural language into tasks
  └── types/
      └── index.ts                 # TypeScript type definitions
```

## Usage

### Adding Tasks

1. **Manual Entry**:
   - Tap the "+" button in the header
   - Enter task title (required) and description (optional)
   - Tap "Save"

2. **Voice Input**:
   - Tap the microphone FAB (Floating Action Button) at the bottom right
   - Speak your tasks (e.g., "Buy groceries and call mom")
   - Tap the stop button when done
   - The app will transcribe and parse your speech into multiple tasks

### Managing Tasks

- **Complete/Incomplete**: Tap on a task to toggle its completion status
- **Delete**: Tap the "Delete" button on a task to remove it (confirmation required)

### Visual Distinctions

- Completed tasks appear with:
  - Strikethrough text
  - Reduced opacity
  - Grayed-out appearance

## Configuration

### OpenAI API Key Setup

To use the voice input feature, you need an OpenAI API key:

1. Get an API key from [OpenAI](https://platform.openai.com/api-keys)

2. The app will show an error modal if no API key is configured when using voice input

3. You can modify the code to load the API key from:
   - Environment variables (create a `.env` file with `EXPO_PUBLIC_OPENAI_API_KEY`)
   - A configuration screen in the app
   - AsyncStorage (already partially implemented)

## Dependencies

- `expo`: React Native framework
- `@react-navigation/native`: Navigation library
- `@react-navigation/stack`: Stack navigator
- `@react-native-async-storage/async-storage`: Local data persistence
- `expo-av`: Audio recording for voice input
- `expo-file-system`: File system operations
- `react-native-screens`: Native screen components
- `react-native-safe-area-context`: Safe area handling

## Known Limitations

- Voice input requires an active internet connection and OpenAI API key
- Expo Go has some limitations with native modules (voice feature works with Expo SDK 54+)
- Audio files are temporarily stored during transcription and cleaned up afterwards


## Troubleshooting

### Voice Input Not Working

- Ensure you have granted microphone permissions
- Check that your OpenAI API key is valid
- Verify internet connection
- Check console logs for error messages

### Tasks Not Persisting

- Ensure AsyncStorage is working correctly
- Check for storage permissions on your device
- Verify no errors in console

### Navigation Issues

- Clear app cache and restart
- Reinstall dependencies: `rm -rf node_modules && npm install`

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to submit issues or pull requests for improvements!

