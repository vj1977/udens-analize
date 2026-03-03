# Sontex Superaqua 1 vs. Apator Ultrimis NEO
### Tehniskais un aizsardzības pret manipulācijām salīdzinājums

*Sagatavots: 2026. gada marts | Annas Brigaderes iela 3, Rīga*

---

## Galvenās specifikācijas

| Parametrs | Superaqua 1 | Ultrimis NEO |
|:---|:---|:---|
| **Mērīšanas princips** | Mehānisks vienas strūklas, induktīvs sensors | Ultraskaņas 3D tranzīta laiks (W-Sonic) |
| **Kustīgas daļas** | Jā (turbīna) | Nav |
| **MID R-klase** | R500 H / R315 V (maks.) | **R2000** (4× augstāka) |
| **Minimālā plūsma (DN15)** | 1–2 l/h | **0,75 l/h** |
| **Baterijas kalpošanas laiks** | 15 gadi | 16 gadi |
| **Temperatūra** | **T90** (līdz 90°C) | T70 (līdz 70°C) |
| **IP / Spiediens** | IP68 / PN16 | IP68 / PN16 |
| **Sakari** | wM-Bus, LoRaWAN, NFC | wM-Bus, LoRaWAN, NFC |
| **Šifrēšana** | AES-128 | AES-128 |
| **Datu reģistrēšana** | 15 mēneši (mēneša dati) | **100 mēneši + 320 dienas (dienas dati)** |
| **EMC klase** | E1 | **E2** (augstāka imunitāte) |
| **DN izmēri** | DN13, DN15, DN20 | DN15–DN50 |
| **Svars (DN15)** | ~0,4 kg | ~0,31 kg (kompozīts) |
| **Uzstādīšana** | Vēlams horizontāli | **Jebkurā stāvoklī** (R1600 visās pozīcijās) |

> **Piezīme:** Superaqua 1 atbalsta T90 — būtiska priekšrocība karstā ūdens sistēmām virs 70°C.

---

## Aizsardzība pret manipulācijām

| Uzbrukuma veids | Superaqua 1 | Ultrimis NEO |
|:---|:---|:---|
| **Ārējie magnēti** | Samazināts risks (induktīvs sensors) + trauksme | **Imūns** — nav magnētisku komponenšu |
| **Pretplūsma** | Tiek konstatēta (trauksme) | **Imūns** — reģistrē tiešo/reverso plūsmu atsevišķi |
| **Zemas plūsmas zādzība** | 1–2 l/h slieksnis | **0,75 l/h** slieksnis |
| **Gaisa ievadīšana** | Var traucēt turbīnas darbību | "Nav ūdens" noteikšanas trauksme |
| **Fizisks apvedceļš** | Tikai patēriņa modeļa analīze | **Apvedplūsmas trauksme** (>Q4, 30 sek.) |
| **Pozīcijas maiņa** | R-klase samazinās, ja sasvērts | **Nav ietekmes** — R1600 jebkurā stāvoklī |
| **Cauruļvada aizsprostojums** | Var nobloķēt turbīnu | Minimāla ietekme — pilna šķērsgriezuma dizains |
| **NFC manipulācija** | Paroles aizsardzība (noklusējums: 0x1234) | **Drošības kredīti** — 40 mūža izmaiņas |

### Trauksmes iespējas

**Superaqua 1** — 8 trauksmes veidi: sistēmas kļūda, zems baterijas līmenis, manipulācija, radio kļūda, cauruļvada plīsums, noplūde, pārplūde, pretplūsma.

**Ultrimis NEO** — 12+ trauksmes veidi: reversā plūsma, maza noplūde, liela noplūde/apvedceļš, salizuma brīdinājums, Leģionellas brīdinājums, nav plūsmas (30 dienas), nav ūdens, zema baterija, korpusa atvēršana, magnētiskā manipulācija, pārkaršana, nulles plūsma. Nosūta **tūlītējas avārijas telegrammas** manipulācijas gadījumos.

---

## Precizitāte un ilgtermiņa veiktspēja

R-klases attiecība (Q3/Q1) nosaka, cik precīzi skaitītājs uztver visu reālo plūsmu diapazonu.

| Rādītājs | Superaqua 1 | Ultrimis NEO |
|:---|:---|:---|
| **Maks. R-klase** | R500 (horizontāli) | **R2000** |
| **Standarta piegāde** | R160 | R100 (konfigurējams līdz R800+) |
| **Pie R160, min. plūsma Q1** | 15,6 l/h | 15,6 l/h |
| **Pie R800, min. plūsma Q1** | N/A | **3,13 l/h** |
| **Precizitāte laika gaitā** | Pasliktinās (turbīnas nolietojums) | **Stabila** (nav kustīgu daļu) |
| **Paškalibēšana** | Nav | **Auto-Signal Leveling** (reizi nedēļā) |

Akadēmiskie pētījumi apstiprina mehānisko skaitītāju nolietojumu:
- Minimālā plūsma pieaug no ~7 l/h (jauns) līdz 40+ l/h pēc 9 gadiem *(Karadirek, 2023)*
- Jauni mehāniskie skaitītāji jau uzrāda par ~4% mazāk *(Arregui u.c., 2018)*
- Ultraskaņas skaitītājiem nav ar nolietojumu saistītas precizitātes zudumu

