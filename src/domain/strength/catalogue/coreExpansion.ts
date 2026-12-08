import { defineCoreExercise, type Entry } from './define'

const entries: Entry[] = [
  {
    "number": 1,
    "name": "Crunch",
    "aliases": [
      "Abdominal crunch",
      "Floor crunch"
    ],
    "family": "crunch",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "obliques"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "trunk-flexion"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "crunch"
    },
    "instructions": "Lie on your back with knees bent and feet planted. Curl your ribs toward your pelvis until your shoulder blades lift, then lower slowly. Keep your hands light and avoid pulling your neck.",
    "notes": ""
  },
  {
    "number": 2,
    "name": "Weighted crunch",
    "aliases": [
      "Dumbbell crunch",
      "Plate crunch"
    ],
    "family": "crunch",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "obliques"
    ],
    "equipment": [
      "mat",
      "weight-plate"
    ],
    "patterns": [
      "trunk-flexion"
    ],
    "type": "isolation",
    "load": "plates-held",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "weighted crunch"
    },
    "instructions": "Hold a plate securely against your chest with knees bent and feet planted. Curl your upper back off the floor, then lower under control.",
    "notes": "A single dumbbell held at the chest can replace the plate. Record its total weight."
  },
  {
    "number": 3,
    "name": "Bicycle crunch",
    "aliases": [
      "Bicycle maneuver",
      "Alternating bicycle crunch"
    ],
    "family": "crunch",
    "primary": [
      "rectus-abdominis",
      "obliques"
    ],
    "secondary": [
      "hip-flexors"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "trunk-flexion",
      "trunk-rotation"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "per-side",
    "measurement": "reps",
    "variant": {
      "execution": "bicycle crunch"
    },
    "instructions": "Lift your shoulder blades and alternate bringing one knee toward the opposite elbow while extending the other leg. Rotate your ribs and move slowly without pulling your head.",
    "notes": ""
  },
  {
    "number": 4,
    "name": "Stability-ball crunch",
    "aliases": [
      "Swiss-ball crunch",
      "Exercise-ball crunch"
    ],
    "family": "crunch",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "obliques"
    ],
    "equipment": [
      "stability-ball"
    ],
    "patterns": [
      "trunk-flexion"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "stability-ball crunch"
    },
    "instructions": "Rest your lower and mid back on a stability ball with feet planted apart. Curl your ribs toward your pelvis, then return slowly while keeping the ball steady.",
    "notes": ""
  },
  {
    "number": 5,
    "name": "Sit-up",
    "aliases": [
      "Floor sit-up",
      "Bodyweight sit-up"
    ],
    "family": "sit-up",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "hip-flexors",
      "obliques"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "trunk-flexion",
      "hip-flexion"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "sit-up"
    },
    "instructions": "Lie with knees bent and feet on the floor. Lift your torso toward your thighs without throwing your arms, then lower slowly.",
    "notes": ""
  },
  {
    "number": 6,
    "name": "Decline sit-up",
    "aliases": [
      "Decline bench sit-up"
    ],
    "family": "sit-up",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "hip-flexors",
      "obliques"
    ],
    "equipment": [
      "decline-bench"
    ],
    "patterns": [
      "trunk-flexion",
      "hip-flexion"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "decline sit-up"
    },
    "instructions": "Secure your feet in a decline bench. Curl up toward your thighs and lower under control. Choose a shallow angle you can control.",
    "notes": ""
  },
  {
    "number": 7,
    "name": "V-up",
    "aliases": [
      "Jackknife sit-up",
      "V sit-up"
    ],
    "family": "sit-up",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "hip-flexors",
      "obliques"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "trunk-flexion",
      "hip-flexion"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "v-up"
    },
    "instructions": "Start lying long with arms overhead. Lift your upper body and straight legs together, reaching toward your feet, then lower smoothly.",
    "notes": ""
  },
  {
    "number": 8,
    "name": "Seated knee tuck",
    "aliases": [
      "Seated tuck-up",
      "Seated in-and-out"
    ],
    "family": "sit-up",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "hip-flexors",
      "obliques"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "trunk-flexion",
      "hip-flexion"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "seated knee tuck"
    },
    "instructions": "Sit leaning back with hands beside your hips for support. Extend your legs away, then draw your knees toward your chest while bringing your torso forward.",
    "notes": ""
  },
  {
    "number": 9,
    "name": "Lying leg raise",
    "aliases": [
      "Floor leg raise",
      "Supine leg raise"
    ],
    "family": "lying-leg-raise",
    "primary": [
      "hip-flexors"
    ],
    "secondary": [
      "rectus-abdominis",
      "obliques"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "hip-flexion",
      "anti-extension"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "lying leg raise"
    },
    "instructions": "Lie on your back and brace your trunk. Raise your legs together, then lower only as far as you can keep your lower back controlled.",
    "notes": "Keep knee bend and lowering range consistent between sessions."
  },
  {
    "number": 10,
    "name": "Captain’s chair knee raise",
    "aliases": [
      "Captain's chair knee raise",
      "Vertical knee raise",
      "Roman chair knee raise"
    ],
    "family": "hanging-leg-raise",
    "primary": [
      "rectus-abdominis",
      "hip-flexors"
    ],
    "secondary": [
      "obliques"
    ],
    "equipment": [
      "captains-chair"
    ],
    "patterns": [
      "hip-flexion",
      "trunk-flexion"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "captain’s chair knee raise"
    },
    "instructions": "Support your forearms on a captain’s chair and keep your shoulders firm. Raise your knees and gently curl your pelvis upward, then lower without swinging.",
    "notes": "Use a stable captain’s chair / vertical knee raise station with forearm pads."
  },
  {
    "number": 11,
    "name": "Strict toes-to-bar",
    "aliases": [
      "Toes to bar",
      "Strict hanging toes-to-bar"
    ],
    "family": "hanging-leg-raise",
    "primary": [
      "rectus-abdominis",
      "hip-flexors"
    ],
    "secondary": [
      "obliques",
      "forearms",
      "lats"
    ],
    "equipment": [
      "pull-up-bar"
    ],
    "patterns": [
      "hip-flexion",
      "trunk-flexion"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "strict toes-to-bar"
    },
    "instructions": "Hang from a secure bar with active shoulders. Lift both feet toward the bar without kipping and lower under control.",
    "notes": "Count one controlled raise and return as one rep. Use the same top range each session."
  },
  {
    "number": 12,
    "name": "Dragon flag negative",
    "aliases": [
      "Eccentric dragon flag"
    ],
    "family": "dragon-flag",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "obliques"
    ],
    "equipment": [
      "bench"
    ],
    "patterns": [
      "anti-extension"
    ],
    "type": "stability",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "dragon flag negative"
    },
    "instructions": "Lie on a secured bench and grip behind your head. Raise your hips and legs, then lower your body as one unit while supported on your upper back and shoulders.",
    "notes": "Keep pressure off your neck. Bend your knees or shorten the lowering range to scale the exercise."
  },
  {
    "number": 13,
    "name": "Russian twist",
    "aliases": [
      "Seated bodyweight twist"
    ],
    "family": "torso-rotation",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "rectus-abdominis"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "trunk-rotation"
    ],
    "type": "isolation",
    "load": "bodyweight",
    "repetitions": "per-side",
    "measurement": "reps",
    "variant": {
      "execution": "russian twist"
    },
    "instructions": "Sit with knees bent, feet planted and torso leaning back. Rotate your ribs to each side while keeping your pelvis steady.",
    "notes": ""
  },
  {
    "number": 14,
    "name": "Medicine-ball Russian twist",
    "aliases": [
      "Weighted Russian twist",
      "Seated medicine-ball trunk rotation"
    ],
    "family": "torso-rotation",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "rectus-abdominis"
    ],
    "equipment": [
      "medicine-ball",
      "mat"
    ],
    "patterns": [
      "trunk-rotation"
    ],
    "type": "isolation",
    "load": "implement",
    "repetitions": "per-side",
    "measurement": "reps",
    "variant": {
      "execution": "medicine-ball russian twist"
    },
    "instructions": "Sit with feet planted and hold a medicine ball near your chest. Turn your ribs and the ball together to each side, keeping the movement controlled.",
    "notes": ""
  },
  {
    "number": 15,
    "name": "Dumbbell side bend",
    "aliases": [
      "Standing dumbbell side bend"
    ],
    "family": "side-bend",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "lower-back"
    ],
    "equipment": [
      "dumbbells"
    ],
    "patterns": [
      "lateral-stability"
    ],
    "type": "isolation",
    "load": "single-dumbbell",
    "repetitions": "per-side",
    "measurement": "reps",
    "variant": {
      "execution": "dumbbell side bend"
    },
    "instructions": "Stand with one dumbbell beside your thigh. Bend your torso a small controlled distance toward the weight, then return upright without twisting. Repeat on the other side.",
    "notes": ""
  },
  {
    "number": 16,
    "name": "Side plank hip lift",
    "aliases": [
      "Side plank hip dip",
      "Side bridge raise"
    ],
    "family": "side-plank",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "glutes",
      "shoulders"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "lateral-stability"
    ],
    "type": "stability",
    "load": "bodyweight",
    "repetitions": "per-side",
    "measurement": "reps",
    "variant": {
      "execution": "side plank hip lift"
    },
    "instructions": "Support yourself on one forearm and the side of your feet. Lower your hips slightly, then lift back to a straight body line. Repeat on both sides.",
    "notes": ""
  },
  {
    "number": 17,
    "name": "Plank shoulder tap",
    "aliases": [
      "Alternating shoulder tap",
      "High plank shoulder tap"
    ],
    "family": "plank",
    "primary": [
      "rectus-abdominis",
      "obliques"
    ],
    "secondary": [
      "shoulders",
      "triceps"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "anti-rotation",
      "anti-extension"
    ],
    "type": "stability",
    "load": "bodyweight",
    "repetitions": "per-side",
    "measurement": "reps",
    "variant": {
      "execution": "plank shoulder tap"
    },
    "instructions": "Hold a high plank with feet apart. Lift one hand to touch the opposite shoulder, replace it and alternate while keeping your hips level.",
    "notes": ""
  },
  {
    "number": 18,
    "name": "Slider body saw",
    "aliases": [
      "Body saw plank",
      "Sliding forearm plank"
    ],
    "family": "plank",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "obliques",
      "shoulders"
    ],
    "equipment": [
      "sliders",
      "mat"
    ],
    "patterns": [
      "anti-extension"
    ],
    "type": "stability",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "slider body saw"
    },
    "instructions": "Place your toes on sliders and support yourself on your forearms. Slide your body backward a short distance, then return without letting your hips sag.",
    "notes": "One backward-and-forward movement counts as one rep."
  },
  {
    "number": 19,
    "name": "Stability-ball stir-the-pot",
    "aliases": [
      "Stir the pot plank",
      "Swiss-ball stir the pot"
    ],
    "family": "plank",
    "primary": [
      "rectus-abdominis",
      "obliques"
    ],
    "secondary": [
      "shoulders"
    ],
    "equipment": [
      "stability-ball"
    ],
    "patterns": [
      "anti-extension",
      "anti-rotation"
    ],
    "type": "stability",
    "load": "bodyweight",
    "repetitions": "per-side",
    "measurement": "reps",
    "variant": {
      "execution": "stability-ball stir-the-pot"
    },
    "instructions": "Rest your forearms on a stability ball in a plank. Move your forearms in small circles while keeping your trunk steady. Complete equal circles in each direction.",
    "notes": "For this exercise, log full circles per direction as the per-side count."
  },
  {
    "number": 20,
    "name": "Stability-ball rollout",
    "aliases": [
      "Swiss-ball rollout",
      "Kneeling ball rollout"
    ],
    "family": "rollout",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "obliques",
      "lats"
    ],
    "equipment": [
      "stability-ball",
      "mat"
    ],
    "patterns": [
      "anti-extension"
    ],
    "type": "stability",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "stability-ball rollout"
    },
    "instructions": "Kneel with forearms on a stability ball. Roll the ball forward while keeping your ribs down, then bring it back using a controlled trunk position.",
    "notes": ""
  },
  {
    "number": 21,
    "name": "Stability-ball knee tuck",
    "aliases": [
      "Swiss-ball knee tuck",
      "Ball jackknife"
    ],
    "family": "sit-up",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "hip-flexors",
      "obliques",
      "shoulders"
    ],
    "equipment": [
      "stability-ball"
    ],
    "patterns": [
      "hip-flexion",
      "anti-extension"
    ],
    "type": "stability",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "stability-ball knee tuck"
    },
    "instructions": "Start in a high plank with shins on a stability ball. Draw your knees toward your chest, rolling the ball forward, then extend back without dropping your hips.",
    "notes": ""
  },
  {
    "number": 22,
    "name": "Resistance-band Pallof press",
    "aliases": [
      "Band Pallof press",
      "Band anti-rotation press"
    ],
    "family": "pallof",
    "primary": [
      "obliques"
    ],
    "secondary": [
      "rectus-abdominis"
    ],
    "equipment": [
      "resistance-band",
      "band-anchor"
    ],
    "patterns": [
      "anti-rotation"
    ],
    "type": "stability",
    "load": "reps-only",
    "repetitions": "per-side",
    "measurement": "reps",
    "variant": {
      "execution": "resistance-band pallof press"
    },
    "instructions": "Anchor a band at chest height and stand side-on to it. Press your hands straight out and return while resisting rotation. Repeat facing the other way.",
    "notes": ""
  },
  {
    "number": 23,
    "name": "Hollow body rock",
    "aliases": [
      "Hollow rock"
    ],
    "family": "hollow-hold",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "obliques",
      "hip-flexors"
    ],
    "equipment": [
      "mat"
    ],
    "patterns": [
      "anti-extension"
    ],
    "type": "stability",
    "load": "bodyweight",
    "repetitions": "total",
    "measurement": "reps",
    "variant": {
      "execution": "hollow body rock"
    },
    "instructions": "Brace in a hollow position with lower back against the floor. Rock gently from shoulders toward hips while keeping the same body shape.",
    "notes": "One forward-and-back rocking cycle counts as one rep."
  },
  {
    "number": 24,
    "name": "Weighted plank",
    "aliases": [
      "Plate plank",
      "Loaded forearm plank"
    ],
    "family": "plank",
    "primary": [
      "rectus-abdominis"
    ],
    "secondary": [
      "obliques",
      "glutes",
      "shoulders"
    ],
    "equipment": [
      "weight-plate",
      "mat"
    ],
    "patterns": [
      "anti-extension"
    ],
    "type": "stability",
    "load": "added",
    "repetitions": "total",
    "measurement": "duration",
    "variant": {
      "execution": "weighted plank"
    },
    "instructions": "Hold a forearm plank with a securely positioned plate across your upper back. Keep your ribs and pelvis controlled, and end the hold when your position changes.",
    "notes": "Have a partner place and remove the plate safely. Log added plate weight separately from bodyweight."
  }
]
export const CORE_EXERCISES = entries.map(defineCoreExercise)
