# Your trained model goes here

This game loads a [Teachable Machine](https://teachablemachine.withgoogle.com/)
**Image** model from this folder at runtime.

## How to add it

1. Go to https://teachablemachine.withgoogle.com/ → **Image Project** →
   **Standard image model**.
2. Create **exactly 4 classes** and name them (case-sensitive, lowercase):

   - `up`
   - `right`
   - `down`
   - `left`

   The class **names** are what map to directions (not their order), so they
   must match these exactly. They map to directions in
   `src/context/actions.js` (the `arrowUp` / `arrowRight` / ... values).
3. Record webcam samples for each pose, then **Train Model**.
4. **Export Model** → **TensorFlow.js** → **Download** → "Download my model".
5. Unzip and drop these three files **directly into this folder** (`public/model/`):

   - `model.json`
`   - `metadata.json`
`   - `weights.bin`

6. `npm start` and play. Use the keyboard arrow keys to test the game logic
   even before the model is in place.

> Want different gestures (hand signs, head tilts, cards)? Fine — just keep the
> class **names** `up` / `right` / `down` / `left`, or edit the mapping in
> `src/context/actions.js` to match your names.
