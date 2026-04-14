import React, { useState } from "react";
import {Keyboard} from "react-native";
import styled from "styled-components/native";
import { AntDesign } from "@expo/vector-icons";

export default function AddInput({ submitHandler }) {
  const [value, setValue] = useState("");

  const onChangeText = (text) => {
    setValue(text);
  };

  return (
    <ComponentContainer scrollable={false}>
      <InputContainer>
        <Input placeholder="Add Memory..." placeholderTextColor='#a1a1a1' onChangeText={onChangeText} ref={input => { this.textInput = input }} />
      </InputContainer>
      <SubmitButton
        onPress={() => {
          setValue(submitHandler(value));
          this.textInput.clear();
          setValue('');
          Keyboard.dismiss();
        }}
      >
        <AntDesign name="plus" size={24} color="black" />
      </SubmitButton>
    </ComponentContainer>
  );
}

const ComponentContainer = styled.View`
  flex-direction: row;
  background-color: hotpink
`;

const InputContainer = styled.View`
  flex-direction: row;
  border-radius: 10px;
  background-color: hotpink
`;

const Input = styled.TextInput`
  font-family: poppins-regular;
  font-size: 20px;
  background-color: white;
  width: 300px;
  margin-right: 20px;
  padding: 10px;
  margin-bottom: 20px;
  border-radius: 10px;
`;

const SubmitButton = styled.TouchableOpacity`
  width: 50px;
  justify-content: center;
  align-items: center;
  background-color: whitesmoke;
  margin-bottom: 20px;
  border-radius: 50px;
`;
