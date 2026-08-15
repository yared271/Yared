import { WorkoutRoutine } from '../types';

export const WORKOUT_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'full-body-master',
    title: {
      en: '24/7 Full Body Step-by-Step Workout',
      am: 'የሙሉ ሰውነት ደረጃ በደረጃ የስፖርት እንቅስቃሴ (Full Body)'
    },
    description: {
      en: 'Complete 8-step full body exercise routine designed for maximum muscle activation, fat burn, and endurance without equipment.',
      am: 'ያለ ምንም መሳሪያ መላ ሰውነትን ለማጠንከር፣ ስብ ለማቃጠል እና ጥንካሬን ለመጨመር የተዘጋጀ 8 ደረጃ ያለው ሙሉ ስፖርት።'
    },
    category: 'fullbody',
    level: 'beginner',
    totalDurationMinutes: 20,
    estimatedCalories: 210,
    stepsCount: 8,
    telegramCommand: '/fullbody',
    badge: 'Most Popular',
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Warm-up: Arm Circles & Light Jog',
          am: 'ደረጃ 1: የሰውነት ማሞቂያ (Arm Circles & Light Jog)'
        },
        durationSeconds: 45,
        restSeconds: 15,
        targetMuscles: ['Shoulders', 'Cardio', 'Joints'],
        equipment: '100% No Equipment',
        tempo: 'Continuous Circle Flow',
        animationType: 'arm_circles',
        formCheckpoints: {
          en: [
            'Keep torso tall with core braced',
            'Start with small circles, then gradually expand diameter',
            'Breathe rhythmically in sync with movement'
          ],
          am: [
            'ደረቶን ቀጥ አድርገው ትከሻዎን ያዝናኑ',
            'ትንሽ ክብ በመስራት ጀምረው ቀስ በቀስ ስፋቱን ይጨምሩ',
            'ከእንቅስቃሴው ጋር የተጣጣመ አተነፋፈስ ይጠብቁ'
          ]
        },
        instructions: {
          en: [
            'Stand with feet shoulder-width apart and extend arms to the sides.',
            'Make small forward circles, gradually making them larger.',
            'Lightly jog in place to raise heart rate and lubricate joints.',
            'Breathe steadily in through your nose and out through your mouth.'
          ],
          am: [
            'እግሮን በትከሻ ስፋት ያቁሙና እጆችዎን ወደ ጎን ይዘርጉ።',
            'እጆችዎን በክብ ቅርጽ ወደፊት እና ወደ ኋላ ያሽከርክሩ።',
            'የደም ዝውውርን ለማፋጠን በቦታዎ ቀለል ያለ ሩጫ ያድርጉ።',
            'በአፍንጫዎ እየተነፈሱ በአፍዎ ያስወጡ።'
          ]
        },
        tips: {
          en: 'Do not rush the warm-up; it prepares your heart, tendons, and muscles for high output.',
          am: 'ማሞቂያውን ሳያጣድፉ ቀስ ብለው ያድርጉ፤ ጡንቻዎች እንዳይሸማቀቁ ይረዳል።'
        },
        iconName: 'Activity',
        caloriesBurn: 18
      },
      {
        stepNumber: 2,
        title: {
          en: 'Jumping Jacks (Cardio Blast)',
          am: 'ደረጃ 2: ጃምፒንግ ጃክስ (Jumping Jacks)'
        },
        durationSeconds: 45,
        restSeconds: 20,
        targetMuscles: ['Full Body', 'Calves', 'Deltoids', 'Heart'],
        equipment: '100% No Equipment',
        tempo: 'Fast Rhythmic Burst',
        animationType: 'jumping_jacks',
        formCheckpoints: {
          en: [
            'Land lightly on the balls of your feet to protect knees',
            'Full overhead arm extension with hands meeting at top',
            'Keep core engaged and maintain upright posture'
          ],
          am: [
            'ጉልበትዎን ላለመጉዳት በእግርዎ ጫፍ በለስላሳ ሁኔታ ያርፉ',
            'እጆችዎን ከራስዎ በላይ ሙሉ ለሙሉ ያጨብጭቡ',
            'ሆድዎን አጥብቀው ይያዙ'
          ]
        },
        instructions: {
          en: [
            'Stand upright with your legs together and arms at your sides.',
            'Bend your knees slightly and jump into the air.',
            'Spread your legs shoulder-width apart and stretch your arms out and over your head.',
            'Jump back to starting position immediately and repeat smoothly.'
          ],
          am: [
            'ቀጥ ብለው ቁሙ፣ እጆችዎን ከጎንዎ ያድርጉ።',
            'ትንሽ ጉልበትዎን አጥፈው ወደ ላይ ይዝለሉ።',
            'እግሮችዎን በትከሻ ስፋት ሲከፍቱ እጆችዎን ከራስዎ በላይ ያጨብጭቡ።',
            'ወዲያውኑ ወደ መጀመሪያው ቦታ ይመለሱና በሪትም ይቀጥሉ።'
          ]
        },
        tips: {
          en: 'Land softly on the balls of your feet to protect your knee joints.',
          am: 'ጉልበትዎን ለመጠበቅ በእግርዎ የፊት ክፍል በለስላሳ ሁኔታ ያርፉ።'
        },
        iconName: 'Zap',
        caloriesBurn: 28
      },
      {
        stepNumber: 3,
        title: {
          en: 'Standard Push-ups (Chest & Triceps)',
          am: 'ደረጃ 3: ፑሽ አፕ (Push-ups - የደረትንና የእጅ ጡንቻ ማጠንከሪያ)'
        },
        reps: '12 - 15 Reps',
        durationSeconds: 50,
        restSeconds: 25,
        targetMuscles: ['Chest', 'Triceps', 'Shoulders', 'Core'],
        equipment: '100% Floor Bodyweight',
        tempo: '2s Down • 1s Up',
        animationType: 'push_up',
        formCheckpoints: {
          en: [
            'Rigid plank line from crown of head to heels',
            'Keep elbows tucked at 45 degrees, avoid flaring outward',
            'Full range of motion: chest lowers to 2 inches from floor'
          ],
          am: [
            'ሰውነትዎ ከራስ እስከ ተረከዝ ቀጥ ያለ መስመር ይሁን',
            'ክርንዎ በ 45 ዲግሪ አንግል ይሁን (ወደ ውጭ አያስፉት)',
            'ደረቶን ከመሬት 2 ኢንች እስኪቀር ዝቅ ያድርጉ'
          ]
        },
        instructions: {
          en: [
            'Place hands flat on the floor slightly wider than shoulder-width apart.',
            'Keep your body in a straight plank line from head to heels.',
            'Lower your chest toward the floor until your elbows reach a 90-degree angle.',
            'Push back up explosively through your palms while engaging your chest and core.'
          ],
          am: [
            'እጆችዎን በትከሻ ስፋት መሬት ላይ ያድርጉ።',
            'ሰውነትዎን ከራስ እስከ ተረከዝ ቀጥ ያለ መስመር ያድርጉ።',
            'ደረቶን ወደ መሬት ዝቅ ያድርጉ (ክርንዎ 90 ዲግሪ እስኪሆን)።',
            'በእጆችዎ መሬቱን በመግፋት ወደ ላይ ይመለሱ።'
          ]
        },
        tips: {
          en: 'If standard push-ups are too difficult, perform them on your knees with good form.',
          am: 'ከከበደዎት በጉልበትዎ መሬት ላይ በመደገፍ (Knee Push-ups) መስራት ይችላሉ።'
        },
        iconName: 'Shield',
        caloriesBurn: 32
      },
      {
        stepNumber: 4,
        title: {
          en: 'Bodyweight Squats (Quads & Glutes)',
          am: 'ደረጃ 4: ስኳት (Squats - የእግር እና ዳሌ ጡንቻ ማጠንከሪያ)'
        },
        reps: '15 - 20 Reps',
        durationSeconds: 50,
        restSeconds: 25,
        targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings', 'Core'],
        equipment: '100% No Equipment',
        tempo: '2s Down • 1s Pause • 1s Up',
        animationType: 'squat',
        formCheckpoints: {
          en: [
            'Sit back into hips, keeping weight balanced over mid-foot & heels',
            'Keep chest proud and eyes looking forward',
            'Descend until thighs are parallel to the ground (90°)'
          ],
          am: [
            'በተረከዝዎ ተጭነው ይቁሙ (በእግር ጣት አይደለም)',
            'ደረቶን ቀና አድርገው ወደ ፊት ይመልከቱ',
            'ጭኖዎች ከመሬት ጋር ትይዩ (90 ዲግሪ) እስኪሆኑ ይውረዱ'
          ]
        },
        instructions: {
          en: [
            'Stand tall with feet shoulder-width apart, toes pointing slightly outward.',
            'Hinge at your hips and bend your knees as if sitting back into an imaginary chair.',
            'Keep your chest high, spine neutral, and knees tracking over your toes.',
            'Lower until your thighs are parallel to the floor, then press through heels to stand.'
          ],
          am: [
            'እግሮን በትከሻ ስፋት ይቁሙ፣ የእግር ጣቶችዎ ትንሽ ወደ ውጭ ይዙሩ።',
            'ወንበር ላይ እንደሚቀመጡ ሆነው ዳሌዎን ወደ ኋላ ዝቅ ያድርጉ።',
            'ደረቶን ቀና አድርገው አከርካሪዎን ቀጥ ያድርጉ።',
            'ጭኖዎች ከመሬት ጋር ትይዩ ሲሆኑ በተረከዝዎ ተጭነው ወደ ላይ ይቁሙ።'
          ]
        },
        tips: {
          en: 'Drive through your heels, not your toes, and squeeze your glutes at the top.',
          am: 'ወደ ላይ ሲነሱ በጣቶቻችሁ ሳይሆን በተረከዛችሁ ተጭናችሁ ተነሱ።'
        },
        iconName: 'Flame',
        caloriesBurn: 35
      },
      {
        stepNumber: 5,
        title: {
          en: 'Core Plank Hold (Abs & Spinal Stability)',
          am: 'ደረጃ 5: ፕላንክ (Plank - የሆድ እና የወገብ ጡንቻ መያዣ)'
        },
        durationSeconds: 45,
        restSeconds: 25,
        targetMuscles: ['Abs / Core', 'Lower Back', 'Shoulders'],
        equipment: '100% Floor/Mat',
        tempo: 'Isometric Static Hold',
        animationType: 'plank',
        formCheckpoints: {
          en: [
            'Elbows stacked directly below shoulder joints',
            'Lock glutes and pull navel toward spine to protect lower back',
            'Gaze at the floor 6 inches ahead of hands'
          ],
          am: [
            'ክርንዎ በትከሻዎ ትይዩ መሬት ላይ ይረፍ',
            'ወገብዎ እንዳይሰምጥ ሆድና ዳሌዎን አጥብቀው ይያዙ',
            'አንገትዎን ቀጥ አድርገው መሬት ላይ ይመልከቱ'
          ]
        },
        instructions: {
          en: [
            'Rest on your forearms with elbows aligned directly beneath your shoulders.',
            'Extend legs straight behind you, balancing on the balls of your feet.',
            'Squeeze your core, glutes, and thighs tightly without letting your hips sag or hike.',
            'Maintain steady diaphragmatic breathing throughout the hold.'
          ],
          am: [
            'በክንድዎ መሬት ላይ ይደገፉ፣ ክርን በትከሻ ትይዩ ይሁን።',
            'እግሮችዎን ወደ ኋላ ዘርግተው በጣቶችዎ ይቁሙ።',
            'ሆድዎን እና ዳሌዎን አጥብቀው ይያዙ፣ ወገብዎ ወደ ታች እንዳይወርድ።',
            'እስትንፋስዎን ሳያቋርጡ በተረጋጋ ሁኔታ ይቆዩ።'
          ]
        },
        tips: {
          en: 'Keep your gaze focused at the floor slightly ahead to keep your neck neutral.',
          am: 'አንገትዎን ላለመጉዳት እይታዎን ወደ መሬት ቀጥ አድርገው ይመልከቱ።'
        },
        iconName: 'Layers',
        caloriesBurn: 24
      },
      {
        stepNumber: 6,
        title: {
          en: 'Alternating Lunges (Leg Strength & Balance)',
          am: 'ደረጃ 6: ተለዋዋጭ ላንጅስ (Alternating Lunges - የእግር እና ሚዛን)'
        },
        reps: '16 Reps (8 per leg)',
        durationSeconds: 50,
        restSeconds: 20,
        targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings', 'Calves'],
        equipment: '100% No Equipment',
        tempo: 'Controlled Cadence',
        animationType: 'lunges',
        formCheckpoints: {
          en: [
            'Step far enough so front knee creates a 90° right angle',
            'Keep front knee tracking over middle toes without caving in',
            'Keep spine perfectly vertical, avoiding forward lean'
          ],
          am: [
            'የፊት ጉልበትዎ 90 ዲግሪ አንግል እስኪሰራ ድረስ እርምጃ ይውሰዱ',
            'የፊት ጉልበትዎ ከጣትዎ እንዳያልፍ ይጠንቀቁ',
            'ደረቶን ቀጥ አድርገው ይቆዩ'
          ]
        },
        instructions: {
          en: [
            'Step forward with your right leg until your front thigh is nearly parallel to the floor.',
            'Lower your back knee until it hovers just an inch above the ground.',
            'Push through the front heel to step back to the start position.',
            'Repeat immediately on the left leg, alternating sides with fluid control.'
          ],
          am: [
            'ቀኝ እግርዎን አንድ እርምጃ ወደፊት አስቀምጠው ወደ ታች ዝቅ ይበሉ።',
            'የኋላ ጉልበትዎ መሬት ሳይነካ ትንሽ ይቀረው።',
            'በፊተኛው እግር ተረከዝ ተጭነው ወደ ኋላ ይመለሱ።',
            'በግራ እግርዎ ይቀይሩና በየተራ ይስሩ።'
          ]
        },
        tips: {
          en: 'Ensure your front knee does not collapse inward or extend past your toes.',
          am: 'የፊተኛው ጉልበትዎ ከእግር ጣቶችዎ አልፎ ወደ ፊት እንዳይሄድ ይጠንቀቁ።'
        },
        iconName: 'Compass',
        caloriesBurn: 30
      },
      {
        stepNumber: 7,
        title: {
          en: 'Mountain Climbers (Core & High-Burn Cardio)',
          am: 'ደረጃ 7: ማውንቴን ክላይምበርስ (Mountain Climbers - ስብ ማቃጠያ)'
        },
        durationSeconds: 40,
        restSeconds: 20,
        targetMuscles: ['Abs', 'Hip Flexors', 'Shoulders', 'Cardio'],
        equipment: '100% No Equipment',
        tempo: 'High Cadence Sprint',
        animationType: 'mountain_climbers',
        formCheckpoints: {
          en: [
            'Keep hips level with shoulders; do not hike glutes in air',
            'Drive knees straight between arms smoothly',
            'Keep wrists and shoulders firmly aligned'
          ],
          am: [
            'ዳሌዎን ወደ ላይ ሳያወጡ የፕላንክ አቋቋምዎን ይጠብቁ',
            'ጉልበቶን በፍጥነት ወደ ደረትዎ ይሳቡ',
            'ትከሻዎ በእጆችዎ ትይዩ መሆኑን ያረጋግጡ'
          ]
        },
        instructions: {
          en: [
            'Start in a strong high push-up plank position with hands under shoulders.',
            'Drive your right knee toward your chest smoothly without bouncing your hips.',
            'Quickly switch and drive your left knee in as you return the right foot back.',
            'Maintain a brisk, steady pace like running horizontally.'
          ],
          am: [
            'በከፍተኛ ፕላንክ (ፑሽ አፕ አቋቋም) ላይ ይቁሙ።',
            'ቀኝ ጉልበትዎን ወደ ደረትዎ በፍጥነት ያምጡ።',
            'ቀኝ እግርን ወደ ኋላ ሲመልሱ የግራ ጉልበትዎን ወደ ደረት ያምጡ።',
            'እንደ መሮጥ ሆኖ በፈጣን ፍጥነት ይቀጥሉ።'
          ]
        },
        tips: {
          en: 'Keep your hips down level with your shoulders for maximum abdominal tension.',
          am: 'ዳሌዎን ወደ ላይ ሳያነሱ ዝቅ አድርገው ሆድዎ ላይ ጫና ያድርጉ።'
        },
        iconName: 'TrendingUp',
        caloriesBurn: 33
      },
      {
        stepNumber: 8,
        title: {
          en: 'Cool-down & Full Body Stretch',
          am: 'ደረጃ 8: ማቀዝቀዣ እና ሙሉ የሰውነት መወጠሪያ (Cool-down Stretch)'
        },
        durationSeconds: 60,
        restSeconds: 0,
        targetMuscles: ['Hamstrings', 'Chest', 'Spine', 'Full Body'],
        equipment: '100% Floor Mat/Towel',
        tempo: 'Gentle Deep Breathing',
        animationType: 'cobra_stretch',
        formCheckpoints: {
          en: [
            'Press palms gently and extend through the thoracic spine',
            'Pull shoulders back and down away from your neck',
            'Take deep diaphragmatic breaths to activate recovery'
          ],
          am: [
            'በእጆችዎ መሬቱን በመጫን ደረቶን ቀና ያድርጉ',
            'ትከሻዎን ወደ ታች ያዝናኑ',
            'ረጅም እና ጥልቅ እስትንፋስ ይውሰዱ'
          ]
        },
        instructions: {
          en: [
            'Slowly stretch your hamstrings by reaching forward toward your toes.',
            'Open your chest with an interlocked-hand backward stretch.',
            'Perform a gentle Cobra / Child’s pose stretch for your spine and hips.',
            'Take 5 deep breaths in and out to bring your heart rate back to resting state.'
          ],
          am: [
            'ቀስ ብለው እጆቻችሁን ወደ እግር ጣቶቻችሁ በመዘርጋት ጭኖን ይወጥሩ።',
            'እጆቻችሁን ከኋላ በማያያዝ ደረቶን ይክፈቱ።',
            'የጀርባና የወገብ መወጠሪያ (Cobra stretch) ይስሩ።',
            'የልብ ምት ወደ መደበኛ እንዲመለስ 5 ጥልቅ ትንፋሾችን ይውሰዱ።'
          ]
        },
        tips: {
          en: 'Never skip the cool-down; it prevents muscle stiffness and promotes rapid recovery.',
          am: 'ማቀዝቀዣውን በፍጹም አይዘልሉት፤ የጡንቻ ህመምን ይቀንሳል፣ ቶሎ እንድታገግሙ ይረዳል።'
        },
        iconName: 'Heart',
        caloriesBurn: 10
      }
    ]
  },
  {
    id: 'chest-power',
    title: {
      en: 'Chest & Upper Body Sculptor',
      am: 'የደረት እና የእጅ ጡንቻ ማጠንከሪያ (Chest & Upper Body)'
    },
    description: {
      en: 'Focused chest, tricep, and shoulder routine for building upper body power and definition.',
      am: 'ደረት፣ ትከሻ እና የኋላ እጅ (Triceps) ጡንቻዎችን ለማሳደግና ለማጠንከር የተዘጋጀ።'
    },
    category: 'chest',
    level: 'intermediate',
    totalDurationMinutes: 15,
    estimatedCalories: 170,
    stepsCount: 5,
    telegramCommand: '/chest',
    badge: 'Upper Strength',
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Standard Push-ups',
          am: 'ደረጃ 1: መደበኛ ፑሽ አፕ (Standard Push-ups)'
        },
        reps: '15 Reps',
        durationSeconds: 45,
        restSeconds: 25,
        targetMuscles: ['Chest', 'Triceps'],
        instructions: {
          en: ['Full range of motion, lowering chest to an inch off the ground.'],
          am: ['ደረትን መሬት ሳያነኩ ዝቅ አድርጎ ሙሉ በሙሉ መግፋት።']
        },
        tips: {
          en: 'Keep elbows tucked at 45 degrees.',
          am: 'ክርንዎን ወደ ውጭ ከመጠን በላይ አይክፈቱ።'
        },
        iconName: 'Shield',
        caloriesBurn: 30
      },
      {
        stepNumber: 2,
        title: {
          en: 'Wide-Grip Push-ups',
          am: 'ደረጃ 2: ሰፋ ያለ ፑሽ አፕ (Wide-Grip Push-ups)'
        },
        reps: '12 Reps',
        durationSeconds: 45,
        restSeconds: 25,
        targetMuscles: ['Outer Chest', 'Anterior Deltoids'],
        instructions: {
          en: ['Place hands 6-8 inches wider than shoulder width.'],
          am: ['እጆቻችሁን ከተለመደው ሰፋ አድርጋችሁ ደረትን ማሰራት።']
        },
        tips: {
          en: 'Focus on squeezing your pectoral muscles at the top.',
          am: 'ወደ ላይ ስትደርሱ የደረት ጡንቻን ጨምቁ።'
        },
        iconName: 'Zap',
        caloriesBurn: 32
      },
      {
        stepNumber: 3,
        title: {
          en: 'Diamond Push-ups',
          am: 'ደረጃ 3: ዳይመንድ ፑሽ አፕ (Diamond Push-ups)'
        },
        reps: '10 - 12 Reps',
        durationSeconds: 45,
        restSeconds: 30,
        targetMuscles: ['Triceps', 'Inner Chest'],
        instructions: {
          en: ['Join thumbs and index fingers to form a diamond shape on the floor.'],
          am: ['የእጅ አውራ ጣቶችና አመልካች ጣቶችን በማያያዝ የዳይመንድ ቅርጽ ይስሩ።']
        },
        tips: {
          en: 'Excellent for tricep and inner chest definition.',
          am: 'ለእጅ የኋላ ጡንቻ እና ለውስጠኛው ደረት በጣም ተመራጭ ነው።'
        },
        iconName: 'Flame',
        caloriesBurn: 35
      },
      {
        stepNumber: 4,
        title: {
          en: 'Decline / Incline Elevated Push-ups',
          am: 'ደረጃ 4: ከፍታ ያለው ፑሽ አፕ (Elevated Push-ups)'
        },
        reps: '12 Reps',
        durationSeconds: 45,
        restSeconds: 25,
        targetMuscles: ['Upper Chest', 'Lower Chest'],
        instructions: {
          en: ['Feet elevated on a chair or hands elevated on a bench.'],
          am: ['እግርን በወንበር ላይ ከፍ በማድረግ ወይም እጅን ከፍታ ላይ በማድረግ መስራት።']
        },
        tips: {
          en: 'Targets the upper clavicular chest fibers.',
          am: 'የላይኛውን የደረት ክፍል ያጎለብታል።'
        },
        iconName: 'TrendingUp',
        caloriesBurn: 30
      },
      {
        stepNumber: 5,
        title: {
          en: 'Chest Fly Isometric Squeeze Hold',
          am: 'ደረጃ 5: የደረት ጡንቻ መጭመቂያ (Isometric Chest Squeeze)'
        },
        durationSeconds: 40,
        restSeconds: 0,
        targetMuscles: ['Pectorals'],
        instructions: {
          en: ['Press palms together at chest level as hard as possible and hold.'],
          am: ['ሁለቱን መዳፎች ደረት ላይ አጋጥሞ በሙሉ ሃይል አጥብቆ መጭመቅ።']
        },
        tips: {
          en: 'Creates intense peak muscle contraction and pump.',
          am: 'የደረት ጡንቻ ደም እንዲሞላና እንዲጠነክር ያደርጋል።'
        },
        iconName: 'Heart',
        caloriesBurn: 20
      }
    ]
  },
  {
    id: 'six-pack-abs',
    title: {
      en: 'Core & 6-Pack Abs Shredder',
      am: 'የሆድ እና 6-ፓክ ስፖርት (Core & 6-Pack Abs)'
    },
    description: {
      en: 'Target upper abs, lower abs, and obliques to burn belly fat and sculpt rock-solid abdominal core.',
      am: 'የሆድ ስብን ለማቅለጥ፣ የላይኛውንና የታችኛውን የሆድ ጡንቻ (6-Pack) ለማውጣት የተዘጋጀ።'
    },
    category: 'abs',
    level: 'intermediate',
    totalDurationMinutes: 14,
    estimatedCalories: 150,
    stepsCount: 5,
    telegramCommand: '/abs',
    badge: 'Fat Burner',
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Bicycle Crunches',
          am: 'ደረጃ 1: ባይስክል ክራንችስ (Bicycle Crunches)'
        },
        durationSeconds: 45,
        restSeconds: 20,
        targetMuscles: ['Obliques', 'Upper Abs'],
        instructions: {
          en: ['Lie on back, alternating opposite elbow to knee in a pedaling motion.'],
          am: ['በጀርባ ተኝተው ክርንዎን ከተቃራኒ ጉልበት ጋር በማጋጠም እንደ ብስክሌት ይሽከረከሩ።']
        },
        tips: {
          en: 'Slow down the movement to maximize oblique contraction.',
          am: 'በቀስታ በመስራት የጎን የሆድ ጡንቻዎች ላይ ጫና ያድርጉ።'
        },
        iconName: 'Activity',
        caloriesBurn: 28
      },
      {
        stepNumber: 2,
        title: {
          en: 'Lying Leg Raises (Lower Abs)',
          am: 'ደረጃ 2: እግር ወደ ላይ ማንሳት (Leg Raises - የታችኛው ሆድ)'
        },
        reps: '15 Reps',
        durationSeconds: 45,
        restSeconds: 20,
        targetMuscles: ['Lower Abs', 'Hip Flexors'],
        instructions: {
          en: ['Keep legs straight and lift them up to a 90-degree angle without arching back.'],
          am: ['እግሮን ቀጥ አድርገው ወደ ላይ 90 ዲግሪ ያንሱ፣ ወገብ መሬት ላይ ይረፍ።']
        },
        tips: {
          en: 'Place hands under your glutes for lower back support.',
          am: 'ወገብዎን ለመደገፍ እጆቻችሁን ከዳሌዎ ስር ማድረግ ይችላሉ።'
        },
        iconName: 'Layers',
        caloriesBurn: 26
      },
      {
        stepNumber: 3,
        title: {
          en: 'Russian Twists',
          am: 'ደረጃ 3: ራሽያ ትዊስት (Russian Twists - የወገብ እና የጎን ሆድ)'
        },
        durationSeconds: 45,
        restSeconds: 20,
        targetMuscles: ['Obliques', 'Rotational Core'],
        instructions: {
          en: ['Sit with knees bent, lean back 45 degrees, and twist torso side to side.'],
          am: ['ተቀምጠው ሰውነትዎን ወደ ኋላ ትንሽ ዝቅ በማድረግ ወደ ቀኝና ግራ ሰውነትዎን ያዙሩ።']
        },
        tips: {
          en: 'Keep your chest up and rotate from your ribcage.',
          am: 'ጀርባዎ ሳይጎበጥ ከአከርካሪዎ ጀምሮ ይዙሩ።'
        },
        iconName: 'Compass',
        caloriesBurn: 30
      },
      {
        stepNumber: 4,
        title: {
          en: 'High Plank to Low Elbow Plank',
          am: 'ደረጃ 4: ፕላንክ መለዋወጥ (Plank Up-Downs)'
        },
        durationSeconds: 45,
        restSeconds: 20,
        targetMuscles: ['Entire Abdominal Wall', 'Shoulders'],
        instructions: {
          en: ['Transition from forearm plank to hand plank one arm at a time.'],
          am: ['ከክንድ ፕላንክ ወደ እጅ ፕላንክ በየተራ እጆን በመቀየር ይስሩ።']
        },
        tips: {
          en: 'Minimize hip swaying as you press up.',
          am: 'ዳሌዎን ሳያንገጫግጩ ቀጥ አድርገው ይያዙ።'
        },
        iconName: 'Shield',
        caloriesBurn: 32
      },
      {
        stepNumber: 5,
        title: {
          en: 'Hollow Body Hold',
          am: 'ደረጃ 5: ሆሎው ቦዲ ሆልድ (Hollow Body Hold)'
        },
        durationSeconds: 35,
        restSeconds: 0,
        targetMuscles: ['Deep Core', 'Transverse Abdominis'],
        instructions: {
          en: ['Press lower back into the floor with arms and legs extended off ground.'],
          am: ['ጀርባዎ መሬት ላይ ተጣብቆ እጆችና እግሮች ከመሬት ከፍ ብለው ይያዙ።']
        },
        tips: {
          en: 'The ultimate gymnast secret for steel-tight abs.',
          am: 'የሆድ ጡንቻን ጥብቅና ብርቱ የሚያደርግ ምርጥ ልምምድ።'
        },
        iconName: 'Flame',
        caloriesBurn: 22
      }
    ]
  },
  {
    id: 'leg-power',
    title: {
      en: 'Legs & Lower Body Power',
      am: 'የእግር እና የታችኛው ሰውነት ጥንካሬ (Legs & Glutes)'
    },
    description: {
      en: 'Explosive quadricep, hamstring, and glute development for athletic power, jumping, and toning.',
      am: 'ጭን፣ ዳሌ እና ባቶች ለማጠንከር፣ ፈጣን ሩጫና ዝላይን ለማጎልበት የተዘጋጀ።'
    },
    category: 'legs',
    level: 'intermediate',
    totalDurationMinutes: 16,
    estimatedCalories: 190,
    stepsCount: 5,
    telegramCommand: '/legs',
    badge: 'Leg Strength',
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'Jump Squats (Explosive Power)',
          am: 'ደረጃ 1: ዝላይ ስኳት (Jump Squats)'
        },
        durationSeconds: 40,
        restSeconds: 25,
        targetMuscles: ['Quads', 'Glutes', 'Calves'],
        instructions: {
          en: ['Perform a deep squat and explode upwards into a high jump.'],
          am: ['ወደ ታች ስኳት አድርገው በሙሉ ሃይል ወደ ላይ ይዝለሉ።']
        },
        tips: {
          en: 'Land softly to absorb impact.',
          am: 'ስትወርዱ ቀስ ብላችሁ በለስላሳ ሁኔታ አርፉ።'
        },
        iconName: 'Zap',
        caloriesBurn: 38
      },
      {
        stepNumber: 2,
        title: {
          en: 'Bulgarian Split Squats',
          am: 'ደረጃ 2: ስፕሊት ስኳት (Bulgarian Split Squats)'
        },
        reps: '10 Reps each leg',
        durationSeconds: 50,
        restSeconds: 25,
        targetMuscles: ['Single Leg Quads', 'Glute Max'],
        instructions: {
          en: ['Place one rear foot on a chair or step and squat on the front leg.'],
          am: ['የአንዱን እግር ጣቶች ከኋላ ከፍታ ላይ በማድረግ በፊተኛው እግር ወደ ታች ስኳት መስራት።']
        },
        tips: {
          en: 'One of the single best exercises for leg balance and hypertrophy.',
          am: 'ለእግር ቅርጽ እና ለሚዛን እጅግ በጣም ጠቃሚ ነው።'
        },
        iconName: 'Flame',
        caloriesBurn: 36
      },
      {
        stepNumber: 3,
        title: {
          en: 'Glute Bridges Hold & Reps',
          am: 'ደረጃ 3: ግሉት ብሪጅ (Glute Bridges)'
        },
        reps: '20 Reps',
        durationSeconds: 45,
        restSeconds: 20,
        targetMuscles: ['Glutes', 'Hamstrings', 'Lower Back'],
        instructions: {
          en: ['Lie on your back, feet flat on floor, drive hips upward and squeeze.'],
          am: ['በጀርባ ተኝተው እግሮን መሬት በማድረግ ዳሌዎን ወደ ላይ ያንሱና ጨምቁ።']
        },
        tips: {
          en: 'Hold for 2 seconds at the top peak contraction.',
          am: 'ወደ ላይ ስታነሱ ለ2 ሰከንድ ያህል አቆይተው ይልቀቁ።'
        },
        iconName: 'Layers',
        caloriesBurn: 26
      },
      {
        stepNumber: 4,
        title: {
          en: 'Wall Sit Isometric Burn',
          am: 'ደረጃ 4: የግድግዳ ላይ መቀመጥ (Wall Sit)'
        },
        durationSeconds: 45,
        restSeconds: 20,
        targetMuscles: ['Quadriceps Endurance'],
        instructions: {
          en: ['Back flat against wall, slide down until knees are 90 degrees and hold.'],
          am: ['ጀርባዎትን ግድግዳ ላይ ደግፈው ወንበር ላይ እንደተቀመጡ ሆነው ይቆዩ።']
        },
        tips: {
          en: 'Do not rest your hands on your knees.',
          am: 'እጆቻችሁን በጉልበታችሁ ላይ አትደገፉ።'
        },
        iconName: 'Shield',
        caloriesBurn: 30
      },
      {
        stepNumber: 5,
        title: {
          en: 'Calf Raises (Single / Double Leg)',
          am: 'ደረጃ 5: የባት ጡንቻ ማሳደጊያ (Calf Raises)'
        },
        reps: '25 Reps',
        durationSeconds: 45,
        restSeconds: 0,
        targetMuscles: ['Gastrocnemius', 'Soleus'],
        instructions: {
          en: ['Rise high onto your toes, hold briefly at the top, then lower heels slowly.'],
          am: ['በእግር ጣቶቻችሁ ወደ ላይ ተነሱ፣ ለጥቂት ቆይታ አድርጋችሁ ቀስ ብላችሁ ተመለሱ።']
        },
        tips: {
          en: 'Get a full deep stretch at the bottom.',
          am: 'ባትዎ ሙሉ በሙሉ እንዲዘረጋ ያድርጉ።'
        },
        iconName: 'TrendingUp',
        caloriesBurn: 22
      }
    ]
  },
  {
    id: 'hiit-cardio',
    title: {
      en: 'HIIT High-Speed Fat Burner',
      am: 'ፈጣን የካርዲዮ እና የስብ ማቅለጫ ስፖርት (HIIT Cardio)'
    },
    description: {
      en: 'High-intensity interval training to burn maximum calories, boost metabolism for 24 hours, and increase VO2 max.',
      am: 'በአጭር ጊዜ ውስጥ ከፍተኛ ካሎሪ የሚያቃጥል እና የልብ ጤንነትን የሚያጎለብት ፈጣን ስፖርት።'
    },
    category: 'cardio',
    level: 'advanced',
    totalDurationMinutes: 15,
    estimatedCalories: 230,
    stepsCount: 5,
    telegramCommand: '/cardio',
    badge: 'Max Burn',
    steps: [
      {
        stepNumber: 1,
        title: {
          en: 'High Knees Sprint in Place',
          am: 'ደረጃ 1: ጉልበትን ወደ ላይ እያነሱ መሮጥ (High Knees)'
        },
        durationSeconds: 40,
        restSeconds: 20,
        targetMuscles: ['Cardio', 'Hip Flexors', 'Calves'],
        instructions: {
          en: ['Drive knees up to waist level at high speed while pumping arms.'],
          am: ['ጉልበትዎን እስከ ወገብ ድረስ ከፍ እያደረጉ በቦታዎ በፍጥነት ሩጡ።']
        },
        tips: {
          en: 'Stay on the balls of your feet and maintain rapid cadence.',
          am: 'በእግርዎ ፊት ክፍል እየረገጡ ፈጣን ሪትም ይጠብቁ።'
        },
        iconName: 'Zap',
        caloriesBurn: 35
      },
      {
        stepNumber: 2,
        title: {
          en: 'Burpees (Full Body Calorie Killer)',
          am: 'ደረጃ 2: በርፒስ (Burpees - መላ ሰውነት ማነቃቂያ)'
        },
        durationSeconds: 40,
        restSeconds: 25,
        targetMuscles: ['Full Body', 'Chest', 'Legs', 'Cardio'],
        instructions: {
          en: ['Squat down, kick feet back to plank, do pushup, jump feet back, jump up!'],
          am: ['ወደ ታች ዝቅ ይበሉ፣ እግርን ወደ ኋላ ወርውረው ፑሽ አፕ ይስሩ፣ ተመልሰው ወደ ላይ ይዝለሉ!']
        },
        tips: {
          en: 'The king of bodyweight cardio exercises.',
          am: 'ስብን ለማጥፋት ወደር የሌለው ንጉስ ልምምድ።'
        },
        iconName: 'Flame',
        caloriesBurn: 45
      },
      {
        stepNumber: 3,
        title: {
          en: 'Skaters / Side-to-Side Bounds',
          am: 'ደረጃ 3: ወደ ጎን ዝላይ (Skater Jumps)'
        },
        durationSeconds: 40,
        restSeconds: 20,
        targetMuscles: ['Lateral Glutes', 'Calves', 'Cardio'],
        instructions: {
          en: ['Jump side to side landing softly on one foot like an ice skater.'],
          am: ['ከቀኝ ወደ ግራ በአንድ እግር እየዘለሉ ሚዛንዎን ይጠብቁ።']
        },
        tips: {
          en: 'Builds explosive lateral agility and hip power.',
          am: 'የጎን ጡንቻዎችን እና ቅልጥፍናን ይጨምራል።'
        },
        iconName: 'Compass',
        caloriesBurn: 32
      },
      {
        stepNumber: 4,
        title: {
          en: 'Plank Jacks',
          am: 'ደረጃ 4: ፕላንክ ጃክስ (Plank Jacks)'
        },
        durationSeconds: 40,
        restSeconds: 20,
        targetMuscles: ['Core', 'Shoulders', 'Cardio'],
        instructions: {
          en: ['In a plank position, jump feet wide apart and back together rhythmically.'],
          am: ['በፕላንክ አቋቋም እግሮችዎን በመክፈትና በመዝጋት ይዝለሉ።']
        },
        tips: {
          en: 'Keep your core braced tightly to prevent spinal movement.',
          am: 'ሆድዎን አጥብቀው ይያዙ።'
        },
        iconName: 'Activity',
        caloriesBurn: 30
      },
      {
        stepNumber: 5,
        title: {
          en: 'Shadow Boxing with Fast Combinations',
          am: 'ደረጃ 5: የቦክስ ምት ልምምድ (Shadow Boxing Combo)'
        },
        durationSeconds: 45,
        restSeconds: 0,
        targetMuscles: ['Shoulders', 'Rotational Core', 'Heart'],
        instructions: {
          en: ['Jab, cross, hook, upper-cut with light footwork and constant movement.'],
          am: ['ቀጥታ፣ የጎን እና የላይ የቦክስ ምቶችን ከእግር እንቅስቃሴ ጋር እያዋሃዱ ይስሩ።']
        },
        tips: {
          en: 'Breathe out sharply with each punch to maintain tempo.',
          am: 'በእያንዳንዱ ምት ላይ እስትንፋስዎን በሃይል ያስወጡ።'
        },
        iconName: 'TrendingUp',
        caloriesBurn: 28
      }
    ]
  }
];

