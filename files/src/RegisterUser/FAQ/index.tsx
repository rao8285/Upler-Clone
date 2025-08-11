import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Linking,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {navigationRef} from '../../../../App';

const FAQ = () => {
  const data = [
    {
      id: 1,
      value:
        'Wij helpen u aan nieuwe opdrachten. Wij krijgen aanvragen binnen van mensen die op zoek zijn naar vakmannen. Bekijk vrijblijvend of er iets interessant bijzit voor u.',
    },
    {
      id: 2,
      value:
        'Prijzen zijn excl. BTW. Voor Nederlandse ondernemingen wordt er geen BTW aangerekend omdat deze verlegd wordt vanwege intracommunautaire dienstverlening. U betaalt per lead of u kan een voordelig abonnement kiezen (maandelijks opzegbaar). Verder geen vaste kosten.',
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
      value: 'Per transactie kan u een factuur downloaden.',
    },
    {
      id: 10,
      value:
        "Bezoekers kunnen op onze website via ons bedrijvenoverzicht zoeken naar welke aannemers actief zijn in hun regio. Zo kunnen ze doorklikken naar uw bedrijfsprofiel (iedere aangesloten klant bij Vakmangids heeft zo'n profiel) en daar specifiek om uw firma vragen.",
    },
  ];

  const openWebsite = async () => {
    try {
      await Linking.openURL('https://vakmangids.com/bedrijvenoverzicht/');
    } catch (error) {
      console.log(`Can't Open Website`, error);
    }
  };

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
                marginTop: item.item.id == 1 ? 20 : 10,
              }}>
              <View
                style={{
                  backgroundColor: COLORS.BLACK,
                  height: 5,
                  width: 5,
                  borderRadius: 50,
                  marginTop: 10,
                }}></View>
              {item.item.id == 8 ? (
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
                  Bij{' '}
                  <Text
                    onPress={() => navigationRef.current?.navigate('Payments')}
                    style={styles.high}>
                    {' '}
                    ‘Betalingen’
                  </Text>{' '}
                  Of u kan een voordelig
                  <Text
                    onPress={() =>
                      navigationRef.current?.navigate('Subscription')
                    }
                    style={styles.high}>
                    ‘abonnement‘
                  </Text>{' '}
                  kiezen
                </Text>
              ) : (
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
              )}
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default FAQ;

const styles = StyleSheet.create({
  high: {
    color: COLORS.BLUE,
    fontWeight: '700',
  },
});
