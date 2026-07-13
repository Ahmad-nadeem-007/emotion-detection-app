
import os
import base64

import cv2
import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import img_to_array

# Model output order — index i of the prediction maps to labels[i].
EMOTION_LABELS = ['Angry', 'Disgust', 'Fear', 'Happy', 'Sad', 'Surprise', 'Neutral']
MODEL_PATH = os.path.join(os.path.dirname(__file__), '../../models/mini_xception.hdf5')


class EmotionService:
    # Loaded once at startup; the face detector and model are reused per frame.
    def __init__(self):
        self.face_classifier = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        )
        self.emotion_labels = EMOTION_LABELS
        self.classifier = None
        self.model_loaded = False

        if os.path.exists(MODEL_PATH) and os.path.getsize(MODEL_PATH) > 0:
            try:
                self.classifier = load_model(MODEL_PATH, compile=False)
                self.model_loaded = True
                print("[OK] Emotion model loaded.")
            except Exception as e:
                print(f"[ERROR] Failed to load model: {e}")
        else:
            print("[WARN] Model file missing or empty — running in mock mode.")

    def process_frame(self, base64_string: str):
        try:
            # base64 string -> raw image (strip the "data:image/...;base64," header)
            encoded = base64_string.split(',', 1)[1] if ',' in base64_string else base64_string
            nparr = np.frombuffer(base64.b64decode(encoded), np.uint8)
            frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            if frame is None:
                return {"error": "Invalid image data"}

            # Detect faces on the grayscale image.
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            faces = self.face_classifier.detectMultiScale(gray, 1.3, 5)

            predictions = []
            for (x, y, w, h) in faces:
                # Crop the face and resize to the model's 64x64 input.
                roi = cv2.resize(gray[y:y + h, x:x + w], (64, 64), interpolation=cv2.INTER_AREA)

                if self.model_loaded:
                    # Normalise to [-1, 1] to match how the model was trained.
                    roi = (roi.astype('float32') / 255.0 - 0.5) * 2.0
                    roi = np.expand_dims(img_to_array(roi), axis=0)

                    preds = self.classifier.predict(roi, verbose=0)[0]
                    label = self.emotion_labels[int(np.argmax(preds))]
                    scores = {self.emotion_labels[i]: float(preds[i] * 100) for i in range(7)}
                else:
                    # Fallback when no model is loaded (fixed values).
                    label = "Neutral"
                    scores = {l: (90.0 if l == "Neutral" else 0.0) for l in self.emotion_labels}

                predictions.append({
                    "bbox": {"x": int(x), "y": int(y), "w": int(w), "h": int(h)},
                    "main_emotion": label,
                    "all_scores": scores,
                })

            return {"faces_detected": len(faces), "predictions": predictions}

        except Exception as e:
            return {"error": f"Internal process error: {e}"}


# Single shared instance imported by the router.
emotion_service = EmotionService()
