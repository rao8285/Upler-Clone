import {StyleSheet, Text, View, FlatList, SafeAreaView} from 'react-native';
import React from 'react';
import {COLORS} from '../../../constants';
import Header from '../../../components/Header';
import FAQSlider from '../../../components/FAQSlider';

const SubsFAQ = () => {
  const data = [
    {
      id: 1,
      heading: 'Ben ik verplicht om een abonnement af te sluiten?',
      info: `Nee, u bent niet verplicht om een abonnement te nemen. U kan ook gewoon betalen per lead zonder enige vorm van vaste kosten.`,
      link: false,
    },
    {
      id: 2,
      heading: 'Waarom zou ik een voordelig abonnement nemen?',
      info: `Voor sommige onder jullie, degene die heel af en toe iets aankopen, is een abonnement niet de moeite.

Voor degene die regelmatig leads kopen, is het voordeliger met een abonnement omdat je meer aanvragen kan kopen voor hetzelfde geld én omdat je dan ook meer voordelen krijgt.

Voorbeeld: De prijzen voor een lead aan te kopen variëren van 4,95 euro tot … Afhankelijk van welke type leads je koopt. Stel, je koopt maandelijks 10 leads aan voor gemiddeld 11,5 euro per aanvraag. Dan betaal je nu gemiddeld 115 euro per maand. Dan ben je dus voordeliger met het “basis abonnement” van 80 euro per maand.`,
      link: false,
    },
    {
      id: 3,
      heading: 'Wat zijn de voordelen van een abonnement?',
      info: `1. Je kan meer aanvragen kopen voor hetzelfde geld. En dat is het grootste voordeel van zo’n voordelig abonnement. Je bespaart ermee op je maandelijkse kosten.

2. In het abonnement zitten ook 1 of meerdere exclusieve leads in. Wat betekent dit? Er kunnen steeds max. 3 bedrijven een aanvraag kopen. Nu kan je 1 of meerdere leads exclusief aankopen, d.w.z. dat alleen jij deze lead kan kopen.

3. Je hebt onbeperkt toegang tot de “Gratis leads”. Heeft niet iedereen hier toegang toe? Ja, maar gebruikers zonder een abonnement kunnen alleen gebruik maken van gratis leads als ze de aanvraag in kwestie delen op hun social media kanalen. Jij moet dit niet doen en hebt hier onbeperkt toegang toe zonder dat je moet iets moet delen.

4. Website bezoekers kunnen via onze website ook direct een aanvraag plaatsen bij jouw bedrijf. Zonder een abonnement kost zo’n aanvraag 4,95 euro, met abonnement betaal je niets voor dergelijke aanvragen.
`,
      link: false,
    },
    {
      id: 4,
      heading:
        'Wat als de leads in mijn abonnement opgebruikt zijn en ik wil er nog bijkopen?',
      info: `1. Dat kan je gewoon de extra lead(s) kopen per lead (buiten je abonnement om).
Stel dat je 25 euro aankoopt, maar slechts 15 euro opgebruikt dan zal de overige 10 euro in je online portemonnee blijven staan.
Belangrijk: dit wordt bedrag wordt dus niet in mindering gebracht in je volgende abonnement betaling, het blijft gewoon beschikbaar tot je het gebruikt.

2. Je kan ook je abonnement upgraden (je kan 1 x per maand upgraden).`,
      link: false,
    },
    {
      id: 5,
      heading:
        'Ik heb een abonnement, maar wat als ik een lead aankoop en de telefoonnummer klopt niet of de klant reageert niet? ',
      info: `Via de tab “mijn aanvragen” kan je bij de betreffende lead op “terugbetaling aanvragen” klikken. Wanneer de terugbetaling wordt goedgekeurd wordt deze lead weer opgeteld bij het resterende aantal leads van die maand.

Bijvoorbeeld: je hebt 8 resterende leads en je doet een aankoop. Dan blijven er 7 resterende leads over. Je vraagt een terugbetaling aan en die wordt goedgekeurd: nu heb je terug 8 resterende leads.`,
      link: false,
    },
    {
      id: 6,
      heading: 'Wat als ik de leads in mijn abonnement niet opgebruikt heb?',
      info: `Niet opgebruikte leads worden niet overgedragen naar volgende maand.`,
      link: false,
    },
    {
      id: 7,
      heading: 'Hoe lopen de betalingen? ',
      info: `1. Heb je momenteel nog geld in je account? Dan brengen we dit in mindering. Als je bijvoorbeeld 160 euro op je account hebt staan en je wilt het basis abonnement van €80/maand dan betaal je de eerste 2 maanden niets.

2. Stel dat de leads in je abonnement zijn opgebruikt en je wilt toch nog extra leads aankopen dan heb je 2 opties. Ofwel kan je je abonnement upgraden, ofwel betaal je gewoon per lead.
Stel dat je 25 euro aankoopt, maar slechts 15 euro opgebruikt dan zal de overige 10 euro in je online portemonnee blijven staan.
Belangrijk: dit wordt bedrag wordt dus niet in mindering gebracht in je volgende abonnement betaling, het blijft gewoon beschikbaar tot je het gebruikt.

3. Voor het overige lopen de betalingen automatisch elke maand tot dat je je abonnement stopzet. Je hoeft dus niet elke maand opnieuw in te loggen om te betalen.

4. Uw abonnementsvernieuwing betaling wordt 2 dagen voor het einde van uw huidige abonnementsperiode afgeschreven, en u zult uw abonnement niet kunnen vernieuwen, upgraden of downgraden tot de volgende factureringscyclus begint.`,
      link: false,
    },
    {
      id: 8,
      heading: 'Krijg ik een factuur?',
      info: `Ja. Elke maand kan je je factuur downloaden in de tab “Facturen”.`,
      link: false,
    },
    {
      id: 9,
      heading: 'Kan ik mijn abonnement downgraden of upgraden?',
      info: `U kan 1 x per maand uw abonnement upgraden of downgraden.`,
      link: false,
    },
    {
      id: 10,
      heading: 'Hoe gaat upgraden in zijn werk?',
      info: `Als je wilt upgraden betaal je het verschil tussen het vorige en het nieuwe abonnement. Het huidige abonnement is bijvoorbeeld 80 euro en het nieuwe abonnement is 100 euro, het bedrag dat je dan moet betalen is 110 - 80 = 30 euro.

Reeds gebruikte leads in het vorige abonnement worden in mindering gebracht op het nieuwe abonnement.`,
      link: false,
    },
    {
      id: 11,
      heading: 'Hoe gaat downgraden in zijn werk?',
      info: `Gebruikers kunnen hun abonnement voor de volgende maand downgraden, dus meteen downgraden binnen dezelfde maand gaat niet.

Als je dat om een of andere reden toch onmiddellijk wilt doen, dan zal je een bericht krijgen met de vraag om dit te bevestigen. Belangrijk: je verliest dan alle voordelen voor die maand. Terugbetalingen hiervan zijn niet mogelijk. In feite is er daarom geen enkele reden waarom we zouden kunnen bedenken waarom iemand dit zou willen doen.`,
      link: false,
    },
    {
      id: 12,
      heading: 'Ik wil mijn abonnement stopzetten, wat nu?',
      info: `Opzeggen kan je doen via je dashboard op je computer of via de mobiele app. Gebruikers kunnen hun abonnement op elk moment opzeggen, de voordelen van het abonnement blijven geldig tot het einde van de abonnementsperiode, dat is telkens één maand.
      
Na de opzegging wordt er geen periodieke betaling van het gebruikersaccount afgeschreven.

Let wel: als je een abonnement hebt afgesloten via je je iPhone, dan moet je je abonnement annuleren via je iPhone (Dit is vanwege het Apple beleid). Klik hiervoor op “iPhone instellingen”, ga naar je “Apple ID”, klik op “abonnementen” en hier kan je het abonnement annuleren.`,
      link: false,
    },
  ];
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header headerName="Veel Gestelde Vragen" showRightButton={false} />
      <View style={{marginTop: 20}}></View>
      <FlatList
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item: any) => item.id}
        renderItem={({item}: any) => {
          return <FAQSlider data={item} index={item.id} />;
        }}
      />
    </SafeAreaView>
  );
};

export default SubsFAQ;

const styles = StyleSheet.create({});
