# Daily Quiz Feature

## Overview
The Daily Quiz feature provides an engaging 5-question MCQ (Multiple Choice Questions) experience for users to test their C++ programming knowledge. Upon completion, users are rewarded with an eye-catching celebration animation and XP points.

## Components

### DailyQuizInterface.tsx
Main quiz interface component that handles:
- 5 C++ programming questions with multiple choice answers
- Progress tracking and visual feedback
- Answer validation with immediate feedback
- Completion celebration with animations
- XP reward system

### QuizParticleSystem.tsx
Particle animation system for the completion celebration:
- 20 animated particles with different shapes (stars, circles, triangles, sparkles)
- Continuous particle emission during celebration
- Random colors and movement patterns
- Performance optimized with native driver animations

## Features

### Quiz Flow
1. **Question Display**: Shows current question with category badge
2. **Answer Selection**: Multiple choice options with visual feedback
3. **Progress Tracking**: Visual progress bar and question counter
4. **Result Feedback**: Immediate feedback showing correct/incorrect answers
5. **Completion Celebration**: Animated celebration screen with score and XP

### Animations
- **Entrance**: Smooth fade and slide animations
- **Progress**: Animated progress bar updates
- **Answer Feedback**: Color-coded feedback for correct/incorrect answers
- **Celebration**: Multi-layered celebration with sparkles, particles, and pulsing effects
- **Particle System**: Continuous particle emission with physics-based movement

### Scoring System
- 1 point per correct answer
- Maximum score: 5/5
- XP rewards: 10 XP per correct answer
- Performance feedback based on percentage

### Theme Integration
- Consistent with app's dark theme
- Purple/blue gradient backgrounds
- Professional typography (Inter font family)
- Glassmorphism effects
- Smooth transitions and micro-interactions

## Usage

```tsx
import { DailyQuizInterface } from '@/components/DailyQuizInterface';

// In your component
const [showQuiz, setShowQuiz] = useState(false);

// Render
{showQuiz && (
  <DailyQuizInterface onClose={() => setShowQuiz(false)} />
)}
```

## Question Format

```typescript
interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number; // Index of correct option
    category: string;
}
```

## Customization

### Adding New Questions
Edit the `quizQuestions` array in `DailyQuizInterface.tsx`:

```typescript
const quizQuestions: Question[] = [
    {
        id: 1,
        question: "Your question here?",
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctAnswer: 1, // Index of correct answer (0-based)
        category: "Category Name"
    },
    // ... more questions
];
```

### Modifying Animations
- Adjust animation durations in the `useEffect` hooks
- Modify particle count in `QuizParticleSystem.tsx`
- Change celebration colors in the gradient arrays

### Styling
All styles are contained in the respective component files and follow the app's design system with:
- Consistent spacing (multiples of 8px)
- Professional color palette
- Responsive design
- Accessibility considerations

## Performance Considerations
- Uses `useNativeDriver: true` for all transform and opacity animations
- Particle system is optimized for 60fps performance
- Animations are properly cleaned up on component unmount
- Minimal re-renders through proper state management