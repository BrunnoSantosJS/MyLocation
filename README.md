# MyLocation

## Sobre o projeto

Aplicativo desenvolvido em React Native como atividade prática da disciplina de Desenvolvimento Mobile, ministrada pelo professor Dionésio.

O MyLocation permite obter a localização atual do dispositivo e registrar lugares visitados.

## Tecnologias utilizadas

- JavaScript
- React Native
- Expo Snack
- Expo Location (expo-location)
- React Navigation

## Funcionalidades

- Captura da latitude e longitude.
- Solicitação de permissão de localização e tratamento de permissão negada.
- Cadastro de lugares visitados.
- Consulta e exclusão de registros.
- Navegação entre três telas.

## Telas do aplicativo

1. **Início:** menu principal.
2. **Localização:** captura das coordenadas e cadastro de lugares.
3. **Histórico:** visualização e exclusão dos registros.

## Armazenamento

Os registros são mantidos em memória utilizando o hook `useState` e são perdidos ao reiniciar completamente o aplicativo.

## Como executar

Acesse o link abaixo para executar o projeto no navegador ou utilize o Expo Go no celular por meio do QR Code disponibilizado pelo Expo Snack.

O aplicativo foi testado no computador e no celular.

## Link do projeto

[Executar MyLocation no Expo Snack](https://snack.expo.dev/@brunnosantos/mylocation)
