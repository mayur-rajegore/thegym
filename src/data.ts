import { EvolutionGoal, MealPlan } from './types';

export const EVOLUTION_GOALS: Record<string, EvolutionGoal> = {
  muscle: {
    id: 'muscle',
    categoryLabel: 'STRENGTH',
    title: 'Build Muscle',
    subtitle: 'Hypertrophy-focused training systems designed for raw power and mass.',
    tagline: 'GET MY STRENGTH MATRIX',
    description: 'Your plan includes Progressive Overload tracking, 1RM calculators, and specialized high-volume hypertrophy splits designed for maximum growth.',
    icon: 'dumbbell',
    colorClass: 'text-primary-fixed',
    borderActiveColorClass: 'border-primary-fixed',
    exercises: [
      {
        name: 'Barbell Back Squats',
        sets: 4,
        reps: '8-10 reps',
        description: 'Rest 90s. Descending phase controlled tempo (3-1-1). Keep chest vertical and engage core.',
        tempo: '3-0-1-0',
        load: '75-80% 1RM'
      },
      {
        name: 'Incline Dumbbell Chest Press',
        sets: 4,
        reps: '10 reps',
        description: 'Rest 60s. Focus on a deep stretch at the bottom range, pushing through to full squeeze.',
        tempo: '2-1-1-0',
        load: 'RPE 8'
      },
      {
        name: 'Weighted Pull-Ups',
        sets: 3,
        reps: '8 reps',
        description: 'Slow negative release. Add mechanical leverage weights if bodyweight reps are too clean.',
        tempo: '3-0-1-1',
        load: '70% 1RM'
      },
      {
        name: 'Overhead Barbell Press',
        sets: 3,
        reps: '10 reps',
        description: 'Maintain strict abdominal bracing to prevent lower back hyper-extension.',
        tempo: '2-0-1-0',
        load: 'RPE 7.5'
      },
      {
        name: 'Bicep & Tricep Arm Matrix',
        sets: 3,
        reps: '12+12 reps',
        description: 'Hammer Curls directly into Cable Tricep Pushdowns. Minimal rest to initiate high muscular tension.',
        tempo: '2-0-2-0',
        load: 'High pump threshold'
      }
    ]
  },
  weight: {
    id: 'weight',
    categoryLabel: 'BURN',
    title: 'Lose Weight',
    subtitle: 'Metabolic conditioning and fat-oxidation protocols for a lean, athletic physique.',
    tagline: 'DEPLOY METABOLIC BURN',
    description: 'Your journey focuses on metabolic conditioning, heart-rate zone training, and insulin-sensitivity optimization to torch body fat.',
    icon: 'flame',
    colorClass: 'text-secondary-container',
    borderActiveColorClass: 'border-secondary-container',
    exercises: [
      {
        name: 'Explosive Kettlebell Swings',
        sets: 4,
        reps: '45s work / 15s rest',
        description: 'High-velocity hip hinge. Align eyes on horizon, lock abdominal core at full hip lockout.',
        tempo: 'Fast',
        load: '20kg-28kg'
      },
      {
        name: 'Dumbbell Thrusters',
        sets: 4,
        reps: '12 reps',
        description: 'Synchronized movement. Deep front squat directly into overhead shoulder press.',
        tempo: 'Explosive',
        load: 'RPE 8'
      },
      {
        name: 'High-Velocity Box Jumps',
        sets: 3,
        reps: '15 reps',
        description: 'Land soft in full athletic stance. Minimize joint shocks, step down gently.',
        tempo: 'Steady',
        load: '24" box'
      },
      {
        name: 'Dumbbell Renegade Rows',
        sets: 3,
        reps: '10 reps each side',
        description: 'Hold perfect plank. Do not rotate human hips while pulling dumbbell up.',
        tempo: '3-0-1-0',
        load: 'RPE 7'
      },
      {
        name: 'Burpee-to-Plank High Jump',
        sets: 3,
        reps: '12 reps',
        description: 'Complete high-stamina fat burner. Push athletic limits of VO2 metabolic threshold.',
        tempo: 'High-speed',
        load: 'Bodyweight'
      }
    ]
  },
  endurance: {
    id: 'endurance',
    categoryLabel: 'PERFORM',
    title: 'Peak Endurance',
    subtitle: 'VO2 Max optimization and functional stamina for the ultimate competitor.',
    tagline: 'UNLOCK VO2 MAX RESERVES',
    description: 'Prepare for VO2 max drills, lactate threshold training, and functional mobility routines designed to make you unstoppable.',
    icon: 'activity',
    colorClass: 'text-tertiary-fixed',
    borderActiveColorClass: 'border-tertiary-fixed',
    exercises: [
      {
        name: 'Air Assault Bike sprints',
        sets: 5,
        reps: '30s max output / 60s rest',
        description: 'Target maximum wattage performance limits. Cycle legs and arms in unison.',
        tempo: 'All-out',
        load: 'Max Watts'
      },
      {
        name: 'Double Under Rope Jumps',
        sets: 4,
        reps: '60s continuous',
        description: 'Rest 30s. Double spin rope under feet. Maintain shoulders relaxed, spin wrists rapid.',
        tempo: 'Cadence',
        load: 'Speed rope'
      },
      {
        name: 'Heavy Medicine Ball Wall Balls',
        sets: 4,
        reps: '20 reps',
        description: 'Calibrate lung breathing frequency. Pitch physical depth squat to launch ball into 10ft target.',
        tempo: 'Continuous',
        load: '9kg-12kg'
      },
      {
        name: 'Athletic Clean & Press Complex',
        sets: 3,
        reps: '8 reps',
        description: 'Barbell floor lift to high shoulder racks, lock out overhead. Smooth cardio-technical flows.',
        tempo: '2-1-2-1',
        load: '40-50% 1RM'
      },
      {
        name: 'Unilateral Farmer Walks',
        sets: 3,
        reps: '100 meters',
        description: 'Grip heavy dumbbell in single hand. Walk steady pacing, chest high, level shoulders.',
        tempo: 'Controlled',
        load: 'Heavy grip'
      }
    ]
  }
};

