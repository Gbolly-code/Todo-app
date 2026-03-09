# Task Tracker

A clean and simple mobile application built with React Native (Expo) and TypeScript for managing daily tasks.

## Features

- **Task Management**: Create, view, and delete tasks.
- **Completion Status**: Easily toggle tasks as completed or active.
- **Advanced Filtering**: Filter your view by 'All', 'Active', or 'Completed' tasks.
- **Search**: Find specific tasks quickly with the built-in search bar.
- **Persistence**: Tasks are saved locally and persist between app restarts.
- **Theme Support**: Includes both Light and Dark modes.
- **Due Dates**: Optional due dates for tasks with automatic visual indicators.
- **Validation**: Prevents creation of empty tasks to maintain data quality.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm
- Expo Go app on your physical device (or an emulator)

## Setup & Installation

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the application**:
   ```bash
   npx expo start
   ```
4. **Run on device**:
   Scan the QR code displayed in the terminal using the Expo Go app (Android) or Camera app (iOS).

## Libraries Used

| Library | Purpose | Rationale |
| :--- | :--- | :--- |
| **React Navigation** | Navigation | The industry standard for handling routing and transitions in React Native apps. |
| **AsyncStorage** | Local Persistence | Provides a light-weight, asynchronous key-value storage system perfect for simple local task persistence. |
| **Expo Vector Icons** | UI/UX | Provides high-quality, recognizable icons for a premium feel without adding heavy assets. |
| **React Native Safe Area**| UI/UX | Ensures the layout avoids notch areas and system bars across diverse device screens. |

## Future Improvements

If I had more time, I would implement the following:

1.  **Task Categorization**: Allow users to group tasks into categories (e.g., Work, Personal, Shopping).
2.  **Edit Functionality**: Add the ability to edit existing tasks rather than just deleting and re-creating.
3.  **Push Notifications**: Reminders for tasks with approaching due dates.
4.  **Cloud Sync**: Integration with a backend (like Firebase) to sync tasks across multiple devices.
5.  **Subtasks**: Support for breaking down large tasks into smaller, manageable steps.
6.  **Drag-and-Drop Reordering**: Allow users to manually prioritize their task list.

## Testing

The project includes unit tests for core services. Run them using:
```bash
npm test
```
