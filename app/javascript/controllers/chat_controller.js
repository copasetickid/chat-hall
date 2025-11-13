import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["messages", "input", "error", "form"]

    connect() {
        this.loadMessages()
    }

    async loadMessages() {
        try {
            const response = await fetch('/messages')
            const messages = await response.json()

            this.messagesTarget.innerHTML = ''

            messages.forEach(message => {
                this.appendMessage(message.body, 'user')
            })

            this.scrollToBottom()
        } catch (error) {
            console.error('Error loading messages:', error)
        }
    }

    async sendMessage(event) {
        event.preventDefault()

        const body = this.inputTarget.value.trim()

        if (!body) {
            this.showError('Message cannot be empty')
            return
        }

        try {
            const response = await fetch('/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ body })
            })

            const data = await response.json()

            if (response.ok) {
                this.appendMessage(body, 'user')
                this.inputTarget.value = ''
                this.hideError()
            } else {
                const errorText = data.errors?.body?.[0] || 'Failed to send message'
                this.showError(errorText)
            }
        } catch (error) {
            console.error('Error sending message:', error)
            this.showError('Network error. Please try again.')
        }
    }

    appendMessage(text, type) {
        const messageDiv = document.createElement('div')
        messageDiv.className = type === 'bot'
            ? 'flex justify-start animate-fade-in'
            : 'flex justify-end animate-fade-in'

        const bubble = document.createElement('div')
        bubble.className = type === 'bot'
            ? 'bg-gray-200 text-gray-900 px-5 py-3 rounded-2xl rounded-tl-sm max-w-lg shadow-sm'
            : 'bg-blue-600 text-white px-5 py-3 rounded-2xl rounded-tr-sm max-w-lg shadow-sm'

        bubble.textContent = text
        messageDiv.appendChild(bubble)
        this.messagesTarget.appendChild(messageDiv)

        this.scrollToBottom()
    }

    scrollToBottom() {
        this.messagesTarget.scrollTop = this.messagesTarget.scrollHeight
    }

    showError(message) {
        this.errorTarget.textContent = message
        this.errorTarget.classList.remove('hidden')

        setTimeout(() => {
            this.hideError()
        }, 5000)
    }

    hideError() {
        this.errorTarget.classList.add('hidden')
    }
}