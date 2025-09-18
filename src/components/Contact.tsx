import { StyleSheet, View, Text } from "react-native";
import React from "react";
import { Image } from "expo-image";
import { Checkbox } from "expo-checkbox";
import { Contact } from "../hooks/useContacts";

export type ContactProps = {
  data: Contact & {
    id: number;
    name: string;
  };
  isSelected: boolean;
  onSelect: (cId: number) => void;
};

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const ContactComponent: React.FC<ContactProps> = ({
  data,
  isSelected,
  onSelect,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source="https://picsum.photos/seed/696/3000/2000"
          placeholder={{ blurhash }}
          contentFit="cover"
          transition={1000}
        />
      </View>
      <View style={styles.col}>
        <Text style={styles.h1}>{data.name}</Text>
        <Text style={styles.h2}>{data.number}</Text>
      </View>
      <View>
        <Checkbox
          style={styles.checkbox}
          value={isSelected}
          onValueChange={() => onSelect(data.id)}
        />
      </View>
    </View>
  );
};

export default ContactComponent;

const styles = StyleSheet.create({
  col: {
    flex: 1,
    flexDirection: "column",
  },
  h1: {
    margin: 28,
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
  },
  h2: {
    margin: 28,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  container: {
    flex: 1,
    flexDirection: "row",
  },
  imageContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    flex: 1,
    width: "100%",
    backgroundColor: "#0553",
  },
  checkbox: {
    margin: 8,
  },
});
