import { styles } from "@/assets/styles/workoutStyles";
import BGLayout from "@/components/BGLayout";
import Header from "@/components/Header";
import RatingModal from "@/components/RatingModal";
import ResetModal from "@/components/ResetModal";
import GradientButton from "@/components/ui/GradientButton";
import { ExcerciseData } from "@/constants/JSONData";
import { t } from "@/utils/i18n";
import Toast from "@/utils/Toast";
import {
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const WorkoutScreen = () => {
  const [exercises, setExercises] = useState(ExcerciseData);

  const [restTimer, setRestTimer] = useState(0); // 1:30 in seconds
  const [isResting, setIsResting] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isResetModal, setResetModal] = useState(false);
  const [resetID, setResetID] = useState<null | number>(null);
  const [totalPoints, setTotalPoints] = useState(0);

  const { showToast } = Toast();
  useEffect(() => {
    let interval;
    if (isResting && restTimer > 0) {
      interval = setInterval(() => {
        setRestTimer((prev) => prev - 1);
      }, 1000);
    }
    if (interval) {
      return () => clearInterval(interval);
    }
  }, [isResting, restTimer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const updateExercise = (
    id: number,
    field: string,
    value: string | number
  ) => {
    setExercises((prev) =>
      prev.map((exercise) =>
        exercise.id === id ? { ...exercise, [field]: value } : exercise
      )
    );
  };

  const logSet = (id: number) => {
    const exercise = exercises.find((ex) => ex.id === id);
    if (exercise && exercise.currentSet < exercise.totalSets) {
      updateExercise(id, "currentSet", exercise.currentSet + 1);
      setIsResting(true);
      setRestTimer(90);
      if (!exercise.reset) {
        setTotalPoints((prev) => prev + exercise.points);
        showToast(`${exercise.points} XP for ${exercise.name} Added`);
      }
    }
  };

  const addExtraSet = (id: number) => {
    // debugger;
    // updateExercise(id, "hasExtraSet", false);
    let exercise = exercises.find((ex) => ex.id === id);
    if (exercise) {
      updateExercise(id, "totalSets", exercise.totalSets + 1);
    }
  };

  const renderSetDots = (current: number, total: number) => {
    return (
      <View style={styles.dotsContainer}>
        {Array.from({ length: total }, (_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index < current ? styles.completedDot : styles.incompleteDot,
            ]}
          />
        ))}
      </View>
    );
  };
  const handleResetConfirm = (id: number) => {
    setResetModal(false);
    setExercises((prev) =>
      prev.map((exercise) =>
        exercise.id === id
          ? { ...exercise, currentSet: 0, reset: true }
          : exercise
      )
    );
  };

  const ExerciseCard = ({ exercise }: { exercise: any }) => (
    <View style={styles.exerciseCard} key={exercise.id}>
      <View style={styles.exerciseHeader}>
        <View style={styles.exerciseInfo}>
          <Image source={exercise.icon} style={styles.exerciseEmoji} />
          <Text style={styles.exerciseName}>{exercise.name}</Text>
        </View>
        <View style={styles.exerciseActions}>
          {exercise.totalSets == exercise.currentSet && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                setResetModal(true);
                setResetID(exercise?.id);
              }}
            >
              <Text style={styles.actionButtonText}>
                <MaterialCommunityIcons
                  name="arrow-u-left-top"
                  size={24}
                  color="gray"
                />
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>
              <MaterialCommunityIcons
                name="information-outline"
                size={24}
                color="gray"
              />
              {/* i */}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.exerciseControls}>
        <View style={styles.controlSection}>
          <Text style={styles.controlLabel}>{t("workout.reps")}</Text>
          <View style={styles.controlGroup}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() =>
                updateExercise(
                  exercise.id,
                  "reps",
                  Math.max(0, exercise.reps - 1)
                )
              }
            >
              <Text style={styles.controlButtonText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.controlValue}>{exercise.reps}</Text>
            <TouchableOpacity
              style={styles.controlButtonGreen}
              onPress={() =>
                updateExercise(exercise.id, "reps", exercise.reps + 1)
              }
            >
              <Text style={styles.controlButtonTextWhite}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.controlSection}>
          <Text style={styles.controlLabel}>{t("workout.kg")}</Text>
          <View style={styles.controlGroup}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() =>
                updateExercise(
                  exercise.id,
                  "weight",
                  Math.max(0, exercise.weight - 1)
                )
              }
            >
              <Text style={styles.controlButtonText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.controlValue}>{exercise.weight}</Text>
            <TouchableOpacity
              style={styles.controlButtonGreen}
              onPress={() =>
                updateExercise(exercise.id, "weight", exercise.weight + 1)
              }
            >
              <Text style={styles.controlButtonTextWhite}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.progressSection}>
        {renderSetDots(exercise.currentSet, exercise.totalSets)}
        <Text style={styles.progressText}>
          {exercise.currentSet}/{exercise.totalSets}
        </Text>
      </View>

      <View style={styles.actionSection}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
          {exercise.currentSet > 0 && (
            <View style={styles.completeSetBadge}>
              <Ionicons name="checkmark-circle" size={24} color={"#00D664"} />
              <Text>{exercise.currentSet}</Text>
            </View>
          )}
          {exercise.totalSets === exercise.currentSet ? (
            <GradientButton
              style={{ flex: 1 }}
              onPress={() => addExtraSet(exercise.id)}
              label={t("workout.extra_set")}
              locations={[0, 0.3, 1]}
            ></GradientButton>
          ) : (
            <GradientButton
              style={{ flex: 1 }}
              colors={["#3D3DDF", "#876AE8"]}
              onPress={() => logSet(exercise.id)}
              label={t("workout.log_set")}
            ></GradientButton>
          )}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <BGLayout>
        <StatusBar barStyle="light-content" />

        {/* Header */}
        <Header title={t("workout.title")} />

        {/* MainContent */}
        <FlatList
          data={exercises}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ExerciseCard exercise={item} />}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        />

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <View style={styles.timerSection}>
            <View style={styles.timerContainer}>
              {/* <View style={styles.timerDot} /> */}
              <MaterialIcons name="timer" size={30} color="#00D664" />
              <View>
                <Text style={styles.timerValue}>{formatTime(restTimer)}</Text>
                <Text style={styles.timerLabel}>{t("workout.rest_timer")}</Text>
              </View>
            </View>
            <GradientButton
              label={t("workout.final_session")}
              locations={[0, 0.2, 1]}
              onPress={() => setShowModal(true)}
            ></GradientButton>
          </View>
        </View>
        <RatingModal
          visible={showModal}
          onClose={() => setShowModal(false)}
          totalPoints={totalPoints}
        />
        <ResetModal
          visible={isResetModal}
          onClose={() => setResetModal(false)}
          onConfirm={() => {
            resetID && handleResetConfirm(resetID);
          }}
        />
      </BGLayout>
    </SafeAreaView>
  );
};

export default WorkoutScreen;
