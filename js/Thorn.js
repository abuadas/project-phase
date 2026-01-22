/** The Thorn class creates the object of thorn and gives it  dimentions properties */
class Thorn {
    constructor(canvas) {
        this.size = 40;
        this.x = Math.random() * (canvas.width - this.size)+100;
        this.y = Math.random() * (canvas.height - this.size)+100;
    }
/** This method is to draw thorn */
    draw(ctx) {
        ctx.drawImage(Assets.images.thorn, this.x, this.y, this.size, this.size);
    }
}

