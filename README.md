# 🎮 Wordle Game

Um jogo de adivinhação de palavras desenvolvido em Angular, inspirado no popular jogo Wordle.

![Angular](https://img.shields.io/badge/Angular-20.3-red)
![TypeScript](https://img.shields.io/badge/TypeScript-Latest-blue)

## 🎯 Como Jogar

### Objetivo

Adivinhe a palavra secreta de 5 letras em até 6 tentativas!

### Regras do Jogo

1. **Digite uma palavra**: Use o teclado do seu computador para digitar uma palavra de 5 letras
2. **Pressione Enter**: Após digitar 5 letras, pressione Enter para submeter sua tentativa
3. **Interprete as cores**:
   - 🟩 **Verde**: A letra está na palavra e na posição correta
   - 🟨 **Amarelo**: A letra está na palavra, mas na posição errada
   - ⬜ **Cinza**: A letra não está na palavra

### Como Jogar Passo a Passo

1. **Inicie o jogo**: A palavra secreta atual é "grass" (você pode alterá-la no código)
2. **Digite sua primeira tentativa**: Por exemplo, digite "HOUSE"
3. **Pressione Enter**: O jogo irá colorir as letras de acordo com as regras
4. **Use as dicas**: Com base nas cores, faça sua próxima tentativa
5. **Ganhe o jogo**: Acerte a palavra em até 6 tentativas!

### Exemplo de Jogada

```
Tentativa 1: HOUSE
H🟨 O⬜ U⬜ S🟩 E⬜
(H está na palavra mas posição errada, S está correto)

Tentativa 2: GRASS
G🟩 R🟩 A🟩 S🟩 S🟩
🎉 Parabéns! Você ganhou!
```

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Angular CLI

### Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd game
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o servidor de desenvolvimento:

```bash
ng serve
# ou
npm start
```

4. Abra o navegador e acesse `http://localhost:4200/`

## ⚙️ Personalização

### Alterar a Palavra Secreta

No arquivo `src/app/app.ts`, altere a propriedade:

```typescript
finalWord: string = 'grass'; // Altere para sua palavra desejada
```

### Alterar Número de Letras

Modifique a propriedade:

```typescript
numberOfLetters: number = 5; // Altere para o número desejado
```

### Adicionar Mais Tentativas

No arquivo `src/app/app.html`, modifique o array:

```typescript
@for(word of [0,1,2,3,4,5]; track word) // Adicione mais números para mais tentativas
```

## 🛠️ Desenvolvimento

### Estrutura do Projeto

```
src/
├── app/
│   ├── app.ts          # Lógica principal do jogo
│   ├── app.html        # Template HTML
│   ├── app.scss        # Estilos CSS
│   └── ...
```

### Funcionalidades Implementadas

- ✅ Entrada de texto via teclado
- ✅ Validação de palavras de 5 letras
- ✅ Sistema de cores (verde, amarelo, cinza)
- ✅ Teclado virtual visual
- ✅ Feedback visual das tentativas

### Comandos de Desenvolvimento

```bash
# Servidor de desenvolvimento
ng serve
npm start

# Build para produção
ng build

# Build em modo watch
ng build --watch --configuration development

# Executar testes
ng test

# Gerar componentes (se necessário)
ng generate component nome-do-componente
```

## 🎨 Recursos Visuais

### Cores do Jogo

- **Verde (#00ff00)**: Letra correta na posição correta
- **Amarelo (#ffff00)**: Letra existe na palavra, posição incorreta
- **Cinza (#808080)**: Letra não existe na palavra
- **Branco (#ffffff)**: Letra ainda não tentada

### Animações

- Efeito de flip nas letras (configurado no CSS)
- Transições suaves de cores
- Feedback visual no teclado

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📝 Melhorias Futuras

- [ ] Sistema de múltiplas palavras aleatórias
- [ ] Contador de vitórias/derrotas
- [ ] Diferentes níveis de dificuldade
- [ ] Palavras em português
- [ ] Sistema de dicas
- [ ] Modo escuro/claro
- [ ] Animações mais elaboradas
- [ ] Share dos resultados

## 📄 Licença

Este projeto é open source e está disponível sob a [MIT License](LICENSE).

---

**Divirta-se jogando! 🎮**
