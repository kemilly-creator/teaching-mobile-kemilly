import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartaoIndicador } from "../components/CartaoIndicador";
import { INDICADORES } from "../src/dominio";

export default function Index() {
  const [somenteAtencao, setSomenteAtencao] = useState<boolean>(false);
  const indicadoresVisiveis = somenteAtencao
    ? INDICADORES.filter((indicador) => indicador.situacao === "atencao")
    : INDICADORES;

  function alternarFiltro(): void { setSomenteAtencao((valorAtual) => !valorAtual); }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.cabecalho}>
          <Image source={require("../assets/images/painel-didatico.png")} style={styles.imagem} resizeMode="contain" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />
          <View style={styles.textosCabecalho}>
        <Text style={styles.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
        <Text accessibilityRole="header" style={styles.titulo}>Painel EDA</Text>
        <Text style={styles.introducao}>Indicadores simulados de permanência estudantil.</Text>
          </View>
        </View>
        <Text style={styles.aviso}>DADOS FICTÍCIOS E AGREGADOS · Não representam uma turma real.</Text>

        <View style={styles.controles}>
          <Pressable
            onPress={alternarFiltro}
            accessibilityRole="button"
            accessibilityLabel={somenteAtencao ? "Mostrar todos os indicadores" : "Mostrar somente indicadores em atenção"}
            accessibilityState={{ selected: somenteAtencao }}
            style={({ pressed }) => [styles.botao, somenteAtencao && styles.botaoAtivo, pressed && styles.pressionado]}
          >
            <Text style={[styles.textoBotao, somenteAtencao && styles.textoBotaoAtivo]}>
              {somenteAtencao ? "Mostrar todos" : "Somente atenção"}
            </Text>
          </Pressable>
          <Text accessibilityLiveRegion="polite" style={styles.contagem}>{indicadoresVisiveis.length} exibidos · {somenteAtencao ? "Filtro ativo: atenção" : "Todos os indicadores"}</Text>
        </View>

        <View style={styles.lista}>
          {indicadoresVisiveis.map((indicador) => (
            <CartaoIndicador key={indicador.id} indicador={indicador} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F8FAFC" },
  conteudo: { padding: 20, paddingBottom: 36, width: "100%", maxWidth: 720, alignSelf: "center" },
  cabecalho: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 12 },
  imagem: { width: 80, height: 80 },
  textosCabecalho: { flex: 1, minWidth: 180 },
  marca: { color: "#B91C1C", fontSize: 12, fontWeight: "700" },
  titulo: { color: "#166534", fontSize: 30, fontWeight: "800", marginTop: 6 },
  introducao: { color: "#334155", fontSize: 16, lineHeight: 23, marginTop: 8 },
  aviso: { color: "#475569", fontSize: 12, lineHeight: 18, marginTop: 8 },
  pressionado: { opacity: 0.78 },
  controles: { flexWrap: "wrap", gap: 12, alignItems: "center", flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  botao: { minHeight: 48, minWidth: 48, justifyContent: "center", backgroundColor: "#FFFFFF", borderColor: "#166534", borderRadius: 999, borderWidth: 2, paddingHorizontal: 16, paddingVertical: 10 },
  botaoAtivo: { backgroundColor: "#166534" },
  textoBotao: { color: "#166534", fontSize: 14, fontWeight: "700" },
  textoBotaoAtivo: { color: "#FFFFFF" },
  contagem: { color: "#475569", fontSize: 14 },
  lista: { marginTop: 16 },
});
