import UI from "./ui.js"
import API from "./api.js"
import "../styles/main.css"

const AppController = {
  async init() {
    console.log("Initializing chat application...")

    UI.init()

    try {
      await API.healthCheck()
      console.log("Connected to proxy server")
    } catch (error) {
      console.error("Cannot connect to proxy server:", error)
      alert("No se puede conectar al servidor. Asegúrate de que el proxy esté ejecutándose en puerto 3001.")
      return
    }

    this.setupLoginListeners()
    this.setupChatListeners()
    this.setupModalListeners()
  },

  setupLoginListeners() {
    UI.loginBtn.addEventListener("click", () => this.handleLogin())
    UI.registerBtn.addEventListener("click", () => this.handleRegister())

    UI.usernameInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.handleLogin()
      }
    })
  },

  setupChatListeners() {
    UI.logoutBtn.addEventListener("click", () => this.handleLogout())

    UI.sendBtn.addEventListener("click", () => this.handleSendMessage())

    UI.messageInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        this.handleSendMessage()
      }
    })

    const refreshUsersBtn = document.getElementById("refresh-users-btn")
    if (refreshUsersBtn) {
      refreshUsersBtn.addEventListener("click", () => this.loadUsers())
    }

    const createGroupBtn = document.getElementById("create-group-btn")
    if (createGroupBtn) {
      createGroupBtn.addEventListener("click", () => UI.showModal())
    }

    const viewHistoryBtn = document.getElementById("view-history-btn")
    if (viewHistoryBtn) {
      viewHistoryBtn.addEventListener("click", () => this.handleViewHistory())
    }
  },

  setupModalListeners() {
    UI.confirmGroupBtn.addEventListener("click", () => this.handleCreateGroup())
    UI.cancelGroupBtn.addEventListener("click", () => UI.closeModal())

    UI.groupNameInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.handleCreateGroup()
      }
    })

    UI.confirmMembersBtn.addEventListener("click", () => this.handleAddMembers())
    UI.cancelMembersBtn.addEventListener("click", () => UI.closeAddMembersModal())
  },

  async handleLogin() {
    const username = UI.usernameInput.value.trim()

    if (!username) {
      UI.showError(UI.loginError, "Por favor ingresa un nombre de usuario")
      return
    }

    try {
      UI.loginBtn.disabled = true
      UI.loginBtn.textContent = "Conectando..."

      const result = await API.login(username)

      if (result.success) {
        console.log("Login successful:", result.user.username)
        await this.onLoginSuccess()
      }
    } catch (error) {
      console.error("Login error:", error)
      UI.showError(UI.loginError, error.message || "Error al iniciar sesión")
    } finally {
      UI.loginBtn.disabled = false
      UI.loginBtn.textContent = "Iniciar Sesión"
    }
  },

  async handleRegister() {
    const username = UI.usernameInput.value.trim()

    if (!username) {
      UI.showError(UI.loginError, "Por favor ingresa un nombre de usuario")
      return
    }

    try {
      UI.registerBtn.disabled = true
      UI.registerBtn.textContent = "Registrando..."

      const result = await API.register(username)

      if (result.success) {
        console.log("Registration successful:", result.user.username)
        await this.onLoginSuccess()
      }
    } catch (error) {
      console.error("Registration error:", error)
      UI.showError(UI.loginError, error.message || "Error al registrarse")
    } finally {
      UI.registerBtn.disabled = false
      UI.registerBtn.textContent = "Registrarse"
    }
  },

  async onLoginSuccess() {
    const currentUser = API.getCurrentUser()
    UI.setCurrentUser(currentUser)
    UI.showChatScreen()

    await this.loadUsers()
    await this.loadGroups()
  },

  async handleLogout() {
    try {
      await API.logout()
      console.log("Logged out successfully")
      UI.showLoginScreen()
    } catch (error) {
      console.error("Logout error:", error)
      UI.showLoginScreen()
    }
  },

  async loadUsers() {
    try {
      const result = await API.getUsers()

      if (result.success) {
        const currentUser = API.getCurrentUser()
        console.log("Users from server:", result.users)
        UI.renderUsers(result.users, currentUser.id)
        console.log("allUsers guardado con", UI.allUsers.length, "usuarios")
      }
    } catch (error) {
      console.error("Error loading users:", error)
    }
  },

  async loadGroups() {
    try {
      const result = await API.getGroups()

      if (result.success) {
        UI.renderGroups(result.groups)
        console.log("Groups loaded:", result.groups.length)
      }
    } catch (error) {
      console.error("Error loading groups:", error)
    }
  },

  async handleCreateGroup() {
    const groupName = UI.groupNameInput.value.trim()

    if (!groupName) {
      UI.showError(UI.groupError, "Por favor ingresa un nombre para el grupo")
      return
    }

    try {
      UI.confirmGroupBtn.disabled = true
      UI.confirmGroupBtn.textContent = "Creando..."

      const result = await API.createGroup(groupName)

      if (result.success) {
        console.log("Group created:", result.group.name)
        UI.closeModal()
        await this.loadGroups()
      }
    } catch (error) {
      console.error("Error creating group:", error)
      UI.showError(UI.groupError, error.message || "Error al crear el grupo")
    } finally {
      UI.confirmGroupBtn.disabled = false
      UI.confirmGroupBtn.textContent = "Crear Grupo"
    }
  },

  async handleAddMembers() {
    const selectedMembers = UI.getSelectedMembers()

    if (selectedMembers.length === 0) {
      UI.showError(UI.membersError, "Por favor selecciona al menos un usuario")
      return
    }

    try {
      UI.confirmMembersBtn.disabled = true
      UI.confirmMembersBtn.textContent = "Agregando..."
      UI.hideError(UI.membersError)

      console.log("Agregando miembros:", selectedMembers, "al grupo:", UI.currentGroup.id)

      await API.addMembersToGroup(UI.currentGroup.id, selectedMembers)

      console.log("Members added successfully")

      await this.loadGroups()

      if (UI.currentChatType === "group" && UI.currentChatId === UI.currentGroup.id) {
        const groupsData = await API.getGroups()
        if (groupsData.success) {
          const updatedGroup = groupsData.groups.find((g) => g.id === UI.currentGroup.id)
          if (updatedGroup) {
            UI.openGroupChat(updatedGroup)
          }
        }
      }

      UI.closeAddMembersModal()
    } catch (error) {
      console.error("Error adding members:", error)
      UI.showError(UI.membersError, error.message || "Error al agregar miembros")
    } finally {
      UI.confirmMembersBtn.disabled = false
      UI.confirmMembersBtn.textContent = "Agregar"
    }
  },

  async handleSendMessage() {
    const content = UI.messageInput.value.trim()

    if (!content) {
      console.log("Mensaje vacío, cancelando envío")
      return
    }

    const chat = UI.getCurrentChat()
    console.log("Chat actual:", chat)

    if (!chat.type || !chat.id) {
      console.error("No hay chat activo")
      alert("Por favor selecciona un usuario o grupo primero")
      return
    }

    try {
      UI.sendBtn.disabled = true
      console.log("Enviando mensaje:", { type: chat.type, id: chat.id, content })

      let result
      if (chat.type === "user") {
        console.log("Enviando mensaje privado a usuario", chat.id)
        result = await API.sendMessage(chat.id, content)
      } else {
        console.log("Enviando mensaje a grupo", chat.id)
        result = await API.sendGroupMessage(chat.id, content)
      }

      console.log("Resultado del envío:", result)

      if (result.success) {
        console.log("Message sent successfully")
        UI.clearMessageInput()

        // Recargar mensajes inmediatamente
        await this.loadMessages(chat.type, chat.id)
      } else {
        console.error("Error en respuesta:", result)
        alert("Error al enviar el mensaje: " + (result.error || "Error desconocido"))
      }
    } catch (error) {
      console.error("Error sending message:", error)
      alert("Error al enviar el mensaje: " + error.message)
    } finally {
      UI.sendBtn.disabled = false
    }
  },

  async loadMessages(type, id) {
    try {
      let result
      if (type === "user") {
        result = await API.getHistory(id)
      } else {
        result = await API.getGroupMessages(id)
      }

      if (result.success) {
        const currentUser = API.getCurrentUser()
        UI.renderMessages(result.messages, currentUser.id)
        console.log("Messages loaded:", result.messages.length)
      }
    } catch (error) {
      console.error("Error loading messages:", error)
    }
  },

  async handleViewHistory() {
    const chat = UI.getCurrentChat()

    if (!chat.type || !chat.id) {
      alert("Por favor selecciona un usuario o grupo primero")
      return
    }

    try {
      let result
      let chatName = ""

      if (chat.type === "user") {
        result = await API.getHistory(chat.id)
        // Buscar el nombre del usuario
        const user = UI.allUsers.find((u) => u.id === chat.id)
        chatName = user ? user.username : "Usuario"
      } else {
        result = await API.getGroupMessages(chat.id)
        // Obtener nombre del grupo
        chatName = UI.currentGroup ? UI.currentGroup.name || UI.currentGroup.groupName || "Grupo" : "Grupo"
      }

      if (result.success) {
        const currentUser = API.getCurrentUser()
        UI.showHistoryModal(chat.type, chatName)
        UI.renderHistoryMessages(result.messages, currentUser.id, chat.type)
        console.log("History loaded:", result.messages.length, "messages")
      }
    } catch (error) {
      console.error("Error loading history:", error)
      alert("Error al cargar el historial: " + error.message)
    }
  },
}

document.addEventListener("DOMContentLoaded", () => {
  AppController.init()
})

document.addEventListener("click", async (e) => {
  const userItem = e.target.closest("#users-list .list-item")
  const groupItem = e.target.closest("#groups-list .list-item")

  if (userItem) {
    const userId = Number.parseInt(userItem.dataset.userId)
    await AppController.loadMessages("user", userId)
  } else if (groupItem) {
    const groupId = Number.parseInt(groupItem.dataset.groupId)
    UI.currentChatId = groupId
    await AppController.loadMessages("group", groupId)
  }
})

window.UI = UI
window.API = API
