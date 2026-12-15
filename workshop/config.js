/* ============================================================
   INSTELLINGEN VAN DE WORKSHOP (workshop.html)
   ------------------------------------------------------------
   Dit is het enige bestand dat je hoeft aan te passen als je
   een andere game wilt gebruiken. Verander alleen de tekst
   tussen de "aanhalingstekens" en laat komma's en haakjes staan.
   Gaat er iets mis? Dan toont de pagina een melding.
   ============================================================ */

window.WORKSHOP = {

  titel: "Repareer de game",

  /* 1. DE LEERLINGGAME die je aan het begin laat spelen.
        Plak hier de deellink (of alleen de code) uit MakeCode. */
  leerlinggame: {
    link: "https://arcade.makecode.com/S12888-65397-69069-62887",
    titel: "Penalty Shootout",
    maker: "een brugklasser van het Han Fortmann"
  },

  /* 2. DE STARTGAME die de leerlingen openen en repareren.
        Een bestand uit de map workshop, OF een deellink uit MakeCode:
        startgame: "https://arcade.makecode.com/S00000-00000-00000-00000",  */
  startgame: "workshop/start.mkcd",

  /* 3. DE REPARATIES (stap 3 op de pagina).
        Andere startgame? Pas dan ook deze teksten en plaatjes aan. */
  reparaties: [
    {
      titel: "Beloning: een punt erbij",
      tekst: "Sleep dit blok in het lege blauwe blok. Klikt het vast? Dan krijgt het kleur. Pak nu de pizza. Wat doet je score?",
      plaatje: "workshop/img/stap-score.png"
    },
    {
      titel: "Doel: steeds een nieuwe pizza",
      tekst: "Je score vliegt omhoog, want de pizza blijft liggen. Klik dit blok eronder. Nu springt de pizza steeds naar een andere plek.",
      plaatje: "workshop/img/stap-pizza.png"
    },
    {
      titel: "Gevaar: de klok tikt",
      tekst: "Klik ook dit blok eronder. Pak je niet binnen 3 seconden een pizza? Dan is het game over.",
      plaatje: "workshop/img/stap-klok.png"
    }
  ],
  eindplaatje: "workshop/img/klaar.png",

  /* 4. DE MODS waaruit leerlingen kiezen (stap 4 op de pagina). */
  mods: [
    {
      sterren: 1,
      titel: "Maak het moeilijker",
      tekst: "Verander de 3 bij <b>start aftellen</b> in een 2. Lukt het nog? Probeer ook eens 1.",
      plaatjes: []
    },
    {
      sterren: 1,
      titel: "Geen pizza, maar…",
      tekst: "Klik op het plaatje van de pizza en teken iets anders. Of kies een plaatje uit de galerij. Verander ook de achtergrondkleur.",
      plaatjes: []
    },
    {
      sterren: 2,
      titel: "Bouw een feestje",
      tekst: "Zet deze twee blokken onder <b>start aftellen</b>. Confetti staat bij <b>Scène</b>, het geluid bij <b>Muziek</b>. Kies bij het geluid <b>in background</b>.",
      plaatjes: ["workshop/img/mod-feest.png"]
    },
    {
      sterren: 2,
      titel: "Winnen bij 10 punten",
      tekst: "Pak <b>op score</b> bij <b>Info</b> en <b>game over</b> bij <b>Spel</b>. Zet het schuifje op WIN.",
      plaatjes: ["workshop/img/mod-winnen.png"]
    },
    {
      sterren: 3,
      titel: "Er zit een spook achter je aan",
      tekst: "Maak een nieuwe sprite van het type <b>Enemy</b> en laat hem je held volgen. Maak daarna een nieuw overlap-blok met <b>Enemy</b>. Raakt het spook je? Dan heb je verloren.",
      plaatjes: ["workshop/img/mod-spook-1.png", "workshop/img/mod-spook-2.png"]
    }
  ],

  /* 5. DE MISSIES VOOR THUIS (op de pagina en op de kaartjes). */
  thuismissies: [
    "Laat een vijand achter je held aan komen.",
    "Teken je eigen plaatjes en achtergrond.",
    "Laat iemand anders je game testen en maak hem beter."
  ],

  /* 6. UITWERKINGEN voor de docent. */
  uitwerkingen: [
    { titel: "Startgame (kapot)", bestand: "workshop/start.mkcd" },
    { titel: "Gerepareerd", bestand: "workshop/uitwerking-gerepareerd.mkcd" },
    { titel: "Mod: feestje", bestand: "workshop/uitwerking-feest.mkcd" },
    { titel: "Mod: winnen", bestand: "workshop/uitwerking-winnen.mkcd" },
    { titel: "Mod: spook", bestand: "workshop/uitwerking-spook.mkcd" }
  ]
};
