import React, {FC, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';
import {PersonalDetails} from '../../../assets/svgs/PersonalDetails';
import {Lock} from '../../../assets/svgs/Lock';
import {BusinessDetails} from '../../../assets/svgs/BusinessDetails';
import {Security} from '../../../assets/svgs/Security';

export type Props = {
  data: any;
  activeOpacity?: number;
  onPress: () => void;
};

const TopTabs: FC<Props> = (props: Props) => {
  const {data, activeOpacity, onPress} = props;
  const [tabs, setTabs] = useState(data || []);

  return (
    <View style={styles.container}>
      {tabs.length &&
        tabs.map((item: any, index: number) => (
          <TouchableOpacity
            key={index}
            onPress={() => onPress}
            activeOpacity={activeOpacity ? activeOpacity : 0.2}
            style={{
              width: 'auto',
              // item.name === 'Contactinformatie'
              //   ? DIMENSIONS.SCREEN_WIDTH * 0.35
              //   : DIMENSIONS.SCREEN_WIDTH * 0.3,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            {item.name === 'Contactinformatie' && (
              <PersonalDetails
                color={
                  item.active
                    ? COLORS.DARK_BLUE
                    : item.completed
                    ? COLORS.BLUE
                    : COLORS.INACTIVE
                }
              />
            )}
            {item.name === 'Wachtwoord' && (
              <BusinessDetails
                color={
                  item.active
                    ? COLORS.DARK_BLUE
                    : item.completed
                    ? COLORS.BLUE
                    : COLORS.INACTIVE
                }
              />
            )}
            {item.name === `Bedrijfsgegevens` && (
              <Security
                color={
                  item.active
                    ? COLORS.DARK_BLUE
                    : item.completed
                    ? COLORS.BLUE
                    : COLORS.INACTIVE
                }
              />
            )}
            <Text
              style={[
                styles.text,
                {
                  color: item.active
                    ? COLORS.DARK_BLUE
                    : item.completed
                    ? COLORS.BLUE
                    : COLORS.INACTIVE,
                  textAlign:
                    item.name == 'Bedrijfsgegevens' ? 'center' : 'auto',
                },
              ]}>
              {item.name == 'Bedrijfsgegevens'
                ? 'Bedrijfs-gegevens'
                : item.name}
            </Text>
            {item.active && (
              <View
                style={{
                  height: 3,
                  marginTop: 5,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                  backgroundColor: COLORS.DARK_BLUE,
                  width: '80%',
                }}
              />
            )}
          </TouchableOpacity>
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFBFE',
    width: DIMENSIONS.SCREEN_WIDTH,
    padding: 10,
    paddingBottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3,
  },
  text: {
    fontFamily: FONTS.ROBOTO_BOLD,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
});

export default TopTabs;
