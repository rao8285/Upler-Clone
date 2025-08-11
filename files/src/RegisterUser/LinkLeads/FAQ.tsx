import {StyleSheet, Text, View, FlatList} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import LinkLeads from '.';

const LinkLeadsFAQ = () => {
  const data = [
    {
      id: 1,
      value:
        'Wij helpen u aan nieuwe opdrachten. Wij krijgen aanvragen binnen van mensen die op zoek zijn naar vakmannen. Bekijk vrijblijvend of er iets interessant bijzit voor u.',
    },
    {
      id: 2,
      value:
        'Geen abonnementskosten. U koopt enkel als u interesse heeft. Prijzen zijn excl. btw',
    },
    {
      id: 3,
      value:
        'Max. 3 vakmannen kunnen dezelfde aanvraag kopen. Als de aanvraag niet meer beschikbaar is, kan u die ook niet meer kopen.',
    },
    {
      id: 4,
      value:
        'U kan er ook voor kiezen om een aanvraag exclusief te kopen zodat geen enkele andere vakman dezelfde opdracht kan kopen.',
    },
    {
      id: 5,
      value:
        'Wanneer u op ‘extra info’ klikt, kan u meer details zien van de opdracht en kan u deze kopen.',
    },
    {
      id: 6,
      value: 'Onder ‘Mijn leads’ kan u uw gekochte opdrachten zien.',
    },
    {
      id: 7,
      value:
        'Kloppen de contactgegevens van de klant niet? Dan kan u een ‘terugbetaling’ aanvragen onder “Mijn aanvragen”.',
    },
    {
      id: 8,
      value: 'Bij ‘Betalingen’ Of u kan een voordelig ‘abonnement‘ kiezen',
    },
    {
      id: 9,
      value:
        "Op het einde van de maand, kan u uw factuur downloaden met alle transacties.",
    },
  ];
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Header headerName="Hoe werkt het?" showRightButton={false} />
      <FlatList
        data={data}
        keyExtractor={(item: any) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={(item: any) => {
          return (
            <View
              style={{
                width: DIMENSIONS.SCREEN_WIDTH * 0.9,
                margin: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                alignSelf: 'center',
                marginTop: item.item.id == 1 ? 20: 10
              }}>
              <View
                style={{
                  backgroundColor: COLORS.BLACK,
                  height: 5,
                  width: 5,
                  borderRadius: 50,
                  marginTop: 10
                }}></View>
              <Text
                style={{
                  fontFamily: FONTS.ROBOTO_MEDIUM,
                  fontWeight: '400',
                  fontSize: 14,
                  lineHeight: 24,
                  letterSpacing: 0.5,
                  color: COLORS.BLACK,
                  textAlign: 'left',
                  marginRight: 10,
                  width: '90%',
                }}>
                {item.item.value}
              </Text>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default LinkLeadsFAQ;

const styles = StyleSheet.create({});
