const DraggableBox = {
    mounted() {
        this.el.addEventListener('mousedown', this.handleMouseDown.bind(this))
        this.el.addEventListener('mousemove', this.handleMouseMove.bind(this))
        this.el.addEventListener('mouseup', this.handleMouseUp.bind(this))

        // Prevent text selection during drag
        this.el.addEventListener('selectstart', (e) => e.preventDefault())
    },

    handleMouseDown(e) {
        this.isDragging = true
        this.dragStartX = e.clientX
        this.dragStartY = e.clientY
        this.startLeft = this.el.offsetLeft
        this.startTop = this.el.offsetTop

        // Send drag start event to LiveView
        this.pushEvent('dragstart', { id: this.el.id })
        console.log('dragstart', this.el.id)

        // Add global mouse event listeners
        document.addEventListener('mousemove', this.handleGlobalMouseMove.bind(this))
        document.addEventListener('mouseup', this.handleGlobalMouseUp.bind(this))

        e.preventDefault()
    },

    handleMouseMove(e) {
        // Local mouse move (not used in this implementation)
    },

    handleMouseUp(e) {
        // Local mouse up (not used in this implementation)
    },

    handleGlobalMouseMove(e) {
        if (!this.isDragging) return

        const deltaX = e.clientX - this.dragStartX
        const deltaY = e.clientY - this.dragStartY

        const newLeft = this.startLeft + deltaX
        const newTop = this.startTop + deltaY

        this.el.style.left = newLeft + 'px'
        this.el.style.top = newTop + 'px'
    },

    handleGlobalMouseUp(e) {
        if (!this.isDragging) return

        this.isDragging = false

        // Remove global event listeners
        document.removeEventListener('mousemove', this.handleGlobalMouseMove.bind(this))
        document.removeEventListener('mouseup', this.handleGlobalMouseUp.bind(this))

        // Get final position
        const finalLeft = this.el.offsetLeft
        const finalTop = this.el.offsetTop

        // Send drop event to LiveView
        this.pushEvent('drop', {
            id: this.el.id,
            x: finalLeft.toString(),
            y: finalTop.toString()
        })

        console.log('dragend', this.el.id, 'moved to', finalLeft, finalTop)
    }


}

export default DraggableBox
