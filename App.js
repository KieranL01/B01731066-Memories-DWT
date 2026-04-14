import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Text,
  View,
  StatusBar,
  FlatList,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  StyleSheet,
  Alert
} from 'react-native';
import styled from 'styled-components/native';
import AddInput from './Components/AddInput';
import TodoList from './Components/TodoList';
import MapHeader from './Components/MapHeader';
import * as Font from 'expo-font';
import AppLoading from 'expo-app-loading';
import Empty from './Components/Empty';
import Header from './Components/Header';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useRoute } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  createStaticNavigation,
  useFocusEffect,
} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';


const getFonts = () =>
  Font.loadAsync({
    'poppins-regular': require('./assets/fonts/Poppins/Poppins-Regular.ttf'),
    'poppins-bold': require('./assets/fonts/Poppins/Poppins-Bold.ttf'),
  });

const MyTabs = createBottomTabNavigator({
  screenOptions: ({ route }) => ({
    tabBarIcon: ({ focused, color, size }) => {
      let iconName;

      if (route.name === 'Memories') {
        iconName = focused ? 'cloud' : 'cloud-outline';
      } else if (route.name === 'Map') {
        iconName = focused ? 'earth' : 'earth-outline';
      }

      return <Ionicons name={iconName} size={size} color={color} />;
    },
    tabBarActiveTintColor: 'hotpink',
    tabBarInactiveTintColor: 'gray',
    lazy: false,
    headerShown: false,
    
  }),
  screens: {
    Memories: Home,
    Map: Map,
  },
});

function Home() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permission to access location was denied');
        return;
      }
      console.log('Permission to access location was granted');
    })();
  }, []);
  const emptyAlert = () => {
    Alert.alert('Invalid Input', 'Memory cannot be empty. Please enter a name.',
      { text: 'OK', onPress: () => console.log('OK Pressed') },
    );
  }
  const storeData = async (key, value) => {
    console.log('storeData key', key, 'value(s)', value);
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (e) {
      console.log('storeData failure');
      console.log(e);
    }
  };

  const getData = async (key) => {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value !== null) {
        setData(JSON.parse(value));
      }
    } catch (e) {
      console.log(e);
      setData([]);
    }
  };



  const mounted = useRef(false);
  useFocusEffect(
    React.useCallback(() => {
      console.log('mounted');
      mounted.current = true;
      getData('tasks');
      return () => {
        console.log('unmounting...');
        mounted.current = false;
      };
    }, [])
  );

  useEffect(() => {
    if (mounted.current) storeData('tasks', data);
  }, [data]);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permission to access location was denied');
        return;
      }
      console.log('Permission to access location was granted');
    })();
  }, []);

  const deleteItem = (key) => {
    
    const stillTodo = (prevTodo) => {
      return prevTodo.filter((todo) => todo.key != key);
    };

    Alert.alert('Confirm Delete', 'Are you sure you want to permanently adelete this memory?',[
      {text: 'Cancel'},
      { text: 'OK', onPress: () =>     setData(stillTodo)
},
      

    ]);
  };


  const editItem = (key) => {
      const oldName = data.find((task) => task.key == key);
      Alert.prompt('Changing Memory Name','Please enter a new memory name',
      async (updateName) => {
        if (!updateName || updateName.trim() == '' || typeof updateName !== 'string') {
        emptyAlert();
        return;
        }
        const changedName = data.map((task) => task.key == key
        ? {...task, value: updateName.trim()}
        : task

        );
        setData(changedName);
        await AsyncStorage.setItem('tasks', JSON.stringify(changedName));
    
    },
    'plain-text',
    oldName.value
  );
};


  if (fontsLoaded) {
    return (
      <ComponentContainer>
        <View>
          <StatusBar barStyle="light-content" backgroundColor="midnightblue" />
        </View>

        <View>
          <FlatList
            data={data}
            ListHeaderComponent={() => <Header />}
            ListEmptyComponent={() => <Empty />}
            keyExtractor={(item) => item.key}
            renderItem={({ item }) => (
              <TodoList item={item} deleteItem={deleteItem} editItem={editItem} />
            )}
          />
        </View>
      </ComponentContainer>
    );
  } else {
    return (
      <AppLoading
        startAsync={getFonts}
        onFinish={() => {
          setFontsLoaded(true);
        }}
        onError={console.warn}
      />
    );
  }
}

function Map() {
  const [location, setLocation] = useState(null);
  const [mark, setMark] = useState(null);
  const [data, setData] = useState([]);
  const route = useRoute();
  const viewCoords = route.params?.coords;

  const emptyAlert = () => {
    Alert.alert('Invalid Input', 'Memory cannot be empty. Please enter a name.',[
      { text: 'OK', onPress: () => console.log('OK Pressed')}
    ]);
  }
  const submitHandler = async (value) => {
    if (!value || value.trim() == '' || typeof value !== 'string') {
      emptyAlert();
      return;
    }
    const key = Math.random().toString();
    const memList = await AsyncStorage.getItem('tasks');
    const checkEmpty = memList ? JSON.parse(memList) : [];
    const place = location ? await Location.reverseGeocodeAsync(location.coords) : 'No Location';
    const date = new Date().toISOString().slice(0, 10);

    const newMemory = {
      value: value.trim(),
      key: key,
      location: location,
      place: place,
      date: date,
    };

    const newList = [newMemory, ...checkEmpty];
    const jsonList = JSON.stringify(newList);
    await AsyncStorage.setItem('tasks', jsonList);
    setData(newList);
  };

  useFocusEffect(
    React.useCallback(() => {
      (async () => {

        if (viewCoords) {
          setLocation({coords: viewCoords,});
          setMark({coords: viewCoords,});
        }
        else {
          let location = await Location.getCurrentPositionAsync({});
          setLocation(location);
          setMark(location);
        }

      })();
    }, [viewCoords])
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible ={false}>
    <View style={styles.container}>
      <View style={styles.container}>
      
      {location ? (
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          region={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.08,
            longitudeDelta: 0.1,
          }}>
          <Marker
            coordinate={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
            }}
          />
        </MapView>
      ):
      <View style={styles.nomap}>
      <TextMess>
      Current location disabled due to lack of permissions. {`\n`}
      You can still view the locations of your memories.
      </TextMess>
      </View>}
      </View>
      <MapHeader />
      <KeyboardAvoidingView
        style={styles.textbox}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <AddInput submitHandler={submitHandler} />
      </KeyboardAvoidingView>
    </View>
    </TouchableWithoutFeedback>
  );
}

const Navigation = createStaticNavigation(MyTabs);

export default function App() {
    const [fontsLoaded, setFontsLoaded] = useState(false);
    if (!fontsLoaded) {
      return (
      <AppLoading
        startAsync={getFonts}
        onFinish={() => {
          setFontsLoaded(true);
        }}
        onError={console.warn}
      />
    );
    }

  return <Navigation />;
}

const TextMess = styled.Text`
text-align: center`;
const ComponentContainer = styled.View`
  background: hotpink;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;`;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'hotpink',
  },
  textbox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  map: {
    width: '100%',
    height: '100%',
  },

  nomap: {
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: 'grey',
    fontSize: '20px',
    color: 'white',
  }
});

