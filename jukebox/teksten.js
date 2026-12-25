/* Vragen en stellingen voor Jukebox (zelfde lijsten als in Draaitafel). Eén tekst per regel. 18 = alleen bij 🌶️ 18+. */
const JT={
who:`
Wie van ons zingt dit het luidst onder de douche?
Wie van ons kent dit nummer woord voor woord?
Wie van ons danst hier het gekst op?
Wie van ons zou dit op een feestje aanvragen?
Wie van ons had dit vroeger op repeat?
Wie van ons zet dit stiekem op in de auto?
Wie van ons kent de dansjes van deze clip?
Wie van ons heeft hier ooit op geslowd?
Wie van ons zou dit als wekker gebruiken?
Wie van ons zou hier het eerst de dansvloer voor opgaan?
Wie van ons heeft hier een poster van gehad?
Wie van ons kent dit nummer helemaal niet?
Wie van ons zou dit zingen op karaoke?
Wie van ons zou dit draaien op zijn eigen trouwfeest?
Wie van ons zou bij dit nummer beginnen huilen?
Wie van ons zou dit nummer luid meeblèren in de file?
Wie van ons zou dit als beltoon hebben?
Wie van ons heeft hier ooit een playback op gedaan?
Wie van ons zou dit draaien als de schoonouders komen?
Wie van ons denkt dat dit nummer nieuw is?
Wie van ons zou hierop luchtgitaar spelen?
Wie van ons zou dit nummer kunnen neuriën in zijn slaap?
Wie van ons kent de artiest persoonlijk, denkt hij?
Wie van ons draait dit bij het stofzuigen?
Wie van ons zou dit op een begrafenis willen?
Wie van ons zou hier een tattoo van laten zetten?
Wie van ons zou dit nummer een 10 op 10 geven?
Wie van ons zou dit nummer een 1 op 10 geven?
Wie van ons heeft hier ooit een concert van bijgewoond?
Wie van ons zou als eerste de radio uitzetten bij dit nummer?
Wie van ons zou dit draaien om indruk te maken op een date?
Wie van ons kent de tekst verkeerd maar zingt toch mee?
Wie van ons wordt hier spontaan blij van?
Wie van ons zou dit draaien op zijn 80ste verjaardag?
Wie van ons heeft dit ooit als ringtone gehad?
Wie van ons zou dit nummer kiezen als opkomstmuziek?
Wie van ons danst hier als een opa op?
Wie van ons zou de clip van dit nummer nadoen?
Wie van ons zou hierop een TikTok maken?
Wie van ons kan dit nummer niet meer horen?
`.trim().split("\n"),
who18:`
Wie van ons heeft hier ooit op gezoend?
Wie van ons zou dit draaien in de slaapkamer?
Wie van ons heeft hier ooit dronken op gedanst?
Wie van ons zou dit draaien na een breuk?
Wie van ons heeft hier ooit een ex mee proberen terugwinnen?
Wie van ons zou hierop strippen?
Wie van ons belt na drie pinten de ex op dit nummer?
Wie van ons zou hier zijn kater mee wegzingen?
Wie van ons heeft hier ooit op een tafel gedanst?
Wie van ons zou dit op zijn eigen begrafenis willen?
Wie van ons heeft dit ooit gezongen in een taxi om 4 uur 's nachts?
Wie van ons zou hierop een lapdance geven?
Wie van ons heeft hier ooit op overgegeven?
Wie van ons zou dit draaien op een swingersfeestje?
Wie van ons heeft dit nummer op zijn sekslijst?
Wie van ons is hier ooit mee gedumpt?
Wie van ons zou dit draaien terwijl hij een lijk begraaft?
Wie van ons zou dit draaien op de rouwdienst van zijn baas?
Wie van ons kent dit nummer van een louche café?
Wie van ons heeft hier ooit een walk of shame op gedaan?
Wie van ons zou dit zingen als hij in de gevangenis zit?
Wie van ons zou hier een vrijgezellenfeest op verpesten?
Wie van ons zou dit opzetten om de buren te pesten om 3 uur 's nachts?
Wie van ons heeft hierop al eens iemand versierd?
Wie van ons zou dit draaien bij het lezen van het testament?
Wie van ons zou hierop naakt door de tuin rennen?
Wie van ons heeft dit nummer ooit gebruikt om iemand te verleiden?
Wie van ons zou hierop zijn midlifecrisis vieren?
Wie van ons zou dit draaien op de scheiding?
Wie van ons heeft hier ooit stiekem op gehuild na een date?
Wie van ons zou hierop dansen in een parenclub?
Wie van ons zou dit nummer kiezen als laatste wens?
Wie van ons heeft hier ooit op gezoend met de verkeerde?
Wie van ons draait dit als de kinderen eindelijk slapen?
Wie van ons zou dit opzetten op de begrafenis van de schoonmoeder?
Wie van ons zou hierop een striptease voor de buren doen?
Wie van ons zou hier zijn eerste keer op beleefd hebben?
Wie van ons zou hierop dronken de verkeerde naam roepen?
Wie van ons kent dit nummer van de achterbank van een auto?
Wie van ons zou dit draaien op de vrijgezellenavond van zijn ex?
`.trim().split("\n"),
herd:`
Welk nummer zou je als eerste skippen?
Welk nummer moet op een bruiloft?
Welk nummer past het best bij een roadtrip?
Welk nummer zou oma het leukst vinden?
Bij welk nummer ga je meteen dansen?
Welk nummer is het beste om onder de douche mee te zingen?
Welk nummer krijg je nooit meer uit je hoofd?
Welk nummer is het meest cringe?
Welk nummer zou je wekker moeten zijn?
Welk nummer past bij een regenachtige zondag?
Welk nummer is perfect voor de afterparty?
Welk nummer zou je kiezen voor karaoke?
Welk nummer vinden de buren het ergst?
Op welk nummer zou je opkomen als bokser?
Welk nummer is het beste ooit?
Welk nummer zet je op tijdens het poetsen?
Welk nummer is het beste om op te slowen?
Welk nummer zou je meebrullen in de auto?
Welk nummer past bij een barbecue in de zomer?
Welk nummer zou je baas het leukst vinden?
Welk nummer is het beste om bij te sporten?
Welk nummer zou je nooit op je eigen feest draaien?
Welk nummer maakt je het vrolijkst?
Welk nummer past het best op een kinderfeestje?
Welk nummer zou een heel voetbalstadion meezingen?
Welk nummer past bij een eerste date?
Welk nummer is het beste om bij te koken?
Welk nummer wil je horen als je wint?
Welk nummer past het best bij maandagochtend?
Welk nummer zou in een film over jouw leven zitten?
Welk nummer is het lekkerst op een terras in de zon?
Welk nummer krijgt opa aan het dansen?
Welk nummer is het beste na een lange werkdag?
Welk nummer is het meest overschat?
Welk nummer verdient meer liefde?
Welk nummer draai je op de laatste schooldag?
Welk nummer past bij een autorit in de nacht?
Welk nummer zou een goede reclame voor frieten zijn?
Welk nummer hoort in de polonaise?
Welk nummer klinkt het best op een festivalweide?
Welk nummer zou je huisdier het leukst vinden?
Welk nummer past bij kerstavond?
Bij welk nummer droom je het lekkerst weg?
Welk nummer zou je kiezen als beltoon?
Welk nummer past bij vakantie aan zee?
Welk nummer maakt van een saaie dag een goede dag?
Welk nummer zou een robot het leukst vinden?
Welk nummer is het moeilijkst om mee te zingen?
Welk nummer heeft het beste begin?
Welk nummer zou je laten horen aan een alien?
Welk nummer hoort op een verjaardagsfeest?
Welk nummer is het beste om bij te fietsen?
Welk nummer zingt de juf of meester stiekem mee?
Welk nummer kies je als laatste nummer van de avond?
Welk nummer is over twintig jaar nog altijd goed?
`.trim().split("\n"),
vibe:`
Chill/Feest
Zondagochtend/Zaterdagnacht
Om bij te huilen/Om bij te springen
Liftmuziek/Festival
Oma/Tiener
Zachtjes/Keihard
Romantisch/Boos
Kampvuur/Disco
Ouderwets/Modern
Ontspannen/Sporten
Slaapliedje/Wekker
Supermarkt/Stadion
Ochtend/Nacht
Winter/Zomer
Alleen thuis/Met vrienden
Braaf/Stout
Traag/Snel
Droevig/Vrolijk
Onbekend/Wereldhit
Kinderfeestje/Nachtclub
Bibliotheek/Kermis
Luisterliedje/Meezinger
Regen/Zon
Koffie/Cocktail
Zetel/Dansvloer
Wandelen/Sprinten
Lief/Stoer
Simpel/Ingewikkeld
Akoestisch/Elektronisch
Verliefd/Hartzeer
Maandag/Vrijdag
Bad/Achtbaan
Fluisteren/Schreeuwen
Platteland/Grootstad
Kerstavond/Oudejaarsnacht
Ontbijt/Afterparty
Snel vergeten/Onvergetelijk
Papamuziek/TikTok
Museum/Café
Thee/Energiedrank
Yoga/Boksen
Schattig/Gevaarlijk
Saai/Spannend
Achtergrond/Volle aandacht
Strand/Skipiste
Stoomtrein/Raket
Eerste kus/Laatste dans
Huiswerk/Vakantie
Klein/Groots
Guilty pleasure/Trots op
Jaren 60/Vandaag
Kalme zee/Storm
`.trim().split("\n"),
snd:`
Muziek voor in de lift
Het nummer dat de buren om 3 uur 's nachts horen
De opkomstmuziek van de juf of meester
Wat de hond zou kiezen
Het lied voor op je eigen begrafenis
Muziek bij een eerste date die mislukt
Het nummer dat oma stiekem luistert
De soundtrack van een file op de ring
Wat er speelt als je de vaatwasser uitruimt
Het themalied van deze familie
Het lied voor een sollicitatiegesprek
Het nummer bij een verrassingsfeestje
Muziek voor in de wachtrij van de bank
Het perfecte nummer om mee te stofzuigen
Het lied dat je in de douche zingt
De muziek als de pizza eindelijk komt
Het nummer bij een slow-motion-wandeling
Het nummer dat papa zingt in de auto
De soundtrack van een maandagochtend
Het lied om de kinderen wakker te maken
Muziek voor een romantisch diner
Wat er speelt als je de trein net mist
Het nummer om een ruzie bij te leggen
De opkomstmuziek van een bokser
Het lied bij een verloren voetbalmatch
Muziek voor in de sauna
Het nummer bij het afscheid van een collega
Het lied om op te dansen op een trouwfeest
De soundtrack van een huiswerkavond
Het nummer dat de kat zou kiezen
Het lied als iemand zijn sleutels kwijt is
Muziek voor een roadtrip naar Spanje
Het nummer van een superheld die te laat is
Wat de dinosaurussen luisterden
Het lied bij het uitpakken van cadeaus
Het nummer voor een spannende penalty
Muziek bij het koken van spaghetti
De soundtrack van een verhuizing
Het lied bij een eerste kus
Het nummer dat je nooit meer uit je hoofd krijgt
De muziek in de wachtkamer van de tandarts
Het lied om de juf te bedanken
Het nummer bij een sneeuwbalgevecht
Muziek voor een spooktocht
Het lied voor de laatste dag van de vakantie
Het nummer bij het verliezen van een spelletje
De soundtrack van een cowboy
Het lied als de wifi uitvalt
Muziek voor een modeshow in de woonkamer
Het nummer bij het winnen van de lotto
Het nummer bij het zoeken naar een parkeerplaats
Muziek voor een kat die van de kast valt
Het lied als de afstandsbediening weg is
De soundtrack van een ruzie over de thermostaat
Het nummer bij de eerste schooldag
Muziek voor een barbecue in de regen
Het lied bij het bouwen van een IKEA-kast
Het nummer als de stroom uitvalt
De soundtrack van een rij aan de kassa met één kassier
Wat er speelt als de kinderen eindelijk slapen
Het nummer bij een verloren sok
Muziek voor een hamster die ontsnapt is
Het lied bij het opruimen van de zolder
Het nummer van een tuinkabouter met grote plannen
De opkomstmuziek van de postbode
Het lied als het ijsje op de grond valt
Muziek voor een spannende partij Monopoly
Het nummer bij een veel te lange vergadering
De soundtrack van een fietstocht met tegenwind
Het lied bij het wachten op een pakketje
Muziek voor een slak die de weg oversteekt
Het nummer bij een nieuwe haarsnit die tegenvalt
Het lied bij de wekker op zaterdag
Wat er speelt als oma leert videobellen
Het nummer bij een kampvuur zonder marshmallows
Muziek voor de verjaardag van de hond
Het lied bij een sneeuwdag zonder school
Het nummer bij de eerste keer autorijden
De soundtrack van een voetbal in de tuin van de buren
Het lied bij het verstoppen van het laatste koekje
Muziek voor een dansje in de keuken
Het nummer bij de eerste lentedag
Het lied als de wifi eindelijk terug is
De soundtrack van een pyjamafeestje
Wat de goudvis de hele dag denkt
Het nummer bij een tand die los zit
Muziek voor een dagje pretpark
Het lied bij een trein met een uur vertraging
Het nummer bij winst op een gezelschapsspel
De opkomstmuziek van de kerstman
Het lied bij een picknick vol mieren
Muziek voor een badeendjesrace
Het nummer als de pizza aan het plafond blijft plakken
De soundtrack van een spin in de badkamer
Het lied bij een carwash met de hele familie
Muziek voor een ontbijt omdat iedereen te laat is
Het nummer van een robot die leert dansen
Het lied als de taart helemaal mislukt
De soundtrack van een zandkasteel tegen de vloed
Het nummer bij het zoeken naar paaseieren
Muziek voor een optocht van knuffels
Het lied bij de laatste bladzijde van een goed boek
Het nummer als de kat over het toetsenbord loopt
De opkomstmuziek van de buurman met zijn grasmaaier
Het lied bij een autorit van tien uur
Muziek voor een dinosaurus die zijn tanden poetst
Het nummer bij een verrassingsbezoek van de beste vriend
Het lied als de bal over de schutting vliegt
De soundtrack van de grote lenteschoonmaak
Het nummer bij het aansteken van de kerstboomlichtjes
`.trim().split("\n"),
snd18:`
Wat er speelt tijdens een mislukte vrijpartij
Het nummer bij een walk of shame om 7 uur 's ochtends
Muziek voor een kater van drie dagen
De soundtrack van een scheet in een volle lift
Wat de buren horen door de dunne muur
Het lied bij een dronken berichtje naar de ex
Muziek voor een vrijgezellenfeest dat volledig uit de hand loopt
Het nummer waarop de stripper weigerde te dansen
De soundtrack van buikgriep op een all-in vakantie
Wat er speelt als de schoonmoeder onaangekondigd binnenvalt
Het nummer bij stiekem de gsm van de partner lezen
Muziek voor een Tinderdate die een catfish blijkt
Het lied bij overgeven na de laatste ronde
De soundtrack van een tandartsbezoek met lachgas
Muziek voor op het naaktstrand
Het nummer bij wakker worden naast een totale onbekende
De opkomstmuziek van de ex op het trouwfeest
Muziek voor een romantisch bad met een rubberen eend
Het nummer bij een mislukte striptease voor de partner
Het lied als de baas die feestfoto's vindt
De soundtrack van kerst bij de schoonfamilie
Muziek bij het ontharen van een heel harige rug
Het nummer bij een eerste bezoek aan de proctoloog
De muziek bij het bezopen karaoke-optreden van de directeur
Het nummer bij een zwangerschapstest na een festival
Wat de pornoregisseur draait tijdens de lunchpauze
De muziek van een louche massagesalon
Het nummer bij seks die na 40 seconden al voorbij is
Muziek voor een stomdronken speech op een trouwfeest
Het lied bij een selfie op een openbaar toilet
Het nummer voor een vrijgezellenreis naar Benidorm
De soundtrack van een onverwachte prostaatcontrole
Het lied bij een ongemakkelijke stilte na 'ik hou van jou'
Muziek om de schoonvader mee buiten te werken
Het nummer bij een te strakke string op het strand
Wat er speelt in een seksshop op zondagochtend
Het lied bij het verbergen van een kater voor de kinderen
De soundtrack van een swingersfeest bij de buren
Het nummer bij een dickpic die naar de familiegroep ging
Muziek voor een wellness-weekend met de verkeerde collega
Het nummer bij het terugvinden van je onderbroek op het feest
Muziek voor een eerste date bij de McDonald's
Het lied als de vibrator afgaat in de handtas tijdens een begrafenis
Het nummer bij een sexy foto die naar de baas ging
Muziek voor een date met de ex van de beste vriend
Het lied bij een slipje op de salontafel als de schoonouders komen
De soundtrack van een hotelkamer met papieren muren
Het nummer bij een beha die openspringt op de dansvloer
Muziek voor een speeddate in het bejaardentehuis
Het lied bij een tongzoen met de verkeerde persoon in de lift
Het nummer bij een naaktfoto in het familiealbum
Muziek voor de ochtend na zeven tequila's
Het lied bij een sexy verkleedfeest als dinosaurus
Het nummer bij de eerste paaldansles van papa
De soundtrack van een romantische avond die eindigt met buikkrampen
Het lied als de Tindermatch een neef blijkt te zijn
Het nummer bij een tattoo van de ex die nu spijt geeft
Muziek voor een verkeerd verstuurd spraakbericht vol gekreun
Het lied bij een kater op de eerste werkdag
Het nummer bij poepen op een festivaltoilet
De soundtrack van de naakte buurman die slaapwandelt
Het lied als de ouders je profiel op een datingapp vinden
Muziek voor een stomdronken taxirit
Het lied bij een vrijpartij die onderbroken wordt door de kinderen
De soundtrack van een kerstfeestje van het werk dat te ver ging
Het nummer bij een onverwachte erectie in de sauna
Muziek voor een romantisch weekend in een caravan
Het lied bij het tellen van de condooms na het weekend
Het nummer bij een dronken liefdesverklaring aan de beste vriend
Het lied voor een vrijgezellenavond bij de Chippendales
Het nummer bij een sexy dansje dat eindigt op de spoed
De soundtrack van een ruzie over wie er zo stinkt
Het lied als moeder de zoekgeschiedenis ziet
Muziek bij het uittrekken van een te strakke latex-outfit
Het nummer bij een waterbed dat begint te lekken
Het lied bij de verkeerde naam roepen in bed
De soundtrack van een eerste date waarop iemand de ex meebrengt
Het nummer bij wakker worden in de verkeerde stad
Het lied bij een scheet tijdens een romantische kus
Het nummer bij het verliezen van je broek op de skipiste
De soundtrack van een feestje waar niemand je uitnodigde
Het lied bij een dronken poging tot salsa
Muziek voor een bad vol champagne dat begint te plakken
Het nummer bij een gênante gezichtsmasker-selfie die online staat
Het lied bij een wilde nacht die eindigt bij de huisarts
De soundtrack van een geheime affaire op het bedrijfsuitje
Het nummer voor een striptease van een man met een buikje
Muziek bij het ontdekken dat de jacuzzi een publieke webcam heeft
Het lied bij een ochtendhumeur na een avond tequila en karaoke
Het nummer bij een eerste keer naakt op het strand
Het nummer bij de testamentlezing
Muziek voor het uitstrooien van de as van opa
Het lied als de dokter zegt: 'Ga even zitten'
De soundtrack van een begrafenis waar niemand de dode mocht
Het nummer dat de piloot draait vlak voor de noodlanding
Wat er speelt in de wachtzaal van het crematorium
Het lied bij het vinden van een lijk in de kelder
Muziek voor de laatste maaltijd van een ter dood veroordeelde
Het nummer bij de ruzie over de erfenis
De opkomstmuziek van Magere Hein
Het lied als de parachute niet opengaat
Muziek voor een vechtscheiding met drie advocaten
Het nummer bij de begrafenis van de goudvis in het toilet
Het lied dat de seriemoordenaar neuriet
De soundtrack van een zinkend cruiseschip
Wat de chirurg draait als het helemaal misloopt
Het nummer op de dag dat de hond 'naar een boerderij' ging
Muziek voor in het bejaardentehuis om 3 uur 's nachts
Het lied bij een ontslag via Teams
De soundtrack van een zombie-apocalyps in de supermarkt
Het nummer bij de terugkeer van de schoonmoeder uit het graf
Het lied dat in de hel eeuwig op repeat staat
Muziek voor in de lijkwagen
Wat de lijkschouwer opzet tijdens zijn werk
Het nummer bij een duiveluitdrijving
Het lied voor de begrafenis van iemand die je stiekem haatte
Muziek voor het einde van de wereld
Wat de pastoor draait na de derde fles miswijn
De soundtrack van de Titanic vlak na de ijsberg
Het lied als de AI de wereld overneemt
Het nummer bij het afscheid van de laatste hersencel
Muziek bij het graven van een gat in de tuin om 2 uur 's nachts
Het lied bij een mislukte wederopstanding
Het nummer dat een vampier draait na een te vette maaltijd
De soundtrack van een midlifecrisis met een rode sportwagen
Muziek voor de reünie van mensen die elkaar haten
Het nummer bij een verjaardag in de gevangenis
Wat er speelt als de belastingdienst belt
Het lied bij het verbranden van de foto's van de ex
Muziek voor een spook dat niet weet dat het dood is
Het nummer bij een uitvaart met een open kist en een open gulp
Muziek voor een kerkhof op Halloween
Het lied bij de verkeerde as in de urn
De soundtrack van een autopsie op vrijdagmiddag
Het nummer als de doodskist van de draagbaar valt
Wat er speelt bij een bungeejump met een te lang touw
Het lied bij een testament waarin alles naar de kat gaat
Muziek voor een begrafenisondernemer met een slechte dag
Het nummer bij een spookhuis dat echt spookt
De soundtrack van een vliegtuig met maar één parachute
Het lied bij de ontdekking dat je eigen kloon je vervangt
Het nummer bij een verjaardag op intensieve zorg
Muziek voor een vulkaan die uitbarst op vakantie
Het lied als de haai net zijn vin laat zien
Wat er speelt bij een begrafenis met een karaokemachine
Het nummer bij het lezen van je eigen overlijdensbericht
De soundtrack van een doodgewone maandag in de hel
Het lied als de dokter naar je röntgenfoto kijkt en lacht
Muziek voor een zelfrijdende auto die te zelfstandig wordt
Het nummer bij het meteorietalarm
De soundtrack van een kannibaal op dieet
Het nummer bij een uitvaartverzekering die niet uitbetaalt
Muziek voor de nachtdienst in het mortuarium
Het lied van een vampier met bloedarmoede
Het nummer als de bergbeklimmer naar beneden kijkt
De soundtrack van een schoonvader die zijn eigen begrafenis regelt
Het nummer bij een oorlog tussen twee bejaardentehuizen
Muziek voor een virus dat de wereld overneemt
Het lied bij een sterfbed met wifiproblemen
Het nummer bij een erfgenaam die te vroeg juicht
De soundtrack van een zombie op zijn eerste werkdag
Het lied bij een doodgewone dag voor Dracula
Muziek voor een moord in een escaperoom
Het lied als de lift blijft steken met de ex en een lijk
De soundtrack van een apocalyps met alleen de schoonfamilie
Het nummer bij het opgraven van de verkeerde opa
Muziek voor een spook dat geen huur betaalt
Het lied bij een bom die alleen nog op de rode draad wacht
Het nummer bij een grafsteen met een spelfout
De soundtrack van een doodsbrief vol emoji's
Het lied als Magere Hein zich vergist van adres
Muziek voor een mummie die zijn verband verliest
Het nummer bij een begrafenis waar de dode nog belt
Het lied voor de laatste dans op de Titanic
Wat de beul draait op zijn vrije dag
Het nummer bij een huis dat net iets te goedkoop was
De soundtrack van een kerstdiner na de testamentruzie
Het lied bij het vinden van een vinger in de soep
Muziek voor een seance waar opa boos is
Het nummer bij een zombieknuffel
`.trim().split("\n"),
me:`
Het nummer dat {n} stiekem in de auto meezingt
De opkomstmuziek van {n}
Wat {n} draait bij het afwassen
Het lied dat {n} onder de douche zingt
Het nummer bij de grootste blunder van {n}
De soundtrack van een gewone dinsdag van {n}
Het lied voor de verjaardag van {n}
Wat er nu in het hoofd van {n} speelt
Het nummer waarop {n} danst als niemand kijkt
Muziek bij {n} die 's ochtends uit bed moet
Het lied bij {n} die de weg kwijt is
Het nummer als {n} kookt
De soundtrack van {n} op vakantie
Het lied dat {n} haat maar toch meezingt
Wat {n} draaide als tiener
Het nummer bij {n} die verliest met een spelletje
Muziek voor de film over het leven van {n}
Het lied als {n} weer te laat is
Het nummer bij {n} die de kerstboom versiert
De opkomstmuziek van {n} als superheld
Het lied bij {n} in de file
Het nummer als {n} een spin ziet
Wat {n} zingt op karaoke na twee drankjes
Het nummer bij {n} die de sleutels zoekt
De soundtrack van {n} op een feestje
Het lied als {n} voor één keer gelijk heeft
Muziek voor {n} in de supermarkt
Het nummer bij de pensioenspeech van {n}
Het lied dat {n} draait om de buren te pesten
Het nummer dat {n} op een onbewoond eiland zou meenemen
`.trim().split("\n"),
packs:{"e":"Eurovisie","z":"Zomerhits","o":"One-hit wonders","t":"Tijdloze klassiekers","fv":"Film & tv","b":"Belgische trots","k":"Kerst","w":"Rockklassiekers","u":"Eurodance & happy hardcore","y":"Boybands & girlbands","a":"Liefdesliedjes","s":"Soul, funk & disco","j":"Après-ski & schlager","g":"Kinderhits","n":"Nederlandstalig","q":"Chanson & Franse hits","l":"Latin & reggae","SS":"Supersterren","h":"Hiphop & r&b","d":"Dance","i":"Indie & alternative","m":"Metal","P":"Punk & poppunk","c":"Country & folk","d50":"Jaren 50 en ouder","d60":"Jaren 60","d70":"Jaren 70","d80":"Jaren 80","d90":"Jaren 90","d00":"Jaren 2000","d10":"Jaren 2010","d20":"Nu","W":"Disney & Pixar","f":"Films","v":"Series & tv","R":"Rock-'n-roll & crooners","T":"TikTok & viraal","G":"Games & tekenfilms"}
};
