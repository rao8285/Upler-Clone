import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Linking,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {useSelector} from 'react-redux';

const ReviewsFAQ = () => {
  const {websiteLink} = useSelector((state: any) => state);
  const data = [
    {
      id: 1,
      value:
        'Elke aangesloten firma heeft een bedrijfspagina op onze website waarop klanten een review kunnen geven.',
    },
    {
      id: 2,
      value: 'Klanten kunnen een score geven van 1 tot 5 (heel goed).',
    },
    {
      id: 3,
      value:
        'Als u een review krijgt, sturen wij u een mail om u op de hoogte te brengen.',
    },
    {
      id: 4,
      value:
        'Reviews met een score van 4 of 5 worden automatisch geplaatst op onze website omdat ze een positieve ervaring over uw firma beschrijven.',
    },
    {
      id: 5,
      value: 'Klik hier om uw bedrijfspagina te bekijken.',
    },
  ];

  const openWebsite = async () => {
    try {
      await Linking.openURL('https://vakmangids.com/bedrijvenoverzicht/ ');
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
              {item.item.id == 5 ? (
                <Text
                  onPress={() => openWebsite()}
                  style={{
                    fontFamily: FONTS.ROBOTO_MEDIUM,
                    fontWeight: '400',
                    fontSize: 14,
                    lineHeight: 24,
                    letterSpacing: 0.5,
                    color: COLORS.DARK_BLUE,
                    textAlign: 'left',
                    marginRight: 10,
                    width: '90%',
                    textDecorationLine: 'underline'
                  }}>
                  {item.item.value}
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

export default ReviewsFAQ;

const styles = StyleSheet.create({});
