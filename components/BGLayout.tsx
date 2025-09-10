import React from "react";
import { Image, StyleSheet, View } from "react-native";

export default function BGLayout({ children }: React.PropsWithChildren<{}>) {
  return (
    <View style={styles.container}>
      {/* <ImageBackground
        source={require("../assets/images/bg-shape.png")}
        style={styles.topImage}
        resizeMode="contain"
      > */}
      <Image
        source={require("../assets/images/bg-shape.png")}
        style={{ position: "absolute", top: 0, right: 0 }}
      />
      <View style={styles.content}>{children}</View>
      {/* </ImageBackground> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    width: "100%",
    height: "100%",
  },
  topImage: {
    flex: 1,
    width: "100%",
    // height: "100%",
    backgroundPosition: "top",
    // height: 180,
  },
  content: {
    flex: 1,
    height: "100%",
    width: "100%",
  },
});
