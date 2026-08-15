export type Language = 'am' | 'en';

export interface ExerciseStep {
  stepNumber: number;
  title: {
    en: string;
    am: string;
  };
  durationSeconds?: number;
  reps?: string;
  restSeconds: number;
  targetMuscles: string[];
  equipment?: string;
  tempo?: string;
  animationType?:
    | 'jumping_jacks'
    | 'push_up'
    | 'squat'
    | 'plank'
    | 'lunges'
    | 'mountain_climbers'
    | 'cobra_stretch'
    | 'arm_circles'
    | 'crunches'
    | 'bicycle_crunch'
    | 'wall_sit'
    | 'tricep_dips'
    | 'high_knees'
    | 'glute_bridge'
    | 'burpees'
    | 'leg_raises'
    | 'shoulder_taps';
  formCheckpoints?: {
    en: string[];
    am: string[];
  };
  instructions: {
    en: string[];
    am: string[];
  };
  tips: {
    en: string;
    am: string;
  };
  iconName: string;
  caloriesBurn: number;
}

export interface WorkoutRoutine {
  id: string;
  title: {
    en: string;
    am: string;
  };
  description: {
    en: string;
    am: string;
  };
  category: 'fullbody' | 'chest' | 'abs' | 'legs' | 'arms' | 'back' | 'cardio';
  level: 'beginner' | 'intermediate' | 'advanced';
  totalDurationMinutes: number;
  estimatedCalories: number;
  stepsCount: number;
  steps: ExerciseStep[];
  telegramCommand: string;
  badge: string;
}

export interface BotStatus {
  online: boolean;
  botInfo: {
    id?: number;
    is_bot?: boolean;
    first_name?: string;
    username?: string;
    can_join_groups?: boolean;
  } | null;
  polling: boolean;
  defaultChatId: string;
  uptimeSeconds: number;
  messagesProcessed: number;
  lastActiveTime: string | null;
  error: string | null;
}

export interface TelegramLogEntry {
  id: string;
  timestamp: string;
  type: 'incoming' | 'outgoing' | 'system' | 'error';
  chatId?: string | number;
  sender?: string;
  text: string;
  command?: string;
}

export interface AICoachMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
  workoutPlan?: {
    title: string;
    duration: string;
    steps: { name: string; repsOrTime: string; notes: string }[];
  };
}
