from __future__ import annotations

import json
import random
import unicodedata
from functools import lru_cache
from pathlib import Path
from typing import Any

import joblib
import numpy as np
import pandas as pd
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from xgboost import XGBClassifier


ROOT = Path(__file__).resolve().parents[1]
ARTIFACT_DIR = ROOT / "artifacts" / "diagnosis"
MODEL_PATH = ARTIFACT_DIR / "xgb_model.joblib"
META_PATH = ARTIFACT_DIR / "xgb_model_meta.json"
DIAGNOSIS_MODEL_PATH = ARTIFACT_DIR / "diagnosis-model.json"
KB_CANDIDATES = [
    ROOT / "updated_knowledge_base_30_diseases.json",
    ROOT / "knowledge_base.json",
    ARTIFACT_DIR / "knowledge_base.json",
]
CSV_CANDIDATES = [
    ROOT / "updated_disease_symptoms_30_diseases.csv",
    ROOT / "disease_symptoms.csv",
    ARTIFACT_DIR / "disease_symptoms.csv",
]

SAMPLES_PER_DISEASE = 100
RANDOM_SEED = 42

SYMPTOM_ALIASES: dict[str, list[str]] = {
    "fever": ["fever", "temperature", "pyrexia"],
    "high_fever": ["high fever", "very high fever", "extreme fever"],
    "mild_fever": ["mild fever", "low grade fever", "slight fever"],
    "prolonged_fever": ["prolonged fever", "persistent fever", "long fever"],
    "recurring_fever": ["recurring fever", "recurrent fever", "fever keeps coming back"],
    "chills": ["chills", "shivering"],
    "cough": ["cough", "coughing"],
    "mucus": ["mucus", "phlegm", "sputum"],
    "fatigue": ["fatigue", "tired", "tiredness", "exhaustion", "weakness"],
    "headache": ["headache", "head pain", "migraine"],
    "dizziness": ["dizziness", "dizzy", "lightheadedness", "vertigo"],
    "body_pain": ["body pain", "body ache", "body aches", "pain in body"],
    "joint_pain": ["joint pain", "joint ache"],
    "sore_throat": ["sore throat", "throat pain"],
    "runny_nose": ["runny nose", "stuffy nose", "nasal discharge"],
    "sneezing": ["sneezing", "sneeze"],
    "breathing_difficulty": ["breathing difficulty", "shortness of breath", "breathlessness", "trouble breathing", "shortness_of_breath"],
    "chest_pain": ["chest pain", "chest discomfort"],
    "chest_discomfort": ["chest discomfort", "chest pain"],
    "chest_tightness": ["chest tightness", "tight chest"],
    "wheezing": ["wheezing"],
    "nausea": ["nausea", "feeling sick", "queasy"],
    "vomiting": ["vomiting", "throwing up"],
    "diarrhea": ["diarrhea", "loose motions", "loose stool"],
    "stomach_pain": ["stomach pain", "abdominal pain", "belly pain"],
    "stomach_cramps": ["stomach cramps", "cramps"],
    "stomach_burning": ["stomach burning", "burning stomach"],
    "bloating": ["bloating", "bloat"],
    "rash": ["rash", "skin rash"],
    "itching": ["itching", "itchy"],
    "watery_eyes": ["watery eyes"],
    "light_sensitivity": ["light sensitivity", "sensitivity to light", "photophobia"],
    "loss_of_smell": ["loss of smell", "can not smell", "can't smell", "cant smell", "smell loss", "anosmia"],
    "thirst": ["thirst", "thirsty"],
    "frequent_urination": ["frequent urination", "urinating often"],
    "blurred_vision": ["blurred vision", "blurry vision"],
    "sweating": ["sweating", "sweats"],
    "weakness": ["weakness", "weak"],
}


def normalize_text(value: Any) -> str:
    text = str(value or "").strip().lower().replace("_", " ").replace("-", " ")
    text = unicodedata.normalize("NFD", text)
    text = "".join(character for character in text if unicodedata.category(character) != "Mn")
    return " ".join(text.split())


