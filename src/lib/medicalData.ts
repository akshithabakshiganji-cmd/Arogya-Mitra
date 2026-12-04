import type { UserSettings } from "@/components/app/AppScreen";

export const MEDICINES = {
  fever: {
    defaultMedicine: "Paracetamol 500mg",
    dosageAdult: "1 tablet every 6–8 hours (max 3g/day)",
    dosageChild: "10–15 mg/kg every 6–8 hours (max 60 mg/kg/day)",
    interaction: "Avoid other acetaminophen products; dose by weight for children.",
    alternatives: ["Dolo 650", "Crocin 500"],
  },
  headache: {
    defaultMedicine: "Ibuprofen 400mg",
    dosageAdult: "1 tablet every 8 hours after food",
    dosageChild: "5–10 mg/kg every 6–8 hours",
    interaction: "Avoid in gastric ulcers / severe kidney disease.",
    alternatives: ["Paracetamol 500mg", "Naproxen 250mg"],
  },
  cough: {
    defaultMedicine: "Dextromethorphan + CPM syrup",
    dosageAdult: "10 ml every 8 hours",
    dosageChild: "5 ml every 8 hours (age > 6y)",
    interaction: "Avoid with MAO inhibitors; may cause drowsiness.",
    alternatives: ["Honey + warm fluids", "Guaifenesin syrup"],
  },
  "cold": {
    defaultMedicine: "Cetirizine 10mg",
    dosageAdult: "1 tablet once daily",
    dosageChild: "5mg once daily (age > 6y)",
    interaction: "May cause drowsiness; avoid alcohol.",
    alternatives: ["Loratadine 10mg", "Steam inhalation"],
  },
  "stomach pain": {
    defaultMedicine: "Omeprazole 20mg",
    dosageAdult: "1 capsule once daily before food",
    dosageChild: "Consult pediatrician",
    interaction: "Long-term use may affect calcium absorption.",
    alternatives: ["Ranitidine 150mg", "Antacids"],
  },
};

export const PHARMACIES = [
  {
    name: "QuickMeds 24x7",
    city: "Hyderabad",
    stock: { "Paracetamol 500mg": true, "Ibuprofen 400mg": true },
  },
  {
    name: "CityPharma Express",
    city: "Hyderabad",
    stock: { "Paracetamol 500mg": true, "Dextromethorphan + CPM syrup": true },
  },
  {
    name: "MedPlus",
    city: "Bengaluru",
    stock: { "Cetirizine 10mg": true, "Omeprazole 20mg": true },
  },
];

export const DOCTORS = [
  {
    name: "Dr. Ananya Rao",
    specialty: "General Medicine",
    city: "Hyderabad",
    slots: ["Today 5:00 PM", "Today 7:00 PM", "Tomorrow 10:30 AM"],
  },
  {
    name: "Dr. R. Vivek",
    specialty: "Emergency Physician",
    city: "Hyderabad",
    slots: ["Today 6:30 PM", "Tomorrow 11:00 AM", "Tomorrow 3:00 PM"],
  },
  {
    name: "Dr. Priya Sharma",
    specialty: "Pediatrician",
    city: "Bengaluru",
    slots: ["Tomorrow 9:00 AM", "Tomorrow 2:00 PM", "Tomorrow 5:00 PM"],
  },
];

type MedicineKey = keyof typeof MEDICINES;

export const processMedicalQuery = (query: string, settings: UserSettings): string => {
  const queryLower = query.toLowerCase();
  
  // Find matching symptom
  let matchedSymptom: MedicineKey | null = null;
  for (const symptom of Object.keys(MEDICINES) as MedicineKey[]) {
    if (queryLower.includes(symptom)) {
      matchedSymptom = symptom;
      break;
    }
  }

  if (!matchedSymptom) {
    return `I could not identify a specific symptom from your query. Please describe symptoms like Fever Headache Cough Cold or Stomach pain. You can also use the Emergency button for urgent situations.`;
  }

  const medicine = MEDICINES[matchedSymptom];
  const isChild = settings.age < 18;
  const dosage = isChild ? medicine.dosageChild : medicine.dosageAdult;

  if (settings.mode === "partial") {
    return `Quick Assist Partial Mode

Symptom ${matchedSymptom.charAt(0).toUpperCase() + matchedSymptom.slice(1)}
Suggested OTC ${medicine.defaultMedicine}
${isChild ? "Child" : "Adult"} Dosage ${dosage}

Safety Note ${medicine.interaction}

Alternatives ${medicine.alternatives.join(", ")}

Nearest Hospital Apollo Clinic ${settings.city}
Current Wait 6 patients

Warning If symptoms worsen or persist more than 3 days consult a clinician.`;
  }

  // Standard mode
  return `Standard Mode Detailed Consultation

Primary Symptom ${matchedSymptom.charAt(0).toUpperCase() + matchedSymptom.slice(1)}

Recommended Medicine ${medicine.defaultMedicine}
${isChild ? "Child" : "Adult"} Dosage ${dosage}

Interaction Warnings ${medicine.interaction}

Alternative Options ${medicine.alternatives.join(", ")}

Personalized Considerations
${settings.allergies ? `Allergies noted ${settings.allergies}` : "No allergies recorded"}
${settings.conditions ? `Existing conditions ${settings.conditions}` : "No existing conditions"}
${settings.currentMeds ? `Current medications ${settings.currentMeds}` : "No current medications"}

Care Plan
1. Take the recommended medicine as per dosage
2. Stay hydrated drink 8 to 10 glasses of water
3. Get adequate rest 7 to 8 hours sleep
4. Avoid spicy and oily foods
5. Monitor symptoms for 24 to 48 hours

Nearest Hospital Apollo Clinic ${settings.city}
Wait Time approximately 30 minutes with 6 patients ahead

When to Seek Urgent Care
High fever more than 103 degrees Fahrenheit or 39.4 degrees Celsius
Difficulty breathing
Severe pain or discomfort
Symptoms persist beyond 3 days
Any unusual or alarming symptoms

Pharmacy Options
Use the Smart Pharmacy panel to order medicines for home delivery with an estimated time of 30 to 45 minutes.

This is AI generated guidance for educational purposes. Always consult a healthcare professional for personalized medical advice.`;
};
