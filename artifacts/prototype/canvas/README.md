# Exams App prototype (native Design canvas)

Source of the Claude "Exams App Screens and Prototype" Design artifact (https://claude.ai/artifact/MN8FGd1UivKeQmW1ELVT1W), linked to the native Exams App Design System.
- `project/`: canvas.json and the `.dc.html` artboards (interactive desktop and phone prototypes plus the Screens (desktop: start, reading, annulled, dark; phone: list, reading, dark)). `project/ds/exams-app/tokens.json` is the installed design-system copy.
- `exams.blob.json`: question data as uploaded to the canvas (image URLs point to the canvas asset store). Original data and images: `../data` and `../img`.
- `character.js`: procedural character engine, identical to `artifacts/design-system/project/character.js` (includes `react("correct")`), uploaded as canvas asset `_blobs/d7d6838de729d53a12cbb1563a56b91d.js`; the artboards load it via `/_blob/d7d6838d…`. Correct answers make the header avatar react.
The Design Review is a native Claude Doc (https://claude.ai/artifact/Qto8P7H8XTJFjTHxjKeybz).
