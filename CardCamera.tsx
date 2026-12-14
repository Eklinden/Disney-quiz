import React from "react";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Linking, StyleSheet as S, Text, View } from "react-native";
import { Button, styles as T } from "./Controls";

export default function CardCamera({
  read,
  fail,
}: {
  read: (data: string) => void;
  fail: (message: string) => void;
}) {
  const [perm, ask] = useCameraPermissions();
  if (!perm) return <Text style={T.copy}>Kontrollerar kameran…</Text>;
  if (!perm.granted)
    return (
      <View style={T.panel}>
        <Text style={T.copy}>
          Kameran används för att läsa koden på kortet. Inga bilder sparas.
        </Text>
        <Button
          label={perm.canAskAgain ? "Tillåt kamera" : "Öppna inställningar"}
          run={() => (perm.canAskAgain ? ask() : Linking.openSettings())}
        />
      </View>
    );
  return (
    <CameraView
      style={S.absoluteFill}
      barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      onMountError={() =>
        fail("Kameran kunde inte starta. Gå hem och öppna skannern igen.")
      }
      onBarcodeScanned={({ data }) => read(data)}
    />
  );
}
