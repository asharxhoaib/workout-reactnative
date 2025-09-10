import { ToastAndroid } from 'react-native';

export default function Toast() {
    const showToast = (message:string, duration = ToastAndroid.SHORT, gravity = ToastAndroid.CENTER) => {
ToastAndroid.showWithGravity(
message,
duration,
gravity
);
};
  return {showToast}
}