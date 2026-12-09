// React Native's Alert is native-only. Use the browser's dialog on web.
export function showAlert(title: string, message: string) {
  window.alert(`${title}\n\n${message}`);
}
