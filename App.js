import React from 'react';
import {View,Text,Button,Animated,NativeModules,TextInput} from 'react-native';
const model = require('./model');
export function Stepper({value,onChange}){
  return <View><Text accessibilityLiveRegion="polite">Guests: {value}</Text>
    <Button title="Add guest" disabled={value===10} onPress={()=>onChange(model(value,1))}/>
    <Button title="Remove guest" disabled={!value} onPress={()=>onChange(model(value,-1))}/></View>;
}
export default function App(){
  const [value,set]=React.useState(1);
  return <View style={{padding:60}}><Stepper value={value} onChange={set}/></View>;
}
