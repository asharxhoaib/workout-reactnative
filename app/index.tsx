import { styles } from "@/assets/styles/homeStyles";
import { getAvailableLanguages, t } from "@/utils/i18n";
import { useI18n } from "@/utils/I18nProvider";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Text, TouchableHighlight, View } from "react-native";

export default function Home() {
  const { setAppLanguage, language } = useI18n();
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableHighlight
        style={styles.button}
        underlayColor="#3578e5"
        onPress={() => {
          navigation.navigate("workout");
        }}
      >
        <Text style={styles.btnLabel}>{t("start_workout")}</Text>
      </TouchableHighlight>

      <View style={styles.lang_container}>
        {getAvailableLanguages().map((l) => {
          return (
            <TouchableHighlight
              key={l?.code}
              style={[
                styles.button,
                {
                  paddingHorizontal: 15,
                  backgroundColor: l?.code === language ? "#4285F4" : "#6B7280",
                },
              ]}
              underlayColor="#3578e5"
              onPress={() => {
                setAppLanguage(l?.code);
                // initializeI18n();
              }}
            >
              <Text style={styles.btnLabel}>{l?.flag + " " + l?.name}</Text>
            </TouchableHighlight>
          );
        })}
      </View>
    </View>
  );
}