export const MEAL_PLANS: MealPlan[] = [
  {
    id: 'anabolic',
    title: 'Anabolic Performance',
    calories: 3200,
    protein: 240,
    fats: 80,
    carbs: 380,
    cycle: '7-Day Cycle',
    tag: 'PROTEIN+',
    tagColor: 'bg-primary-fixed text-on-primary-fixed',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtwE7ZORsZ3DbrGrPtj1SL8eaNVQ_5I3YYptiF8nlEXNBsUCgRT1wwmuCJXOSBt5f8IAGJMuqaIizAEpPrF4RhbeAH9e6JtODM9T1RIkBNEnS76zJCuGbIfUWoMV2uXAsQLW0gkcnVopWyPObE0EgfaFZ6_1IB_eJlE-FgFtl7Zfop9SbUePPPGpg1dP1lJMkwq5OPQRwdDz7DTCvTrub8rDc6OdBiH0hKB-VX5BMo3T-ml7xwCYqOsf2Vpa4KKBo5LeN2wpjLA',
    iconName: 'utensils',
    description: 'High-calorie, massive protein matrix specifically designed for muscle tissue synthesis, hyper-compensation, and cellular power repair.',
    meals: [
      {
        timing: '07:30 - Premium Fuel',
        name: '8 Scrambled Egg Whites + 2 Whole Omega-3 Eggs',
        macros: '120g Rolled Oats cooked with raw berries and a single scoop high-grade isolate whey.'
      },
      {
        timing: '13:00 - Performance Meal',
        name: '250g Pan-Seared Salmon Fillet',
        macros: 'Served with 200g steamed brown rice and crisp asparagus spears with coarse salt.'
      },
      {
        timing: '18:30 - Rebuild Protocol',
        name: '250g Extra-Lean Grilled Beef Tenderloin',
        macros: 'Baked structural sweet potato mash and a side of fresh spinach sautéed in extra virgin olive oil.'
      },
      {
        timing: '21:30 - Night Synthesis',
        name: '300g Thick Greek Yogurt (0% fat)',
        macros: 'Topped with raw unsalted almonds, flaxseeds, and organic honey drizzle.'
      }
    ]
  },
  {
    id: 'keto',
    title: 'Fat-Adapted Elite',
    calories: 2400,
    protein: 180,
    fats: 180,
    carbs: 15,
    cycle: '14-Day Cycle',
    tag: 'KETOGENIC',
    tagColor: 'bg-secondary-container text-white',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg0VDY8BUavIWO8TsY7BUQJaVRgtOT-7W0bCJi7ALvSCPjX3UIDz0fQFDNSQbvvgZlfJy5E4gpkwS_eSyU7ktyzwRvP6LiDKClQOut7AQTekDnaGOFZlDATE593zEXv85UqmlcBFx00SzoMcBHDnC_XxbcGRwkLObTK-4XWwulu6J6h4I6m95RKz-Q_wdd_IIaG8llgrK4dBn6p5ibqVHGeOXh_jpGXXN4_-BZFFvykhaMGViT0SPQUghLllgHEdOdKnOQ0iUpLw',
    iconName: 'egg',
    description: 'Optimized ultra-low carbohydrate ketogenic matrix to accelerate cellular fat-oxidation protocols, fat adaptation, and sustained muscular endurance.',
    meals: [
      {
        timing: '08:00 - Fat-Adaptation Kickoff',
        name: '3 Whole Eggs Fried in Grass-fed butter',
        macros: 'Accompanied by 1 whole sliced Hass avocado and 2 strips of clean center-cut bacon.'
      },
      {
        timing: '13:30 - High-Density Lunch',
        name: 'Grilled Free-Range Chicken Thigh with crisp skin',
        macros: 'Nested with romaine lettuce hearts, fresh virgin olive oil, walnuts, and grated parmesan.'
      },
      {
        timing: '19:00 - Ketogenic Dinner',
        name: 'Charcoal Seared Prime Ribeye Steak',
        macros: 'Melted garlic herb compound butter and fresh asparagus florets sautéed in cold-pressed beef tallow.'
      },
      {
        timing: '22:00 - Active Fat Snack',
        name: 'Macadamia Nut Matrix (40g)',
        macros: 'Complemented with 2 soft-boiled omega-3 eggs seasoned with Celtic sea salt.'
      }
    ]
  },
  {
    id: 'vegan',
    title: 'Plant-Based Power',
    calories: 2800,
    protein: 120,
    fats: 90,
    carbs: 360,
    cycle: '10-Day Cycle',
    tag: 'PLANT-POWER',
    tagColor: 'bg-tertiary-container text-on-tertiary-container',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7n5qdX4gzTRVvm889v_n5CskNP3GlnYf8SS5F_tM_vMgFPJDLhrUOAPGolZeBxC_ZXlQ1da_Xsrfio3yWi9jUANpNn6T6UNWHMeZSpnxiGE8mST_u1Z2xqPhqZ3y-adN6VBAfuTsK71WiBLU2Uu8Dm6L3Hm2ePoNen7wGzd3XyZ-A9eHdY8_j5aLPteL5kEMbhVWIzT8wKvbJcJpOH0XpdQmPa3kdBIqdilDa2sRKDTeKWvd7ZaeHdM1Vitd4ivOIeHFdERVsZA',
    iconName: 'eco',
    description: 'Vibrant, high-density plant performance cycle with complete, balanced vegan protein profiles and high dietary fiber resources.',
    meals: [
      {
        timing: '07:30 - Vitality Charge',
        name: 'High-Protein Organic Tofu Scramble',
        macros: 'Sautéed spinach greens, sweet potato home-fries, and 1/2 fresh sliced Haas avocado.'
      },
      {
        timing: '13:00 - Nutrient Buddha Bowl',
        name: 'Steamed Chickpeas & Sprouted Quinoa Blend',
        macros: 'Tossed with roasted sweet potato cubes, raw pumpkin seeds, fresh raw kale, and organic tahini sauce.'
      },
      {
        timing: '18:45 - Plant Reconstruction',
        name: 'Rich Lentil & Tempeh Chili bowl',
        macros: 'Flanked with side of long-grain brown rice, steamed broccoli crowns, and hemp seed garnish.'
      },
      {
        timing: '21:30 - High Performance Night Shake',
        name: 'Organic Pea-Rice Protein Shake with Almond Milk',
        macros: 'Side of rice cakes layered with raw sugar-free peanut butter.'
      }
    ]
  }
];
