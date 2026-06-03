// ─── CONFIGURA FIREBASE ───────────────────────────────────────────
// 1. Vai su https://console.firebase.google.com
// 2. Crea un nuovo progetto (es. "lido-balneare")
// 3. Aggiungi un'app Web (icona </>)
// 4. Copia i valori qui sotto dalla tua configurazione Firebase
// 5. Nel pannello Firebase: Firestore Database → Crea database → Modalità produzione

import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc, onSnapshot } from "firebase/firestore";

const firebaseConfig = {
  apiKey:            "INCOLLA_QUI_apiKey",
  authDomain:        "INCOLLA_QUI_authDomain",
  projectId:         "INCOLLA_QUI_projectId",
  storageBucket:     "INCOLLA_QUI_storageBucket",
  messagingSenderId: "INCOLLA_QUI_messagingSenderId",
  appId:             "INCOLLA_QUI_appId"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// ─── FUNZIONI DATABASE ────────────────────────────────────────────
const DOC_REF = (db_instance) => doc(db_instance, "lido", "dati");

// Salva tutti gli ombrelloni
export async function saveUmbrellas(db_instance, umbrellas) {
  try {
    await setDoc(DOC_REF(db_instance), { umbrellas, updatedAt: Date.now() });
    return true;
  } catch (e) {
    console.error("Errore salvataggio:", e);
    return false;
  }
}

// Ascolta i cambiamenti in tempo reale (sincronizzazione multi-dispositivo)
export function subscribeUmbrellas(db_instance, callback) {
  return onSnapshot(DOC_REF(db_instance), (snap) => {
    if (snap.exists()) {
      callback(snap.data().umbrellas || []);
    }
  }, (err) => console.error("Errore ascolto:", err));
}