export const FITNESS_TIPS = [
  {
    en: "Drink at least 500ml of water 30 minutes before your workout to optimize muscle hydration.",
    am: "ስፖርት ከመጀመርዎ 30 ደቂቃ በፊት ቢያንስ 500 ሚሊሊትር ውሃ ይጠጡ፤ ይህም ለጡንቻ ቅልጥፍና ወሳኝ ነው።"
  },
  {
    en: "Form always beats weight and speed. Perfect your posture to prevent injury and maximize gains.",
    am: "የስፖርት ትክክለኛ አሰራር (Form) ከፍጥነት እና ከክብደት ይቀድማል፤ ጉዳት እንዳይደርስ ጥንቃቄ ያድርጉ።"
  },
  {
    en: "Aim for 7-8 hours of sleep. Muscles don't grow during workouts; they repair and grow during deep sleep.",
    am: "በቀን ከ7-8 ሰዓት ይተኙ። ጡንቻዎች በስፖርት ጊዜ ሳይሆን በእንቅልፍ ወቅት ነው ሚገነቡት።"
  },
  {
    en: "Consume 1.6g - 2.0g of protein per kg of bodyweight daily for muscle maintenance and growth.",
    am: "በሰውነትዎ ክብደት በኪሎግራም ከ1.6 እስከ 2.0 ግራም ፕሮቲን በየቀኑ ያግኙ።"
  }
];
