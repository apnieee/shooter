var sceneGameOver = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function () {
        Phaser.Scene.call(this, { key: 'sceneGameOver' });
    },
    init: function () {},
    preload: function () {
        this.load.setBaseURL('assets/');
        this.load.image("BGPlay", "assets/images/BGPlay.png");
        this.load.image("ButtonPlay", "assets/images/ButtonPlay.png");
        this.load.audio("snd_gameover", "assets/audio/music_gameover.mp3");
        this.load.audio("snd_touchshooter", "assets/audio/fx_touch.mp3");
    },
    create: function () {},
    update: function () {},
});