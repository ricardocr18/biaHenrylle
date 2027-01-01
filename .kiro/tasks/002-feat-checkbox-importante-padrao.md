# 002 - feat: Checkbox "Importante" marcado por padrão no cadastro de tarefa

## 🔧 Configuração Inicial (LEIA ANTES DE INICIAR)

### Agent Responsável
**dev** — Este agent deve iniciar a implementação.

### Branch Base
**SEMPRE `ia-main`**

### Worktree
Esta task será implementada em worktree isolado em `.kiro/worktrees/002-feat-checkbox-importante-padrao/`

---

## ⚠️ CHECKLIST DE INÍCIO (OBRIGATÓRIO)

Antes de começar a implementar, o agent deve:

- [ ] **Verificar branch atual:** `git branch --show-current`
  - Se não estiver em `ia-main`, **PERGUNTAR** ao usuário se pode trocar
  - Aguardar autorização
  - Após autorização: `git checkout ia-main && git pull origin ia-main`

- [ ] **Mover task para doing:**
  ```bash
  mv .kiro/tasks/002-feat-checkbox-importante-padrao.md .kiro/tasks/doing/
  git add .kiro/tasks/
  git commit -m "move: task 002 para doing"
  git push origin ia-main
  ```

- [ ] **Criar worktree:**
  ```bash
  git worktree add .kiro/worktrees/002-feat-checkbox-importante-padrao -b feature/002-feat-checkbox-importante-padrao ia-main
  cd .kiro/worktrees/002-feat-checkbox-importante-padrao
  git branch --show-current  # Deve mostrar: feature/002-feat-checkbox-importante-padrao
  ```

---

## 📋 História de Usuário

**Como** usuário da aplicação BIA,  
**Quero** que o campo "Importante" já venha marcado por padrão ao abrir o formulário de cadastro de tarefa,  
**Para que** eu não precise marcar manualmente a cada novo cadastro, já que a maioria das minhas tarefas são importantes.

---

## 🎯 Contexto Técnico

O formulário de cadastro de tarefas está em:
- **Arquivo:** `client/src/components/AddTask.jsx`

O estado do checkbox é controlado pela linha:
```js
const [importante, setImportante] = useState(false);
```

A mudança necessária é alterar o valor inicial de `false` para `true`.

---

## ✅ Critérios de Aceitação

- [ ] Ao abrir o formulário de cadastro, o checkbox "Importante" já deve estar marcado
- [ ] O usuário ainda pode desmarcar o checkbox antes de salvar
- [ ] Após salvar uma tarefa, o formulário deve resetar com o checkbox **marcado** novamente (não desmarcado)
- [ ] Nenhum outro comportamento do formulário deve ser alterado

---

## 📝 Checklist de Implementação

- [ ] Abrir o arquivo `client/src/components/AddTask.jsx`
- [ ] Alterar `useState(false)` para `useState(true)` na linha do estado `importante`
- [ ] Alterar `setImportante(false)` para `setImportante(true)` no reset do formulário após submit (dentro da função `onSubmit`)
- [ ] Verificar visualmente que o checkbox aparece marcado ao carregar o formulário
- [ ] Verificar que desmarcar e salvar funciona corretamente
- [ ] Verificar que após salvar, o checkbox volta marcado
- [ ] Commit das alterações:
  ```bash
  git add client/src/components/AddTask.jsx
  git commit -m "feat: checkbox importante marcado por padrão no cadastro de tarefa"
  git push origin feature/002-feat-checkbox-importante-padrao
  ```

---

## 🚫 Fora do Escopo

- Não alterar estilos ou layout do formulário
- Não modificar outros campos ou comportamentos
- Não alterar lógica de envio (API)

---

## 📐 Definition of Done

- [ ] `useState(true)` como valor inicial do campo `importante`
- [ ] `setImportante(true)` no reset pós-submit
- [ ] Comportamento verificado manualmente no browser
- [ ] Commit realizado no branch `feature/002-feat-checkbox-importante-padrao`
- [ ] Push realizado para o repositório remoto

---

## ⚠️ FINALIZAÇÃO DA TASK (OBRIGATÓRIO)

Quando o agent concluir a implementação:

### 1. Verificação Final
```bash
# Garantir que está no worktree correto
pwd
# Deve estar em: /home/ricardocr/mentoriaAWS/biaHenrylle/.kiro/worktrees/002-feat-checkbox-importante-padrao

# Verificar branch
git branch --show-current
# Deve mostrar: feature/002-feat-checkbox-importante-padrao
```

### 2. Commit e Push Final
```bash
git add .
git commit -m "feat: finaliza implementação da task 002"
git push origin feature/002-feat-checkbox-importante-padrao
```

### 3. Voltar para Raiz e Notificar PO
```bash
cd ../../..  # Voltar para raiz do projeto
```

**NOTIFICAR O PO:**
> "Task 002 concluída. Todos os itens do checklist marcados. Branch `feature/002-feat-checkbox-importante-padrao` com push realizado. Aguardando revisão do PO para encerramento e abertura de PR."

**⚠️ NÃO REMOVER O WORKTREE. Apenas o PO faz isso após o PR ser mergeado.**

---

## 🎯 ENCERRAMENTO PELO PO (QUANDO NOTIFICADO)

### 1. Revisão
```bash
# Entrar no worktree para revisar
cd .kiro/worktrees/002-feat-checkbox-importante-padrao

# Revisar código, testar funcionalidade
# Verificar se todos os itens estão ✅
```

### 2. Aprovar e Mover para Done
```bash
# Voltar para raiz
cd ../../..

# Mover task para done
mv .kiro/tasks/doing/002-feat-checkbox-importante-padrao.md .kiro/tasks/done/

# Commit e push no ia-main
git checkout ia-main
git add .kiro/tasks/
git commit -m "move: task 002 para done"
git push origin ia-main
```

### 3. Abrir Pull Request
```bash
# ANTES de abrir PR: confirmar que está no branch da feature
cd .kiro/worktrees/002-feat-checkbox-importante-padrao
git branch --show-current
# Deve mostrar: feature/002-feat-checkbox-importante-padrao

# Abrir PR contra ia-main, SEMPRE no meu fork (--repo obrigatório)
gh pr create --repo ricardocr18/biaHenrylle --base ia-main --title "002: Checkbox importante marcado por padrão" --body "Closes task 002"
```

### 4. Após PR Mergeado
```bash
# Voltar para raiz
cd ../../..

# Atualizar ia-main local com o merge feito no GitHub
git checkout ia-main
git pull origin ia-main

# Remover worktree
git worktree remove .kiro/worktrees/002-feat-checkbox-importante-padrao

# Ou com força se necessário:
# git worktree remove --force .kiro/worktrees/002-feat-checkbox-importante-padrao

# Limpar registros
git worktree prune

# (Opcional) Deletar branch local
git branch -d feature/002-feat-checkbox-importante-padrao

# Notificar conclusão
```
**"Task 002 finalizada. Worktree removido. PR mergeado com sucesso no meu fork."**

---

## 📚 Referências
- [Worktree Workflow](.kiro/docs/worktree-workflow.md)
- [Worktree Steering](.kiro/docs/worktree-steering.md)
- [Task Template](.kiro/docs/task-template-with-worktree.md)
