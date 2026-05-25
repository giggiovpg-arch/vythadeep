import { Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#09090B',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: '#F8FAFC', fontSize: 18 }}>VythaLab</Text>
    </View>
  );
}
