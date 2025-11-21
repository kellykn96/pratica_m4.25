import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Button } from "react-native";
import { useRouter, useNavigation } from "expo-router";
import { listarItens } from "./storage/itemStorage";

export default function Index() {
  const router = useRouter();
  const navigation = useNavigation();
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", async () => {
      const dados = await listarItens();
      setItens(dados);
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Cadastrar Novo" onPress={() => router.push("form")} />

      <FlatList
        data={itens}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              padding: 15,
              marginTop: 10,
              borderWidth: 1,
              borderRadius: 8,
            }}
            onPress={() =>
              router.push({ pathname: "form", params: { id: item.id } })
            }
          >
            <Text style={{ fontSize: 18 }}>{item.nome}</Text>
            <Text style={{ marginTop: 5, color: "#666" }}>
              {item.localizacao}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
