
/**
 * This is Player Class
 */
class Player {
    /**The constructor of player and its properities */
    constructor() {
        this.x = 380;
        this.y = 200;
        this.w = 40;
        this.h = 40;
        this.speed = 4;
        this.dir = "right";
    }
    /** A method to handle player's movement by using keyboard arrows (up, down, left and right) */
    update(canvas) {
        if (Keys.ArrowUp) this.y -= this.speed;
        if (Keys.ArrowDown) this.y += this.speed;
        if (Keys.ArrowLeft) { this.x -= this.speed; this.dir = "left"; }
        if (Keys.ArrowRight){ this.x += this.speed; this.dir = "right"; }

        this.x = Math.max(0, Math.min(canvas.width - this.w, this.x));
        this.y = Math.max(0, Math.min(canvas.height - this.h, this.y));
    }
    /** A method that renders the player img and keeps player movements inside boundaries */
    draw(ctx) {
        ctx.save();
        if (this.dir === "left") {
            ctx.translate(this.x + this.w, this.y);
            ctx.scale(-1,1);
            ctx.drawImage(Assets.images.player, 0, 0, this.w, this.h);
        } else {
            ctx.drawImage(Assets.images.player, this.x, this.y, this.w, this.h);
        }
        ctx.restore();
    }
}
