const DraggableBox = {
    mounted() {
        this.el.addEventListener('dragstart', this.handleDragStart.bind(this))
        this.el.addEventListener('dragend', this.handleDragEnd.bind(this))

        // Prevent default drag behavior to use our custom positioning
        this.el.addEventListener('dragover', (e) => e.preventDefault())
    },

    handleDragStart(e) {
        // Send drag start event to LiveView
        this.pushEvent('dragstart', { id: this.el.id })
        console.log('dragstart', this.el.id)

        // Store original position
        this.originalX = this.el.offsetLeft
        this.originalY = this.el.offsetTop
    },

    handleDragEnd(e) {
        // Get the current position after drag
        const rect = this.el.getBoundingClientRect()
        const container = this.el.parentElement
        const containerRect = container.getBoundingClientRect()

        // Calculate position relative to container
        const x = Math.round(rect.left - containerRect.left)
        const y = Math.round(rect.top - containerRect.top)

        // Update the element's position with absolute positioning
        this.el.style.left = x + 'px'
        this.el.style.top = y + 'px'

        // Send drop event to LiveView
        this.pushEvent('drop', {
            id: this.el.id,
            x: x.toString(),
            y: y.toString()
        })

        console.log('dragend', this.el.id, 'moved to', x, y)
    },


}

export default DraggableBox
