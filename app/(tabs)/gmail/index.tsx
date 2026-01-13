import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomePage() {
  const emails = Array.from({ length: 25 }, (_, i) => ({
    id: i.toString(),
    sender: `Sender ${i + 1}`,
    subject: `Subject of email ${i + 1}`,
    snippet: `This is a short preview of email number ${i + 1}.`,
    time: `${8 + (i % 12)}:${i % 60 < 10 ? "0" : ""}${i % 60} AM`,
    unread: i % 3 === 0,
  }));

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={emails}
        keyExtractor={(item) => item.id}
        style={styles.container}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.emailItem, item.unread && styles.unreadEmail]}
          >
            <View style={styles.emailLeft}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.sender.charAt(0)}</Text>
              </View>
              <View style={styles.emailContent}>
                <View style={styles.emailHeader}>
                  <Text style={styles.sender}>{item.sender}</Text>
                  <Text style={styles.time}>{item.time}</Text>
                </View>
                <Text style={styles.subject}>{item.subject}</Text>
                <Text style={styles.snippet}>{item.snippet}</Text>
              </View>
            </View>
            {item.unread && (
              <Ionicons name="mail-unread-outline" size={24} color="#d93025" />
            )}
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.composeButton}>
        <Ionicons name="create-outline" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  emailItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderColor: "#eee",
    alignItems: "center",
  },
  composeButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: "#1a73e8",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  unreadEmail: {
    backgroundColor: "#f2f2f2",
  },
  emailLeft: {
    flexDirection: "row",
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#bbb",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  emailContent: {
    flex: 1,
  },
  emailHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  sender: {
    fontWeight: "600",
    fontSize: 15,
  },
  time: {
    fontSize: 12,
    color: "#555",
  },
  subject: {
    fontWeight: "500",
    fontSize: 14,
    marginBottom: 2,
  },
  snippet: {
    fontSize: 13,
    color: "#555",
  },
});
