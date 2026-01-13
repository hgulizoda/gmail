import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";

export default function MeetScreen() {
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 30 }}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Video calls and meetings for everyone</Text>
        <Text style={styles.subtitle}>
          Google Meet provides video calling for collaboration and fun – no
          matter where you are.
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.newMeetingBtn}>
          <Ionicons name="videocam" size={20} color="#fff" />
          <Text style={styles.newMeetingText}>New meeting</Text>
        </TouchableOpacity>

        <View style={styles.inputWrapper}>
          <Ionicons name="keypad-outline" size={18} color="#666" />
          <TextInput
            placeholder="Enter the meeting code or link"
            placeholderTextColor="#666"
            style={styles.input}
          />
        </View>

        <TouchableOpacity>
          <Text style={styles.joinText}>Join</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <View style={styles.illustrationWrapper}>
        <TouchableOpacity style={styles.arrow}>
          <Ionicons name="chevron-back" size={22} color="#555" />
        </TouchableOpacity>

        <View style={styles.circle}>
          <Image
            source={require("../../../assets/images/meet.jpg")} // replace with your image
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <TouchableOpacity style={styles.arrow}>
          <Ionicons name="chevron-forward" size={22} color="#555" />
        </TouchableOpacity>
      </View>

      {/* Bottom Text */}
      <View style={styles.bottomText}>
        <Text style={styles.bottomTitle}>Invite link</Text>
        <Text style={styles.bottomSubtitle}>
          Click <Text style={{ fontWeight: "600" }}>New meeting</Text> to get a
          link and send it to those you want to invite.
        </Text>

        {/* Dots */}
        <View style={styles.dots}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    lineHeight: 22,
    width: "90%",
  },

  actions: {
    marginTop: 30,
    alignItems: "center",
    gap: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  newMeetingBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a73e8",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },

  newMeetingText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 24,
    paddingHorizontal: 14,
    height: 44,
    width: "50%",
  },

  input: {
    marginLeft: 8,
    flex: 1,
    fontSize: 14,
  },

  joinText: {
    fontSize: 15,
    color: "#1a73e8",
    fontWeight: "500",
  },

  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 30,
  },

  illustrationWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "90%",
    alignSelf: "center",
  },

  arrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
  },

  circle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#e8f0fe",
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: 160,
    height: 160,
  },

  bottomText: {
    marginTop: 30,
    alignItems: "center",
  },

  bottomTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },

  bottomSubtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    lineHeight: 20,
  },

  dots: {
    flexDirection: "row",
    marginTop: 16,
    gap: 6,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#ccc",
  },

  activeDot: {
    backgroundColor: "#1a73e8",
  },
});
