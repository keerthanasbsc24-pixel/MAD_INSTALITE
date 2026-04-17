mport React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import DeviceInfo from 'react-native-device-info';

const ProfileScreen = () => {
  const [battery, setBattery] = useState(0);

  
  useEffect(() => {
    DeviceInfo.getBatteryLevel().then(level => {
      setBattery(level * 100);
    });
  }, []);

  
  const posts = [
    { id: '1', image: require('../assets/Pic1.jpg') },
    { id: '2', image: require('../assets/Pic2.jpg') },
    { id: '3', image: require('../assets/Pic3.jpeg') },
    { id: '4', image: require('../assets/Pic4.jpg') },
    { id: '5', image: require('../assets/Pic5.webp') },
    { id: '6', image: require('../assets/Pic1.jpg') }
  ];

  return (
    <View style={styles.container}>
      
      
      <View style={styles.profileHeader}>
        <Image
          source={require('../assets/Pic2.jpg')}
          style={styles.profileImage}
        />
        <Text style={styles.username}>emma_wat</Text>
        <Text style={styles.battery}>
          Battery Level: {battery.toFixed(0)}%
        </Text>
      </View>

      
      <FlatList
        data={posts}
        numColumns={3}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image source={item.image} style={styles.gridImage} />
        )}
      />

    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  profileHeader: {
    alignItems: 'center',
    padding: 15
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  battery: {
    marginTop: 5,
    fontSize: 16,
    color: 'green'
  },
  gridImage: {
    width: '33%',
    height: 120,
    margin: 1
  }
});








