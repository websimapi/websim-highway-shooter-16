resize(oldGameWidth, oldGameHeight) {
    const xRatio = this.x / oldGameWidth;
    const yRatio = this.y / oldGameHeight;

    this.x = this.game.width * xRatio;
    this.y = this.game.height * yRatio;
    
    this.mesh.position.x = this.x - this.game.width / 2;
    this.mesh.position.y = this.y * -1 + this.game.height / 2;
}

destroy() {
    if (this.mesh) {

