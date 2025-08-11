import {StyleSheet, Text, View, FlatList} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';

const InvoiceFAQ = () => {
  const data = [
    {
      id: 1,
      value:
        'Per transactie kan u een factuur downloaden',
    },
    {
      id: 2,
      value: `Uw facturatiegegevens kan u aanpassen bij ‘Bedrijfsgegevens’.`,
    },
    {
      id: 3,
      value:
        'U kan hier ook een overzicht zien van elke transactie en terugbetaling.',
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

export default InvoiceFAQ;

const styles = StyleSheet.create({});
