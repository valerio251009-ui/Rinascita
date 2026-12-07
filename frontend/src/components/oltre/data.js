import { Ghost, UsersRound, Wallet, Smartphone, Flame, MessageSquareX, Link2 } from "lucide-react";

export const SIGNS = [
  { id: "gaslighting", icon: Ghost, span: "lg:col-span-7", img: "/img/silence.jpg", title: "Gaslighting", tag: "Manipolazione",
    says: "«Te lo sei inventata. Sei troppo sensibile, esageri sempre.»",
    means: "Ti fa dubitare della tua memoria e della tua percezione, finché smetti di fidarti di te stessa." },
  { id: "isolamento", icon: UsersRound, span: "lg:col-span-5", title: "Isolamento", tag: "Amici e famiglia",
    says: "«Le tue amiche ti mettono contro di me. Ti basto io.»",
    means: "Taglia la tua rete di sostegno, così resti sola e più facile da controllare." },
  { id: "economico", icon: Wallet, span: "lg:col-span-4", title: "Controllo economico", tag: "Denaro",
    says: "«Gestisco io i soldi, tu non sai farlo.»",
    means: "Toglierti l'indipendenza economica significa toglierti la possibilità di andartene." },
  { id: "digitale", icon: Smartphone, span: "lg:col-span-4", title: "Controllo digitale", tag: "Telefono e social",
    says: "«Se non hai niente da nascondere, dammi la password.»",
    means: "Leggere chat, geolocalizzarti, pretendere foto: è sorveglianza, non fiducia." },
  { id: "gelosia", icon: Flame, span: "lg:col-span-4", title: "Gelosia possessiva", tag: "Possesso",
    says: "«Sono geloso perché ti amo troppo.»",
    means: "L'amore non chiede di cambiare vestiti, amicizie o orari. La gelosia ossessiva è controllo." },
  { id: "svalutazione", icon: MessageSquareX, span: "lg:col-span-5", title: "Svalutazione", tag: "Autostima",
    says: "«Senza di me non saresti niente. Chi ti vorrebbe?»",
    means: "Critiche continue, umiliazioni anche «per scherzo»: erodono la tua autostima giorno dopo giorno." },
  { id: "ricatto", icon: Link2, span: "lg:col-span-7", title: "Ricatto emotivo e minacce", tag: "Paura",
    says: "«Se mi lasci mi ammazzo. Se te ne vai, non vedrai più i bambini.»",
    means: "Usare la paura, il senso di colpa o i figli per trattenerti è violenza. Se ci sono minacce, chiama il 112." },
];

export const MORE_FLAGS = [
  "Ti tratta con freddezza come punizione", "Love bombing all'inizio", "Scatti d'ira imprevedibili",
  "Ti senti in colpa senza motivo", "Cammini sulle uova", "Rompe oggetti quando è arrabbiato",
  "Ti impedisce di lavorare o studiare", "Decide come ti vesti", "Pressioni o atti sessuali non voluti",
  "Ti segue o si presenta ovunque", "Spinte, strattoni, schiaffi", "Ti fa sentire «pazza»",
];

export const CYCLE = [
  { n: "01", title: "Tensione", desc: "L'aria si fa pesante. Silenzi, irritazione, critiche. Inizi a «camminare sulle uova» per evitare che esploda." },
  { n: "02", title: "Esplosione", desc: "L'episodio violento: urla, insulti, minacce, oggetti rotti, aggressione fisica. Paura e shock." },
  { n: "03", title: "Giustificazione", desc: "«Mi hai provocato.» La colpa viene spostata su di te. Minimizza, nega, ti fa sentire responsabile." },
  { n: "04", title: "Luna di miele", desc: "Scuse, regali, promesse: «Non succederà più.» Una falsa tregua che fa sperare… finché il ciclo ricomincia, più forte." },
];

export const STORIES = [
  { name: "Giulia, 29 anni", city: "Torino", img: "/img/hero.jpg", title: "«Credevo fosse amore folle»",
    quote: "Mi scriveva cento messaggi al giorno e io pensavo: quanto mi ama. Poi ho capito che non potevo più uscire senza dirgli dove fossi. Ho riconosciuto il controllo leggendo una lista come questa." },
  { name: "Sara, 35 anni", city: "Napoli", img: "/img/resolve.jpg", title: "«Il giorno in cui ho chiamato il 1522»",
    quote: "Ho composto il numero tre volte prima di lasciarlo squillare. Dall'altra parte c'era una donna che non mi ha giudicata. Mi ha solo detto: hai fatto bene a chiamare." },
  { name: "Anna, 42 anni", city: "Bologna", img: "/img/dawn.jpg", title: "«Ricominciare a 42 anni»",
    quote: "Avevo paura di non farcela da sola, con due figli e senza lavoro. Il centro antiviolenza mi ha aiutata passo dopo passo. Oggi la mia casa è silenziosa, nel senso più bello." },
];

export const CHIPS = [
  "Ho paura che controlli il mio telefono",
  "Mi dice che mi invento le cose",
  "Come posso andarmene in sicurezza?",
  "È normale che sia così geloso?",
];
