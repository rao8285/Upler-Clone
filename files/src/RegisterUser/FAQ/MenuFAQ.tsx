import {StyleSheet, Text, View, FlatList, Linking} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS} from '../../../constants';
import Header from '../../../components/Header';
import FAQSlider from '../../../components/FAQSlider';

const MenuFAQ = () => {
  const data = [
    {
      id: 1,
      heading: 'Waar halen jullie deze opdrachten?',
      info: `Ons gereedschap is internet development. Via ons eigen platform en netwerk leggen wij de focus op het genereren van interessante opdrachten.`,
      link: false,
    },
    {
      id: 2,
      heading: 'Ben ik zeker van werk?',
      info: `Wij zorgen voor de aanvragen die u kan kopen. Daarna is het aan u en de klant om tot overeenstemming te komen. U kan wel uw kansen vergroten door de opdracht exclusief aan te kopen zodat u niet moet concurreren met 2 andere vakmannen.`,
      link: false,
    },
    {
      id: 3,
      heading: 'Wordt ik op de hoogte gebracht als er nieuwe opdrachten zijn?',
      info: `Ja. Via ‘Filter’ kiest u zelf de vakgebieden waarin u interesse heeft en de regio waaruit u aanvragen wilt ontvangen. Telkens er een nieuwe opdracht binnenkomt die matcht met uw filter, krijgt u een bericht om u op de hoogte te brengen. Als u geen filter instelt, krijgt u voor elke aanvraag een e-mail.`,
      link: false,
    },
    {
      id: 4,
      heading: 'Krijg ik een factuur',
      info: `Op het einde van de maand krijgt u 1 factuur voor alle transacties. U kan die factuur downloaden onder ‘Facturen’. U kan hier ook een overzicht zien van elke transactie en terugbetaling. Uw facturatiegegevens kan u aanpassen bij ‘Bedrijfsgegevens’.`,
      link: false,
    },
    {
      id: 5,
      heading: 'Zijn er verplichtingen of abonnementskosten?',
      info: `U heeft twee manieren om leads te kopen.

U betaalt per lead en u heeft verder geen vaste kosten of verplichtingen. U kan desgewenst wel geld opladen zodat u niet altijd online moet betalen als u een lead wilt kopen. Dat geld blijft dan beschikbaar tot u het hebt opgebruikt.

Als u frequent leads koopt, is het voordeliger om een abonnement te kiezen. U betaalt dan minder per lead. Een abonnement is maandelijks opzegbaar.      `,
      link: false,
    },
    {
      id: 6,
      heading: 'Mijn BTW nummer is veranderd, kan ik dit aanpassen?',
      info: `Ja, u kan dit zelf aanpassen. Klik op ‘Bedrijfsgegevens’ en daar kan u uw facturatiegegevens aanpassen. Factureren die reeds opgesteld zijn, kunnen we niet meer wijzigen.`,
      link: false,
    },
    {
      id: 7,
      heading: 'Zijn de prijzen exclusief of inclusief BTW?',
      info: `Alle prijzen vermeld op de website zijn exclusief BTW. Wanneer u geld wilt opladen, wordt er 21% BTW aangerekend. Uiteraard kan u deze BTW wel terugvorderen via uw boekhouding. Vraag dit gerust na bij uw boekhouder.\nAls u een Nederlandse onderneming bent, dan wordt de BTW verlegd wegens intracommunautaire diensten. Hierdoor betaalt u bij ons dus geen BTW.      `,
      link: false,
    },
    {
      id: 8,
      heading: 'Wat als de contactgegevens van de klant niet kloppen?',
      info: `In dat geval kan u een terugbetaling aanvragen. Onder ‘Mijn leads’ kan u een verzoek indienen. Een terugbetaling in euro is niet mogelijk. Als de aanvraag tot annulatie wordt goedgekeurd, wordt het bedrag terug bijgevoegd bij uw beschikbare credits onder ‘Betalingen’ en kan u een nieuwe opdracht daarmee aankopen.`,
      link: false,
    },
    {
      id: 9,
      heading: 'Ik ben mijn wachtwoord kwijt?',
      info: `U kan uw wachtwoord resetten door op onze website te klikken op ‘wachtwoord vergeten’. U geeft uw mailadres op en vervolgens ontvangt u een mail met insructies om uw wachtwoord te resetten.`,
      link: true,
    },
    {
      id: 10,
      heading: 'Ik wil mijn wachtwoord wijzigen?',
      info: `Als u ingelogd bent, kan u klikken op ‘Bedrijfsgegevens’. Daar kan u een nieuw wachtwoord kiezen. `,
      link: false,
    },
    {
      id: 11,
      heading: 'Ik wil geen e-mails meer ontvangen?',
      info: `Onze dienstverlening is natuurlijk gebaseerd op berichtgeving. Als u geen mails meer wenst te ontvangen, kijk dan even bij de volgende vraag over ‘account stopzetten’. Door uw account stop te zetten, worden al uw gegevens gewist en zal u geen e-mails meer ontvangen van ons.`,
      link: false,
    },
    {
      id: 12,
      heading: 'Uw account stopzetten?',
      info: `Wanneer u uw account wilt stopzetten, dan kan u dit doen door te klikken op ‘Bedrijfsgegevens’ en hier kan u opteren om uw account volledig te stoppen. Uw gegevens worden dan gewist en u zal ook geen berichten meer ontvangen van ons.`,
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

export default MenuFAQ;

const styles = StyleSheet.create({});
