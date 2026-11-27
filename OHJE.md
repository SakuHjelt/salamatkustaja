# Salamatkustaja – käyttöönotto

Peli koostuu kahdesta osasta:

1. **Sivusto** (nämä tiedostot) → GitHub Pagesiin, samalla tavalla kuin soundboard.
2. **Firebase-tietokanta** → välittää pelin tilan puhelimien välillä. Ilmainen.

Ilman Firebasea peli toimii testitilassa: sitä voi kokeilla tietokoneella avaamalla saman sivun usealle selainvälilehdelle, mutta eri puhelimet eivät näe toisiaan.

Tiedostot:

| Tiedosto | Mitä se on |
|---|---|
| `index.html` | Itse peli. Peruspakan sanat ovat tiedoston alussa kohdassa `BASE_DECK`. |
| `avatar.js` | Pikselipäägeneraattori |
| `scene.js` | Bussianimaatio |
| `config.js` | Firebase-asetukset (tämän ainoan tiedoston joudut muokkaamaan) |
| `sw.js`, `manifest.webmanifest`, kuvakkeet | Kotivalikkoon asentaminen |
| `database.rules.json` | Tietokannan säännöt, liitetään Firebaseen |

---

## Vaihe 1: Kokeile testitilassa (valinnainen, 2 min)

1. Lataa kaikki tiedostot uuteen GitHub-repoon, esim. nimellä `salamatkustaja`, ja laita GitHub Pages päälle (Settings → Pages → Branch: main → Save).
2. Avaa `https://<käyttäjänimi>.github.io/salamatkustaja/` tietokoneella 3–4 välilehteen.
3. Luo peli yhdessä välilehdessä ja liity koodilla muissa.

## Vaihe 2: Luo Firebase-projekti (n. 10 min)

1. Mene osoitteeseen **console.firebase.google.com** ja kirjaudu Google-tilillä.
2. **Create a project** → anna nimeksi esim. `salamatkustaja` → Google Analytics: voit kytkeä pois → Create.
3. Vasemmasta valikosta **Build → Realtime Database** → **Create Database**.
   - Sijainti: **Belgium (europe-west1)**
   - Valitse **Start in locked mode** → Enable.
4. Avaa välilehti **Rules**, poista sieltä kaikki ja liitä tilalle tiedoston `database.rules.json` sisältö → **Publish**.
5. Mene projektin asetuksiin (rataskuvake → **Project settings**) → alas kohtaan **Your apps** → klikkaa **</>** (Web).
   - Nimi esim. `salamatkustaja` → **Register app**. Firebase Hostingia ei tarvita.
6. Firebase näyttää koodinpätkän, jossa on `const firebaseConfig = { ... }`. Kopioi aaltosulkeiden sisältö.

## Vaihe 3: Kytke Firebase peliin

1. Avaa GitHubissa tiedosto `config.js` → kynäkuvake (Edit).
2. Korvaa rivi `export const FIREBASE_CONFIG = null;` näin:

```js
export const FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "...",
  databaseURL: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

   **Tarkista, että mukana on rivi `databaseURL`.** Jos se puuttuu Firebasen antamasta pätkästä, kopioi osoite Realtime Database -sivun yläreunasta (alkaa `https://` ja päättyy `firebasedatabase.app`).

3. **Commit changes**. Odota minuutti, että GitHub Pages päivittyy.

## Vaihe 4: Asenna puhelimiin

Jaa porukalle osoite `https://<käyttäjänimi>.github.io/salamatkustaja/`.

- **iPhone:** avaa Safarissa → Jaa-painike → **Lisää Koti-valikkoon**.

---

## Pelin kulku lyhyesti

1. Jokainen tekee hahmon ja kirjoittaa nimimerkin etusivulla. Hahmo ja nimi muistetaan seuraavalla kerralla.
2. Pelinvetäjä luo pelin, muut liittyvät koodilla (enintään 10 pelaajaa). Aulassa lisätään sanoja porukan pakkaan.
3. Jokainen avaa roolinsa: **matkustaja** näkee salaisen sanan, **salamatkustaja** ei.
4. Puhujan ruudulle tulee **VALMIS**-nappi. Vihjeen jälkeen hän painaa sitä ja vuoro siirtyy seuraavalle. Pelinvetäjä voi ohittaa puhujan.
5. Äänestys nimimerkkiä painamalla. Tasapelissä yksi uusintaäänestys tasoissa olevien kesken.
6. Eniten ääniä saanut kirjoittaa salaisen sanan. Muut äänestävät Hyväksy/Hylkää, enemmistö ratkaisee ja tasatilanne menee vastaajan hyväksi.
7. Bussianimaatio paljastaa lopputuloksen. Tulosruudussa voi äänestää huonon sanan pois pakasta.

## Hyvä tietää

- **Testitila-ilmoitus katoaa** etusivulta, kun Firebase on kytketty oikein. Jos näet virheilmoituksen, tarkista `config.js`.
- **Pelinvetäjä** voi poistaa pelaajan (aulassa nimen vierestä, pelin aikana Pelaajat-valikosta). Jos vetäjän puhelin sammuu, muille tulee painike "Ota pelinvetäjän rooli".
- **Sivun voi ladata uudelleen** kesken pelin: puhelin palaa samaan peliin samalla nimimerkillä.
- **Porukan pakka** on nimetty (oletus "oma"). Sama nimi = sama pakka joka pelissä. Huonoiksi äänestetyt sanat poistuvat siitä pysyvästi, myös peruspakan sanat.
- **Tietoturva:** tietokantasäännöt ovat avoimet, eli kuka tahansa, joka tietää sivun osoitteen ja tietokannan nimen, voisi teknisesti lukea pelit. Kaveriporukan peliin se riittää, mutta älä laita pakkaan mitään oikeasti salaista.