def canonical_symptom_from_key(key: str) -> str:
    normalized = normalize_text(key)

    if "fever" in normalized:
        return "fever"
    if "cough" in normalized:
        return "cough"
    if "breathing" in normalized or "shortness of breath" in normalized:
        return "breathing_difficulty"
    if "sore throat" in normalized or "throat" in normalized:
        return "sore_throat"
    if "runny nose" in normalized or "nose" in normalized:
        return "runny_nose"
    if "headache" in normalized:
        return "headache"
    if "joint pain" in normalized:
        return "joint_pain"
    if "body pain" in normalized or "body ache" in normalized:
        return "body_pain"
    if "chest pain" in normalized or "chest discomfort" in normalized:
        return "chest_pain"
    if "rash" in normalized:
        return "rash"
    if "itch" in normalized:
        return "itching"
    if "vomit" in normalized:
        return "vomiting"
    if "diarrhea" in normalized:
        return "diarrhea"
    if "nausea" in normalized:
        return "nausea"
    if "stomach cramps" in normalized:
        return "stomach_cramps"
    if "stomach pain" in normalized:
        return "stomach_pain"
    if "stomach burning" in normalized:
        return "stomach_burning"
    if "sweat" in normalized:
        return "sweating"
    if "thirst" in normalized:
        return "thirst"
    if "urination" in normalized:
        return "frequent_urination"
    if "blurred vision" in normalized:
        return "blurred_vision"
    if "smell" in normalized:
        return "loss_of_smell"
    return normalized.replace(" ", "_")


def resolve_knowledge_base_path() -> Path:
    for candidate in KB_CANDIDATES:
        if candidate.exists():
            return candidate
    raise FileNotFoundError("Could not find a knowledge base JSON file.")


def load_knowledge_base() -> dict[str, Any]:
    return json.loads(resolve_knowledge_base_path().read_text(encoding="utf-8"))


def load_csv_symptom_map() -> dict[str, list[str]]:
    for candidate in CSV_CANDIDATES:
        if not candidate.exists():
            continue
        df = pd.read_csv(candidate)
        if not {"Disease", "Symptoms"}.issubset(df.columns):
            continue

        mapping: dict[str, list[str]] = {}
        for _, row in df.iterrows():
            disease = str(row["Disease"]).strip()
            symptoms = [item.strip() for item in str(row["Symptoms"]).split(",") if item.strip()]
            mapping[disease] = symptoms
            mapping[normalize_text(disease)] = symptoms
        return mapping

    return {}


def generate_synthetic_dataset(knowledge_base: dict[str, Any], samples_per_disease: int = SAMPLES_PER_DISEASE) -> pd.DataFrame:
    random.seed(RANDOM_SEED)
    records: list[dict[str, str]] = []

    for disease in knowledge_base.get("diseases", []):
        disease_name = str(disease.get("disease", "")).strip()
        symptom_weights = disease.get("symptoms", {}) or {}
        symptom_keys = list(symptom_weights.keys())
        if not disease_name or not symptom_keys:
            continue

        for _ in range(samples_per_disease):
            symptoms: list[str] = []
            for symptom, weight in symptom_weights.items():
                if random.random() < float(weight):
                    symptoms.append(str(symptom))

            if len(symptoms) < 2:
                symptoms.extend(random.sample(symptom_keys, min(2, len(symptom_keys))))

            records.append({"Disease": disease_name, "Symptoms": ",".join(sorted(set(symptoms)))})

    return pd.DataFrame(records)


def build_vocab(symptom_series: pd.Series) -> list[str]:
    vocab = set()
    for symptom_string in symptom_series.fillna(""):
        for part in str(symptom_string).split(","):
            cleaned = part.strip()
            if cleaned:
                vocab.add(cleaned)
    return sorted(vocab)


def build_feature_matrix(df: pd.DataFrame, vocab: list[str]):
    rows: list[dict[str, int | str]] = []
    for _, row in df.iterrows():
        symptoms = [item.strip() for item in str(row["Symptoms"]).split(",") if item.strip()]
        symptom_vector = {symptom: 0 for symptom in vocab}
        for symptom in symptoms:
            if symptom in symptom_vector:
                symptom_vector[symptom] = 1
        symptom_vector["Disease"] = row["Disease"]
        rows.append(symptom_vector)

    processed_df = pd.DataFrame(rows)
    return processed_df.drop("Disease", axis=1), processed_df["Disease"]


