import os
import librosa
import numpy as np
import joblib

from sklearn.ensemble import RandomForestClassifier

DATASET_PATH = "../datasets"

X = []
y = []

def extract_features(file_path):

    audio, sr = librosa.load(
        file_path,
        duration=30
    )

    mfccs = librosa.feature.mfcc(
        y=audio,
        sr=sr,
        n_mfcc=40
    )

    return np.mean(
        mfccs.T,
        axis=0
    )


for mood in os.listdir(DATASET_PATH):

    mood_folder = os.path.join(
        DATASET_PATH,
        mood
    )

    if not os.path.isdir(mood_folder):
        continue

    for file in os.listdir(
        mood_folder
    ):

        if file.endswith(".mp3"):

            file_path = os.path.join(
                mood_folder,
                file
            )

            try:

                features = extract_features(
                    file_path
                )

                X.append(features)
                y.append(mood)

                print(
                    f"Processed {file}"
                )

            except Exception as e:

                print(
                    f"Error: {file}",
                    e
                )

model = RandomForestClassifier()

model.fit(X, y)

joblib.dump(
    model,
    "app/models/model_classifier.pkl"
)

print("Model Saved Successfully")