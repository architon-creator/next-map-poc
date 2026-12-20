import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function Search() {
  const [from, setFrom] = useState("NRT");
  const [to, setTo] = useState("SIN");
  const [date, setDate] = useState("2027-01-20");
  const [adults, setAdults] = useState("1");
  const [error, setError] = useState("");

  function search() {
    const code = /^[A-Z]{3}$/;
    const day = new Date(`${date}T00:00:00Z`);
    if (!code.test(from) || !code.test(to)) return setError("Enter 3-letter airport codes.");
    if (from === to) return setError("From and To must be different.");
    if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== date)
      return setError("Enter a real date as YYYY-MM-DD.");
    if (!/^[1-9]$/.test(adults)) return setError("Adults must be 1 to 9.");
    setError("");
    router.push({ pathname: "/results", params: { from, to, date, adults } });
  }

  const fields = [
    { label: "From", value: from, set: (v: string) => setFrom(v.toUpperCase()), max: 3 },
    { label: "To", value: to, set: (v: string) => setTo(v.toUpperCase()), max: 3 },
    { label: "Departure (YYYY-MM-DD)", value: date, set: setDate, max: 10 },
    { label: "Adults", value: adults, set: setAdults, max: 1 },
  ];

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      {fields.map((f) => (
        <View key={f.label}>
          <Text style={styles.label}>{f.label}</Text>
          <TextInput
            style={styles.input}
            value={f.value}
            onChangeText={f.set}
            maxLength={f.max}
            autoCapitalize="characters"
            autoCorrect={false}
            accessibilityLabel={f.label}
          />
        </View>
      ))}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable style={styles.button} onPress={search} accessibilityRole="button">
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>
      <Pressable style={styles.link} onPress={() => router.push("/device")} accessibilityRole="button">
        <Text style={styles.linkText}>Device details (bridge test)</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16 },
  label: { marginTop: 12, marginBottom: 4, color: "#555" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, fontSize: 18 },
  error: { color: "#b00020", marginTop: 12 },
  button: { marginTop: 24, backgroundColor: "#0b2545", padding: 16, borderRadius: 999, alignItems: "center" },
  link: { marginTop: 16, padding: 12, alignItems: "center" },
  linkText: { color: "#0b2545", fontSize: 16 },
  buttonText: { color: "#fff", fontSize: 18 },
});
