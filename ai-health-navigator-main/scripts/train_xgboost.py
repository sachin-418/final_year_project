#!/usr/bin/env python3
from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.diagnosis_xgboost_core import train_and_save_artifacts


def main() -> int:
    artifacts = train_and_save_artifacts()
    print(f"Saved model: {artifacts['meta'].get('sourceKnowledgeBase', 'knowledge_base.json')}")
    print("Artifacts written to artifacts/diagnosis/")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
#!/usr/bin/env python3
import json
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
import xgboost as xgb
from sklearn.preprocessing import LabelEncoder


ROOT = Path(__file__).resolve().parents[1]
CSV = ROOT / "disease_symptoms.csv"
OUT_DIR = ROOT / "artifacts" / "diagnosis"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def load_csv(path: Path):
    df = pd.read_csv(path)
    df.columns = [c.strip() for c in df.columns]
    return df


def build_vocab(symptom_series: pd.Series):
    vocab = set()
    for symptom_string in symptom_series.fillna(""):
        for part in str(symptom_string).split(","):
            cleaned = part.strip()
            if cleaned:
                vocab.add(cleaned)
    return sorted(vocab)


def build_feature_matrix(df: pd.DataFrame, vocab: list[str]):
    data = []
    for _, row in df.iterrows():
        symptoms = [s.strip() for s in str(row["Symptoms"]).split(",") if s.strip()]
        symptom_vector = {symptom: 0 for symptom in vocab}
        for symptom in symptoms:
            symptom_vector[symptom] = 1
        symptom_vector["Disease"] = row["Disease"]
        data.append(symptom_vector)
    processed_df = pd.DataFrame(data)
    return processed_df.drop("Disease", axis=1), processed_df["Disease"]


def train():
    print("Loading CSV ->", CSV)
    df = load_csv(CSV)
    vocab = build_vocab(df["Symptoms"])
    print(f"Found {len(vocab)} unique symptoms")

    X, y = build_feature_matrix(df, vocab)

    encoder = LabelEncoder()
    y_encoded = encoder.fit_transform(y)

    num_class = len(encoder.classes_)
    print(f"Training XGBoost multiclass with {num_class} classes")

    model = xgb.XGBClassifier(
        objective="multi:softprob",
        num_class=num_class,
        eval_metric="mlogloss",
        n_estimators=50,
        max_depth=4,
        learning_rate=0.1,
    )
    model.fit(X, y_encoded)

    preds = model.predict_proba(X)
    top1 = np.argmax(preds, axis=1)
    acc = np.mean(top1 == y_encoded)
    print(f"Training top-1 accuracy: {acc:.3f}")

    model_path = OUT_DIR / "xgb_model.joblib"
    joblib.dump(model, model_path)
    print("Saved model:", model_path)

    symptoms_map = {row["Disease"]: row["Symptoms"] for _, row in df.iterrows()}
    meta = {
        "vocab": vocab,
        "classes": encoder.classes_.tolist(),
        "disease_symptoms": symptoms_map,
    }
    meta_path = OUT_DIR / "xgb_model_meta.json"
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False))
    print("Saved metadata:", meta_path)


if __name__ == "__main__":
    train()
