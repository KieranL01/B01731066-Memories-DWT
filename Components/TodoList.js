import React, {useState, useEffect}from 'react';
import { View, Text } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';
import styled from 'styled-components/native';
let today = new Date().toISOString().slice(0, 10);
import * as SMS from 'expo-sms';
import { useNavigation } from '@react-navigation/native';


export default function TodoList({ item, deleteItem, editItem }) {

  const result = async() => {
  await SMS.sendSMSAsync(
  '07508932612',
  'Memory - ' + item.value + 
  '\nLocation - ' + (item.location ? (item.place[0].city) : 'No Location') + 
  `\nDate - ` + item.date + 
  '\nCoordinates -' + 
  (item.location ? '('+ item.location.coords.latitude.toFixed(3) + ', ' 
  + item.location.coords.longitude.toFixed(3)+ `)`: 'No Location')
);
}

const navigation = useNavigation();
  return (
    <ComponentContainer>
      <ListContainer>
        <View>
          <TextItem>
            {item.value}
            
            <SubText>
            {item.location ? (
              <Text>
                {'\n'}
                {item.place[0].city} | &nbsp;
               </Text>
            ) : (
              <Text>{'\n'}Not located | </Text>
            )}


            <SMSText onPress={() => navigation.navigate('Map', {coords: item.location?.coords})}>(view)</SMSText>
            <Text>  </Text>

             <SMSText onPress={() => result()}>(sms)</SMSText>
            </SubText>
          </TextItem>
          <TextDate>Date: {item.date}</TextDate>
        </View>

        <IconsContainer>
        <IconContainer onPress={() => editItem(item.key)}>
          <Text>Edit    </Text>
          <Entypo name="pencil" size={24} color="black" />
        </IconContainer>

        <IconContainer onPress={() => deleteItem(item.key)}>
          <Text>Delete</Text>
           <MaterialIcons name="delete" size={24} color="black" />
        </IconContainer>
        </IconsContainer>
      </ListContainer>
    </ComponentContainer>
  );
}

const ListContainer = styled.TouchableOpacity`
  background-color: whitesmoke;
  height: auto;
  width: 350px;
  margin-bottom: 30px;
  border-radius: 10px;
  flex-direction: row;
  justify-content: space-between;
`;

const ComponentContainer = styled.View`
  flex-direction: row;
  justify-content: center;
  height: auto;
  width: auto;
`;

const TextItem = styled.Text`
  color: black;
  width: 260px;
  height: auto;
  font-size: 20px;
  margin-top: 10px;
  margin-right: 20px;
  margin-left: 20px;
  font-family: poppins-regular;
`;

const SubText = styled.Text`
  flex-direction: row;
  `;

const SMSText = styled.Text`
  font-size: 15px;
  text-decoration: underline;
`;
const TextDate = styled.Text`
  color: goldenrod;
  font-size: 15px;
  margin-right: 20px;
  margin-left: 20px;
  font-family: poppins-regular;
  border-radius: 10px;
  width: 150px;
`;

const IconContainer = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  margin-right: 310px;
  margin-top: 15px;
  height: 30px;
  border-radius: 10px;
  flex-direction: row;
`;

const IconsContainer = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  margin-right: 10px;
  margin-top: 15px;
  height: 40px;
`;

