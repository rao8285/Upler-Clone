import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {SafeAreaView} from 'react-native-safe-area-context';
import LogoSmall from '../../../assets/svgs/logoSmall';

const Options = ({navigation}: any) => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <StatusBar />
      <View
        style={{
          height: DIMENSIONS.SCREEN_HEIGHT * 0.25,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <LogoSmall width={180} height={54} />
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate('Register1')}
        style={{
          flexDirection: 'row',
          borderRadius: 15,
          borderWidth: 1,
          borderColor: '#DFE9F7',
          marginHorizontal: 15,
          padding: 10,
          marginVertical: 10,
          marginTop: DIMENSIONS.SCREEN_HEIGHT * 0.35,
        }}>
        <Image
          source={require('../../../assets/images/Provider.png')}
          style={{
            height: DIMENSIONS.SCREEN_WIDTH / 3,
            width: DIMENSIONS.SCREEN_WIDTH / 3,
          }}
        />
        <View style={{marginVertical: 20, marginHorizontal: 10, width: '60%'}}>
          <Text style={{color: '#49454F', fontSize: 16, fontWeight: '600'}}>
            Dienstverlener
          </Text>
          <Text style={{color: '#49454F', fontSize: 16, fontWeight: '400'}}>
            Registreren als bedrijf, om diensten te verlenen.
          </Text>
        </View>
      </TouchableOpacity>
      {/* <TouchableOpacity
        onPress={() => navigation.navigate('ApplicantRegister1')}
        style={{
          flexDirection: 'row',
          borderRadius: 15,
          borderWidth: 1,
          borderColor: '#DFE9F7',
          marginHorizontal: 15,
          padding: 10,
          marginVertical: 10,
        }}>
        <Image
          source={require('../../../assets/images/Customer.png')}
          style={{
            height: DIMENSIONS.SCREEN_WIDTH / 3,
            width: DIMENSIONS.SCREEN_WIDTH / 3,
          }}
        />
        <View style={{marginVertical: 20, marginHorizontal: 10, width: '60%'}}>
          <Text style={{color: '#49454F', fontSize: 16, fontWeight: '600'}}>
            Cliënt
          </Text>
          <Text style={{color: '#49454F', fontSize: 16, fontWeight: '400'}}>
            Registreer u als klant, plaats vereisten en huur experts in.
          </Text>
        </View>
      </TouchableOpacity> */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 20,
        }}>
        <Text
          style={{
            color: COLORS.LIGHT_GREY,
            fontSize: 13,
            fontFamily: FONTS.ROBOTO_MEDIUM,
            marginBottom: 10,
          }}>
          Heb je al een account ?{' '}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text
            style={{
              color: COLORS.DARK_BLUE,
              fontSize: 13,
              fontFamily: FONTS.ROBOTO_MEDIUM,
              marginBottom: 10,
              fontWeight: '600',
            }}>
            Inloggen
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Options;

const styles = StyleSheet.create({});
