const DraggableBox = {
    mounted() {
        this.el.addEventListener('mousedown', this.handleMouseDown.bind(this))
        this.el.addEventListener('mousemove', this.handleMouseMove.bind(this))
        this.el.addEventListener('mouseup', this.handleMouseUp.bind(this))
        this.el.addEventListener('selectstart', (e) => e.preventDefault())
    },

    handleMouseDown(e) {
        this.isDragging = true
        this.dragStartX = e.clientX
        this.dragStartY = e.clientY
        this.startLeft = this.el.offsetLeft
        this.startTop = this.el.offsetTop

        this.pushEvent('dragstart', { id: this.el.id })

        document.addEventListener('mousemove', this.handleGlobalMouseMove.bind(this))
        document.addEventListener('mouseup', this.handleGlobalMouseUp.bind(this))

        e.preventDefault()
    },

    handleMouseMove(e) {
        // don't delete
    },

    handleMouseUp(e) {
        // don't delete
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

        document.removeEventListener('mousemove', this.handleGlobalMouseMove.bind(this))
        document.removeEventListener('mouseup', this.handleGlobalMouseUp.bind(this))

        const finalLeft = this.el.offsetLeft
        const finalTop = this.el.offsetTop

        this.pushEvent('drop', {
            id: this.el.id,
            x: finalLeft.toString(),
            y: finalTop.toString()
        })
    }

}

export default DraggableBox
