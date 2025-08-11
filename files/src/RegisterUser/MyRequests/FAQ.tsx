import {StyleSheet, Text, View, FlatList} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {navigationRef} from '../../../../App';

const MyRequestsFAQ = () => {
  const data = [
    {
      id: 1,
      value: 'Hier krijgt u een overzicht van al uw aangekochte opdrachten.',
    },
    {
      id: 2,
      value: 'Deze blijven hier altijd staan.',
    },
    {
      id: 3,
      value:
        'Is er een aanvraag waarvan de gegevens niet kloppen? Dan kan u terugbetaling aanvragen.',
    },
    {
      id: 4,
      value: 'U krijgt van ons dan een positieve of negatieve bevestiging.',
    },
    {
      id: 5,
      value:
        'Terugbetalingen worden steeds gedaan door uw tegoed bij ‘Betalingen’ op te waarderen. U krijgt dus geen geld terug, maar wel krediet waarmee u een nieuwe aanvraag kan kopen.',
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
              {item.item.id == 5 ? (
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
                  Terugbetalingen worden steeds gedaan door uw tegoed bij{' '}
                  <Text
                    onPress={() => navigationRef.current?.navigate('Payments')}
                    style={styles.high}>
                    {' '}
                    ‘Betalingen’
                  </Text>{' '}
                  op te waarderen. U krijgt dus geen geld terug, maar wel
                  krediet waarmee u een nieuwe aanvraag kan kopen.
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

export default MyRequestsFAQ;

const styles = StyleSheet.create({
  high: {
    color: COLORS.BLUE,
    fontWeight: '700',
  },
});
