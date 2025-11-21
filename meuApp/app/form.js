import * as Location from "expo-location";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { atualizarItem, deletarItem, listarItens, salvarItem } from "./storage/itemStorage";

export default function Form() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const idEdicao = params.id ? Number(params.id) : null;

  const [nome, setNome] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [editando, setEditando] = useState(false);

  useEffect(() => {
    if (idEdicao) {
      carregarItem();
      setEditando(true);
    }
  }, []);

  async function carregarItem() {
    const itens = await listarItens();
    const item = itens.find((i) => i.id === idEdicao);

    if (item) {
      setNome(item.nome);
      setLocalizacao(item.localizacao);
    }
  }

  async function pegarLocalizacao() {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão negada");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocalizacao(`Lat: ${loc.coords.latitude}, Lng: ${loc.coords.longitude}`);
  }

  async function salvar() {
    if (!nome.trim()) {
      Alert.alert("Erro", "O nome é obrigatório.");
      return;
    }

    const item = {
      id: idEdicao ?? Date.now(),
      nome,
      localizacao,
    };

    if (editando) {
      await atualizarItem(item.id, item);
    } else {
      await salvarItem(item);
    }

    router.back();
  }

  async function excluir() {
    if (!idEdicao) return;

    await deletarItem(idEdicao);
    router.back();
  }

  return (
    <View style={{ padding: 20, gap: 15 }}>
      <Text style={{ fontSize: 18 }}>Nome do Item</Text>

      <TextInput
        value={nome}
        onChangeText={setNome}
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 8,
          borderColor: "#aaa",
        }}
      />

      <Button title="Usar Localização Atual" onPress={pegarLocalizacao} />
      <Text style={{ marginTop: 10 }}>{localizacao}</Text>

      <Button
        title={editando ? "Salvar Alterações" : "Cadastrar"}
        onPress={salvar}
      />

      {editando && (
        <View style={{ marginTop: 20 }}>
          <Button color="red" title="Excluir" onPress={excluir} />
        </View>
      )}
    </View>
  );
}
