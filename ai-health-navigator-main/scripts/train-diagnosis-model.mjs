import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const artifactDir = path.join(projectRoot, "artifacts", "diagnosis");
const modelPath = path.join(artifactDir, "diagnosis-model.json");
const knowledgeBasePath = path.join(artifactDir, "knowledge_base.json");
const symptomsCsvPath = path.join(artifactDir, "disease_symptoms.csv");
const updatedKnowledgeBasePath = path.join(projectRoot, "updated_knowledge_base_30_diseases.json");
const sourceKnowledgeBasePath = fs.existsSync(updatedKnowledgeBasePath)
  ? updatedKnowledgeBasePath
  : path.join(projectRoot, "knowledge_base.json");
const updatedSymptomsCsvPath = path.join(projectRoot, "updated_disease_symptoms_30_diseases.csv");
const sourceSymptomsCsvPath = fs.existsSync(updatedSymptomsCsvPath)
  ? updatedSymptomsCsvPath
  : path.join(projectRoot, "disease_symptoms.csv");

const severityMap = {
  "common cold": "low",
  flu: "moderate",
  "covid-19": "high",
  pneumonia: "high",
  asthma: "high",
  bronchitis: "moderate",
  migraine: "moderate",
  dengue: "high",
  typhoid: "high",
  malaria: "high",
  "food poisoning": "moderate",
  gastritis: "moderate",
  diabetes: "high",
  hypertension: "high",
  allergies: "low",
};

const normalizeText = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[_-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const canonicalSymptomFromKey = (key) => {
  const normalized = normalizeText(key);

  if (normalized.includes("fever")) return "fever";
  if (normalized.includes("cough")) return "cough";
  if (normalized.includes("breathing") || normalized.includes("shortness of breath")) return "breathing_difficulty";
  if (normalized.includes("sore throat") || normalized.includes("throat")) return "sore_throat";
  if (normalized.includes("runny nose") || normalized.includes("nose")) return "runny_nose";
  if (normalized.includes("headache")) return "headache";
  if (normalized.includes("joint pain")) return "joint_pain";
  if (normalized.includes("body pain") || normalized.includes("body ache")) return "body_pain";
  if (normalized.includes("chest pain")) return "chest_pain";
  if (normalized.includes("rash")) return "rash";
  if (normalized.includes("itch")) return "itching";
  if (normalized.includes("vomit")) return "vomiting";
  if (normalized.includes("diarrhea")) return "diarrhea";
  if (normalized.includes("nausea")) return "nausea";
  if (normalized.includes("stomach cramps")) return "stomach_cramps";
  if (normalized.includes("stomach pain")) return "stomach_pain";
  if (normalized.includes("sweat")) return "sweating";
  if (normalized.includes("thirst")) return "thirst";
  if (normalized.includes("urination")) return "frequent_urination";
  if (normalized.includes("blurred vision")) return "blurred_vision";
  if (normalized.includes("smell")) return "loss_of_smell";
  return normalized.replace(/\s+/g, "_");
};

const parseKnowledgeBase = (text) => JSON.parse(text);

const parseSymptomsCsv = (csvText) => {
  const lines = csvText.trim().split(/\r?\n/);
  const rows = lines.slice(1);
  const diseaseMap = new Map();

  for (const line of rows) {
    const match = line.match(/^([^,]+),"?(.+?)"?$/);
    if (!match) continue;

    const disease = match[1].trim();
    const symptoms = match[2]
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    diseaseMap.set(disease, symptoms);
  }

  return diseaseMap;
};

const buildModel = (knowledgeBase, symptomMap) => {
  const profiles = new Map();

  knowledgeBase.diseases.forEach((disease) => {
    const diseaseKey = normalizeText(disease.disease);
    const csvSymptoms = symptomMap.get(disease.disease) ?? symptomMap.get(diseaseKey) ?? [];

    profiles.set(diseaseKey, {
      disease: disease.disease,
      category: disease.category,
      severity: String(disease.severity).toLowerCase() === "high" ? "high" : String(disease.severity).toLowerCase() === "moderate" ? "moderate" : "low",
      symptoms: disease.symptoms,
      follow_up_questions: disease.follow_up_questions,
      certainty_factor: disease.certainty_factor,
      csv_symptoms: csvSymptoms,
    });
  });

  symptomMap.forEach((symptoms, diseaseName) => {
    const diseaseKey = normalizeText(diseaseName);
    if (profiles.has(diseaseKey)) {
      const existing = profiles.get(diseaseKey);
      existing.csv_symptoms = [...new Set([...existing.csv_symptoms, ...symptoms])];
      return;
    }

    profiles.set(diseaseKey, {
      disease: diseaseName,
      category: "General",
      severity: severityMap[diseaseKey] ?? "moderate",
      symptoms: Object.fromEntries(symptoms.map((symptom) => [canonicalSymptomFromKey(symptom), 0.35])),
      follow_up_questions: [],
      certainty_factor: 0.55,
      csv_symptoms: symptoms,
    });
  });

  return {
    metadata: {
      trainedAt: new Date().toISOString(),
      version: "1.0.0",
      sourceKnowledgeBase: path.basename(sourceKnowledgeBasePath),
      sourceSymptomsCsv: "disease_symptoms.csv",
    },
    diseases: [...profiles.values()],
    question_rules: knowledgeBase.question_rules,
  };
};

const main = async () => {
  await mkdir(artifactDir, { recursive: true });

  const [knowledgeBaseText, symptomsCsvText] = await Promise.all([
    readFile(sourceKnowledgeBasePath, "utf8"),
    readFile(sourceSymptomsCsvPath, "utf8"),
  ]);

  const knowledgeBase = parseKnowledgeBase(knowledgeBaseText);
  const symptomMap = parseSymptomsCsv(symptomsCsvText);
  const model = buildModel(knowledgeBase, symptomMap);

  await Promise.all([
    writeFile(modelPath, `${JSON.stringify(model, null, 2)}\n`, "utf8"),
    writeFile(knowledgeBasePath, `${knowledgeBaseText.trimEnd()}\n`, "utf8"),
    writeFile(symptomsCsvPath, `${symptomsCsvText.trimEnd()}\n`, "utf8"),
  ]);

  console.log(`Trained diagnosis model written to ${path.relative(projectRoot, modelPath)}`);
  console.log(`Knowledge base snapshot written to ${path.relative(projectRoot, knowledgeBasePath)}`);
  console.log(`Symptoms snapshot written to ${path.relative(projectRoot, symptomsCsvPath)}`);
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
