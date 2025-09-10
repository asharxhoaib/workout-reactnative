import React, { useState } from "react";
import {
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import GradientButton from "./ui/GradientButton";

const { width, height } = Dimensions.get("window");

const ResetModal = ({
  visible,
  onClose,
  onConfirm,
}: {
  visible: boolean;
  onClose: any;
  onConfirm: any;
}) => {
  const [sessionNotes, setSessionNotes] = useState("");
  const [caloriesBurned] = useState(220); // You can make this dynamic
  const [rating, setRating] = useState(0);

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <View style={styles.modalContainer}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.title}>Reset Exercise</Text>
              </View>

              {/* Session Rating */}
              <View style={styles.ratingSection}>
                <Text style={styles.ratingQuestion}>No Extra XP</Text>
              </View>

              {/* Save Note Button */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                  <Text style={styles.saveNoteText}>Cancel</Text>
                </TouchableOpacity>

                {/* Back to Home Button */}
                <GradientButton
                  style={{ flex: 1 }}
                  colors={["#3D3DDF", "#876AE8"]}
                  onPress={onConfirm}
                  label="Confirm"
                ></GradientButton>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

// Demo Component to show the modal

const styles = StyleSheet.create({
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  keyboardView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  modalContainer: {
    backgroundColor: "white",
    borderRadius: 20,
    width: width * 0.9,
    maxHeight: height * 0.8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 10,
  },
  scrollContent: {
    padding: 24,
  },

  // Header
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#111827",
    textAlign: "center",
    lineHeight: 28,
  },

  // Calories Badge
  caloriesBadge: {
    backgroundColor: "#67F192",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "center",
    marginBottom: 24,
  },
  caloriesText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },

  // Rating Section
  ratingSection: {
    marginBottom: 24,
  },
  ratingQuestion: {
    fontSize: 16,
    color: "#374151",
    textAlign: "center",
    marginBottom: 8,
    fontWeight: "500",
  },
  ratingButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  ratingButton: {
    // width: 48,
    // height: 48,
    // borderRadius: 24,
    // backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    // borderWidth: 2,
    borderColor: "transparent",
  },
  selectedRating: {
    backgroundColor: "#EBF8FF",
    borderColor: "#3B82F6",
  },
  ratingEmoji: {
    fontSize: 24,
  },

  // Notes Section
  notesSection: {
    marginBottom: 20,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },
  notesInput: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#111827",
    minHeight: 100,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  // Cancel Button
  cancelButton: {
    backgroundColor: "#F3F4F6",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    flex: 1,
  },
  saveNoteText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    flex: 1,
  },

  // Back to Home Button
  backToHomeButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  gradientButton: {
    paddingVertical: 16,
    alignItems: "center",
    borderRadius: 12,
  },
  backToHomeText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  // Demo Styles
  demoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    padding: 20,
  },
  demoText: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 30,
    color: "#111827",
  },
  showModalButton: {
    backgroundColor: "#6366F1",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  showModalText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ResetModal;
