import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const moods = [
  {
    label: "Very Happy",
    image: require("../../images/emojie/very-happy.png"),
  },
  {
    label: "Happy",
    image: require("../../images/emojie/happy.png"),
  },
  {
    label: "Neutral",
    image: require("../../images/emojie/neutral.png"),
  },
  {
    label: "Sad",
    image: require("../../images/emojie/sad.png"),
  },
  {
    label: "Stressed",
    image: require("../../images/emojie/very-sad.png"),
  },
];

const moodImages = {
  "Very Happy": require("../../images/emojie/very-happy.png"),
  Happy: require("../../images/emojie/happy.png"),
  Neutral: require("../../images/emojie/neutral.png"),
  Sad: require("../../images/emojie/sad.png"),
  Stressed: require("../../images/emojie/very-sad.png"),
};

export default function Index() {
  const [selectedMood, setSelectedMood] = useState("Neutral");
  const [note, setNote] = useState("");
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
  loadHistory();
}, []);

const loadHistory = async () => {
  try {
    const savedHistory = await AsyncStorage.getItem("history");

    if (savedHistory !== null) {
      setHistory(JSON.parse(savedHistory));
    }
  } catch (error) {
    console.log("Error loading history:", error);
  }
};

const saveMood = async () => {
  if (note.trim() === "") return;

  const now = new Date();

  const date = now.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const newEntry = {
    date,
    time,
    mood: selectedMood,
    note,
    image: moodImages[selectedMood as keyof typeof moodImages],
  };

  const updatedHistory = [newEntry, ...history];

  setHistory(updatedHistory);

  await AsyncStorage.setItem("history",JSON.stringify(updatedHistory) );

  setNote("");
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>How are you feeling today?</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {moods.map((item) => (
            <TouchableOpacity
              key={item.label}
              onPress={() => setSelectedMood(item.label)}
              style={[
                styles.card,
                selectedMood === item.label && styles.selectedCard,
              ]}
            >
              <Image source={item.image} style={styles.emoji} />
              <Text
                style={[
                  styles.cardText,
                  selectedMood === item.label && { color: "#6C4DFF" },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.notes}>Notes</Text>

        <View style={styles.inputBox}>
          <TextInput
            multiline
            maxLength={500}
            placeholder="Write whatever you want to.."
            value={note}
            onChangeText={setNote}
            style={styles.input}
          />

          <Text style={styles.counter}>{note.length}/500</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={saveMood}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>

        {history.map((item, index) => (
          <View key={index}>
            {(index === 0 || history[index - 1].date !== item.date) && (
              <Text style={styles.date}>{item.date}</Text>
            )}

            <View style={styles.historyCard}>
              <Image source={item.image} style={styles.historyEmoji} />

              <View style={{ flex: 1 }}>
                <Text style={styles.time}>{item.time}</Text>
                <Text style={styles.historyMood}>{item.mood}</Text>
                <Text style={styles.historyNote}>{item.note}</Text>
              </View>

              <Text style={{ fontSize: 24 }}>›</Text>
            </View>
          </View>
        ))}

        { <View style={styles.bottom}>
          <Text style={styles.active}>🏠 Home</Text>
          <Text>📊 Stats</Text>
        </View> }

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 18,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 15,
  },

  card: {
    width: 95,
    height: 120,
    backgroundColor: "white",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    elevation: 3,
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: "#6C4DFF",
  },

  emoji: {
    width: 52,
    height: 52,
    resizeMode: "contain",
    marginBottom: 10,
  },

  cardText: {
    fontSize: 15,
  },

  notes: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 25,
    marginBottom: 10,
  },

  inputBox: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 15,
    elevation: 2,
  },

  input: {
    minHeight: 110,
    textAlignVertical: "top",
    fontSize: 16,
  },

  counter: {
    alignSelf: "flex-end",
    color: "gray",
  },

  button: {
    backgroundColor: "#6C4DFF",
    marginTop: 20,
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },

  date: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 30,
    marginBottom: 10,
  },

  historyCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },

  historyEmoji: {
    width: 45,
    height: 45,
    marginRight: 15,
  },

  time: {
    color: "gray",
    fontSize: 12,
  },

  historyMood: {
    fontSize: 18,
    fontWeight: "700",
  },

  historyNote: {
    color: "gray",
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 25,
  },

  active: {
    color: "#6C4DFF",
    fontWeight: "700",
  },
});