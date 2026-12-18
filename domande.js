/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Banca dati: Movimentazione manuale dei carichi (Titolo VI e Allegato XXXIII D.Lgs. 81/2008).
   Regola: in ogni domanda la risposta GIUSTA è sempre la prima; il programma mescola l'ordine. */
window.QUIZ = {
  titolo: "Movimentazione manuale dei carichi — Test",
  sottotitolo: "MMC · Titolo VI e Allegato XXXIII D.Lgs. 81/2008, norme ISO 11228",
  area: "sicurezza",
  etichettaArea: "Sicurezza",
  qualifica: "Formatore · Sicurezza sul lavoro",
  numeroDomande: 15,
  minuti: 20,
  soglia: 60,
  teoria: "teoria.html",
  nota: "Test didattico di autovalutazione: non sostituisce la formazione obbligatoria né la verifica finale del corso.",
  domande: [
    /* ===== Normativa ===== */
    { d: "Quale parte del D.Lgs. 81/2008 regola la movimentazione manuale dei carichi?",
      r: ["Il Titolo VI, con l'Allegato XXXIII", "Il Titolo IX", "Il Titolo IV", "Il Titolo X"],
      s: "Il Titolo VI (artt. 167-171) e l'Allegato XXXIII stabiliscono obblighi, fattori di rischio e norme tecniche di riferimento.",
      rif: "Titolo VI D.Lgs. 81/2008" },

    { d: "Che cosa si intende per «movimentazione manuale dei carichi»?",
      r: ["Le operazioni di sollevare, deporre, spingere, tirare, portare o spostare un carico a opera di uno o più lavoratori",
          "Solo il sollevamento di carichi oltre 25 kg",
          "Solo l'uso del carrello elevatore",
          "Solo lo spostamento di mobili"],
      s: "Rientrano anche spinta e traino, quando le caratteristiche del carico o le condizioni ergonomiche comportano rischi, soprattutto per la schiena.",
      rif: "Art. 167 D.Lgs. 81/2008" },

    { d: "Quali patologie mira a prevenire la normativa sulla MMC?",
      r: ["Le patologie da sovraccarico biomeccanico, in particolare quelle dorso-lombari",
          "Le malattie infettive",
          "I disturbi della vista",
          "Le allergie respiratorie"],
      s: "Il sovraccarico biomeccanico colpisce ossa, articolazioni, muscoli, tendini, nervi e vasi, soprattutto della colonna lombare.",
      rif: "Art. 167, comma 2 D.Lgs. 81/2008" },

    { d: "Qual è il primo obbligo del datore di lavoro sulla movimentazione manuale?",
      r: ["Evitarla, con misure organizzative o mezzi adeguati, in particolare attrezzature meccaniche",
          "Fornire a tutti una cintura lombare",
          "Assumere solo lavoratori robusti",
          "Pagare un'indennità per il lavoro pesante"],
      s: "Se non si può evitare, il datore di lavoro deve ridurre il rischio, valutarlo e organizzare i posti di lavoro in modo sicuro.",
      rif: "Art. 168 D.Lgs. 81/2008" },

    { d: "Quando la movimentazione manuale non si può evitare, il datore di lavoro deve:",
      r: ["Valutare il rischio, ridurlo, organizzare i posti di lavoro e sottoporre i lavoratori a sorveglianza sanitaria se necessario",
          "Lasciare che ogni lavoratore si organizzi da solo",
          "Limitarsi ad affiggere un cartello",
          "Far firmare ai lavoratori una dichiarazione di responsabilità"],
      s: "La valutazione segue le norme tecniche (ISO 11228) e tiene conto di tutti i fattori dell'Allegato XXXIII.",
      rif: "Art. 168, comma 2 D.Lgs. 81/2008" },

    { d: "Quali informazioni deve ricevere il lavoratore che movimenta carichi?",
      r: ["Il peso del carico, il lato più pesante se il contenuto è sbilanciato e il modo corretto di movimentarlo",
          "Solo il nome del cliente",
          "Solo il prezzo della merce",
          "Nessuna informazione specifica"],
      s: "Oltre all'informazione servono formazione e addestramento sulle corrette manovre.",
      rif: "Art. 169 D.Lgs. 81/2008" },

    { d: "Quali norme tecniche sono il riferimento per valutare la movimentazione manuale?",
      r: ["La serie ISO 11228 (parti 1, 2 e 3)", "Le norme sul rumore ISO 9612", "La norma sugli estintori UNI 9994", "Le norme sui ponteggi"],
      s: "ISO 11228-1 per sollevamento e trasporto, 11228-2 per traino e spinta, 11228-3 per i movimenti ripetitivi a bassi carichi.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Quale parte della ISO 11228 riguarda traino e spinta?",
      r: ["La ISO 11228-2", "La ISO 11228-1", "La ISO 11228-3", "Nessuna"],
      s: "La parte 2 fornisce i valori di forza raccomandati per spingere e tirare carrelli e oggetti.",
      rif: "Allegato XXXIII D.Lgs. 81/2008 · ISO 11228-2" },

    { d: "Quale parte della ISO 11228 riguarda i movimenti ripetitivi degli arti superiori con carichi leggeri?",
      r: ["La ISO 11228-3", "La ISO 11228-1", "La ISO 11228-2", "La ISO 9001"],
      s: "Per questi movimenti si usa spesso il metodo OCRA (indice o check-list).",
      rif: "Allegato XXXIII D.Lgs. 81/2008 · ISO 11228-3" },

    { d: "La sorveglianza sanitaria per chi movimenta carichi è:",
      r: ["Obbligatoria quando la valutazione dei rischi la rende necessaria", "Sempre vietata", "Facoltativa e a pagamento del lavoratore", "Prevista solo per chi ha più di 60 anni"],
      s: "Il medico competente esprime il giudizio di idoneità e può prescrivere limitazioni.",
      rif: "Art. 168, comma 2, lett. d) e art. 41 D.Lgs. 81/2008" },

    /* ===== Fattori di rischio (Allegato XXXIII) ===== */
    { d: "Quale di queste caratteristiche del carico aumenta il rischio?",
      r: ["Essere ingombrante, difficile da afferrare o in equilibrio instabile", "Avere maniglie comode", "Essere leggero e compatto", "Avere il peso indicato sulla confezione"],
      s: "L'Allegato XXXIII elenca le caratteristiche del carico che rendono la movimentazione pericolosa.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Perché un carico da tenere lontano dal corpo è più pericoloso?",
      r: ["Perché aumenta molto la forza che grava sulla colonna lombare (effetto leva)",
          "Perché si vede meglio",
          "Perché pesa di meno",
          "Non è più pericoloso"],
      s: "Più il carico è lontano dal tronco, più la schiena lavora come una leva sfavorevole.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Quale caratteristica dello sforzo fisico è un fattore di rischio?",
      r: ["Uno sforzo fatto con torsione del tronco o con un movimento brusco", "Uno sforzo distribuito tra le gambe", "Uno sforzo con il carico vicino al corpo", "Uno sforzo fatto con un ausilio meccanico"],
      s: "Torsioni, movimenti bruschi e posizioni instabili del corpo sovraccaricano la schiena.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Quale caratteristica dell'ambiente di lavoro aumenta il rischio di movimentazione?",
      r: ["Pavimento scivoloso o irregolare, spazio insufficiente, dislivelli", "Pavimento piano e pulito", "Ampio spazio libero", "Buona illuminazione"],
      s: "Anche temperatura, umidità e ventilazione inadeguate fanno parte dei fattori ambientali.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Quale esigenza dell'attività è un fattore di rischio?",
      r: ["Sforzi troppo frequenti o prolungati, con pause insufficienti o ritmo imposto", "Lavoro con pause regolari", "Distanze di trasporto brevi", "Ritmo deciso dal lavoratore"],
      s: "La frequenza e la mancanza di recupero aumentano il rischio anche con carichi non pesanti.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Quale fattore individuale può aumentare il rischio?",
      r: ["Scarsa idoneità fisica, abbigliamento o calzature inadeguati, formazione insufficiente", "Indossare scarpe antinfortunistiche adatte", "Aver ricevuto un buon addestramento", "Usare guanti con buona presa"],
      s: "L'Allegato XXXIII considera anche le caratteristiche del lavoratore e la sua preparazione.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    /* ===== Pesi di riferimento e NIOSH ===== */
    { d: "In condizioni ideali, qual è la massa di riferimento per un uomo adulto (18-45 anni)?",
      r: ["25 kg", "50 kg", "35 kg", "10 kg"],
      s: "È il valore di riferimento in condizioni ottimali: ogni condizione sfavorevole (distanza, altezza, torsione, frequenza) lo riduce.",
      rif: "ISO 11228-1" },

    { d: "In condizioni ideali, qual è la massa di riferimento per una donna adulta (18-45 anni)?",
      r: ["20 kg", "25 kg", "30 kg", "40 kg"],
      s: "Per i lavoratori più giovani o più anziani i valori di riferimento sono ancora più bassi (20 kg uomini, 15 kg donne).",
      rif: "ISO 11228-1 · tabella dei pesi di riferimento" },

    { d: "Che cosa sono i «25 kg» per un uomo adulto?",
      r: ["Un valore di riferimento in condizioni ideali, che si riduce quando le condizioni peggiorano",
          "Un peso che si può sempre sollevare, in qualsiasi condizione",
          "Il peso minimo da sollevare per lavorare in magazzino",
          "Un limite valido solo per le donne"],
      s: "Il metodo NIOSH calcola il peso raccomandato riducendo il valore di riferimento con i fattori delle condizioni reali.",
      rif: "ISO 11228-1 · metodo NIOSH" },

    { d: "Come si calcola il peso limite raccomandato (RWL) con il metodo NIOSH?",
      r: ["Moltiplicando il peso di riferimento per una serie di fattori che dipendono dalle condizioni del sollevamento",
          "Sommando il peso del lavoratore e quello del carico",
          "Dividendo il peso del carico per le ore lavorate",
          "Lo decide il lavoratore a sensazione"],
      s: "I fattori considerano altezza delle mani, distanza verticale, distanza orizzontale, torsione, frequenza e qualità della presa.",
      rif: "Metodo NIOSH · ISO 11228-1" },

    { d: "Come si calcola l'Indice di Sollevamento (LI) del metodo NIOSH?",
      r: ["Peso effettivamente sollevato diviso per il peso limite raccomandato (RWL)", "RWL diviso il peso sollevato", "Peso per frequenza", "Ore di lavoro per peso"],
      s: "Più l'indice è alto, più il sollevamento è rischioso.",
      rif: "Metodo NIOSH" },

    { d: "Che cosa significa un Indice di Sollevamento maggiore di 1?",
      r: ["Che il rischio è presente e servono interventi per ridurlo", "Che il sollevamento è perfettamente sicuro", "Che il lavoratore è molto allenato", "Che il carico è troppo leggero"],
      s: "Con indice fino a circa 0,85 la situazione è accettabile; tra 0,85 e 1 servono attenzione e formazione; sopra 1 bisogna intervenire.",
      rif: "Metodo NIOSH · ISO 11228-1" },

    { d: "Secondo il metodo NIOSH, a che altezza è ottimale avere le mani all'inizio del sollevamento?",
      r: ["Circa 75 cm da terra, all'altezza delle nocche con le braccia distese", "A terra", "Sopra la testa", "All'altezza delle spalle"],
      s: "Sollevare da terra o sopra le spalle riduce molto il peso raccomandato.",
      rif: "Metodo NIOSH" },

    { d: "Secondo il metodo NIOSH, quale distanza orizzontale tra mani e corpo è ottimale?",
      r: ["Circa 25 cm o meno", "Più di 60 cm", "Almeno 1 metro", "Non ha importanza"],
      s: "Ogni centimetro in più di distanza riduce il peso che si può sollevare in sicurezza.",
      rif: "Metodo NIOSH" },

    { d: "Una presa scarsa (carico senza maniglie, scivoloso o deformabile):",
      r: ["Riduce il peso raccomandato e aumenta il rischio", "Non influisce", "Aumenta il peso che si può sollevare", "Riguarda solo i carichi caldi"],
      s: "La qualità della presa è uno dei fattori del metodo NIOSH.",
      rif: "Metodo NIOSH" },

    { d: "Sollevare frequentemente lo stesso carico durante il turno:",
      r: ["Riduce il peso che si può sollevare in sicurezza", "Non ha effetti se il carico è leggero", "Aumenta la forza del lavoratore e quindi il limite", "Riguarda solo chi lavora di notte"],
      s: "Frequenza e durata dell'attività sono fattori del calcolo: più sollevamenti, peso raccomandato più basso.",
      rif: "Metodo NIOSH" },

    { d: "Quale metodo si usa spesso per valutare i movimenti ripetitivi degli arti superiori?",
      r: ["Il metodo OCRA", "Il metodo NIOSH", "Il metodo della fonometria", "Il metodo dell'audiometria"],
      s: "OCRA considera frequenza delle azioni, forza, posture, mancanza di recupero e fattori complementari.",
      rif: "ISO 11228-3" },

    /* ===== Tecnica corretta ===== */
    { d: "Come si solleva correttamente un carico da terra?",
      r: ["Ginocchia piegate, schiena dritta, carico vicino al corpo, sollevando con le gambe",
          "Gambe tese e schiena piegata in avanti",
          "Con uno strappo rapido",
          "A braccia tese, con il carico lontano dal corpo"],
      s: "Le gambe hanno muscoli molto più forti della schiena: devono essere loro a fare il lavoro.",
      rif: "Art. 169 D.Lgs. 81/2008 · formazione MMC" },

    { d: "Come vanno posizionati i piedi prima di sollevare un carico?",
      r: ["Leggermente divaricati, uno un po' più avanti dell'altro, vicino al carico", "Uniti e lontani dal carico", "Su una gamba sola", "Incrociati"],
      s: "Una base d'appoggio ampia dà equilibrio e permette di tenere il carico vicino.",
      rif: "Formazione MMC" },

    { d: "Mentre si trasporta un carico bisogna cambiare direzione. Come si fa?",
      r: ["Ruotando tutto il corpo spostando i piedi, senza torcere il busto", "Ruotando il busto con i piedi fermi", "Lanciando il carico nella nuova direzione", "Piegandosi di lato"],
      s: "La torsione del busto con il carico in mano è tra i movimenti più dannosi per i dischi intervertebrali.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Come si deposita correttamente un carico?",
      r: ["Con la stessa tecnica del sollevamento, al contrario: ginocchia piegate e schiena dritta", "Lasciandolo cadere", "Piegando la schiena a gambe tese", "Lanciandolo sul pallet"],
      s: "Anche l'abbassamento carica la schiena: va controllato con le gambe.",
      rif: "Formazione MMC" },

    { d: "Durante il trasporto, dove si tiene il carico?",
      r: ["Vicino al corpo, all'altezza dei fianchi, con le braccia piegate", "Sopra la testa", "Lontano dal corpo a braccia tese", "Su una spalla sola, piegandosi di lato"],
      s: "Il carico vicino al baricentro del corpo riduce lo sforzo di schiena e spalle.",
      rif: "Formazione MMC" },

    { d: "Sollevare carichi sopra l'altezza delle spalle è:",
      r: ["Da evitare, usando scale, pedane o ausili", "Consigliato perché si usano le braccia", "Obbligatorio per i carichi leggeri", "Indifferente"],
      s: "Con le braccia sopra le spalle aumentano il carico sulla colonna e il rischio per le spalle.",
      rif: "Metodo NIOSH · formazione MMC" },

    { d: "Prima di sollevare un carico sconosciuto è utile:",
      r: ["Verificarne il peso (anche spostandolo appena) e controllare che sia stabile e afferrabile",
          "Sollevarlo subito di scatto",
          "Chiedere al collega di lanciarlo",
          "Non serve alcuna verifica"],
      s: "Sapere quanto pesa e com'è distribuito il contenuto evita sorprese e movimenti bruschi.",
      rif: "Art. 169 D.Lgs. 81/2008" },

    { d: "Il carico pesa troppo per una persona. Che cosa si fa?",
      r: ["Si usa un ausilio meccanico o, se non c'è, si divide il carico o lo si solleva in due", "Lo si solleva comunque con uno strappo", "Lo si trascina per terra torcendo la schiena", "Lo si lascia dov'è senza dire niente"],
      s: "I mezzi meccanici vengono prima di tutto; il sollevamento in due è una soluzione da organizzare bene.",
      rif: "Art. 168 D.Lgs. 81/2008" },

    { d: "Come si solleva correttamente un carico in due persone?",
      r: ["Coordinandosi: una persona dà i comandi e ci si muove insieme", "Ognuno solleva quando vuole", "Uno solleva e l'altro tiene solo per bellezza", "Ruotando il busto in direzioni opposte"],
      s: "La capacità di due persone non è il doppio di una: serve coordinamento e il peso va comunque limitato.",
      rif: "Formazione MMC" },

    { d: "Tra spingere e tirare un carrello, che cosa è meglio in genere?",
      r: ["Spingere, mantenendo il corpo dietro al carrello e le braccia piegate", "Tirare camminando all'indietro", "Tirare con una mano sola", "È indifferente"],
      s: "Spingendo si vede la strada e si usa meglio il peso del corpo; la forza maggiore serve all'avvio.",
      rif: "ISO 11228-2" },

    { d: "Quale condizione rende più faticosa la spinta di un carrello?",
      r: ["Ruote rovinate, pavimento irregolare o in pendenza e carico eccessivo", "Ruote ben manutenute", "Pavimento liscio", "Carrello carico in modo equilibrato"],
      s: "La manutenzione delle ruote e dei pavimenti riduce molto le forze di spinta e traino.",
      rif: "ISO 11228-2" },

    { d: "A che cosa serve qualche minuto di riscaldamento muscolare a inizio turno?",
      r: ["A preparare muscoli e articolazioni e ridurre il rischio di stiramenti", "A nulla", "A sostituire gli ausili meccanici", "A poter sollevare carichi più pesanti del limite"],
      s: "Il riscaldamento aiuta, ma non sostituisce le misure tecniche e organizzative.",
      rif: "Formazione MMC" },

    { d: "Quali guanti sono indicati per movimentare carichi?",
      r: ["Guanti adatti al rischio, che proteggano le mani senza ridurre troppo la presa", "Guanti molto spessi e scivolosi", "Guanti di lattice monouso", "Nessun guanto, sempre"],
      s: "Guanti troppo spessi o scivolosi peggiorano la presa e aumentano lo sforzo.",
      rif: "Art. 77 D.Lgs. 81/2008" },

    { d: "Quale DPI protegge i piedi dalla caduta dei carichi movimentati?",
      r: ["Le scarpe antinfortunistiche con puntale", "Gli occhiali", "Il casco", "Gli otoprotettori"],
      s: "Il puntale protegge da schiacciamenti e urti; la suola antiscivolo riduce le cadute.",
      rif: "Art. 77 e Allegato VIII D.Lgs. 81/2008" },

    { d: "Le cinture lombari (fasce elastiche) sono una misura di prevenzione efficace?",
      r: ["No: non sostituiscono la valutazione, gli ausili e la tecnica corretta", "Sì, permettono di sollevare qualsiasi peso", "Sì, sono obbligatorie per legge", "Sì, eliminano il rischio"],
      s: "Possono dare una falsa sicurezza; la prevenzione si fa riducendo il carico e migliorando le condizioni.",
      rif: "Art. 168 D.Lgs. 81/2008" },

    /* ===== Misure di prevenzione ===== */
    { d: "Quale misura ha la priorità per ridurre il rischio da movimentazione manuale?",
      r: ["Usare ausili meccanici ed eliminare la movimentazione dove possibile", "Dare a tutti una fascia lombare", "Far lavorare più velocemente", "Affiggere un cartello di attenzione"],
      s: "Prima le misure tecniche e organizzative, poi formazione e addestramento.",
      rif: "Artt. 15 e 168 D.Lgs. 81/2008" },

    { d: "Quale di questi è un ausilio meccanico per la movimentazione?",
      r: ["Transpallet, carrello, sollevatore a ventose, tavolo elevabile", "Una corda legata in vita", "Un secchio", "Una scopa"],
      s: "Gli ausili riducono o eliminano lo sforzo manuale.",
      rif: "Art. 168 D.Lgs. 81/2008" },

    { d: "Dove conviene posizionare i carichi movimentati più spesso?",
      r: ["All'altezza tra i fianchi e le spalle", "A terra", "Sul ripiano più alto", "In fondo agli scaffali profondi"],
      s: "Così si evitano flessioni del busto e braccia alzate sopra le spalle.",
      rif: "Metodo NIOSH · organizzazione del posto di lavoro" },

    { d: "Un tavolo di lavoro regolabile in altezza serve a:",
      r: ["Adattare il piano alla statura del lavoratore ed evitare posture piegate", "Rendere più pesanti i carichi", "Decorare la postazione", "Nulla di utile"],
      s: "L'altezza corretta del piano riduce l'affaticamento di schiena, collo e spalle.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Perché si alternano le mansioni tra chi solleva e chi fa altri compiti?",
      r: ["Per ridurre la frequenza dei sollevamenti e dare tempo di recupero ai muscoli", "Per creare confusione", "Per rallentare il lavoro", "Per ridurre lo stipendio"],
      s: "La rotazione è una misura organizzativa che riduce l'esposizione di ciascuno.",
      rif: "Art. 168 D.Lgs. 81/2008" },

    { d: "Riportare il peso e il lato più pesante sui colli serve a:",
      r: ["Far sapere al lavoratore come afferrare e movimentare il carico", "Abbellire la confezione", "Calcolare le tasse", "Nulla"],
      s: "È un'informazione prevista dalla legge per chi movimenta il carico.",
      rif: "Art. 169 D.Lgs. 81/2008" },

    { d: "Dividere un carico pesante in più colli più leggeri:",
      r: ["Riduce il rischio per la schiena", "Aumenta sempre il rischio", "È vietato", "Non cambia nulla"],
      s: "Colli più leggeri e compatti si possono tenere vicini al corpo e afferrare meglio.",
      rif: "Art. 168 D.Lgs. 81/2008" },

    /* ===== Salute e categorie tutelate ===== */
    { d: "Quale disturbo è tipico della movimentazione manuale scorretta?",
      r: ["Lombalgia ed ernia del disco", "Ipoacusia", "Dermatite", "Congiuntivite"],
      s: "I disturbi dorso-lombari sono tra le malattie professionali più denunciate.",
      rif: "Art. 167 D.Lgs. 81/2008" },

    { d: "I movimenti ripetitivi delle mani e dei polsi possono causare:",
      r: ["Tendiniti, sindrome del tunnel carpale ed epicondilite", "Ipoacusia", "Asma", "Ustioni"],
      s: "Si prevengono con pause, rotazione delle mansioni, attrezzi ergonomici e posture corrette.",
      rif: "ISO 11228-3" },

    { d: "Una lavoratrice in gravidanza può essere addetta al sollevamento e trasporto di pesi?",
      r: ["No: è vietato durante la gravidanza e fino a sette mesi dopo il parto", "Sì, senza limiti", "Sì, fino al settimo mese", "Sì, se lo chiede lei"],
      s: "La legge sulla tutela della maternità vieta i lavori di sollevamento e trasporto pesi: la lavoratrice va spostata ad altre mansioni.",
      rif: "Art. 7 e Allegato A D.Lgs. 151/2001" },

    { d: "Un lavoratore ha forte mal di schiena durante il lavoro. Che cosa è corretto fare?",
      r: ["Fermarsi, segnalarlo al preposto e rivolgersi al medico competente", "Continuare a sollevare per non fermare il lavoro", "Prendere un antidolorifico e sollevare di più", "Non dirlo a nessuno"],
      s: "Un dolore ignorato può diventare un danno permanente; il medico competente valuta l'idoneità.",
      rif: "Artt. 20 e 41 D.Lgs. 81/2008" },

    { d: "Chi esprime il giudizio di idoneità alla mansione per chi movimenta carichi?",
      r: ["Il medico competente", "Il preposto", "Il collega più anziano", "Il fornitore degli ausili"],
      s: "Può esprimere idoneità, idoneità con limitazioni (ad esempio sul peso) o inidoneità.",
      rif: "Art. 41 D.Lgs. 81/2008" },

    { d: "Per i lavoratori più giovani (sotto i 18 anni) o più anziani (oltre i 45), i pesi di riferimento:",
      r: ["Sono più bassi di quelli degli adulti tra 18 e 45 anni", "Sono più alti", "Sono uguali", "Non esistono"],
      s: "La tabella di riferimento indica 20 kg per gli uomini e 15 kg per le donne di queste fasce d'età.",
      rif: "ISO 11228-1 · tabella dei pesi di riferimento" },

    { d: "Il lavoro notturno o a fine turno, con la stanchezza, influisce sulla movimentazione?",
      r: ["Sì: la fatica riduce attenzione e capacità di recupero e aumenta il rischio", "No, mai", "Solo per i carichi leggeri", "Migliora la forza"],
      s: "Pause adeguate e una buona organizzazione dei turni riducono il rischio.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    /* ===== Situazioni pratiche ===== */
    { d: "Un pallet è rotto e la merce sopra è instabile. Che cosa fai prima di movimentarlo?",
      r: ["Lo sistemi o lo sostituisci e rendi stabile il carico", "Lo sollevi comunque con attenzione", "Lo trascini velocemente", "Lo lasci a un collega"],
      s: "Un carico instabile può cadere o spostarsi all'improvviso, provocando movimenti bruschi.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Il pavimento è bagnato o oleoso nella zona in cui devi trasportare un collo. Che cosa fai?",
      r: ["Fai pulire o delimitare la zona e scegli un percorso sicuro prima di trasportare", "Passi correndo", "Trasporti il carico più in alto per vedere meglio", "Ignori il problema"],
      s: "Scivolare con un carico in mano significa cadere senza potersi proteggere.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Devi spostare un carico caldo, tagliente o sporco. Che cosa ti serve?",
      r: ["I DPI adatti al rischio, come guanti di protezione specifici", "Niente, basta fare in fretta", "Le mani nude per sentire meglio", "Solo gli occhiali da sole"],
      s: "I DPI devono essere scelti in base al rischio del carico, senza peggiorare la presa.",
      rif: "Art. 77 D.Lgs. 81/2008" },

    { d: "Il carico è più alto di te e copre la visuale durante il trasporto. Che cosa fai?",
      r: ["Usi un carrello o un ausilio, oppure ti fai aiutare: non si cammina senza vedere", "Cammini all'indietro guardando dietro", "Lo porti comunque", "Corri per fare prima"],
      s: "Trasportare senza vedere il percorso espone a inciampi, urti e cadute.",
      rif: "Formazione MMC" },

    { d: "Il collo è voluminoso ma leggero. È comunque un rischio?",
      r: ["Sì: un carico ingombrante si tiene lontano dal corpo, impedisce la vista e si afferra male", "No, conta solo il peso", "No, i carichi leggeri non sono mai un problema", "Solo se pesa più di 25 kg"],
      s: "L'ingombro è uno dei fattori di rischio dell'Allegato XXXIII, indipendentemente dal peso.",
      rif: "Allegato XXXIII D.Lgs. 81/2008" },

    { d: "Devi caricare dei colli dal pavimento su uno scaffale alto più volte al giorno. Qual è la soluzione migliore?",
      r: ["Riorganizzare il lavoro con ausili (transpallet elevabile, tavolo elevabile) ed evitare le altezze estreme", "Fare i sollevamenti più in fretta", "Usare una fascia lombare", "Farlo fare sempre allo stesso lavoratore"],
      s: "Sollevare da terra fino sopra le spalle combina i due fattori più sfavorevoli del metodo NIOSH.",
      rif: "Art. 168 D.Lgs. 81/2008 · metodo NIOSH" }
  ]
};
