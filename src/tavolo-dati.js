// Tavolo d'Avventura: dati e tabelle del gioco (ricette, stanze, avventure pronte, cataloghi, battute di riserva, dadi).
import { testo } from './tavolo-util.js';
export const COMPAGNI_ANIMALI = { cane: { pf: 13, ca: 12, abilita: 'fiuto, morso' }, lupo: { pf: 11, ca: 13, abilita: 'branco, morso' }, falco: { pf: 1, ca: 13, abilita: 'vista acuta, volo' }, gatto: { pf: 2, ca: 12, abilita: 'furtività' }, cavallo: { pf: 19, ca: 10, abilita: 'cavalcatura, veloce' }, pony: { pf: 11, ca: 10, abilita: 'cavalcatura, robusto' }, mulo: { pf: 11, ca: 10, abilita: 'porta carichi' }, corvo: { pf: 1, ca: 12, abilita: 'imita voci, volo' } };
export const STANZE_BASE = { dormitorio: { nome: 'Dormitorio', prezzo: 150, bonus: 'riposo lungo: tutti recuperano anche 1 dado vita' }, laboratorio: { nome: 'Laboratorio', prezzo: 250, bonus: '+2 ai tiri per creare oggetti' }, stalla: { nome: 'Stalla', prezzo: 150, bonus: 'cavalcature al sicuro, viaggi più veloci' }, cappella: { nome: 'Cappella', prezzo: 300, bonus: 'una benedizione per sessione: vantaggio a un tiro salvezza' }, biblioteca: { nome: 'Biblioteca', prezzo: 300, bonus: 'vantaggio alle prove di conoscenza una volta per sessione' }, armeria: { nome: 'Armeria', prezzo: 400, bonus: 'armi riparate e affilate: +1 ai danni del primo colpo di ogni scontro' } };
export const MESTIERI = { alchimista: 'Alchimista', fabbro: 'Fabbro', cuoco: 'Cuoco', erborista: 'Erborista', arcaio: 'Arcaio' };
export const RICETTE = [
  { nome: 'Pozione di guarigione', risultato: 'Pozione di guarigione', ingredienti: ['Erbe medicinali', 'Fiala'], costo: 10, cd: 12, car: 'sag', mestiere: 'alchimista' },
  { nome: 'Antidoto', risultato: 'Antidoto', ingredienti: ['Erbe medicinali'], costo: 15, cd: 13, car: 'int', mestiere: 'erborista' },
  { nome: 'Frecce (20)', risultato: 'Frecce (20)', ingredienti: ['Legno robusto', 'Piume'], costo: 2, cd: 10, car: 'des', mestiere: 'arcaio' },
  { nome: 'Pugnale', risultato: 'Pugnale', ingredienti: ['Minerale di ferro'], costo: 5, cd: 12, car: 'for', mestiere: 'fabbro' },
  { nome: 'Razioni da viaggio', risultato: 'Razioni (3 giorni)', ingredienti: ['Carne'], costo: 1, cd: 8, car: 'sag', mestiere: 'cuoco' },
  { nome: 'Stufato del cacciatore', risultato: 'Stufato del cacciatore (+5 PF a chi lo mangia)', ingredienti: ['Carne', 'Erbe medicinali'], costo: 2, cd: 11, car: 'sag', mestiere: 'cuoco' }
];
export const RARI = [{ nome: 'Pozione di guarigione superiore', prezzo: 150 }, { nome: 'Mantello elfico', prezzo: 500 }, { nome: 'Corda di seta (15 m)', prezzo: 10 }, { nome: 'Pergamena di Scudo', prezzo: 80 }, { nome: 'Anello di calore', prezzo: 300 }, { nome: 'Pietra della buona sorte', prezzo: 450 }, { nome: 'Fiala di fuoco dell\'alchimista', prezzo: 50 }, { nome: 'Mappa di un tesoro sepolto', prezzo: 120 }, { nome: 'Stivali della leggerezza', prezzo: 350 }, { nome: 'Erbe medicinali', prezzo: 3 }, { nome: 'Minerale di ferro', prezzo: 4 }, { nome: 'Piume', prezzo: 1 }, { nome: 'Fiala', prezzo: 1 }];
export const SEGRETI = ['Sei in cerca di un fratello scomparso: chiedi di lui a ogni PNG importante.', 'Devi una grossa somma a un usuraio: metti da parte 200 monete senza dirlo agli altri.', 'Sei stato cacciato dalla tua gilda: riconquista il loro rispetto con un\'impresa.', 'Hai giurato di proteggere un compagno del gruppo, anche a costo della vita.', 'Colleziona un trofeo da ogni nemico importante sconfitto.', 'Un antico spirito ti parla in sogno: segui i suoi segni.', 'Vuoi diventare famoso: fai in modo che il tuo nome arrivi in ogni città.', 'Cerchi la spada di tuo nonno, perduta in un dungeon della regione.'];
// il testo da leggere ad alta voce: via le indicazioni di regia "*(tono epico)*", asterischi e titoli markdown
export function senzaRegia(t) { return String(t ?? '').replace(/\*?\((?:tono|voce|con tono|musica|pausa|sottofondo)[^)]*\)\*?/gi, '').replace(/[*_#`]+/g, '').replace(/[ \t]{2,}/g, ' ').trim(); }
export const TIPI_EVENTO = ['png_ricordo', 'riposo', 'privato', 'musica', 'avventura', 'patto', 'patto_chiuso', 'tesoro_nascosto', 'tesoro_indizio', 'rompicapo', 'torneo', 'bottino', 'combattimento', 'compagno', 'condizione', 'cura', 'danno', 'danno_nemico', 'edificio', 'enigma', 'esperienza', 'fatto', 'fazione', 'illustra', 'luogo', 'minaccia', 'minaccia_sventata', 'missione', 'missione_fatta', 'morte', 'negozio', 'nemesi', 'nemesi_fuga', 'nemico', 'oggetto', 'oro', 'png', 'png_nota', 'reputazione', 'reputazione_luogo', 'scelta', 'scena', 'segreto_fatto', 'sfida_persa', 'sfida_vinta', 'sogno', 'suono', 'tempo', 'tiro', 'valuta', 'valuta_pg', 'voto']; // gli eventi che il master AI può usare (quelli di applicaEvento)
// lezione del manuale nata da un errore del controllo (tipo permesso, magari con uno spazio davanti): non va più data al master
export const lezioneSbagliata = t => { const m = /^Usa solo i tipi di evento dell'elenco: "(.+)" non esiste\.$/.exec(String(t || '')); return !!m && m[1].split('", "').every(x => TIPI_EVENTO.includes(x.trim())); };
export const TATTICHE = { fuoco: /fuoco|fiamm|incendi|brucio|palla di fuoco/i, ghiaccio: /ghiacci|gelo|congel/i, frecce: /frecc|arco|balestr|tiro da lontano/i, furtivita: /furtiv|nascond|di soppiatto|silenzio|alle spalle/i, magia: /incantesim|lancio|magia|dardo incantato/i, mischia: /spad|ascia|martell|carico|colpisco|attacco corpo/i, trappole: /trappol|imbosc/i, parlare: /convinc|persuad|minacci|ingann|tratt/i, fuga: /scapp|fuggo|ritirat|corro via/i };
export const RISERVA = {
  scena: {
    taverna: ['Qualcuno al bancone racconta una storia a voce troppo alta.', 'La porta si apre, entra una folata di freddo e uno sconosciuto si guarda intorno.', 'Due avventori si contendono l\'ultimo posto vicino al fuoco.', 'Il fuoco scoppietta nel camino e qualcuno ride a un tavolo lontano.', 'Un boccale cade e rotola sotto il bancone.', 'Dalla cucina arriva odore di stufato e cipolle.', 'Un bardo stanco accorda il liuto in un angolo.'],
    citta: ['Un ragazzino vi passa accanto di corsa, con una guardia alle calcagna.', 'Da una finestra aperta arriva musica di liuto.', 'Un mercante vi fa cenno di avvicinarvi alla sua bancarella.', 'La folla si apre per lasciar passare un carro carico di botti.', 'Un banditore grida una notizia che nessuno ascolta.', 'Le campane suonano l\'ora dal campanile.', 'Due guardie discutono a voce alta all\'angolo della strada.'],
    villaggio: ['Il fabbro smette di battere e vi osserva asciugandosi la fronte.', 'Le oche attraversano la strada in fila, senza fretta.', 'Un vecchio seduto su una panca vi saluta toccandosi il cappello.', 'Un cane abbaia a qualcosa che solo lui vede.', 'Una donna stende i panni e vi guarda di sbieco.', 'Il vento porta odore di fieno e di fumo.', 'Un bambino corre via ridendo con una gallina in braccio.'],
    dungeon: ['L\'aria cambia: più fredda, con un odore di ferro.', 'Qualcosa di piccolo scappa lungo il muro.', 'Un\'eco lontana ripete un suono che non avete fatto voi.', 'Una goccia cade nel buio, e poi un\'altra.', 'In lontananza qualcosa graffia la pietra.', 'La torcia trema come se passasse un soffio d\'aria.', 'Sul pavimento, impronte che non sono vostre.'],
    grotta: ['L\'eco dei vostri passi torna indietro un attimo troppo tardi.', 'Un pipistrello sfreccia sopra le vostre teste.', 'L\'acqua gocciola su una pozza nera.'],
    foresta: ['Un cervo vi osserva immobile, poi sparisce tra i tronchi.', 'Il sentiero si divide davanti a un albero segnato da vecchi tagli.', 'Tra i rami filtra una luce verde e ferma.', 'Un ramo si spezza tra gli alberi, poi silenzio.', 'Gli uccelli smettono di cantare tutti insieme.', 'Tra le foglie vedete per un attimo due occhi gialli.'],
    castello: ['Uno stendardo sbatte nel vento sopra le mura.', 'Passi pesanti di soldati risuonano su una scala.', 'Una porta si chiude da qualche parte, lontano.'],
    porto: ['I gabbiani litigano su un mucchio di reti.', 'Una nave attracca tra grida e cigolii di corde.', 'L\'odore di sale e pesce vi riempie il naso.'],
    interno: ['Le assi del pavimento scricchiolano sotto i vostri piedi.', 'Una candela si spegne da sola.', 'Da dietro una porta arriva un sussurro.'],
    aperto: ['Sulla strada, tracce fresche di carro vanno nella vostra stessa direzione.', 'Un falco gira alto sopra di voi.', 'All\'orizzonte si vede il profilo di qualcosa di costruito.', 'Il vento piega l\'erba alta lungo la strada.', 'In lontananza si alza un filo di fumo.', 'Un corvo si posa su un sasso e vi fissa.', 'Nuvole basse corrono veloci nel cielo.']
  },
  png: ['vi guarda e fa un cenno col capo.', 'si avvicina e chiede se avete bisogno di qualcosa.', 'borbotta qualcosa sul tempo e sulle tasse.', 'sembra voler dire qualcosa, poi ci ripensa.', 'vi saluta come se vi conoscesse da sempre.'],
  invito: ['Tocca a voi: cosa fate?', 'Qual è la vostra prossima mossa?', 'Cosa fate?', 'Che cosa decidete di fare?', 'Come vi muovete adesso?', 'Chi di voi fa la prima mossa?', 'Ditemi cosa fa ognuno di voi.'],
  silenzio: ['Il momento sembra aspettare una vostra decisione.', 'Qualcosa sta per succedere, se nessuno si muove.', 'Il tempo passa: cosa fate?']
};
export const PROMEMORIA = [['giorno', 86400000], ['ora', 3600000]]; // promemoria il giorno prima e un'ora prima
export function b64url(b) { let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
// cosa entra nella copia della campagna (non i membri con le loro chiavi, non le immagini)
export const COPIA = /^(pg:|luogo:|note:|disegni:)|^(homebrew|cronaca|appunti|fatti|bestiario|campagna|diario|memoria|mondo|png|luoghi|luogoAttuale|segnalini|gruppo|missioni|voto|enigma|nemesi|scelte|minacce|base|serate|riepiloghi|memoriale|relazioni|statistiche|avventura|avventureMie|caccia|rompicapo|patti|giornali|rivincite|bancarella|tattiche|dungeonGiorno|aree|combattimento|negozio|noteMaster|daRiassumere)$/;
export const PER_SPETTATORI = ['reazione', 'stato', 'riepiloghi', 'libro', 'statistiche', 'traduci', 'esci', 'impostazioni', 'rtc', 'suggerimento'];
export const SILENZIO = 4 * 60000; // dopo quanti minuti di silenzio il master AI fa succedere qualcosa
export const REAZIONI = ['👏', '😂', '😱', '🔥', '❤️', '🎲', '✋'];
// mazzo da 54 carte per i giochi e le decisioni al tavolo
export const MAZZO = [...['Cuori', 'Quadri', 'Fiori', 'Picche'].flatMap(seme => ['Asso', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Fante', 'Donna', 'Re'].map(v => `${v} di ${seme}`)), 'Jolly rosso', 'Jolly nero'];
export const DIFFICOLTA = {
  storia: 'MODALITÀ STORIA: conta il racconto. Usa CD basse (8-12), nemici meno numerosi; un personaggio a 0 punti ferita è fuori combattimento ma non muore mai.',
  normale: '',
  dura: 'MODALITÀ DURA: CD più alte (13-18), nemici numerosi, furbi e letali, risorse scarse. La morte è definitiva: a 0 punti ferita si tirano i tiri salvezza contro la morte e chi muore va nel memoriale (evento morte), senza resurrezioni facili.'
};
export const LINGUE = { it: 'italiano', en: 'inglese', es: 'spagnolo', fr: 'francese', de: 'tedesco' };
export const SUONI = ['porta', 'colpo', 'magia', 'monete', 'pozione', 'vittoria', 'sconfitta', 'raro', 'ferito', 'successo', 'critico', 'livello', 'tocco', 'tuono'];
export const ATTESA_MASTER = 3500; // ms di silenzio prima che il master AI risponda a quanto detto
export const SCENE_EN = { citta: 'a bustling medieval fantasy city with stone houses, cobblestone streets and market stalls', villaggio: 'a small medieval fantasy village with thatched cottages and dirt roads', porto: 'a medieval fantasy harbor with wooden docks, ships and warehouses', taverna: 'the cozy interior of a medieval fantasy tavern with a roaring fireplace, wooden tables and patrons', dungeon: 'a dark ancient dungeon with stone corridors lit by flickering torches', grotta: 'a vast natural cave with stalagmites, glowing mushrooms and underground pools', castello: 'a mighty medieval castle with towers, banners and a courtyard', foresta: 'a dense ancient forest with towering trees, mist and a winding path', interno: 'the interior of a medieval fantasy building with furniture and candlelight', aperto: 'open medieval fantasy countryside with rolling hills and a dirt road' };
// Compagni della partita in solitaria, interpretati dal master AI
export const COMPAGNI = [
  { id: 'a_mira', nome: 'Mira la ranger', carattere: 'elfa silenziosa e pratica, ottima con l\'arco, diffida delle città', pf: 13, ca: 14 },
  { id: 'a_tobia', nome: 'Fra\' Tobia il chierico', carattere: 'umano chiacchierone e goloso, cura le ferite e cita proverbi', pf: 12, ca: 16 }
];
// Avventure pronte (testi originali)
export const AVVENTURE = {
  // per chi non ha mai giocato: un quarto d'ora, tre scene, e il master spiega una cosa alla volta
  primi: {
    titolo: 'Primi passi: topi in cantina', livelli: '1', tipo: 'primi passi', guidata: true,
    sinossi: 'Avventura di un quarto d\'ora per chi non ha mai giocato di ruolo. Alla locanda del Gallo Nero qualcosa rosicchia le botti in cantina e l\'ostessa Nella offre cena e letto a chi va a vedere. Si impara a parlare con i personaggi, a fare una prova con il dado, a muoversi sulla mappa e a combattere.',
    fazioni: [],
    segreti: ['In cantina ci sono due ratti giganti, entrati da un buco nel muro dietro le botti: tappato il buco, non tornano.', 'Dietro la botte più vecchia c\'è un cofanetto dimenticato dal nonno di Nella, con 12 monete d\'oro e un anello d\'argento: Nella lascia tenere le monete a chi le riporta l\'anello.', 'Il gatto della locanda, Pepe, è sparito da due giorni: è chiuso per sbaglio in cantina, spaventato ma vivo, sopra una trave.'],
    ricompensa: 'Cena calda, un letto, 12 monete d\'oro del cofanetto e 50 PX a personaggio; se salvano il gatto Pepe, Nella regala una pozione di guarigione.',
    scene: [
      { id: 'locanda', luogo: 'Locanda del Gallo Nero', tipo: 'taverna', obiettivo: 'Parlare con l\'ostessa Nella e accettare di scendere in cantina. Qui si impara a dire cosa si fa e a parlare con un personaggio.', png: 'Nella l\'ostessa (pratica, parla svelta, si asciuga sempre le mani); un vecchio avventore che giura di aver sentito squittire "forte come un cane"', indizi: 'un sacco di farina rosicchiato vicino alla porta della cantina; la ciotola del gatto è piena da due giorni',
        leggi: 'Fuori piove, e la Locanda del Gallo Nero profuma di pane e di legna. Avete appena posato lo zaino quando da sotto il pavimento arriva un tonfo, poi uno squittio lungo. L\'ostessa sbuffa, posa il mestolo e vi guarda: "Voi avete l\'aria di gente che non ha paura del buio. C\'è qualcosa nella mia cantina che mi mangia le botti. Andate a vedere, e stasera cena e letto li offro io."' },
      { id: 'cantina', luogo: 'Cantina del Gallo Nero', tipo: 'interno', obiettivo: 'Scendere, guardarsi intorno (una prova di Percezione o di Indagare, facile) e affrontare i due ratti giganti. Qui si impara la prova con il dado, a muoversi sulla mappa e il combattimento a turni.', png: 'Pepe il gatto (soffia dalla trave, non scende finché ci sono i ratti)', indizi: 'segni di denti sulle doghe, un buco nel muro grande come un secchio dietro le botti, un miagolio dall\'alto',
        incontro: [{ nome: 'Ratto gigante', numero: 2, gs: '1/8', pf: 5, ca: 12 }],
        leggi: 'La scala scricchiola a ogni gradino. Sotto, la luce della vostra lanterna scopre file di botti, sacchi e ragnatele. C\'è odore di vino versato. Per un momento, niente. Poi dietro la botte più grande qualcosa si muove, e due paia di occhi rossi si accendono nel buio.' },
      { id: 'ritorno', luogo: 'Locanda del Gallo Nero', tipo: 'taverna', obiettivo: 'Tornare da Nella, raccontare, ricevere la ricompensa. Il master fa i complimenti e dice in una frase come continuare: creare una campagna vera e invitare gli amici con il QR.', png: 'Nella l\'ostessa (ora sorride); Pepe il gatto, se salvato', indizi: 'il vecchio avventore vuole sentire tutta la storia; Nella riconosce subito l\'anello di suo nonno, se glielo mostrano',
        leggi: 'Quando risalite, la sala si è riempita. Nella vi vede sporchi di polvere e di ragnatele e batte le mani: "Allora? Devo comprare botti nuove o un gatto più grosso?"' }
    ]
  },
  miniera: {
    titolo: 'La miniera dei goblin', livelli: '1-3', tipo: 'avventura',
    sinossi: 'Da una settimana la miniera di Pietrarossa è caduta in mano ai goblin del capo Rugnak: i minatori sono fuggiti, uno di loro (Brann, un nano) è prigioniero e il villaggio rischia la fame. La sindaca Gerlinda offre una ricompensa a chi libera la miniera. Avventura per personaggi di livello 1-3, da giocare in una serata.',
    fazioni: [{ nome: 'Goblin di Rugnak', reputazione: -60, descrizione: 'banda di goblin guidata dall\'hobgoblin Rugnak, occupa la miniera di Pietrarossa' }, { nome: 'Villaggio di Pietrarossa', reputazione: 10, descrizione: 'minatori e contadini, spaventati ma ospitali' }],
    segreti: ['Rugnak non è il vero capo: prende ordini da un bugbear, Grumsh, che vuole usare la miniera come covo per razziare la valle.', 'Brann ha scoperto una vena d\'argento: per questo i goblin lo tengono vivo e lo fanno scavare.', 'Il vecchio Ulrico, il fabbro del villaggio, vende di nascosto chiodi e lanterne ai goblin in cambio di argento: se scoperto, chiede di non dirlo alla sindaca.', 'Nel bosco i goblin hanno lasciato un carretto rovesciato con le loro tracce: porta dritto all\'ingresso secondario della miniera, che evita le trappole.'],
    ricompensa: '50 monete d\'oro a testa dalla sindaca Gerlinda, il martello magico di Brann (arma +1) e 300 PX a personaggio; l\'argento della vena, se diviso con il villaggio, rende il gruppo benvoluto per sempre.',
    scene: [
      { id: 'villaggio', luogo: 'Villaggio di Pietrarossa', tipo: 'villaggio', obiettivo: 'Il gruppo arriva al villaggio, sente le voci sui goblin e viene mandato dalla sindaca.', png: 'Gerlinda la sindaca (energica, stanca, onesta); bambini che giocano ai goblin', indizi: 'carri vuoti, botteghe chiuse, i minatori bevono nella taverna invece di lavorare',
        leggi: 'La strada sale tra campi di segale fino a Pietrarossa, un villaggio di case basse con i tetti di ardesia, aggrappato alla montagna. Dovrebbe essere ora di lavoro, eppure i carri dei minatori sono fermi e vuoti, e le botteghe hanno le imposte chiuse. Una bambina vi fissa da dietro un recinto, poi corre via gridando: "Altri forestieri! Forse questi i goblin li ammazzano davvero!"' },
      { id: 'taverna', luogo: 'Taverna del Mulo Stanco', tipo: 'taverna', obiettivo: 'La sindaca offre l\'incarico; i minatori raccontano della miniera, delle trappole all\'ingresso principale e di Brann prigioniero.', png: 'Tobia l\'oste (gentile, pauroso); Gerlinda la sindaca; Hilde, minatrice ferita che conosce la miniera', indizi: 'Hilde disegna una mappa sommaria: ingresso principale con trappole, un ingresso secondario nel Bosco dei Corvi che solo i goblin usano',
        leggi: 'Nella Taverna del Mulo Stanco il fuoco è acceso ma nessuno ride. Una dozzina di minatori fissa i boccali in silenzio. Dietro il bancone, l\'oste Tobia vi saluta con un sorriso che vorrebbe essere allegro. Al tavolo vicino al camino una donna robusta con la fascia da sindaca si alza in piedi: "Se siete qui per lavorare, ho un lavoro da offrirvi. Pagato bene."' },
      { id: 'bosco', luogo: 'Bosco dei Corvi', tipo: 'foresta', obiettivo: 'Seguendo le tracce dei goblin il gruppo trova il carretto rovesciato e due lupi addestrati dai goblin.', png: 'nessuno: corvi che gracchiano', indizi: 'carretto rovesciato con sacchi di grano rubati e impronte piccole che portano all\'ingresso secondario della miniera',
        incontro: [{ nome: 'Lupo', numero: 2, gs: '1/4', pf: 11, ca: 13 }],
        leggi: 'Il Bosco dei Corvi merita il suo nome: centinaia di uccelli neri gracchiano dai rami, e tacciono di colpo al vostro passaggio. Sul sentiero, un carretto è rovesciato su un fianco, i sacchi di grano squarciati. Tutt\'intorno, piccole impronte di piedi nudi. E poi un ringhio basso, tra i cespugli.' },
      { id: 'miniera', luogo: 'Miniera di Pietrarossa', tipo: 'dungeon', obiettivo: 'Il gruppo entra nella miniera (dall\'ingresso principale con le trappole o da quello secondario), affronta le sentinelle goblin e trova Brann incatenato.', png: 'Brann il minatore nano (prigioniero, testardo, grato); goblin sentinelle che litigano tra loro', indizi: 'Brann racconta della vena d\'argento e che Rugnak ha paura di qualcuno più grosso nella sala in fondo',
        incontro: [{ nome: 'Goblin', numero: 4, gs: '1/4', pf: 7, ca: 15 }],
        leggi: 'L\'aria della miniera sa di ferro e di fumo. Le travi di sostegno scricchiolano sopra le vostre teste, e da qualche parte più in basso arriva un rumore regolare di picconi, accompagnato da risate stridule. Una torcia, piantata male nella roccia, illumina quattro figure piccole e verdi che giocano a dadi con delle ossa.' },
      { id: 'boss', luogo: 'Sala profonda della miniera', tipo: 'grotta', obiettivo: 'Scontro finale con Rugnak e il suo padrone, il bugbear Grumsh, vicino alla vena d\'argento. Poi il ritorno al villaggio e la ricompensa.', png: 'Rugnak l\'hobgoblin (arrogante, vigliacco quando perde); Grumsh il bugbear (silenzioso, brutale)', indizi: 'se Rugnak viene risparmiato tradisce Grumsh',
        incontro: [{ nome: 'Rugnak l\'hobgoblin', numero: 1, gs: '1/2', pf: 22, ca: 18 }, { nome: 'Grumsh il bugbear', numero: 1, gs: '1', pf: 27, ca: 16 }],
        tesoro: '150 monete d\'oro, 2 pozioni di guarigione, il martello di Brann (arma +1), un sacco di argento grezzo (200 mo)',
        leggi: 'La galleria si apre in una caverna enorme. Sulle pareti, una lunga vena scintillante riflette la luce di un braciere: argento, tanto argento. Davanti al braciere, un hobgoblin con un elmo troppo grande sbraita ordini. Ma è l\'ombra alle sue spalle a farvi gelare il sangue: qualcosa di grosso, peloso, che si alza lentamente impugnando una mazza chiodata.' }
    ]
  },
  torre: {
    titolo: 'L\'ombra della Torre di Corvonero', livelli: '2-4', tipo: 'seguito', seguito: 'miniera',
    sinossi: 'Seguito de "La miniera dei goblin". Tra le cose di Grumsh il gruppo trova una lettera col sigillo di un corvo nero: qualcuno pagava i goblin per raccogliere argento. Serve alla negromante Morvane, che nelle rovine della Torre di Corvonero forgia una corona d\'argento per comandare i morti della valle. Pietrarossa festeggia i suoi eroi, ma i cani ululano ogni notte e al cimitero mancano tre bare. Per personaggi di livello 2-4, una o due serate.',
    fazioni: [{ nome: 'Seguaci del Corvo', reputazione: -50, descrizione: 'fedeli della negromante Morvane, rubano argento e cadaveri' }, { nome: 'Villaggio di Pietrarossa', reputazione: 30, descrizione: 'grati al gruppo per aver liberato la miniera' }, { nome: 'Pattuglia del Passo', reputazione: 0, descrizione: 'soldati del barone che sorvegliano la strada del passo, sospettosi ma onesti' }],
    segreti: ['Morvane era la guaritrice di Pietrarossa trent\'anni fa: durante una pestilenza il villaggio la accusò di stregoneria e la cacciò. Vuole vendetta, non un regno: può fermarsi se il villaggio ammette la colpa.', 'Il capitano della pattuglia, Edrik, è nipote di Morvane e le porta provviste di nascosto: non è malvagio, ha paura per lei.', 'La corona non è finita: manca l\'argento di Pietrarossa. Se il gruppo l\'ha lasciato al villaggio, i seguaci provano a rubarlo durante la festa.', 'Nella cripta, il sarcofago del fondatore custodisce una spada lunga +1 che brilla vicino ai non morti.', 'La porta d\'argento della cripta si apre solo a chi pronuncia la parola "perdono".'],
    ricompensa: '100 monete d\'oro a testa dal barone, la spada del fondatore, 450 PX a personaggio. Se Morvane viene redenta, torna a Pietrarossa come guaritrice e diventa un\'alleata del gruppo.',
    scene: [
      { id: 'festa', luogo: 'Piazza di Pietrarossa', tipo: 'villaggio', obiettivo: 'Festa per gli eroi della miniera. A notte fonda due seguaci del Corvo provano a rubare l\'argento; inseguendoli il gruppo trova la pista verso il passo.', png: 'Gerlinda la sindaca (fiera del gruppo); Brann il nano (ora amico, brinda troppo); Tobia l\'oste', indizi: 'una piuma nera, terra di cimitero sugli stivali dei ladri, uno grida "la Signora del Corvo vi farà marcire"',
        incontro: [{ nome: 'Seguace del Corvo', numero: 2, gs: '1/8', pf: 11, ca: 12 }],
        leggi: 'Pietrarossa non ha mai fatto una festa così. Lanterne di carta pendono tra le case, Tobia ha portato in piazza tre botti intere e Brann racconta per la decima volta come lo avete liberato, ogni volta con più goblin. A mezzanotte la musica si spegne, le lanterne si spengono una ad una... e dal magazzino dove è chiuso l\'argento arriva un rumore di vetri rotti.' },
      { id: 'passo', luogo: 'Passo dei Corvi', tipo: 'aperto', obiettivo: 'Sulla strada la Pattuglia del Passo ferma il gruppo: il capitano Edrik sconsiglia di salire alla torre. Al tramonto, un agguato di scheletri.', png: 'Capitano Edrik (cortese, nervoso, porta un anello col corvo); soldati annoiati', indizi: 'i soldati raccontano che Edrik porta un carro alla torre ogni settimana "per ordine del barone"',
        incontro: [{ nome: 'Scheletro', numero: 3, gs: '1/4', pf: 13, ca: 13 }],
        leggi: 'La strada del passo sale tra rocce nere e pini storti. Uno stormo di corvi vi segue da lontano, posandosi sempre un po\' più avanti, come se vi aspettasse. Dietro una curva, una barriera di legno e tre soldati con le lance. Il più giovane, un capitano dai capelli rossi, alza la mano: "Fermi. Lassù non c\'è niente per voi. Tornate indietro, finché c\'è luce."' },
      { id: 'rovine', luogo: 'Rovine di Corvonero', tipo: 'castello', obiettivo: 'Il cortile della torre in rovina: zombi tra le macerie, corvi messaggeri. Bisogna trovare l\'ingresso della cripta, nascosto sotto la statua del fondatore.', png: 'Pip, lo spirito di un garzone di stalla (innocuo, curioso, indica l\'ingresso a chi è gentile)', indizi: 'il diario bruciacchiato di Morvane racconta della pestilenza e della cacciata dal villaggio',
        incontro: [{ nome: 'Zombi', numero: 3, gs: '1/4', pf: 22, ca: 8 }],
        leggi: 'Della Torre di Corvonero resta in piedi solo il fusto, nero come un dito puntato verso il cielo. Il cortile è un labirinto di mura crollate e d\'erba alta. Al centro, la statua di un cavaliere senza testa regge una spada spezzata. Dietro di voi, qualcosa si trascina tra le macerie, lentamente, con un rumore di ossa che strusciano sulla pietra.' },
      { id: 'cripta', luogo: 'Cripta del Fondatore', tipo: 'dungeon', obiettivo: 'Corridoio con lame nascoste (Percezione CD 13 per vederle), il sarcofago con la spada del fondatore, la porta d\'argento e due ghoul di guardia.', png: 'nessuno: iscrizioni sulle pareti', indizi: 'sulla porta d\'argento: "Solo chi chiede perdono passa" (è un enigma: la parola è perdono)',
        incontro: [{ nome: 'Ghoul', numero: 2, gs: '1', pf: 22, ca: 12 }],
        leggi: 'Gli scalini scendono a spirale nel buio, consumati da secoli di passi. L\'aria è fredda e sa di terra bagnata e di incenso vecchio. In fondo a un lungo corridoio, una porta d\'argento brilla debolmente, coperta di lettere antiche. E tra voi e la porta, due sagome magre e grigie si voltano insieme, annusando l\'aria.' },
      { id: 'cima', luogo: 'Cima della Torre di Corvonero', tipo: 'castello', obiettivo: 'Sotto la luna Morvane completa la corona. Scontro finale, oppure redenzione se il gruppo le porta le scuse del villaggio o la convince della verità.', png: 'Morvane la negromante (amara, stanca, ancora capace di pietà); Edrik se è venuto con il gruppo', indizi: 'se il gruppo porta le scuse di Pietrarossa (o Gerlinda in persona) Morvane spezza la corona',
        incontro: [{ nome: 'Morvane la negromante', numero: 1, gs: '2', pf: 40, ca: 12 }, { nome: 'Scheletro', numero: 2, gs: '1/4', pf: 13, ca: 13 }],
        tesoro: '120 monete d\'oro, 2 pergamene di Cura ferite, l\'anello del corvo (una volta al giorno parla con un corvo), la corona d\'argento incompiuta (300 mo di argento)',
        leggi: 'In cima alla torre il vento ulula tra i merli spezzati. Al centro di un cerchio di candele nere, una donna con i capelli grigi lavora a un\'incudine: martella una corona d\'argento che brilla di luce fredda. Intorno a lei, ossa che si muovono da sole. Non alza nemmeno lo sguardo: "Vi hanno mandato loro, vero? Come mandarono gli altri, trent\'anni fa."' }
    ]
  },
  lanterna: {
    titolo: 'La notte della lanterna', livelli: '1-2', tipo: 'one-shot',
    sinossi: 'Avventura breve per una serata. In una notte di tempesta il gruppo cerca riparo a Villa Ombrosa, una casa di campagna dove una lanterna resta sempre accesa alla finestra. La vedova Isotta li accoglie volentieri, ma a mezzanotte la casa si sveglia: porte che sbattono, ritratti che piangono e una bambina che chiede di trovare sua madre.',
    fazioni: [],
    segreti: ['La bambina, Lucia, è un fantasma: morì cinquant\'anni fa nell\'incendio della serra e cerca il carillon di sua madre.', 'Isotta non è la padrona ma la vecchia governante: tiene accesa la lanterna per senso di colpa, perché fu lei a lasciarne una nella serra la notte dell\'incendio.', 'Se il carillon suona nella stanza di Lucia, la bambina trova pace e la casa smette di essere infestata.', 'In cantina un\'ombra nata dal rancore dei vecchi servi tiene chiusa la stanza di Lucia.'],
    ricompensa: '40 monete d\'oro a testa da Isotta, la lanterna che non si spegne mai (luce anche sotto la pioggia, senza olio), 150 PX a personaggio.',
    scene: [
      { id: 'arrivo', luogo: 'Villa Ombrosa', tipo: 'interno', obiettivo: 'Tempesta, accoglienza e cena con Isotta, che dà una sola regola: non spegnere mai la lanterna.', png: 'Isotta (gentile, malinconica, evita di parlare della serra)', indizi: 'il ritratto di una donna con una bambina e un carillon in mano; la porta della serra sbarrata con assi',
        leggi: 'La pioggia vi frusta la faccia da ore quando, oltre gli alberi, compare una luce: una lanterna dietro una finestra. Villa Ombrosa è una grande casa di pietra con le persiane scrostate. Ad aprirvi è una vecchia signora con uno scialle nero: "Entrate, entrate, c\'è zuppa calda per tutti. Solo una cosa vi chiedo: quella lanterna non si spegne. Mai."' },
      { id: 'mezzanotte', luogo: 'Corridoi di Villa Ombrosa', tipo: 'interno', obiettivo: 'A mezzanotte la casa si sveglia: spade appese ai muri volano contro il gruppo. Appare Lucia e chiede del carillon della mamma.', png: 'Lucia, la bambina fantasma (dolce, triste, scompare quando ha paura)', indizi: 'nel camino della biblioteca c\'è la chiave della serra',
        incontro: [{ nome: 'Spada volante', numero: 2, gs: '1/4', pf: 17, ca: 17 }],
        leggi: 'Vi sveglia il silenzio: la pioggia si è fermata di colpo. Poi, da qualche parte al piano di sotto, il rintocco di un orologio. Dodici colpi. Le porte delle stanze si spalancano tutte insieme e lungo il corridoio i ritratti hanno gli occhi bagnati di lacrime. In fondo, una bambina in camicia da notte vi guarda: "Avete visto la mia mamma? Ha il mio carillon."' },
      { id: 'serra', luogo: 'Serra bruciata', tipo: 'aperto', obiettivo: 'Tra le rovine annerite della serra bisogna trovare il carillon. Se messa alle strette, Isotta confessa.', png: 'Isotta, se il gruppo la porta con sé', indizi: 'il carillon è sotto il vaso grande, intatto; le ceneri formano impronte di piedi piccoli',
        incontro: [{ nome: 'Ratto gigante', numero: 3, gs: '1/8', pf: 7, ca: 12 }],
        leggi: 'La serra è uno scheletro di ferro e vetri rotti. Le piante sono diventate carbone, ma l\'odore di fumo, dopo cinquant\'anni, è ancora lì. Tra le ceneri qualcosa squittisce. E per un attimo, alla luce della lanterna, vedete sulla cenere impronte di piedi nudi, piccoli, che girano in tondo intorno a un grande vaso.' },
      { id: 'cantina', luogo: 'Cantina di Villa Ombrosa', tipo: 'dungeon', obiettivo: 'L\'ombra dei servi blocca la porta della stanza di Lucia. Dopo lo scontro, far suonare il carillon libera la bambina e la casa.', png: 'Lucia; l\'Ombra (sussurra rancore, odia la luce)', indizi: 'la luce della lanterna indebolisce l\'Ombra',
        incontro: [{ nome: 'Ombra', numero: 1, gs: '1/2', pf: 16, ca: 12 }],
        tesoro: 'il cofanetto dei gioielli della famiglia (80 mo), la lanterna che non si spegne mai',
        leggi: 'Le scale della cantina sono umide e scivolose. In fondo, una porta dipinta di rosa, con un nome scritto in lettere infantili: LUCIA. Davanti alla porta il buio è più fitto, come se fosse fatto di qualcosa. E si muove. Una sagoma senza volto si stacca dal muro, e la fiamma della lanterna trema.' }
    ]
  },
  montagna: {
    titolo: 'Il Re sotto la Montagna', livelli: '3-5', tipo: 'seguito', seguito: 'torre',
    sinossi: 'Terzo capitolo, dopo "La miniera dei goblin" e "L\'ombra della Torre di Corvonero". L\'argento di Pietrarossa non è argento qualunque: è il sangue rappreso di un antico re dei nani, Durgan Barbadiferro, sepolto vivo sotto la montagna per un tradimento. Gli scavi lo hanno svegliato. La terra trema, i pozzi si riempiono di polvere d\'argento e i nani del clan Martelgrigio arrivano in armi a reclamare la tomba. Il gruppo deve scendere più in profondità di chiunque altro, scoprire la verità sul tradimento e decidere se dare al re riposo, vendetta o una seconda morte. Per personaggi di livello 3-5, due serate.',
    fazioni: [{ nome: 'Clan Martelgrigio', reputazione: -10, descrizione: 'nani di montagna, orgogliosi e diffidenti: considerano la tomba cosa loro' }, { nome: 'Villaggio di Pietrarossa', reputazione: 40, descrizione: 'ormai considera il gruppo di casa' }, { nome: 'Spiriti della Montagna', reputazione: 0, descrizione: 'gli antichi minatori del re, legati alla sua tomba' }],
    segreti: ['Re Durgan non fu tradito dai suoi nemici ma dal fratello Thrain, fondatore del clan Martelgrigio: la storia che il clan racconta da trecento anni è falsa.', 'La thane Hilda Martelgrigio lo sospetta e ha paura della verità: se la scopre davanti ai suoi guerrieri può scegliere l\'onore o la menzogna, a seconda di come il gruppo la tratta.', 'Brann, il nano liberato nel primo capitolo, è l\'ultimo discendente di Durgan senza saperlo: porta al collo la mezza moneta che apre il sigillo della tomba.', 'Il re non vuole distruggere nessuno: vuole che qualcuno dica la verità ad alta voce nella Sala degli Antenati. Se succede, si placa.', 'Nel Lago Cieco vive un basilisco cieco che i minatori antichi veneravano: non attacca chi attraversa in silenzio e senza luce.', 'La Forgia Spenta si può riaccendere con il martello di Brann: forgia un\'arma +1 per chi la merita, una sola volta.'],
    ricompensa: 'Un\'arma +1 dalla Forgia per un personaggio, 150 monete d\'oro a testa dal clan o dal villaggio, 700 PX a personaggio. Se il re trova pace, la montagna dona al gruppo il titolo di Amici della Pietra: i nani di tutta la regione li accolgono come fratelli.',
    scene: [
      { id: 'terremoto', luogo: 'Piazza di Pietrarossa', tipo: 'villaggio', obiettivo: 'Una scossa spacca la piazza. Dal pozzo sale polvere d\'argento, e dalla strada del nord arrivano trenta nani in armi con la thane Hilda. Bisogna evitare che villaggio e clan vengano alle mani.', png: 'Hilda Martelgrigio, thane del clan (dura, giusta, tormentata); Gerlinda la sindaca; Brann (spaventato: sente una voce che lo chiama per nome)', indizi: 'i nani parlano della Tomba del Re Tradito; Brann sogna da tre notti un vecchio con la barba di ferro; la sua mezza moneta è calda',
        leggi: 'Comincia con un bicchiere che trema sul tavolo. Poi tutta Pietrarossa sussulta come un animale che si sveglia: tegole che cadono, cani che ululano, e in mezzo alla piazza una crepa che si apre con un rumore di tuono. Dal pozzo sale una nuvola che luccica al sole: polvere d\'argento. Quando la terra si ferma, sentite un altro rumore, regolare, che viene dalla strada del nord. Stivali ferrati. Tanti.' },
      { id: 'discesa', luogo: 'Gallerie Antiche', tipo: 'dungeon', obiettivo: 'Sotto la miniera, la crepa ha aperto gallerie scavate dai nani di trecento anni fa. Trappole a contrappeso (Percezione CD 14), rune di avvertimento, e gli spiriti dei minatori che mettono alla prova chi scende.', png: 'Orm, spirito di un caposquadra (burbero, leale al re, fa tre domande su cosa cercano davvero)', indizi: 'le rune dicono "Qui giace chi fu venduto dal proprio sangue"; gli spiriti lasciano passare chi risponde con sincerità',
        incontro: [{ nome: 'Spettro minatore', numero: 3, gs: '1', pf: 22, ca: 13 }],
        leggi: 'Oltre l\'ultima galleria dei minatori di Pietrarossa, la roccia cambia. Le pareti diventano lisce, squadrate, coperte di rune che nessuno legge da tre secoli. L\'aria è ferma e fredda. Poi, in fondo al corridoio, si accende una luce azzurra: una lanterna, tenuta da una mano che non c\'è. E una voce roca dice, in un nanico antico che in qualche modo capite: "Chi scende? E perché?"' },
      { id: 'lago', luogo: 'Lago Cieco', tipo: 'grotta', obiettivo: 'Una caverna immensa con un lago nero. Si attraversa su una vecchia chiatta. Il basilisco cieco sente luci e rumori: in silenzio e al buio si passa senza combattere.', png: 'nessuno: solo l\'eco, e qualcosa di enorme che respira sott\'acqua', indizi: 'sulla riva, statue di pietra di minatori con le lanterne in mano: non sono statue; un\'incisione mostra figure che attraversano con gli occhi bendati',
        incontro: [{ nome: 'Basilisco cieco', numero: 1, gs: '3', pf: 52, ca: 15 }],
        leggi: 'La galleria finisce nel nulla. Davanti a voi si apre una caverna così grande che la luce delle torce non trova né il soffitto né l\'altra riva: solo acqua nera, immobile come vetro. Sulla sponda, una chiatta di legno annerito e una fila di statue di minatori, ognuna con la sua lanterna alzata, ognuna con la stessa espressione di sorpresa. Dall\'acqua sale una bolla. Poi un\'altra, più vicina.' },
      { id: 'forgia', luogo: 'Forgia Spenta', tipo: 'interno', obiettivo: 'La grande forgia reale, fredda da trecento anni. I guerrieri di Hilda, scesi da un altro passaggio, arrivano insieme al gruppo: confronto teso. Qui si trovano le prove del tradimento e, col martello di Brann, la forgia si può riaccendere.', png: 'Hilda Martelgrigio e i suoi; Brann; Varr, giovane nano fanatico che vuole chiudere la bocca agli estranei', indizi: 'nel registro di pietra della forgia l\'ultima commessa è una catena, ordinata da Thrain la notte prima della scomparsa del re',
        incontro: [{ nome: 'Guerriero Martelgrigio', numero: 3, gs: '1/2', pf: 16, ca: 16 }, { nome: 'Varr il fanatico', numero: 1, gs: '2', pf: 39, ca: 17 }],
        leggi: 'La Forgia dei Re è una cattedrale di ferro. Incudini grandi come carri, mantici alti come case, e in mezzo una fornace spenta dove la cenere è diventata pietra. Sulla parete, un registro inciso nella roccia: ogni arma, ogni corona, ogni nome. State ancora leggendo quando dall\'altro ingresso entrano le torce dei Martelgrigio. Hilda vi guarda, guarda il registro, e per un attimo sembra più vecchia di cento anni.' },
      { id: 'tomba', luogo: 'Sala degli Antenati', tipo: 'castello', obiettivo: 'Il sigillo si apre con la mezza moneta di Brann. Re Durgan è sveglio, incatenato al suo trono, furioso e stanco. Finale a scelta: dire la verità (pace), combatterlo, o lasciare che il clan lo sigilli di nuovo con una menzogna.', png: 'Re Durgan Barbadiferro (voce di valanga, dolore antico, ancora regale); Hilda; Brann, che scopre chi è', indizi: 'il re riconosce Brann dal sangue; se Hilda ammette il tradimento del suo antenato davanti ai guerrieri, le catene cadono da sole',
        incontro: [{ nome: 'Re Durgan Barbadiferro', numero: 1, gs: '5', pf: 110, ca: 18 }, { nome: 'Guardia d\'argento', numero: 2, gs: '1', pf: 30, ca: 16 }],
        tesoro: 'la corona di ferro di Durgan (se la dona lui: +1 ai tiri salvezza contro la paura), 400 monete d\'oro in lingotti antichi, la seconda metà della moneta di Brann',
        leggi: 'Le due metà della moneta si toccano con un suono di campana, e la porta di pietra si apre senza un cigolio. La Sala degli Antenati è piena di statue di re, tutte voltate verso un trono in fondo. Sul trono siede qualcuno. Catene d\'argento gli stringono i polsi, la barba grigia come ferro tocca terra, e quando alza la testa i suoi occhi sono due braci. La voce fa cadere polvere dal soffitto: "Trecento anni. E adesso mandano dei bambini."' }
    ]
  },
  ponte: {
    titolo: 'Il pedaggio dell\'ogre', livelli: '2-3', tipo: 'one-shot',
    sinossi: 'Avventura breve per una serata, che si può risolvere anche senza combattere. Sul Ponte Vecchio sul fiume Brunello un ogre di nome Brodo pretende un pedaggio da tutti: una pecora a carro. I mercanti di Borgo Guado sono disperati e la fiera d\'autunno è tra tre giorni. Ma Brodo è lì perché qualcuno gli ha rubato qualcosa.',
    fazioni: [{ nome: 'Mercanti di Borgo Guado', reputazione: 10, descrizione: 'mercanti e barcaioli, disperati per il ponte bloccato' }, { nome: 'Banda del Luccio', reputazione: -30, descrizione: 'banditi del fiume che vivono nel canneto' }],
    segreti: ['Brodo è un ogre giovane e poco sveglio: i banditi della Banda del Luccio gli hanno rubato la sua capra Bisa e gli hanno detto che l\'hanno mangiata i mercanti.', 'Il capobanda, Luccio, usa il pedaggio come distrazione: mentre tutti guardano il ponte, fa passare la sua merce di contrabbando sull\'altra riva.', 'Bisa è viva, legata nel covo dei banditi nel canneto.', 'Se Brodo riavrà Bisa diventa amico del gruppo e li aiuta contro i banditi.'],
    ricompensa: '30 monete d\'oro a testa dai mercanti (60 se Brodo resta vivo e il ponte torna libero), una barca a remi, 200 PX a personaggio; Brodo come amico, che una volta può sollevare o spaccare qualsiasi cosa per loro.',
    scene: [
      { id: 'borgo', luogo: 'Borgo Guado', tipo: 'villaggio', obiettivo: 'I mercanti raccontano dell\'ogre e chiedono aiuto. Qualcuno nota che i banditi del canneto sono stranamente ricchi ultimamente.', png: 'Marta la locandiera (schietta, ride forte); mastro Ugo il mercante (avaro, vuole l\'ogre morto)', indizi: 'i banditi pagano da bere con monete nuove; il pedaggio è cominciato il giorno dopo che una capra è sparita dal pascolo del vecchio Tommaso',
        leggi: 'Borgo Guado vive del ponte: carri, barche, mercanti che gridano i prezzi. Ma oggi la piazza è piena di carri fermi e di gente che litiga. Una locandiera grande e grossa vi viene incontro asciugandosi le mani sul grembiule: "Forestieri armati! Finalmente. C\'è un ogre sul ponte che si mangia le nostre pecore, e tra tre giorni c\'è la fiera."' },
      { id: 'ponteVecchio', luogo: 'Ponte Vecchio', tipo: 'aperto', obiettivo: 'Incontro con Brodo: trattativa, inganno o combattimento. Se il gruppo lo ascolta, scopre della capra rubata.', png: 'Brodo l\'ogre (lento, triste, ripete "Bisa... voi mangiato Bisa!")', indizi: 'Brodo ha una corda da capra legata al polso; sull\'altra riva si vedono barche che passano mentre lui è distratto',
        incontro: [{ nome: 'Brodo l\'ogre', numero: 1, gs: '2', pf: 59, ca: 11 }],
        leggi: 'Il Ponte Vecchio è di pietra, stretto e alto sull\'acqua che corre veloce. A metà, seduto di traverso come su una panca, c\'è un ogre. Ha in mano una clava grande come un albero e davanti un mucchio di ossa di pecora. Quando vi vede si alza, e il ponte trema: "Pagare! Una pecora! O... o Brodo arrabbia!" Ma ha gli occhi rossi, come se avesse pianto.' },
      { id: 'canneto', luogo: 'Covo nel canneto', tipo: 'foresta', obiettivo: 'Trovare il covo della Banda del Luccio, liberare Bisa e sconfiggere Luccio e i suoi. Brodo può aiutare se è diventato amico.', png: 'Luccio il capobanda (sbruffone, codardo quando perde); Bisa la capra (testarda, bela fortissimo)', indizi: 'le casse del contrabbando portano il marchio di un mercante di Borgo Guado: mastro Ugo era d\'accordo con i banditi',
        incontro: [{ nome: 'Bandito', numero: 3, gs: '1/8', pf: 11, ca: 12 }, { nome: 'Luccio il capobanda', numero: 1, gs: '1', pf: 32, ca: 15 }],
        tesoro: '90 monete d\'oro di contrabbando, 2 pozioni di guarigione, una mappa del fiume con i nascondigli dei banditi',
        leggi: 'Il canneto è alto più di un uomo e l\'acqua vi arriva alle caviglie. Seguendo le impronte arrivate a una radura: capanne su palafitte, barche cariche di casse e un falò. Intorno al fuoco, uomini che ridono e contano monete. E legata a un palo, una capra bianca che bela disperata.' }
    ]
  }
};
// Trofei della serata: a chi ha il numero più alto in ogni voce (almeno 1)
export const TROFEI = [['critici', 'Mano d\'oro', n => n === 1 ? '1 colpo critico' : `${n} colpi critici`], ['fallimenti', 'Nato sotto una cattiva stella', n => n === 1 ? '1 fallimento critico' : `${n} fallimenti critici`], ['danniSubiti', 'Muro vivente', n => n === 1 ? '1 danno incassato' : `${n} danni incassati`], ['cadute', 'Bacio del pavimento', n => n === 1 ? 'a terra una volta' : `a terra ${n} volte`], ['cure', 'Pellaccia', n => n === 1 ? '1 punto ferita recuperato' : `${n} punti ferita recuperati`], ['speso', 'Spendaccione', n => n === 1 ? '1 moneta spesa' : `${n} monete spese`], ['tiri', 'Lanciatore instancabile', n => n === 1 ? '1 dado tirato' : `${n} dadi tirati`, 10]]; // il quarto valore: quanti ne servono (un dado solo non fa un «instancabile»)
export function trofei(s, nomi) {
  const out = [];
  for (const [campo, titolo, motivo, minimo = 1] of TROFEI) {
    const [chi, v] = Object.entries(s || {}).filter(([id]) => id !== 'gruppo').map(([id, o]) => [id, o[campo] || 0]).sort((a, b) => b[1] - a[1])[0] || [];
    if (chi && v >= minimo) out.push({ titolo, chi: nomi[chi] || chi, motivo: motivo(v) });
  }
  return out;
}
// Cataloghi dei negozi (prezzi dell'SRD 5.1 in monete d'oro, arrotondati)
export const CATALOGHI = {
  emporio: [['Razioni (1 giorno)', 1], ['Corda (15 m)', 1], ['Torcia', 1], ['Zaino', 2], ['Otre', 1], ['Sacco a pelo', 1], ['Lanterna', 5], ['Olio (ampolla)', 1], ['Kit da guaritore', 5], ['Acciarino', 1], ['Chiodi da rocciatore (10)', 1], ['Rampino', 2]],
  fabbro: [['Pugnale', 2], ['Spada corta', 10], ['Spada lunga', 15], ['Ascia da battaglia', 10], ['Mazza', 5], ['Martello da guerra', 15], ['Lancia', 1], ['Arco corto', 25], ['Frecce (20)', 1], ['Scudo', 10], ['Armatura di cuoio', 10], ['Camicia di maglia', 50], ['Cotta di maglia', 75], ['Elmo', 10]],
  alchimista: [['Pozione di guarigione', 50], ['Antidoto', 50], ["Fuoco dell'alchimista", 50], ['Acqua santa', 25], ['Pozione di guarigione superiore', 150], ['Erbe medicinali', 5]],
  magia: [['Pergamena di Dardo incantato', 50], ['Pergamena di Cura ferite', 50], ['Pergamena di Scudo', 50], ['Bacchetta (focus arcano)', 10], ['Simbolo sacro', 5], ['Amuleto', 5], ['Libro degli incantesimi', 50]]
};
for (const k of Object.keys(CATALOGHI)) CATALOGHI[k] = CATALOGHI[k].map(([nome, prezzo]) => ({ nome, prezzo }));
export function tipoNegozio(nome) { const n = String(nome).toLowerCase(); return /fabbr|armaiol|armi|forgia/.test(n) ? 'fabbro' : /alchim|erbor|speziale|pozion|guaritor/.test(n) ? 'alchimista' : /mago|arcan|magic|incant|tempio/.test(n) ? 'magia' : 'emporio'; }
export function prezzoBase(nome) { for (const c of Object.values(CATALOGHI)) { const x = c.find(m => m.nome.toLowerCase() === String(nome).toLowerCase()); if (x) return x.prezzo; } return /pozione|pergamena/i.test(nome) ? 50 : /spada|ascia|martello|arco/i.test(nome) ? 10 : 2; }
// PX per personaggio per livello (facile, media, difficile, mortale) — SRD 5.1
export const SOGLIE_PX = [[25, 50, 75, 100], [50, 100, 150, 200], [75, 150, 225, 400], [125, 250, 375, 500], [250, 500, 750, 1100], [300, 600, 900, 1400], [350, 750, 1100, 1700], [450, 900, 1400, 2100], [550, 1100, 1600, 2400], [600, 1200, 1900, 2800], [800, 1600, 2400, 3600], [1000, 2000, 3000, 4500], [1100, 2200, 3400, 5100], [1250, 2500, 3800, 5700], [1400, 2800, 4300, 6400], [1600, 3200, 4800, 7200], [2000, 3900, 5900, 8800], [2100, 4200, 6300, 9500], [2400, 4900, 7300, 10900], [2800, 5700, 8500, 12700]];
export const BESTIARIO = [['Bandito', '1/8', 25, 11, 12], ['Goblin', '1/4', 50, 7, 15], ['Lupo', '1/4', 50, 11, 13], ['Scheletro', '1/4', 50, 13, 13], ['Zombi', '1/4', 50, 22, 8], ['Orco', '1/2', 100, 15, 13], ['Hobgoblin', '1/2', 100, 11, 18], ['Gnoll', '1/2', 100, 22, 15], ['Bugbear', '1', 200, 27, 16], ['Lupo crudele', '1', 200, 37, 14], ['Ragno gigante', '1', 200, 26, 14], ['Ogre', '2', 450, 59, 11], ['Ghoul', '1', 200, 22, 12], ['Orsogufo', '3', 700, 59, 13], ['Troll', '5', 1800, 84, 15], ['Giovane drago verde', '8', 3900, 136, 18], ['Giovane drago rosso', '10', 5900, 178, 18]];
export function incontroCasuale(budget) {
  const adatti = BESTIARIO.filter(b => b[2] <= budget); const b = adatti.length ? adatti[Math.floor(Math.random() * adatti.length)] : BESTIARIO[0];
  const numero = Math.max(1, Math.min(8, Math.floor(budget / (b[2] * 1.5))));
  return [{ nome: b[0], numero, gs: b[1], pf: b[3], ca: b[4] }];
}
export const d = n => 1 + Math.floor(Math.random() * n);
export function tesoroCasuale(gs) {
  const fascia = gs <= 4 ? 0 : gs <= 10 ? 1 : gs <= 16 ? 2 : 3;
  const oro = [() => (d(6) + d(6)) * 10, () => (d(6) + d(6) + d(6)) * 50, () => (d(6) + d(6) + d(6) + d(6)) * 250, () => (d(6) + d(6) + d(6) + d(6) + d(6)) * 1000][fascia]();
  const gemme = [['Agata', 10], ['Ematite', 10], ['Corniola', 50], ['Onice', 50], ['Ambra', 100], ['Perla nera', 500], ['Smeraldo', 1000], ['Diamante', 5000]];
  const magici = [['Pozione di guarigione', 'comune'], ['Pergamena di Dardo incantato', 'comune'], ['Pozione di arrampicata', 'comune'], ['Pozione di guarigione superiore', 'non comune'], ['Borsa conservante', 'non comune'], ['Arma +1', 'non comune'], ['Mantello di protezione', 'non comune'], ['Anello di protezione', 'raro'], ['Arma +2', 'raro'], ['Bacchetta delle palle di fuoco', 'raro']];
  const oggetti = [];
  for (let i = 0; i < d(2 + fascia); i++) { const g = gemme[Math.min(gemme.length - 1, Math.floor(Math.random() * (3 + fascia * 2)))]; oggetti.push(`${g[0]} (${g[1]} mo)`); }
  for (let i = 0; i < (Math.random() < 0.5 + fascia * 0.15 ? d(1 + fascia) : 0); i++) { const m = magici[Math.min(magici.length - 1, Math.floor(Math.random() * (4 + fascia * 2)))]; oggetti.push(`${m[0]} (${m[1]})`); }
  return { oro, oggetti };
}
export function pngCasuale() {
  const p = a => a[Math.floor(Math.random() * a.length)];
  return { nome: p(['Bruna', 'Aldo', 'Gerlinda', 'Tobia', 'Mirella', 'Corrado', 'Isotta', 'Brenno', 'Fiamma', 'Ulrico']) + ' ' + p(['Ventofreddo', 'Pietrascura', 'dal Molino', 'Mezzaluna', 'Barbagrigia', 'Corvonero']), razza: p(['umana', 'umano', 'nano', 'elfa', 'halfling', 'mezzorco', 'gnoma']), mestiere: p(['locandiere', 'fabbra', 'guardia', 'mercante', 'erborista', 'barcaiolo', 'sacerdotessa', 'cacciatore']), aspetto: p(['cicatrice sul sopracciglio', 'mani macchiate di inchiostro', 'grembiule sempre sporco', 'occhi chiarissimi', 'denti d\'oro']), tratto: p(['parla a voce bassissima', 'ride per niente', 'diffida degli stranieri', 'esagera ogni storia', 'conta sempre le monete']), segreto: p(['deve soldi alla gilda dei ladri', 'è una spia del barone', 'nasconde un fratello ricercato', 'ha visto il mostro della palude', 'è di sangue nobile']), battuta: p(['"Non è un buon momento per fare domande."', '"Se pagate, parlo."', '"Siete nuovi da queste parti, eh?"', '"Ho una storia per voi, ma vi costerà."']) };
}
// "Goblin 2", "goblin arciere" -> "goblin arciere"; umanoidi e orchi usano le figure LPC
export const UMANOIDI = /bandit|brigant|guardi|soldat|cultist|mago|strega|ladro|assassin|cavalier|mercenar|predon|pirat|negromant|sacerdot|capitan|stregon|goblin|orco|orchi|hobgoblin|bugbear|drow|elfo oscuro/;
export function nomeMostro(n) { return testo(n, 40).toLowerCase().replace(/[^a-zà-ù ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
// Eventi stagionali del mondo reale: il master li intreccia nella storia se ha senso
export function stagione() {
  const d = new Date(), m = d.getUTCMonth() + 1, g = d.getUTCDate();
  const ev = (m === 10 && g >= 20) || (m === 11 && g <= 2) ? 'notte delle ombre (Halloween): spiriti, maschere, zucche intagliate' : m === 12 || (m === 1 && g <= 6) ? 'feste d\'inverno (Natale): neve, luci, doni, banchetti' : m === 2 ? 'carnevale: maschere, scherzi, feste in piazza' : m === 8 && g >= 10 && g <= 20 ? 'Ferragosto: fiere d\'estate e caldo torrido' : null;
  return { mese: m, stagione: m <= 2 || m === 12 ? 'inverno' : m <= 5 ? 'primavera' : m <= 8 ? 'estate' : 'autunno', evento: ev };
}

// ---------- dadi ----------
export function tiraFormula(f, modo) {
  f = f.toLowerCase().replace(/\s+/g, '');
  const mt = f.match(/^(\d{0,2})d(4|6|8|10|12|20|100)([+-]\d{1,3})?$/);
  if (!mt) return null;
  const n = Math.min(20, Math.max(1, Number(mt[1] || 1))), facce = Number(mt[2]), mod = Number(mt[3] || 0);
  const lancia = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return 1 + (a[0] % facce); };
  let dadi = Array.from({ length: n }, lancia), scartati = [];
  if (facce === 20 && n === 1 && (modo === 'vantaggio' || modo === 'svantaggio')) {
    const altro = lancia();
    const tieni = modo === 'vantaggio' ? Math.max(dadi[0], altro) : Math.min(dadi[0], altro);
    scartati = [dadi[0] === tieni ? altro : dadi[0]]; dadi = [tieni];
  }
  const totale = dadi.reduce((a, b) => a + b, 0) + mod;
  return { formula: `${n > 1 ? n : ''}d${facce}${mod ? (mod > 0 ? '+' : '') + mod : ''}`, dadi, scartati, mod, totale, modo: scartati.length ? modo : null, critico: facce === 20 && n === 1 && dadi[0] === 20, fallimento: facce === 20 && n === 1 && dadi[0] === 1 };
}

// Calendario di gioco: stagioni di 30 giorni, settimane di 7 giorni, una festa per stagione (la stessa regola è in app-regia.js, per lo schermo)
export const STAGIONI = ['primavera', 'estate', 'autunno', 'inverno'];
export const GIORNI_SETTIMANA = ['Giorno della Luna', 'Giorno del Fuoco', 'Giorno dell\'Acqua', 'Giorno del Vento', 'Giorno della Terra', 'Giorno delle Stelle', 'Giorno del Sole'];
export const FESTE = { primavera: [15, 'Festa dei Fiori'], estate: [20, 'Torneo d\'Estate'], autunno: [10, 'Festa del Raccolto'], inverno: [25, 'Festa del Ghiaccio'] };
export function dataGioco(cal) {
  if (!cal) return null;
  const g = cal.giorno || 1, gs = g - (cal.inizioStagione || 1) + 1, [gf, festa] = FESTE[cal.stagione] || [0, ''];
  return { settimana: GIORNI_SETTIMANA[(g - 1) % 7], giornoStagione: gs, festa: gf === gs ? festa : null, prossimaFesta: gf > gs ? { nome: festa, tra: gf - gs } : null };
}

// chi si incontra lungo la strada nei viaggi a tappe (SRD): il numero cresce con il livello del gruppo
export const INCONTRI_VIAGGIO = [{ nome: 'Lupo', numero: 2, gs: '1/4', pf: 11, ca: 13 }, { nome: 'Bandito', numero: 3, gs: '1/8', pf: 11, ca: 12 }, { nome: 'Goblin', numero: 3, gs: '1/4', pf: 7, ca: 15 }, { nome: 'Orso bruno', numero: 1, gs: '1', pf: 34, ca: 11 }, { nome: 'Ragno gigante', numero: 1, gs: '1', pf: 26, ca: 14 }, { nome: 'Hobgoblin', numero: 2, gs: '1/2', pf: 11, ca: 18 }];

// ---------- animali che crescono: livello, punti e trucchi imparati (metà dei PX del padrone, più l'addestramento) ----------
export const PX_ANIMALE = [0, 100, 300, 700, 1500]; // soglie dei livelli 2-5
export const TRUCCHI = {
  cane: ['Fiuta le tracce: vantaggio per seguire una pista', 'Riporta: va a prendere un oggetto lontano', 'Guardia: di notte nessuno sorprende il gruppo', 'Morso che atterra: il nemico morso cade a terra'],
  lupo: ['Segue le tracce: vantaggio per seguire una pista', 'Ululato: le bestie piccole scappano', 'Attacco in coppia: vantaggio quando attacca insieme al padrone', 'Morso che atterra: il nemico morso cade a terra'],
  falco: ['Esplora dall\'alto: avvisa dei pericoli sulla strada', 'Porta messaggi', 'Picchiata: un nemico ha svantaggio al prossimo attacco', 'Occhio lontano: vede chi arriva da chilometri'],
  gatto: ['Passa inosservato: entra dove nessuno lo vede', 'Sente gli spiriti: avvisa delle presenze invisibili', 'Piccolo ladro: porta via un oggetto leggero', 'Sette vite: una volta per avventura scampa alla morte'],
  cavallo: ['Galoppo: i viaggi durano meno', 'Non si spaventa: niente paura in battaglia', 'Calcio: 1d6 danni a chi gli sta dietro', 'Porta due persone'],
  pony: ['Piede sicuro: sentieri di montagna senza rischi', 'Porta carichi', 'Non si spaventa', 'Trova la strada di casa'],
  mulo: ['Porta carichi pesanti', 'Piede sicuro', 'Testardo: non si spaventa mai', 'Trova l\'acqua nel deserto'],
  corvo: ['Imita voci', 'Porta messaggi', 'Gazza ladra: ruba oggetti luccicanti', 'Spia dall\'alto: racconta cosa ha visto']
};
// aggiunge punti all'animale; a ogni livello nuovo più punti ferita e un trucco: torna l'elenco dei trucchi imparati
export function cresciAnimale(a, px) {
  a.livello = a.livello || 1; a.px = Math.max(0, (a.px || 0) + Math.round(px)); a.trucchi = a.trucchi || [];
  const imparati = [];
  while (a.livello < 5 && a.px >= PX_ANIMALE[a.livello]) {
    a.livello++; a.pfMax = (a.pfMax || a.pf || 1) + ((COMPAGNI_ANIMALI[a.specie]?.pf || 4) >= 10 ? 5 : 2); a.pf = a.pfMax;
    const t = (TRUCCHI[a.specie] || [])[a.trucchi.length]; if (t) { a.trucchi.push(t); imparati.push(t); }
  }
  return imparati;
}

// ---------- casa del gruppo che cresce: casa, locanda, rocca (la rendita entra nel tesoro comune a ogni nuova serata) ----------
export const LIVELLI_BASE = [{ nome: 'Casa', prezzo: 500, rendita: 0 }, { nome: 'Locanda', prezzo: 1000, rendita: 40, bonus: 'gli avventori pagano: 40 mo nel tesoro comune a ogni nuova serata' }, { nome: 'Rocca', prezzo: 2500, rendita: 100, bonus: 'una fortezza tutta vostra: 100 mo a ogni nuova serata e il rispetto di tutta la regione' }];

// ---------- rompicapi da toccare: leve, rune, serrature; ogni errore fa scattare la trappola ----------
export const RUNE = [['☉', 'Sole', 'ciò che sorge a est'], ['☽', 'Luna', 'la signora della notte'], ['✶', 'Stella', 'la guida dei marinai'], ['♁', 'Terra', 'ciò che calpestate'], ['♆', 'Mare', 'l\'acqua che non si può bere']];
export const TRAPPOLE = { dardi: { nome: 'dardi avvelenati', danno: '2d4', car: 'des' }, fulmine: { nome: 'scarica di fulmini', danno: '2d6', car: 'des' }, gas: { nome: 'gas soffocante', danno: '1d8', car: 'cos' }, fossa: { nome: 'botola nel pavimento', danno: '2d6', car: 'des' }, lame: { nome: 'lame rotanti', danno: '2d8', car: 'des' } };
const ORD = ['prima', 'seconda', 'terza', 'quarta'], COSE = { 1: 'degli occhi di un ciclope', 2: 'delle ali di un pipistrello', 3: 'dei lati di un triangolo', 4: 'delle zampe di un cavallo', 5: 'delle dita di una mano', 6: 'delle zampe di un insetto', 7: 'dei giorni della settimana', 8: 'delle zampe di un ragno' };
const caso = a => a[Math.floor(Math.random() * a.length)], mescola = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
export function nuovoRompicapo(tipo, trappola) {
  tipo = ['leve', 'rune', 'serratura'].includes(tipo) ? tipo : caso(['leve', 'rune', 'serratura']);
  const tr = TRAPPOLE[trappola] ? trappola : caso(Object.keys(TRAPPOLE));
  let soluzione, indizi;
  if (tipo === 'leve') {
    // quattro leve su o giù: frasi vere sulla soluzione, aggiunte finché resta una sola combinazione possibile
    do soluzione = [0, 1, 2, 3].map(() => Math.random() < 0.5); while ([0, 4].includes(soluzione.filter(Boolean).length));
    const su = soluzione.filter(Boolean).length, rel = [];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) rel.push({ t: `La ${ORD[i]} e la ${ORD[j]} leva stanno ${soluzione[i] === soluzione[j] ? 'nella stessa posizione' : 'in posizioni opposte'}.`, f: c => (c[i] === c[j]) === (soluzione[i] === soluzione[j]) });
    const frasi = [{ t: su === 1 ? 'Una sola leva è alzata.' : su === 3 ? 'Una sola leva è abbassata.' : 'Due leve sono alzate e due abbassate.', f: c => c.filter(Boolean).length === su }, ...mescola(rel), ...[0, 1, 2, 3].map(i => ({ t: `La ${ORD[i]} leva è ${soluzione[i] ? 'alzata' : 'abbassata'}.`, f: c => c[i] === soluzione[i] }))];
    let resto = [...Array(16)].map((_, n) => [0, 1, 2, 3].map(i => !!(n >> i & 1))); indizi = [];
    for (const fr of frasi) { if (resto.length === 1) break; const nuovo = resto.filter(fr.f); if (nuovo.length < resto.length) { indizi.push(fr.t); resto = nuovo; } }
  } else if (tipo === 'rune') {
    soluzione = mescola([0, 1, 2, 3, 4]).slice(0, 3);
    indizi = [`Prima ${RUNE[soluzione[0]][2]}, poi ${RUNE[soluzione[1]][2]}, infine ${RUNE[soluzione[2]][2]}.`];
  } else {
    soluzione = [0, 1, 2].map(() => 1 + Math.floor(Math.random() * 8));
    indizi = soluzione.map((n, i) => { const k = 1 + Math.floor(Math.random() * 5), modi = [`il numero ${COSE[n]}`, `la metà di ${n * 2}`, `${n + k} meno ${k}`]; return `La ${ORD[i]} cifra è ${caso(modi)}.`; });
  }
  return { tipo, trappola: tr, soluzione, indizi, tentativi: 0, t: Date.now() };
}
export function rompicapoGiusto(r, mosse) {
  if (!r || !Array.isArray(mosse) || mosse.length !== r.soluzione.length) return false;
  return r.soluzione.every((x, i) => r.tipo === 'leve' ? !!mosse[i] === x : Number(mosse[i]) === x);
}

// ---------- torneo tra i personaggi: prove a punti, con due sfidanti del posto (si gioca anche in solitaria) ----------
export const PROVE_TORNEO = [{ nome: 'Tiro con l\'arco', car: 'des', icona: '🏹' }, { nome: 'Braccio di ferro', car: 'for', icona: '💪' }, { nome: 'Sfida di indovinelli', car: 'int', icona: '🦉' }, { nome: 'Gara di resistenza', car: 'cos', icona: '🍺' }, { nome: 'Gara di eloquenza', car: 'car', icona: '🎭' }, { nome: 'Caccia al cervo bianco', car: 'sag', icona: '🦌' }];
export const SFIDANTI = [{ nome: 'Brenna la Rossa', bonus: 3 }, { nome: 'Gorm il Muto', bonus: 2 }, { nome: 'Lisandro Manisvelte', bonus: 4 }, { nome: 'Nonna Ortensia', bonus: 1 }, { nome: 'Ser Baldovino', bonus: 3 }, { nome: 'Kira dei Boschi', bonus: 2 }];
export function nuovoTorneo(n = 4) { return { prove: mescola(PROVE_TORNEO).slice(0, Math.max(2, Math.min(6, n))), sfidanti: mescola(SFIDANTI).slice(0, 2), round: 0, tiri: [{}], punti: {}, t: Date.now() }; }
// punti del giro: 3 al primo, 2 al secondo, 1 al terzo (a pari merito gli stessi punti)
export function puntiGiro(tiri) {
  const ord = [...new Set(Object.values(tiri).map(x => x.tot))].sort((a, b) => b - a), punti = {};
  for (const [chi, x] of Object.entries(tiri)) punti[chi] = [3, 2, 1][ord.indexOf(x.tot)] || 0;
  return punti;
}

// ---------- caccia al tesoro di riserva (senza IA): indizi presi dal nome e dal tipo del luogo ----------
const POSTI_TESORO = [['Grotta del Pescatore', 'grotta'], ['Torre Mozza', 'torre'], ['Collina dei Tre Ulivi', 'collina'], ['Rovine di Valfosca', 'rovine'], ['Bosco del Lupo Grigio', 'bosco'], ['Faro Spento', 'faro']];
export function cacciaDiRiserva(conosciuti, attuale, livello = 1) {
  const altri = (conosciuti || []).filter(l => l?.nome && l.nome !== attuale);
  const [nome, tipo] = altri.length && Math.random() < 0.6 ? (l => [l.nome, l.tipo || 'luogo'])(caso(altri)) : caso(POSTI_TESORO);
  const nascosto = nome.replace(/[aeiouàèéìòù]/gi, '_').split('').join(' ');
  return { luogo: nome, indizi: [`Il tesoro è sepolto in un posto di tipo «${tipo}».`, `Il nome del posto ha ${nome.split(/\s+/).length} ${nome.split(/\s+/).length === 1 ? 'parola' : 'parole'} e comincia con «${nome[0]}».`, `Il nome, senza vocali: ${nascosto}`], oro: 40 + Math.floor(Math.random() * 60) * Math.max(1, livello), oggetto: caso(['Bussola d\'argento', 'Anello del marinaio', 'Pozione di guarigione superiore', 'Mantello di protezione', 'Gemma di luce']) };
}

// ---------- avventure scritte da voi: si controllano e si accorciano prima di salvarle o importarle ----------
export function avventuraValida(a, autore) {
  if (!a || typeof a !== 'object') return null;
  const nemici = s => String(s || '').split(',').map(x => x.trim().match(/^(\d+)?\s*[x×]?\s*(.+)$/i)).filter(Boolean).map(m => ({ numero: Math.max(1, Math.min(8, Number(m[1]) || 1)), nome: testo(m[2], 40) })).filter(x => x.nome).slice(0, 4);
  const scene = (Array.isArray(a.scene) ? a.scene : []).slice(0, 12).map((s, i) => ({ id: 's' + (i + 1), luogo: testo(s?.luogo, 60).trim(), tipo: testo(s?.tipo, 30) || undefined, leggi: testo(s?.leggi, 1200), obiettivo: testo(s?.obiettivo, 300), png: testo(s?.png, 200), indizi: testo(s?.indizi, 300), incontro: Array.isArray(s?.incontro) ? nemici(s.incontro.map(n => `${n.numero || 1} ${n.nome}`).join(',')) : nemici(s?.nemici), tesoro: testo(s?.tesoro, 200) || null })).filter(s => s.luogo && (s.leggi || s.obiettivo));
  for (const s of scene) if (!s.incontro.length) s.incontro = null;
  const titolo = testo(a.titolo, 80).trim(); if (!titolo || !scene.length) return null;
  return { titolo, sinossi: testo(a.sinossi, 600), livelli: testo(a.livelli, 10) || '1-5', tipo: 'scritta', scene, segreti: (Array.isArray(a.segreti) ? a.segreti : String(a.segreti || '').split('\n')).map(x => testo(x, 200).trim()).filter(Boolean).slice(0, 8), ricompensa: testo(a.ricompensa, 200), autore: testo(autore || a.autore, 40) };
}

// ---------- feste delle stagioni: ogni festa del calendario porta una missione speciale (d'estate anche il torneo) ----------
export const EVENTI_STAGIONE = {
  primavera: { titolo: 'Il fiore che canta', descrizione: 'Alla Festa dei Fiori vince chi porta il fiore più raro dei dintorni: si dice che nel bosco ne cresca uno che canta.', ricompensa: 'corona di fiori e 50 mo' },
  estate: { titolo: 'Il campione d\'estate', descrizione: 'Al Torneo d\'Estate arrivano campioni da tutta la regione: iscrivetevi e battete i migliori.', ricompensa: 'nastro d\'oro del campione', torneo: true },
  autunno: { titolo: 'Il carro del raccolto', descrizione: 'Alla Festa del Raccolto il carro con il grano del villaggio è sparito nella notte: ritrovatelo prima del banchetto.', ricompensa: 'posto d\'onore al banchetto e 80 mo' },
  inverno: { titolo: 'Le statue di ghiaccio', descrizione: 'Alla Festa del Ghiaccio si scolpiscono statue sul lago gelato, ma qualcuno di notte le distrugge: scoprite chi è.', ricompensa: 'fiocco d\'argento (+1 ai tiri salvezza contro il freddo) e 60 mo' }
};

// ---------- giornale del regno di riserva (senza IA): le imprese della serata viste dalla gente ----------
export function giornaleDiRiserva(ev) {
  const nemici = [...new Set(ev.filter(d => / è sconfitto/.test(d.testo)).map(d => nomeBase(d.testo.replace(/ è sconfitto\.?$/, ''))))];
  const luoghi = [...new Set(ev.filter(d => d.tipo === 'luogo').map(d => d.testo.replace(/^.*?: /, '').replace(/\.$/, '')))];
  const imprese = ev.filter(d => /trova il tesoro|Vince il torneo|risolve il rompicapo|Missione completata|vince il duello/.test(d.testo)).map(d => d.testo.replace(/^🏆 /, ''));
  const articoli = [];
  if (nemici.length) articoli.push({ titolo: nemici.length === 1 ? `Sconfitto ${nemici[0]}!` : `${nemici.length} nemici sconfitti!`, testo: `In città si racconta di avventurieri che hanno battuto ${nemici.slice(0, 4).join(', ')}. Nelle taverne non si parla d'altro.` });
  if (luoghi.length) articoli.push({ titolo: 'Avventurieri in viaggio', testo: `Sono stati visti a ${luoghi.slice(0, 4).join(', ')}. Chi li ha incontrati giura che portano guai e fortuna insieme.` });
  for (const t of imprese.slice(0, 2)) articoli.push({ titolo: 'Ultim\'ora', testo: testo(t, 300) });
  if (!articoli.length) articoli.push({ titolo: 'Giornata tranquilla', testo: 'Nessuna grande notizia: i mercanti dicono che è la quiete prima della tempesta.' });
  return { testata: 'La Gazzetta del Regno', articoli: articoli.slice(0, 4), pettegolezzo: 'Si dice che qualcuno, in città, stia chiedendo proprio di voi.' };
}
// nome di base di un nemico ("Goblin 2" → "Goblin"), per le carte e per le rivincite
export const nomeBase = nome => String(nome || '').replace(/\s+\d+$/, '').trim();