def train_model(knowledge_base: dict[str, Any] | None = None):
    knowledge_base = knowledge_base or load_knowledge_base()
    df = generate_synthetic_dataset(knowledge_base)
    if df.empty:
        raise ValueError("No synthetic records could be generated from the knowledge base.")

    vocab = build_vocab(df["Symptoms"])
    X, y = build_feature_matrix(df, vocab)

    encoder = LabelEncoder()
    y_encoded = encoder.fit_transform(y)

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y_encoded,
        test_size=0.2,
        random_state=RANDOM_SEED,
        stratify=y_encoded,
    )

    model = XGBClassifier(
        n_estimators=300,
        max_depth=6,
        learning_rate=0.05,
        subsample=0.8,
        colsample_bytree=0.8,
        objective="multi:softprob",
        eval_metric="mlogloss",
        num_class=len(encoder.classes_),
        random_state=RANDOM_SEED,
    )
    model.fit(X_train, y_train)
    accuracy = accuracy_score(y_test, model.predict(X_test))

    csv_map = load_csv_symptom_map()
    disease_symptoms: dict[str, str] = {}
    for disease in knowledge_base.get("diseases", []):
        disease_name = str(disease.get("disease", "Unknown")).strip()
        csv_symptoms = disease.get("csv_symptoms")
        if isinstance(csv_symptoms, list) and csv_symptoms:
            disease_symptoms[disease_name] = ", ".join(str(item).strip() for item in csv_symptoms if str(item).strip())
        else:
            fallback = csv_map.get(disease_name) or csv_map.get(normalize_text(disease_name)) or list((disease.get("symptoms", {}) or {}).keys())
            disease_symptoms[disease_name] = ", ".join(fallback)

    meta = {
        "trainedAt": pd.Timestamp.utcnow().isoformat(),
        "version": "2.0.0",
        "sourceKnowledgeBase": resolve_knowledge_base_path().name,
        "sourceSymptomsCsv": "disease_symptoms.csv",
        "accuracy": float(accuracy),
        "vocab": vocab,
        "classes": encoder.classes_.tolist(),
        "disease_symptoms": disease_symptoms,
        "knowledge_base": knowledge_base,
    }

    return {"model": model, "meta": meta, "accuracy": accuracy, "vocab": vocab, "classes": encoder.classes_.tolist(), "knowledge_base": knowledge_base}


def save_artifacts(model: XGBClassifier, meta: dict[str, Any]) -> None:
    ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    META_PATH.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    DIAGNOSIS_MODEL_PATH.write_text(
        json.dumps(
            {
                "metadata": {
                    "trainedAt": meta.get("trainedAt"),
                    "version": meta.get("version"),
                    "sourceKnowledgeBase": meta.get("sourceKnowledgeBase"),
                    "sourceSymptomsCsv": meta.get("sourceSymptomsCsv"),
                },
                "diseases": meta.get("knowledge_base", {}).get("diseases", []),
                "question_rules": meta.get("knowledge_base", {}).get("question_rules", []),
            },
            indent=2,
            ensure_ascii=False,
        )
        + "\n",
        encoding="utf-8",
    )


def load_artifacts(force_train: bool = False):
    if not force_train and MODEL_PATH.exists() and META_PATH.exists():
        model = joblib.load(MODEL_PATH)
        meta = json.loads(META_PATH.read_text(encoding="utf-8"))
        knowledge_base = meta.get("knowledge_base") or load_knowledge_base()
        return {
            "model": model,
            "meta": meta,
            "knowledge_base": knowledge_base,
            "vocab": list(meta.get("vocab", [])),
            "classes": list(meta.get("classes", [])),
            "accuracy": meta.get("accuracy"),
        }

    trained = train_model()
    save_artifacts(trained["model"], trained["meta"])
    return trained


def load_model_bundle(force_train: bool = False):
    bundle = load_artifacts(force_train=force_train)
    return bundle["model"], bundle["meta"], bundle["knowledge_base"], bundle["vocab"], bundle["classes"]


def extract_user_symptoms(text: str, vocab: list[str]) -> list[str]:
    normalized_text = normalize_text(text)
    matched: set[str] = set()

    for symptom in vocab:
        normalized_symptom = normalize_text(symptom)
        aliases = [normalize_text(alias) for alias in SYMPTOM_ALIASES.get(symptom, [symptom])]
        if normalized_symptom in normalized_text or any(alias in normalized_text for alias in aliases):
            matched.add(symptom)

    return sorted(matched)


