#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.diagnosis_xgboost_core import predict_from_text, print_human_result


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("symptoms", nargs="*", help="Symptom text to classify")
    parser.add_argument("--denied", action="append", default=[], help="Symptoms denied in follow-up questions")
    parser.add_argument("--json", action="store_true", help="Print JSON output")
    args = parser.parse_args()

    if not args.symptoms:
        print("Usage: predict_xgboost.py 'fever cough'")
        return 1

    text = " ".join(args.symptoms)
    result = predict_from_text(text, denied_symptoms=args.denied)

    if args.json:
        print(json.dumps(result, ensure_ascii=False))
    else:
        print_human_result(result)

    return 0


if __name__ == "__main__":
    sys.exit(main())
#!/usr/bin/env python3
import argparse
import json
import sys
from pathlib import Path

import joblib
import numpy as np


ROOT = Path(__file__).resolve().parents[1]
MODEL_PATH = ROOT / "artifacts" / "diagnosis" / "xgb_model.joblib"
META_PATH = ROOT / "artifacts" / "diagnosis" / "xgb_model_meta.json"
KB_PATH = ROOT / "knowledge_base.json"

SYMPTOM_ALIASES = {
    "fever": ["fever", "high fever", "mild fever", "temperature", "pyrexia"],
    "chills": ["chills", "shivering"],
    "cough": ["cough", "coughing"],
    "mucus": ["mucus", "phlegm", "sputum"],
    "fatigue": ["fatigue", "tired", "tiredness", "exhaustion", "weakness"],
    "headache": ["headache", "head pain", "migraine"],
    "dizziness": ["dizziness", "dizzy", "lightheadedness", "light headedness", "vertigo"],
    "body_pain": ["body pain", "body ache", "body aches", "pain in body"],
    "joint_pain": ["joint pain", "joint ache"],
    "sore_throat": ["sore throat", "throat pain"],
    "runny_nose": ["runny nose", "stuffy nose", "nasal discharge"],
    "sneezing": ["sneezing", "sneeze"],
    "breathing_difficulty": ["breathing difficulty", "shortness of breath", "breathlessness", "trouble breathing"],
    "chest_pain": ["chest pain", "chest discomfort"],
    "chest_tightness": ["chest tightness"],
    "wheezing": ["wheezing"],
    "nausea": ["nausea", "feeling sick"],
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


def load_meta():
    return json.loads(META_PATH.read_text())


def build_dynamic_knowledge_base(meta):
    diseases = []
    for disease_name, symptoms_text in meta.get("disease_symptoms", {}).items():
        symptoms_dict = {
            symptom.strip(): 1.0
            for symptom in str(symptoms_text).split(",")
            if symptom.strip()
        }
        diseases.append({
            "disease": disease_name,
            "symptoms": symptoms_dict,
            "certainty_factor": 1.0,
        })
    return {"diseases": diseases}


def vectorize(text, vocab):
    t = normalize_text(text)
    vec = []
    for symptom in vocab:
        normalized_symptom = normalize_text(symptom)
        aliases = [normalize_text(alias) for alias in SYMPTOM_ALIASES.get(symptom, [])]
        matched = normalized_symptom in t or any(alias in t for alias in aliases)
        vec.append(1 if matched else 0)
    return np.array([vec])


def normalize(value):
    return str(value or "").strip().lower().replace("_", " ").replace("-", " ")


def normalize_text(value):
    return " ".join(normalize(value).split())


def extract_user_symptoms(text, vocab):
    normalized_text = normalize_text(text)
    matched = []
    for symptom in vocab:
        normalized_symptom = normalize_text(symptom)
        aliases = [normalize_text(alias) for alias in SYMPTOM_ALIASES.get(symptom, [])]
        if normalized_symptom and (normalized_symptom in normalized_text or any(alias in normalized_text for alias in aliases)):
            matched.append(normalized_symptom)
    return matched


def build_candidate_symptoms(knowledge_base, top_diseases, user_symptoms, denied_symptoms):
    candidate_symptoms = {}
    for disease_kb in knowledge_base.get("diseases", []):
        disease_name = disease_kb.get("disease")
        if disease_name not in top_diseases:
            continue

        for symptom, weight in disease_kb.get("symptoms", {}).items():
            normalized_symptom = normalize(symptom)
            if normalized_symptom not in user_symptoms and normalized_symptom not in denied_symptoms:
                candidate_symptoms[normalized_symptom] = candidate_symptoms.get(normalized_symptom, 0) + float(weight)

    return candidate_symptoms


def format_list(items, empty_label="none"):
    cleaned = [item for item in items if item]
    if not cleaned:
        return empty_label
    if len(cleaned) == 1:
        return cleaned[0]
    if len(cleaned) == 2:
        return f"{cleaned[0]} and {cleaned[1]}"
    return f"{', '.join(cleaned[:-1])}, and {cleaned[-1]}"


def get_next_question(knowledge_base, top_diseases, user_symptoms, denied_symptoms):
    candidate_symptoms = build_candidate_symptoms(knowledge_base, top_diseases, user_symptoms, denied_symptoms)

    if not candidate_symptoms:
        return None

    return max(candidate_symptoms, key=candidate_symptoms.get)


def get_next_question_for_top_disease(knowledge_base, top_disease, user_symptoms, denied_symptoms):
    for disease_kb in knowledge_base.get("diseases", []):
        if disease_kb.get("disease") != top_disease:
            continue

        ranked_symptoms = sorted(
            disease_kb.get("symptoms", {}).items(),
            key=lambda item: float(item[1]),
            reverse=True,
        )
        for symptom, _weight in ranked_symptoms:
            normalized_symptom = normalize(symptom)
            if normalized_symptom not in user_symptoms and normalized_symptom not in denied_symptoms:
                return normalized_symptom

    return None


def predict(text):
    if not MODEL_PATH.exists() or not META_PATH.exists():
        print("Model artifact not found. Run scripts/train_xgboost.py first.")
        return

    model = joblib.load(MODEL_PATH)
    meta = load_meta()
    X = vectorize(text, meta["vocab"]) 
    probs = model.predict_proba(X)[0]
    disease_names = meta["classes"]

    user_symptoms = extract_user_symptoms(text, meta["vocab"])
    denied_symptoms = []

    knowledge_base = build_dynamic_knowledge_base(meta)
    symptom_contributions = {disease_name: [] for disease_name in disease_names}
    disease_lookup = {
        normalize(disease_kb.get("disease")): disease_kb
        for disease_kb in knowledge_base.get("diseases", [])
        if disease_kb.get("disease")
    }
    xgb_scores = {disease: float(prob) for disease, prob in zip(disease_names, probs)}

    overlap_scores = {}
    for disease_kb in knowledge_base.get("diseases", []):
        disease_name = disease_kb.get("disease")
        if disease_name not in xgb_scores:
            continue

        score = 0.0
        contributing_symptoms = []
        csv_symptoms = [normalize(symptom) for symptom in str(meta.get("disease_symptoms", {}).get(disease_name, "")).split(",") if symptom.strip()]

        for symptom, weight in disease_kb.get("symptoms", {}).items():
            normalized_symptom = normalize(symptom)
            if normalized_symptom in user_symptoms:
                score += float(weight) * 100
                contributing_symptoms.append(normalized_symptom)
            elif normalized_symptom in denied_symptoms:
                score -= float(weight) * 25

        matched_csv = [symptom for symptom in csv_symptoms if symptom in user_symptoms]
        matched_count = len(matched_csv)
        total_count = max(len(csv_symptoms), 1)
        exact_match = matched_count == total_count and total_count > 0

        overlap_score = (matched_count / total_count) * 100
        specificity_bonus = matched_count * 5
        exact_bonus = 15 if exact_match else 0
        score = overlap_score + specificity_bonus + exact_bonus + score

        certainty_factor = float(disease_kb.get("certainty_factor", 1.0))
        score += certainty_factor * 2
        score += xgb_scores[disease_name] * 0.05
        overlap_scores[disease_name] = score
        if contributing_symptoms:
            symptom_contributions[disease_name].extend(contributing_symptoms)

    predictions = dict(sorted(overlap_scores.items(), key=lambda item: item[1], reverse=True))
    top_diseases = list(predictions.keys())[:3]
    disease_symptoms = meta.get("disease_symptoms", {})
    top_predictions = []
    for rank, disease in enumerate(top_diseases, start=1):
        symptoms = disease_symptoms.get(disease, "")
        kb_entry = disease_lookup.get(normalize(disease), {})
        disease_symptom_keys = [normalize(symptom) for symptom in str(symptoms).split(",") if symptom.strip()]
        matched = [symptom for symptom in disease_symptom_keys if symptom in user_symptoms]
        if not matched and symptom_contributions.get(disease):
            matched = symptom_contributions.get(disease, [])
        missing = [symptom for symptom in disease_symptom_keys if symptom not in user_symptoms]
        certainty_factor = float(kb_entry.get("certainty_factor", 1.0)) if kb_entry else 1.0
        matched_text = format_list(matched, "no direct symptom matches")
        missing_text = format_list(missing[:3], "none")
        explanation = (
            f"From a doctor's point of view, this looks likely because you mentioned {matched_text}. "
            f"This disease can also show {missing_text}. "
            f"Knowledge-base support for this disease is {certainty_factor:.2f}."
        )
        top_predictions.append(
            {
                "rank": rank,
                "diseaseName": disease,
                "score": round(float(predictions[disease]), 2),
                "symptoms": [part.strip() for part in symptoms.split(",") if part.strip()],
                "explanation": explanation,
            }
        )
    next_question = get_next_question_for_top_disease(knowledge_base, top_predictions[0]["diseaseName"], user_symptoms, denied_symptoms)
    if next_question is None:
        next_question = get_next_question(knowledge_base, [item["diseaseName"] for item in top_predictions], user_symptoms, denied_symptoms)

    return {
        "predictions": top_predictions,
        "next_question": next_question,
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument("symptoms", nargs="*", help="Symptom text to classify")
    parser.add_argument("--json", action="store_true", help="Print JSON output")
    args = parser.parse_args()

    if not args.symptoms:
        print("Usage: predict_xgboost.py 'fever cough'")
        sys.exit(1)

    text = " ".join(args.symptoms)
    result = predict(text)
    if args.json:
        print(json.dumps(result, ensure_ascii=False))
    else:
        for item in result["predictions"]:
            print(f"#{item['rank']} {item['diseaseName']}: {item['score']:.2f}% | symptoms: {', '.join(item['symptoms'])}")
        if result.get("next_question"):
            print(f"Next question: {result['next_question']}")
