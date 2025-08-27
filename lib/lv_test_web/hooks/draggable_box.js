const DraggableBox = {
    mounted() {
        this.el.addEventListener('dragstart', this.handleDragStart.bind(this))
        this.el.addEventListener('dragend', this.handleDragEnd.bind(this))

        // Prevent default drag behavior to use our custom positioning
        this.el.addEventListener('dragover', (e) => e.preventDefault())
        this.el.addEventListener('drop', this.handleDrop.bind(this))
    },

    handleDragStart(e) {
        // Send drag start event to LiveView
        this.pushEvent('dragstart', { id: this.el.id })

        // Store original position
        this.originalX = this.el.offsetLeft
        this.originalY = this.el.offsetTop
    },

    handleDragEnd(e) {
        // Reset position if drop wasn't handled
        if (!this.dropped) {
            this.el.style.left = this.originalX + 'px'
            this.el.style.top = this.originalY + 'px'
        }
        this.dropped = false
    },

    handleDrop(e) {
        e.preventDefault()

        // Get drop coordinates relative to the container
        const container = this.el.parentElement
        const rect = container.getBoundingClientRect()
        const x = Math.round(e.clientX - rect.left)
        const y = Math.round(e.clientY - rect.top)

        // Update position
        this.el.style.left = x + 'px'
        this.el.style.top = y + 'px'

        // Send drop event to LiveView
        this.pushEvent('drop', {
            id: this.el.id,
            x: x.toString(),
            y: y.toString()
        })

        this.dropped = true
    }
}

export default DraggableBox
