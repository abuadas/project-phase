/** this is to setup and loading imgs and sounds of game */
const Assets = {
    images: {},
    sounds: {},
    loadImage(key, src) {
        const img = new Image();
        img.src = src;
        this.images[key] = img;
    },
    loadSound(key, src, loop = false) {
        const audio = new Audio(src);
        audio.loop = loop;
        this.sounds[key] = audio;
    }
};

Assets.loadImage("player", "assets/player.png");
Assets.loadImage("star", "assets/star.png");
Assets.loadImage("thorn", "assets/thorn.png");
Assets.loadImage("map", "assets/map.png");

Assets.loadSound("collect", "assets/startSound.wav");
Assets.loadSound("bg", "assets/backgroundMusic.wav", true);
Assets.sounds.bg.volume = 0.4;