---

## Sertifikācijas

| Sertifikāts | Superaqua 1 | Ultrimis NEO |
|:---|:---:|:---:|
| **MID 2014/32/EU** | Jā | Jā |
| **OIML R49 / ISO 4064** | Jā | Jā |
| **ACS** (Francija) | Jā | Jā |
| **KTW/W270** (Vācija) | Jā | Jā |
| **DVGW** (Vācija) | — | Jā |
| **WRAS** (Lielbritānija) | — | Jā |
| **KIWA** (Nīderlande) | — | Jā |
| **SVGW** (Šveice) | Jā | — |
| **ÖVGW** (Austrija) | Jā | — |

Superaqua 1 ir spēcīgāks DACH reģiona segums. Ultrimis NEO aptver plašāku Eiropas tirgu.

---

## Darbības princips

**Superaqua 1:** Ūdens caur sprauslu iekļūst uz turbīnas ratu. Apgriezienu ātrums = plūsmas ātrums. Induktīvais sensors nosaka turbīnas rotāciju elektroniski (bez magnētiskā savienojuma), kas samazina magnētiskās krāpšanas risku salīdzinājumā ar tradicionālajiem modeļiem. Tomēr ir pakļauts gultņu nolietojumam, nosēdumu uzkrāšanai un gružu iedarbībai.

**Ultrimis NEO:** Divi pjezoelektriskie pārveidotāji raida ultraskaņas impulsus pa W-veida ceļu caur mērīšanas kameru. Tranzīta laika starpība starp pretplūsmas un līdzplūsmas impulsiem = plūsmas ātrums. Nav kustīgu daļu, nav šķēršļu plūsmas ceļā, nav nolietojuma. Auto-Signal Leveling kompensē pārveidotāju novecošanos.

---

## Uzstādīšanas ieteikumi

Abi skaitītāji ir novērtēti ar **U0/D0** — nav nepieciešami taisni cauruļvada posmi.

| Prasība | Superaqua 1 | Ultrimis NEO |
|:---|:---|:---|
| Orientācija | Vēlama horizontālā | Jebkura orientācija |
| Aktivizēšana | Automātiski pēc ~10L plūsmas | Automātiski pēc applūšanas + 6L plūsmas |
| Filtri nepieciešami | Nē | Nē |
| Pretplūsmas vārsts | Ārējais (ieteicams) | OCEAN pretplūsmas aizsargs (pēc izvēles) |

**Aizsardzības pret manipulācijām uzstādīšanas kontrolsaraksts:**
- Drošības plombas ar sērijas numuriem uz visiem savienojumiem
- Pretplūsmas vārsts lejpus skaitītāja
- Slēdzams skaitītāja skapītis ar apsaimniekotāja slēdzeni
- Nekavējoties nomainīt noklusēto NFC paroli (Superaqua 1: noklusējums 0x1234)
- Reģistrēt visus plombu sērijas numurus datu bāzē

---

## Secinājums

Abi skaitītāji ir sertificēti, uzticami instrumenti, kas piemēroti dzīvojamo māju ūdens uzskaitei.

**Superaqua 1 stiprās puses:**
- T90 karstā ūdens reitings (vienīgā iespēja virs 70°C)
- 15 gadu baterijas kalpošanas laiks
- SVGW/ÖVGW apstiprinājumi Šveices un Austrijas tirgiem
- Induktīvais sensors — ievērojami labāks par tradicionālajiem magnētiskā savienojuma skaitītājiem
- Pārbaudīta pieredze Latvijas daudzdzīvokļu mājās

**Ultrimis NEO stiprās puses:**
- Uz fizikas balstīta imunitāte pret magnētisko krāpšanu (nav magnētu, nav kustīgu daļu)
- R2000 metroloģiskais diapazons (4× augstāks)
- 0,75 l/h minimālā plūsma uztver mikropatēriņu
- Precizitāte laika gaitā nepasliktinās
- 100 mēnešu datu reģistrēšana
- Plašāks Eiropas sertifikāciju portfelis
- NFC drošības kredīti novērš elektronisko manipulāciju

Izvēle ir atkarīga no mājas prioritātēm. Karstā ūdens sistēmām virs 70°C Superaqua 1 ir viennozīmīga izvēle. Maksimālai mērīšanas precizitātei, aizsardzībai pret manipulācijām un ilgtermiņa bezapkopes darbībai Ultrimis NEO piedāvā ultraskaņas tehnoloģijai raksturīgās priekšrocības. Abi risinājumi efektīvi risina ūdens zudumu problēmu, ja tie uzstādīti ar drošības plombām un attālināto monitoringu.

---

*Avoti: Sontex Superaqua 1 datu lapa (ref. 24/11), Apator Ultrimis NEO datu lapa (ref. 2024.153.EN.G), Arregui u.c. (2018), Karadirek (2023), Monedero u.c. (2015), OIML R49-1:2013*
