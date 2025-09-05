import React from 'react';
import { View,Text,Image } from 'react-native';
import batlogo from '../../../assets/bat-logo.png'

import { styles } from './BatLogoStyles';

export function BatLogo() {
  return (
    <View >
<Text style={styles.title}>Bat Pass Generator</Text>
<Image source={batlogo} style={{resizeMode:'contain',height:200}}/>
    </View>
  );
}