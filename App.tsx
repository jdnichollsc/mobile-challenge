import {
  StyleSheet,
  SafeAreaView,
  Text,
  FlatList,
  Button,
  View,
} from "react-native";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useContacts } from "./src/hooks/useContacts";
import Contact from "./src/components/Contact";

function App() {
  const { contacts } = useContacts();
  const [selectedContacts, setSelectContacts] = useState([]);

  const handleSelectContact = (contactId: number) => {
    setSelectContacts((prevState) =>
      selectedContacts.includes(contactId)
        ? [...prevState.filter((cId) => cId !== contactId)]
        : [...prevState, contactId]
    );
  };
  console.log(selectedContacts);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.h1}>Select +6 supporters</Text>

      <FlatList
        data={contacts}
        renderItem={(contact) => (
          <Contact
            data={contact.item}
            isSelected={selectedContacts.includes(contact.item.id)}
            onSelect={handleSelectContact}
          />
        )}
      />

      <View>
        <Button title="Continue" />
      </View>
    </SafeAreaView>
  );
}

const queryClient = new QueryClient();

export default () => {
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#ecf0f1",
    padding: 8,
  },
  h1: {
    margin: 28,
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
  },
});
