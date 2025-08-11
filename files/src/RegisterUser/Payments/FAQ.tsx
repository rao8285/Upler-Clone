import {StyleSheet, Text, View, FlatList} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';

const PaymentFAQ = () => {
  const data = [
    {
      id: 1,
      value: 'Als u een opdracht wilt kopen, dan moet u eerst geld opladen.',
    },
    {
      id: 2,
      value: 'Prijzen zijn excl. BTW. Voor Nederlandse ondernemingen wordt er geen BTW aangerekend omdat deze verlegd wordt vanwege intracommunautaire dienstverlening. U betaalt per lead of u kan een voordelig abonnement kiezen (maandelijks opzegbaar). Verder geen vaste kosten.',
    },
    {
      id: 3,
      value: 'Per transactie kan u een factuur downloaden.',
    },
    {
      id: 4,
      value:
        'De prijs van een lead is bijvoorbeeld €15 + btw (minimum om te laden is dus €18 voor 1 lead). In sommige gevallen kan de prijs per lead verschillen. U kan dit per lead zien bij ‘Aanvragen’. BTW kan u via uw boekhouding wel terugvorderen.',
    },
    {
      id: 5,
      value: 'U kan een van de voorgestelde bedragen kiezen of u kan zelf uw bedrag kiezen dat u wilt opladen.',
    },
    {
      id: 6,
      value: `Als u een terugbetalng heeft ontvangen, dan kan u dit bedrag zien bij ‘Teruggestorte credits’.`,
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

export default PaymentFAQ;

const styles = StyleSheet.create({});
