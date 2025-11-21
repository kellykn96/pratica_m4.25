import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE = "itens";

export async function listarItens() {
  const dados = await AsyncStorage.getItem(CHAVE);
  return dados ? JSON.parse(dados) : [];
}

export async function salvarItem(item) {
  const itens = await listarItens();
  itens.push(item);
  await AsyncStorage.setItem(CHAVE, JSON.stringify(itens));
}

export async function atualizarItem(id, novo) {
  const itens = await listarItens();
  const novos = itens.map((i) => (i.id === id ? novo : i));
  await AsyncStorage.setItem(CHAVE, JSON.stringify(novos));
}

export async function deletarItem(id) {
  const itens = await listarItens();
  const filtrados = itens.filter((i) => i.id !== id);
  await AsyncStorage.setItem(CHAVE, JSON.stringify(filtrados));
}

