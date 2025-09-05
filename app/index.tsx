import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/gifs/home.gif')}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.btnContainer}>
          <TouchableOpacity style={styles.login} onPress={() => console.log('Login!')}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.register} onPress={() => console.log('Cadastre-se!')}>
            <Text style={styles.registerText}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnContainer: {
    width: '100%',
    marginLeft: '20%',
    position: 'absolute',
    bottom: '10%',
  },
  login: {
    width: '80%',
    paddingVertical: 15,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    opacity: 0.8,
  },
  register: {
    width: '80%',
    paddingVertical: 15,
    marginBottom: 15,
    backgroundColor: '#d8b863',
    borderRadius: 10,
    alignItems: 'center',
    // opacity: 0.8,
  },
  loginText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  registerText: {
    fontWeight: 'bold',
    fontSize: 18,
    color: 'white',
  },
});
