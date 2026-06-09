var sceneMenu = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function () {
        Phaser.Scene.call(this, { key: 'sceneMenu' });
    },
    init: function () {},
    preload: function () {
        this.load.setBaseURL('assets/');
        this.load.image("BGPlay", "images/BGPlay.png");
        this.load.image("Title", "images/Title.png");
        this.load.image("ButtonPlay", "images/ButtonPlay.png");
        this.load.image("ButtonSoundOn", "images/ButtonSoundOn.png");
        this.load.image("ButtonSoundOff", "images/ButtonSoundOff.png");
        this.load.image("ButtonMusicOn", "images/ButtonMusicOn.png");
        this.load.image("ButtonMusicOff", "images/ButtonMusicOff.png");
        this.load.audio("snd_menu", "audio/music_menu.mp3");
        this.load.audio("snd_touchshooter", "audio/fx_touch.mp3");
    },
    create: function () {
        
        this.input.once('pointerdown', () => {

        if (this.sound.context.state === 'suspended') {
        this.sound.context.resume();
        }

        });

        //melakukan pengisian nilai untuk variabel global
        X_POSITION = {
            'LEFT': 0,
            'CENTER': game.canvas.width / 2,
            'RIGHT': game.canvas.width
        };
        Y_POSITION = {
            'TOP': 0,
            'CENTER': game.canvas.height / 2,
            'BOTTOM': game.canvas.height
        };

        //membuat tampilan
        //menambahkan backdrop
        this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER, "BGPlay");
        //menambahkan judul game
        var titleGame = this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER - 150, "Title");
        //menambahkan tombol play
        var buttonPlay = this.add.image(X_POSITION.CENTER, Y_POSITION.CENTER + 150, "ButtonPlay");
        //menjadikan tombol play bisa dikenai intraksi (klik, hover mouse)
        buttonPlay.setInteractive();

        //menambahkan deteksi input klik mouse dan pergerakan pada mouse
        this.input.on('gameobjectover', function (pointer, gameObject) {
            //melakukan cek jika game objek yang sedang terkena
            //deteksi listener 'gameobjectover' adalah buttonPlay
            if (gameObject === buttonPlay) {
                buttonPlay.setTint(0x999999);
            }
            if(gameObject == buttonSound){
                buttonSound.setTint(0x999999);
            }
        },this);
        this.input.on('gameobjectout', function (pointer, gameObject) {
            //melakukan cek jika game objek yang sedang terkena
            //deteksi listener 'gameobjectout' adalah buttonPlay
            if (gameObject === buttonPlay) {
                buttonPlay.setTint(0xffffff);
            }
            if(gameObject == buttonSound){
                buttonSound.setTint(0xffffff);
            }
        },this);

        this.input.on('gameobjectdown', function (pointer, gameObject) {
            //melakukan cek jika game objek yang sedang terkena
            //deteksi listener 'gameobjectdown' adalah buttonPlay
            if(gameObject == buttonSound){
                buttonSound.setTint(0x999999);
            }
        },this);
        
        this.input.on('gameobjectup', function (pointer, gameObject) {
            //melakukan cek jika game objek yang sedang terkena
            //deteksi listener 'gameobjectup' adalah buttonPlay
            if (gameObject === buttonPlay) {
                buttonPlay.setTint(0xffffff);
                //memainkan sound efek 'touch' setiap kali
                //tombol play yg di-klik, dilepas kliknya
                snd_touch.play();
                //memanggil scene play untuk dijalankan 
                this.scene.start("scenePilihHero");
            }
            if(gameObject == buttonSound){
                //mengambil data dari database dengan key 'sound_enabled' lalu
                //menampungnya di dalam variabel 'soundState'
                let soundState = localStorage['sound_enabled'] || 1;
                //mengecek nilai yg ditampung dari variabel 'soundState'
                if(soundState == 0){
                    buttonSound.setTexture("ButtonSoundOn");
                    snd_touch.setVolume(1);
                    localStorage['sound_enabled'] = 1;
                }else{
                    buttonSound.setTexture('ButtonSoundOff');
                    snd_touch.setVolume(0);
                    localStorage['sound_enabled'] = 0;
                }
                buttonSound.setTint(0xffffff);
            }
        },this);

        if(snd_touch == null){
            //jika nilai dari variabel 'snd_touch' masih 'null', maka
            //akan dilakukan pengisian ulang nilai variabel dengan
            //nilai sound yg sesungguhnya, yakni aset sound
            //dengan nama 'snd_touchsooter'
            snd_touch = this.sound.add('snd_touchshooter');
        }

        //menambahkan tombol ON ke tampilan scene menu
        var buttonSound = this.add.image(X_POSITION.RIGHT - 70, Y_POSITION.BOTTOM - 70, 'ButtonSoundOn');
        buttonSound.setInteractive();
    },
    update: function () {},
});