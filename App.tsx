import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>MI INSTITUCIÓN EDUCATIVA</Text>
      <Text>¡Bienvenidos a nuestra institución!</Text>

      <Button
        title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Aquí encontrarás nuestras carreras y cursos')}
      />

      <Button
        title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Consulta los horarios de clases')}
      />

      <Button
        title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Comunícate con nuestra institución')}
      />
    </View>
  );
}