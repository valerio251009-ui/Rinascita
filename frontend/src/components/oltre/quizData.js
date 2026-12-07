export const CATEGORIES = {
  controllo: { label: "Controllo e isolamento", advice: "Isolarti da amiche e familiari è una strategia per renderti più dipendente. Prova a riallacciare un contatto di fiducia, anche solo con un messaggio." },
  psicologica: { label: "Violenza psicologica", advice: "Insulti, umiliazioni e gaslighting lasciano ferite reali. Non sei «troppo sensibile»: un'operatrice del 1522 o di un centro antiviolenza può aiutarti a rimettere ordine." },
  economica: { label: "Violenza economica", advice: "Prova, se puoi farlo in sicurezza, a conservare una piccola somma, copie dei documenti e delle coordinate bancarie. I centri antiviolenza offrono anche consulenza legale gratuita." },
  digitale: { label: "Controllo digitale", advice: "Cambia le password da un dispositivo sicuro, controlla la condivisione della posizione e le app che non riconosci. Usa la navigazione in incognito per cercare aiuto." },
  fisica: { label: "Violenza fisica e sessuale", advice: "Nessuno ha il diritto di farti male o di imporre atti sessuali. Puoi farti refertare in Pronto Soccorso (chiedi del «codice rosa») e chiamare il 1522 o il 112." },
  rischio: { label: "Segnali di pericolo elevato", advice: "Questi comportamenti sono associati a un rischio molto alto per la tua incolumità. Prepara un piano di sicurezza con un centro antiviolenza e, se sei in pericolo, chiama subito il 112." },
};

export const QUESTIONS = [
  { c: "controllo", q: "Vuole sapere sempre dove sei, con chi e cosa stai facendo?", hint: "Chiamate continue, richieste di foto o di condividere la posizione." },
  { c: "controllo", q: "Ti scoraggia, ti impedisce o ti fa sentire in colpa se vedi amiche o familiari?" },
  { c: "controllo", q: "Decide lui come ti vesti, ti trucchi o con chi puoi parlare?" },
  { c: "controllo", q: "Ti impedisce o ti ostacola nel lavorare, studiare o avere interessi tuoi?" },
  { c: "psicologica", q: "Ti insulta, ti umilia o ti ridicolizza, in privato o davanti ad altri?" },
  { c: "psicologica", q: "Ti dice che ricordi male, che ti inventi le cose o che sei «pazza»?", hint: "È il gaslighting: ti fa dubitare della tua percezione." },
  { c: "psicologica", q: "Ti senti in colpa o responsabile dei suoi scatti d'ira?" },
  { c: "psicologica", q: "Alterna momenti di grande affetto a freddezza, silenzi punitivi o disprezzo?" },
  { c: "psicologica", q: "Ti capita di «camminare sulle uova» per evitare che si arrabbi?" },
  { c: "economica", q: "Controlla i tuoi soldi o ti chiede conto di ogni spesa?" },
  { c: "economica", q: "Ti nega l'accesso al conto, al bancomat o ai documenti importanti?" },
  { c: "economica", q: "Ti ha fatto firmare debiti, prestiti o contratti contro la tua volontà?" },
  { c: "digitale", q: "Legge le tue chat, controlla il telefono o pretende le tue password?" },
  { c: "digitale", q: "Ti ha minacciata di diffondere foto, video o messaggi privati?" },
  { c: "fisica", q: "Ti ha spinta, strattonata, schiaffeggiata o colpita?" },
  { c: "fisica", q: "Rompe oggetti, prende a pugni muri o porte quando è arrabbiato?" },
  { c: "fisica", q: "Ti ha costretta o pressata ad avere rapporti o atti sessuali che non volevi?" },
  { c: "rischio", q: "Ti ha mai stretto le mani al collo o cercato di soffocarti?", hint: "Anche una sola volta è un segnale gravissimo." },
  { c: "rischio", q: "Ti ha minacciata di morte, o ha minacciato di uccidersi se lo lasci?" },
  { c: "rischio", q: "Possiede o ha accesso ad armi, o ti ha minacciata con un oggetto?" },
  { c: "rischio", q: "La violenza o le minacce sono diventate più frequenti o più gravi negli ultimi mesi?" },
  { c: "rischio", q: "Ha minacciato o fatto del male ai tuoi figli o ai tuoi animali?" },
];

export const ANSWERS = [["Mai", 0], ["A volte", 1], ["Spesso", 2]];

export const LEVELS = {
  verde: { title: "Pochi segnali, ma ascoltati sempre.", text: "Dalle tue risposte emergono pochi segnali di controllo. Continua a fidarti di come ti senti: una relazione sana ti fa sentire libera, rispettata e al sicuro." },
  giallo: { title: "Ci sono campanelli d'allarme.", text: "Alcuni comportamenti che descrivi sono forme di controllo o violenza psicologica. Non è colpa tua. Parlarne in modo anonimo con un'operatrice del 1522 può aiutarti a fare chiarezza." },
  arancio: { title: "La relazione mostra segni di violenza.", text: "Le tue risposte descrivono più forme di violenza che si sommano. Non devi affrontarla da sola: un centro antiviolenza può accompagnarti, gratuitamente e senza obbligo di denuncia." },
  rosso: { title: "La tua sicurezza viene prima di tutto.", text: "Hai indicato segnali associati a un pericolo elevato. Chiama il 1522 (gratuito, h24) per costruire un piano di sicurezza. Se sei in pericolo adesso, chiama il 112." },
};

export const levelOf = (score, max, danger) => {
  if (danger) return "rosso";
  const p = score / max;
  if (p < 0.12) return "verde";
  if (p < 0.35) return "giallo";
  return "arancio";
};

export const STEPS = [
  "Salva il 1522 in rubrica con un nome neutro.",
  "Individua una persona di fiducia e concorda con lei una parola in codice per chiedere aiuto.",
  "Tieni in un posto sicuro (o da un'amica) documenti, copie delle chiavi, medicine e un po' di denaro.",
  "Annota date ed episodi, conserva foto e messaggi: possono servire in futuro.",
  "Cancella la cronologia dopo aver cercato aiuto, o usa la navigazione in incognito.",
];