def build_input_vector(user_symptoms: list[str], vocab: list[str]) -> np.ndarray:
    user_set = {normalize_text(symptom) for symptom in user_symptoms}
    vector: list[int] = []

    for symptom in vocab:
        normalized_symptom = normalize_text(symptom)
        aliases = [normalize_text(alias) for alias in SYMPTOM_ALIASES.get(symptom, [symptom])]
        matched = normalized_symptom in user_set or any(alias in user_set for alias in aliases)
        vector.append(1 if matched else 0)

    return np.array(vector, dtype=float).reshape(1, -1)


def format_list(items: list[str], empty_label: str = "none") -> str:
    cleaned = [item for item in items if item]
    if not cleaned:
        return empty_label
    if len(cleaned) == 1:
        return cleaned[0]
    if len(cleaned) == 2:
        return f"{cleaned[0]} and {cleaned[1]}"
    return f"{', '.join(cleaned[:-1])}, and {cleaned[-1]}"


def build_prediction_explanation(disease: dict[str, Any], matched: list[str], missing: list[str], score: float) -> str:
    matched_label = format_list(matched[:3], "no direct symptom matches")
    missing_label = format_list(missing[:3], "none")
    certainty_factor = float(disease.get("certainty_factor", 1.0))
    return (
        f"From a doctor's point of view, this looks likely because you mentioned {matched_label}. "
        f"This disease can also show {missing_label}. "
        f"Knowledge-base support for this disease is {certainty_factor:.2f}, giving it a score of {score:.2f}."
    )


def build_candidate_symptoms(knowledge_base: dict[str, Any], top_diseases: list[str], user_symptoms: list[str], denied_symptoms: list[str]):
    candidate_symptoms: dict[str, float] = {}
    user_set = {normalize_text(item) for item in user_symptoms}
    denied_set = {normalize_text(item) for item in denied_symptoms}

    for disease in knowledge_base.get("diseases", []):
        if disease.get("disease") not in top_diseases:
            continue

        for symptom, weight in (disease.get("symptoms", {}) or {}).items():
            normalized_symptom = normalize_text(symptom)
            if normalized_symptom not in user_set and normalized_symptom not in denied_set:
                candidate_symptoms[normalized_symptom] = candidate_symptoms.get(normalized_symptom, 0.0) + float(weight)

    return candidate_symptoms


def get_next_question(knowledge_base: dict[str, Any], top_diseases: list[str], user_symptoms: list[str], denied_symptoms: list[str]):
    candidate_symptoms = build_candidate_symptoms(knowledge_base, top_diseases, user_symptoms, denied_symptoms)
    if not candidate_symptoms:
        return None
    return max(candidate_symptoms, key=candidate_symptoms.get)


def get_next_question_for_top_disease(knowledge_base: dict[str, Any], top_disease: str, user_symptoms: list[str], denied_symptoms: list[str]):
    user_set = {normalize_text(item) for item in user_symptoms}
    denied_set = {normalize_text(item) for item in denied_symptoms}

    for disease in knowledge_base.get("diseases", []):
        if disease.get("disease") != top_disease:
            continue

        symptom_items = list((disease.get("symptoms", {}) or {}).items())
        questions = disease.get("follow_up_questions", []) or []
        for index, (symptom, _weight) in enumerate(symptom_items):
            normalized_symptom = normalize_text(symptom)
            if normalized_symptom in user_set or normalized_symptom in denied_set:
                continue
            if index < len(questions):
                return questions[index]
            return f"Do you have {normalized_symptom.replace('_', ' ')}?"

    return None


