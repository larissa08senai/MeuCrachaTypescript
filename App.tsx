import React from "react";
import {View, Text, StyleSheet,} from "react-native";

export default function App(){
  return(
    <View style={styles.container}>
      <View style={styles.cracha}>
        <Text style={styles.titulo}>CRACHÁ</Text>
        
        <Text style={styles.nome}>Larissa Aparecida</Text>
        <Text style={styles.cargo}>Aluno</Text>
        <Text style={styles.empresa}>SESI/SENAI</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3f2e54",
  },
  cracha:{
    width: 250,
    height: 350,
    backgroundColor: "white",
    borderRadius: 15,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,

  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  nome:{
    fontSize: 22,
    fontWeight: "bold",
    color: "#800080"
  },
  cargo:{
    fontSize: 16,
    marginTop: 10,
  },
  empresa:{
    fontSize: 16,
    marginTop:5,
    color: "blue",
  },
});
