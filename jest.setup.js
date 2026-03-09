// Mock Expo globals that cause issues in experimental SDK 54 Jest
global.__ExpoImportMetaRegistry = new Map();
global.expo = {
  modules: {},
};

// Mock structuredClone which is causing issues in the new Expo runtime
if (typeof global.structuredClone === 'undefined') {
  global.structuredClone = (obj) => JSON.parse(JSON.stringify(obj));
}

// Mock expo-status-bar
jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));

