/** This is Star object class to create the stars objects randomly in the game */
class Star {
    /** The constructor gives the star object some 
     * properties like random position, 
     * variable point value, creation time, 
     * life length and status if its collected or not*/
    constructor(canvas) {
        this.size = 32;
        this.x = Math.random() * (canvas.width - this.size);
        this.y = Math.random() * (canvas.height - this.size);
        this.value = Math.floor(Math.random() * 5) + 1;
        this.angle = 0;
        this.born = Date.now();
        this.life = 3000 + Math.random() * 2000;
        this.collected = false;
    }
    /** This method updates rotation of star */
    update() {
        this.angle += 0.05;
    }
/** This method draws a star and renders stars value and put it over the star */
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x + this.size/2, this.y + this.size/2);
        ctx.rotate(this.angle);
        ctx.drawImage(Assets.images.star, -this.size/2, -this.size/2, this.size, this.size);
        ctx.restore();

        ctx.fillStyle = "#fff";
        ctx.font = "16px Arial";
        ctx.fillText(this.value, this.x + 12, this.y + 22);
    }
}
