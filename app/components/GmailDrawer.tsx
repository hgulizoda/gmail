import { Entypo, Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function GmailDrawer() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Gmail</Text>

      <View style={styles.statusContainer}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>Active</Text>
        <MaterialIcons name="keyboard-arrow-down" size={20} color="#555" />
      </View>

      <TouchableOpacity style={styles.addStatus}>
        <Feather name="edit-2" size={18} color="#555" />
        <Text style={styles.addStatusText}>Add a status</Text>
      </TouchableOpacity>

      <View style={styles.divider} />

      <DrawerItem
        icon={<Entypo name="inbox" size={20} color="#555" />}
        label="All inboxes"
      />
      <DrawerItem
        icon={<Ionicons name="mail-outline" size={20} color="#555" />}
        label="Inbox"
        count={16}
      />
      <DrawerItem
        icon={<Ionicons name="mail-unread-outline" size={20} color="#555" />}
        label="Unread"
        count={16}
        highlighted
      />

      <Text style={styles.sectionTitle}>All labels</Text>
      <DrawerItem
        icon={<Entypo name="star-outlined" size={20} color="#555" />}
        label="Starred"
      />
      <DrawerItem
        icon={<Feather name="clock" size={20} color="#555" />}
        label="Snoozed"
      />
      <DrawerItem
        icon={
          <MaterialIcons
            name="label-important-outline"
            size={20}
            color="#555"
          />
        }
        label="Important"
        count={12}
      />
      <DrawerItem
        icon={<Entypo name="paper-plane" size={20} color="#555" />}
        label="Sent"
      />
      <DrawerItem
        icon={<MaterialIcons name="schedule" size={20} color="#555" />}
        label="Scheduled"
      />
      <DrawerItem
        icon={<Ionicons name="send-outline" size={20} color="#555" />}
        label="Outbox"
      />
      <DrawerItem
        icon={<Feather name="file-text" size={20} color="#555" />}
        label="Drafts"
      />
    </ScrollView>
  );
}

function DrawerItem({
  icon,
  label,
  count,
  highlighted,
}: {
  icon: React.ReactNode;
  label: string;
  count?: number;
  highlighted?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.item, highlighted ? styles.highlightedItem : null]}
    >
      <View style={styles.itemLeft}>
        {icon}
        <Text style={styles.itemLabel}>{label}</Text>
      </View>
      {count !== undefined && <Text style={styles.itemCount}>{count}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#00c853",
    marginRight: 8,
  },
  statusText: {
    fontSize: 15,
    flex: 1,
    color: "#555",
  },
  addStatus: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  addStatusText: {
    marginLeft: 8,
    color: "#555",
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 10,
  },
  sectionTitle: {
    marginTop: 15,
    marginLeft: 20,
    fontSize: 13,
    color: "#888",
    fontWeight: "600",
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemLabel: {
    marginLeft: 12,
    fontSize: 15,
    color: "#555",
  },
  itemCount: {
    fontSize: 14,
    color: "#555",
    fontWeight: "600",
  },
  highlightedItem: {
    backgroundColor: "#e0e0e0",
    borderRadius: 20,
  },
});
