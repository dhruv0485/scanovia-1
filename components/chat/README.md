# Chat Components

This folder contains all the components for the AI chat functionality.

## Features

- **Real-time messaging** with AI assistant
- **File attachments** (images, documents)
- **Voice recording** and voice-to-text
- **Camera integration** for taking photos
- **Professional glass morphism UI** matching the app theme
- **Responsive design** for different screen sizes

## Components

### Core Components
- `ChatInterface.tsx` - Main chat interface container
- `ChatHeader.tsx` - Chat header with AI status indicator
- `MessageBubble.tsx` - Individual message display component
- `ChatInput.tsx` - Message input with attachment and voice controls
- `AttachmentPanel.tsx` - Panel for selecting attachment types

### Feature Components
- `VoiceRecorder.tsx` - Voice recording interface
- `FilePreview.tsx` - Preview component for attached files
- `ChatUtils.ts` - Utility functions for file handling and AI responses

## Required Dependencies

To use all features, install these additional packages:

```bash
npx expo install expo-document-picker expo-av
```

### Dependencies Breakdown
- `expo-document-picker` - For document file selection
- `expo-av` - For audio recording and playback
- `expo-image-picker` - Already installed for camera/gallery access
- `expo-blur` - Already installed for glass morphism effects

## Usage

```tsx
import { ChatInterface } from '@/components/chat';

export default function ChatScreen() {
  return <ChatInterface />;
}
```

## Permissions

The chat components will automatically request the following permissions when needed:
- **Camera** - For taking photos
- **Media Library** - For selecting images from gallery
- **Microphone** - For voice recording

## Customization

The components use the app's design system with:
- Glass morphism backgrounds
- Professional gradient colors
- Consistent spacing and typography
- Responsive layouts

## AI Integration

Currently uses simulated AI responses. To integrate with a real AI service:

1. Update `ChatUtils.generateAIResponse()` method
2. Add your AI service API calls
3. Handle streaming responses if needed
4. Add error handling for API failures

## File Handling

Supports multiple file types:
- **Images**: JPG, PNG, GIF (via camera or gallery)
- **Documents**: PDF, DOC, TXT, etc.
- **Audio**: Voice recordings in M4A format

Files are temporarily stored in the app's cache directory and can be uploaded to your backend service.