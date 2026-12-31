# Foto's toevoegen

Zet foto's in deze map. In de HTML van de pagina's staat op logische plekken een commentaar dat begint met `FOTO'S`, met een voorbeeld dat u kunt gebruiken.

## 1. Bereid de foto voor

- **Formaat:** JPG, of WebP voor kleinere bestanden. Geen HEIC: niet elke browser toont dat.
- **Bestandsnaam:** kleine letters, zonder spaties, bijvoorbeeld `scanner-melding.jpg`.
- **Bestandsgrootte:** maximaal 300 kB per foto.
- **Afmetingen:**

| Gebruik | Verhouding | Afmetingen |
| --- | --- | --- |
| Gewone foto (standaard) | 3:2 | 1200 x 800 |
| Staande foto of portret (`staand`) | 4:5 | 1200 x 1500 |
| Vierkant raster (`vierkant`) | 1:1 | 1200 x 1200 |

Heeft een foto een andere verhouding, dan snijdt de site de randen bij. Zorg dat het onderwerp in het midden staat.

## 2. Verwijder locatiegegevens (EXIF)

Foto's van een telefoon bevatten vaak de plek waar ze zijn gemaakt. Haal die gegevens weg **voordat** u de foto in de repo zet, want oude versies blijven in Git bewaard.

- Windows: rechtermuisknop op de foto, Eigenschappen, tabblad Details, **Eigenschappen en persoonlijke gegevens verwijderen**.
- Of open de foto op https://squoosh.app, verklein hem en sla hem opnieuw op. Controleer daarna in Windows bij Details of er geen GPS-gegevens meer staan.

Controleer bij schermafbeeldingen of er geen API-sleutels, saldo’s, accountnamen of rendementen in beeld zijn.

Controleer ook of er geen gezichten, adressen, wachtwoorden of schermen van klanten in beeld zijn, en vraag de klant om toestemming.

## 3. Zet de foto op de pagina

1. Zoek het commentaar in de HTML, bijvoorbeeld in `index.html`.
2. Verwijder de regel met `<!--` en de regel met `-->`.
3. Pas bestandsnaam, `alt`, bijschrift, `width` en `height` aan. Vul bij `width` en `height` de echte afmetingen in: dan verspringt de pagina niet bij het laden.

Losse foto met bijschrift:

```html
<figure class="foto">
  <img src="assets/fotos/scanner-melding.jpg" alt="Melding van de Crypto Scanner in Discord" width="1200" height="800" loading="lazy">
  <figcaption>Melding van de Crypto Scanner</figcaption>
</figure>
```

Fotoraster (herhaal `<figure>` per foto; gebruik `fotoraster vierkant` of `fotoraster staand` voor een andere verhouding):

```html
<div class="fotoraster">
  <figure>
    <img src="assets/fotos/gridbot-orders.jpg" alt="Lijst met koop- en verkooporders van de GridBot" width="1200" height="800" loading="lazy">
    <figcaption>Orders van de GridBot</figcaption>
  </figure>
</div>
```

Foto naast tekst (voeg `staand` toe voor een portret):

```html
<div class="foto-naast-tekst staand">
  <figure>
    <img src="assets/fotos/portret.jpg" alt="Portret van [naam]" width="1200" height="1500" loading="lazy">
  </figure>
  <div>
    <h2>Kop</h2>
    <p>Tekst</p>
  </div>
</div>
```

Op een pagina in een submap, zoals `risicos/index.html`, begint het pad met `../assets/fotos/`.

## 4. Schrijf de alt-tekst

De alt-tekst wordt voorgelezen aan bezoekers die de foto niet zien. Beschrijf in één zin wat er te zien is, zonder "foto van". Dus niet `IMG_2041` of `project`, maar `Melding van de Crypto Scanner in Discord`.
