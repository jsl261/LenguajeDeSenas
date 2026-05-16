import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function App() {
  // 1. La memoria de la app (guardamos la palabra y el emoji actual)
  const [señaActual, setSeñaActual] = useState("Hola");
  const [emojiActual, setEmojiActual] = useState("👋");

  // 2. La función que cambia el contenido al tocar el botón
  const cambiarSeña = () => {
    if (señaActual === "Hola") {
      setSeñaActual("Gracias");
      setEmojiActual("🙏");
    } else {
      setSeñaActual("Hola");
      setEmojiActual("👋");
    }
  };

  return (
    <View style={styles.container}>
      {/* Título de la aplicación */}
      <Text style={styles.header}>🤟 LSA Aprendizaje</Text>

      {/* Tarjeta interactiva */}
      <View style={styles.tarjeta}>
        <Text style={styles.emojiSeña}>{emojiActual}</Text>
        <Text style={styles.textoSeña}>{señaActual}</Text>
      </View>

      {/* Botón para interactuar */}
      <TouchableOpacity style={styles.boton} onPress={cambiarSeña}>
        <Text style={styles.textoBoton}>Siguiente Seña</Text>
      </TouchableOpacity>
    </View>
  );
}

// 3. El diseño visual (colores, tamaños y formas)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF6F6", // Fondo celeste claro amigable
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0081C9", // Azul institucional
    position: "absolute",
    top: 60,
  },
  tarjeta: {
    backgroundColor: "#FFFFFF",
    width: "85%",
    padding: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5, // Sombra específica para Android
    marginBottom: 30,
  },
  emojiSeña: {
    fontSize: 80,
    marginBottom: 10,
  },
  textoSeña: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333333",
  },
  boton: {
    backgroundColor: "#0081C9",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  textoBoton: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
