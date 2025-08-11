import React, {useEffect, useContext, useState} from 'react';
import {
  StyleSheet,
  TouchableOpacityProps,
  View,
  Text,
  Image,
  Pressable,
  Animated,
  Easing,
  TouchableOpacity,
} from 'react-native';
import {FONTS, COLORS} from '../constants';
interface AccordionProps extends TouchableOpacityProps {
  customStyle?: any;
  isDisable?: boolean;
  tabData?: any;
  activeStep: any;
  selected?: any;
  d: any;
  insideData?: any;
  tab: any;
  toggleExpand: any;
  children?: any;
  readonly?: any;
  pageName?: string;
  rightArrowShow?: boolean;
  adjacentRightArrowShow?: boolean;
  syncStatus?: string;
  allSelected?: string;
  selectButton?: any;
  awcCounter?: number;
  greenTickShow?: boolean | false;
}

export default function Accordion(props: AccordionProps) {
  const [opacity, setOpacity] = useState(new Animated.Value(0));
  const [selected, setSelected] = useState([]);
  const animate = (easing: any) => {
    opacity.setValue(0.7);
    Animated.timing(opacity, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
      easing,
    }).start();
  };
  const size = opacity.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 80],
  });

  const handleSelectAll = () => {
    if (selected.length == 0) {
      let temp = props.insideData.map((item: any) => {
        return item.name;
      });
      setSelected(temp);
    } else {
      setSelected([]);
    }
    console.log('DATA', selected);
    props.activeStep == props.tab && props.selectButton(selected);
    // console.log('DATA', props.insideData)
  };

  return (
    <View
      style={
        // props.awcDetailStyle
        //   ? {
        //       paddingBottom: 5,
        //       marginHorizontal: 5,
        //       marginVertical: props.activeStep == props.tab ? 3 : 5,
        //     }
        //   :
        {
          paddingHorizontal: 5,
          paddingTop: 5,
          paddingBottom: 15,
        }
      }>
      <Pressable
        style={[
          props.isDisable === true
            ? styles.disableTitleContainer
            : styles.titleContainer,
          // props.pageName == "awcInfra"
          //   ? props.readonly
          //     ? {}
          //     : { backgroundColor: "#ececec" }
          //   : {},
          props.activeStep == props.tab
            ? {borderBottomLeftRadius: 0, borderBottomRightRadius: 0}
            : {borderRadius: 8},
          // props.awcDetailStyle
          //   ? {
          //       borderRadius: 0,
          //       shadowOffset: {
          //         width: 0,
          //         height: 2,
          //       },
          //       elevation: 7,
          //       shadowOpacity: 0.1,
          //       shadowRadius: 4.65,
          //       paddingVertical: 20,
          //     }
          //   : {},
        ]}
        onPress={() => props.toggleExpand(props.tab)}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {/* {props.awcDetailStyle
            ? null
            : props.d.icon(props.activeStep == props.tab)} */}
          <Text
            style={[
              styles.title,
              props.activeStep == props.tab
                ? {color: COLORS.DARK_BLUE}
                : {color: COLORS.BLACK},
            ]}>
            {props.d.name ? props.d.name : props.d.label}
          </Text>
          {/* {props.allSelected && (
            <TouchableOpacity
              onPress={() => handleSelectAll()}
              // onPress={props.selectButton}
              style={{
                alignItems: 'flex-end',
                padding: 5,
                backgroundColor:
                  // item == selected
                  // subCategoryID.includes(item)
                  props.allSelected ? COLORS.LIGHT_BLUE : COLORS.WHITE,
                borderRadius: 10,
                borderColor: COLORS.INACTIVE,
                borderWidth: 1,
              }}>
              <Text
                style={{
                  color: COLORS.INACTIVE,
                  fontFamily: FONTS.ROBOTO_BOLD,
                  fontSize: 14,
                  fontWeight: '400',
                  lineHeight: 16,
                  textAlign: 'center',
                  textAlignVertical: 'center',
                }}>
                {props.allSelected}
              </Text>
            </TouchableOpacity>
          )} */}

          <Text
            style={{
              color: COLORS.DARK_BLUE,
              fontFamily: FONTS.ROBOTO_BOLD,
              fontWeight: '400',
              fontSize: 14,
              lineHeight: 15,
              textAlign: 'center',
              marginLeft: 15,
              width: 20,
            }}>
            {props.awcCounter}
          </Text>
        </View>
        {(props.rightArrowShow === undefined ||
          props.rightArrowShow === true) && (
          <View style={{alignItems: 'flex-end', marginLeft: 5}}>
            <Image
              source={require('../assets/images/down_arrow.png')}
              resizeMode="contain"
              style={[
                {width: 10, height: 10},
                {
                  transform: [
                    props.activeStep == props.tab
                      ? {rotate: '0deg'}
                      : {rotate: '180deg'},
                  ],
                },
              ]}
            />
          </View>
        )}
      </Pressable>
      <View // Special animatable View
        style={
          // props.awcDetailStyle
          //   ? { ...styles.awcChild }
          //   :
          {
            ...styles.child,
            // opacity: opacity,         // Bind opacity to animated value
          }
        }>
        {props.activeStep != props.tab
          ? null
          : props.children
          ? props.children
          : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    paddingHorizontal: 20,
    borderRadius: 8,
    borderBottomWidth: 0,
    flexDirection: 'row',
    backgroundColor: `#fff`,
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    shadowOpacity: 0.2,
    shadowRadius: 4.65,
    paddingVertical: 16,
    // height: 50
  },
  disableTitleContainer: {
    paddingHorizontal: 20,
    borderRadius: 8,
    borderBottomWidth: 0,
    flexDirection: 'row',
    backgroundColor: `#ebebeb`,
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    shadowOpacity: 0.2,
    shadowRadius: 4.65,
    paddingVertical: 16,
    // height: 50
  },
  title: {
    fontFamily: FONTS.ROBOTO_MEDIUM,
    fontSize: 16,
    color: COLORS.BLACK,
    paddingLeft: 20,
    lineHeight: 22,
    width: '85%',
    // width: '55%',
  },
  child: {
    backgroundColor: COLORS.WHITE,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 7,
    shadowOpacity: 0.2,
    shadowRadius: 4.65,
    paddingHorizontal: 20,
    // paddingVertical: 20,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  awcChild: {
    backgroundColor: COLORS.WHITE,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 7,
    shadowOpacity: 0.1,
    shadowRadius: 4.65,
    paddingHorizontal: 20,
  },
});
