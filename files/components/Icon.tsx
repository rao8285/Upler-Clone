import React from 'react';
import {COLORS} from '../constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';

const Icon = (props: any) => {
  const {color, family, size, name} = props;
  if (family == 'FontAwesome') {
    return (
      <FontAwesome
        name={name}
        color={color}
        size={size}
      />
    );
  }
  if (family == 'FontAwesome5') {
    return (
      <FontAwesome5
        name={name}
        color={color}
        size={size}
      />
    );
  }
  if (family == 'AntDesign') {
    return (
      <AntDesign
        name={name}
        color={color}
        size={size}
      />
    );
  }
  // if(family == 'FontAwesome'){
  //     return <FontAwesome name={name} color={color} size={size} onPress={() =>onPress}/>
  // }
  // if(family == 'FontAwesome'){
  //     return <FontAwesome name={name} color={color} size={size} onPress={() =>onPress}/>
  // }
  // if(family == 'FontAwesome'){
  //     return <FontAwesome name={name} color={color} size={size} onPress={() =>onPress}/>
  // }
  return (
    <FontAwesome
      name={name}
      color={color}
      size={size}
    />
  );
};

export default Icon;