def score_predictions(model, meta: dict[str, Any], knowledge_base: dict[str, Any], text: str, denied_symptoms: list[str] | None = None):
    denied_set = {normalize_text(item) for item in (denied_symptoms or [])}
    vocab = list(meta.get("vocab", []))
    classes = list(meta.get("classes", []))
    disease_symptoms = meta.get("disease_symptoms", {}) or {}

    user_symptoms = extract_user_symptoms(text, vocab)
    x_input = build_input_vector(user_symptoms, vocab)
    probabilities = model.predict_proba(x_input)[0]
    xgb_scores = {disease: float(prob) for disease, prob in zip(classes, probabilities)}

    lookup = {str(item.get("disease", "")).strip(): item for item in knowledge_base.get("diseases", [])}
    scores: dict[str, float] = {}
    matched_symptoms_by_disease: dict[str, list[str]] = {disease: [] for disease in classes}

    for disease_name, base_probability in xgb_scores.items():
        disease = lookup.get(disease_name) or lookup.get(str(disease_name).strip())
        if not disease:
            continue

        symptom_weights = disease.get("symptoms", {}) or {}
        ranked_symptoms = sorted(symptom_weights.items(), key=lambda item: float(item[1]), reverse=True)
        top_symptoms = {normalize_text(symptom) for symptom, _weight in ranked_symptoms[:3]}
        matched_weight = 0.0
        denied_weight = 0.0
        denied_top_hit = False
        score = float(base_probability)

        for symptom, weight in symptom_weights.items():
            normalized_symptom = normalize_text(symptom)
            if normalized_symptom in user_symptoms:
                matched_weight += float(weight)
                score += float(weight) * 0.2
                matched_symptoms_by_disease[disease_name].append(normalized_symptom)
            elif normalized_symptom in denied_set:
                denied_weight += float(weight)
                if normalized_symptom in top_symptoms:
                    denied_top_hit = True

        total_possible = sum(float(weight) for weight in symptom_weights.values()) or 1.0
        match_score = matched_weight / total_possible
        certainty_factor = float(disease.get("certainty_factor", 1.0))
        score *= 1 + (match_score * certainty_factor)

        if denied_top_hit:
            score *= 0.6
        elif denied_weight > 0:
            score *= 0.82

        csv_symptoms = disease.get("csv_symptoms")
        if not isinstance(csv_symptoms, list) or not csv_symptoms:
            csv_symptoms = [item.strip() for item in str(disease_symptoms.get(disease_name, "")).split(",") if item.strip()]
        matched_csv = [symptom for symptom in csv_symptoms if normalize_text(symptom) in user_symptoms]
        score += len(matched_csv) * 0.04

        scores[disease_name] = max(score, 0.0001)

    total = sum(scores.values()) or 1.0
    ranked_predictions = dict(sorted(((disease, round(value * 100 / total, 2)) for disease, value in scores.items()), key=lambda item: item[1], reverse=True))
    top_diseases = list(ranked_predictions.keys())[:3]

    top_predictions: list[dict[str, Any]] = []
    for rank, disease_name in enumerate(top_diseases, start=1):
        disease = lookup.get(disease_name) or {}
        symptom_weights = disease.get("symptoms", {}) or {}
        csv_symptoms = disease.get("csv_symptoms")
        if not isinstance(csv_symptoms, list) or not csv_symptoms:
            csv_symptoms = [item.strip() for item in str(disease_symptoms.get(disease_name, "")).split(",") if item.strip()]

        symptom_keys = [normalize_text(symptom) for symptom in symptom_weights.keys()]
        matched = [symptom for symptom in symptom_keys if symptom in user_symptoms]
        if not matched:
            matched = matched_symptoms_by_disease.get(disease_name, [])
        missing = [symptom for symptom in symptom_keys if symptom not in user_symptoms]

        top_predictions.append(
            {
                "rank": rank,
                "diseaseName": disease_name,
                "score": round(float(ranked_predictions[disease_name]), 2),
                "symptoms": csv_symptoms,
                "explanation": build_prediction_explanation(disease, matched, missing, ranked_predictions[disease_name]),
            }
        )

    next_question = None
    if top_predictions:
        next_question = get_next_question_for_top_disease(knowledge_base, top_predictions[0]["diseaseName"], user_symptoms, denied_symptoms or [])
        if next_question is None:
            next_question = get_next_question(knowledge_base, [item["diseaseName"] for item in top_predictions], user_symptoms, denied_symptoms or [])

    return {"predictions": top_predictions, "next_question": next_question, "user_symptoms": user_symptoms}


@lru_cache(maxsize=1)
def get_trained_bundle():
    return load_model_bundle(force_train=False)


def predict_from_text(text: str, denied_symptoms: list[str] | None = None):
    model, meta, knowledge_base, _vocab, _classes = get_trained_bundle()
    return score_predictions(model, meta, knowledge_base, text, denied_symptoms=denied_symptoms)


def print_human_result(result: dict[str, Any]) -> None:
    for item in result.get("predictions", []):
        symptoms = ", ".join(item.get("symptoms", []))
        print(f"#{item['rank']} {item['diseaseName']}: {item['score']:.2f}% | symptoms: {symptoms}")
        if item.get("explanation"):
            print(f"  {item['explanation']}")
    if result.get("next_question"):
        print(f"Next question: {result['next_question']}")


def train_and_save_artifacts():
    trained = train_model()
    save_artifacts(trained["model"], trained["meta"])
    return trained