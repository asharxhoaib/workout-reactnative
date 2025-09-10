import { Entypo } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import React from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function Header({ title = "" }: { title?: string }) {
  const navigation = useNavigation();
  return (
    <View style={styles.header}>
      {/* <LinearGradient
        colors={["#8b5cf6", "#06b6d4"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      /> */}
      <View style={styles.headerContent}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>
            <Entypo name="chevron-small-left" size={24} />
          </Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        <View style={styles.headerRight} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 120,
    position: "relative",
  },
  headerGradient: {
    position: "absolute",
    top: 0,
    right: 0,
    width: width * 0.6,
    height: 120,
    borderBottomLeftRadius: 40,
  },
  headerContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  backButtonText: {
    fontSize: 24,
    color: "#374151",
    fontWeight: "300",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
  },
  headerRight: {
    width: 40,
  },
});
