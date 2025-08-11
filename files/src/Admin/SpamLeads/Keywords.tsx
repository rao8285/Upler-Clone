import {
  StyleSheet,
  Text,
  View,
  FlatList,
} from 'react-native';
import React from 'react';
import {COLORS, DIMENSIONS, FONTS} from '../../../constants';

const Keywords = ({route}: any) => {
  const {data} = route.params;

  const heading = ['Id  ', 'Keywords'];
  return (
    <View style={{flex: 1, backgroundColor: COLORS.WHITE, padding: 15}}>
      <FlatList
        data={data?.spamKeyword}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <View style={{flexDirection: 'row'}}>
            {data?.spamKeyword.length > 0 &&
              heading.map((item: any, index: number) => {
                return (
                  <Text
                    key={index}
                    style={[
                      styles.headerText,
                      {
                        width: item.length * 20,
                        textAlignVertical: 'center',
                        fontWeight: 'bold',
                        backgroundColor: COLORS.LIGHT_BLUE,
                      },
                    ]}>
                    {item}
                  </Text>
                );
              })}
          </View>
        }
        renderItem={({item, index}: any) => {
          return (
            <View key={item.id} style={{flexDirection: 'row'}}>
              <Text
                key={index}
                style={[
                  styles.headerText,
                  {
                    width: heading[0].length * 20,
                    textAlignVertical: 'center',
                  },
                ]}>
                {index + 1}
              </Text>
              <Text
                key={index}
                style={[
                  styles.headerText,
                  {
                    width: heading[1].length * 20,
                    textAlignVertical: 'center',
                  },
                ]}>
                {item}
              </Text>
            </View>
          );
        }}
        ListEmptyComponent={
          <Text style={{alignSelf: 'center', color: COLORS.BLACK}}>
            Geen leads beschikbaar
          </Text>
        }
      />
    </View>
  );
};

export default Keywords;

const styles = StyleSheet.create({
  headerText: {
    color: COLORS.BLACK,
    fontSize: 14,
    padding: 10,
    textAlign: 'center',
    borderWidth: 0.7,
    borderColor: COLORS.INACTIVE,
  },
});
