var scenePlay = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function () {
        Phaser.Scene.call(this, { key: 'scenePlay' });
    },
    init: function () {},
    preload: function () {
        this.load.setBaseURL('assets/');
        this.load.image("BG1", "images/BG1.png");
        this.load.image("BG2", "images/BG2.png");
        this.load.image("BG3", "images/BG3.png");
        this.load.image("GroundTransisi", "images/Transisi.png");
        this.load.image("Pesawat1", "images/Pesawat1.png");
        this.load.image("Pesawat2", "images/Pesawat2.png");
        this.load.image("Peluru", "images/Peluru.png");
        this.load.image("EfekLedakan", "images/EfekLedakan.png");
        this.load.image("cloud", "images/cloud.png");
        this.load.image("Musuh1", "images/Musuh1.png");
        this.load.image("Musuh2", "images/Musuh2.png");
        this.load.image("Musuh3", "images/Musuh3.png");
        this.load.image("MusuhBos", "images/MusuhBos.png");
        this.load.audio("snd_shoot", "audio/fx_shoot.mp3");
        this.load.audio("snd_explode", "audio/fx_explode.mp3");
        this.load.audio("snd_play", "audio/music_play.mp3");
    },

    create: function () {
        //menentukan index atau urutan tekstur/gambar
        //background secara acak dari 1 sampai 3
        this.lastBgIndex = Phaser.Math.Between(1, 3);

        //membuat penampung data ukuran gambar
        //background pada lapisan paling bawah sendiri
        this.bgBottomSize = {
            'width': 768,
            'height': 1664
        };

        //array untuk menampung semua background lapisan bawah
        this.arrBgBottom = [];

        //fungsi dengan parameter posisi x dan posisi y untuk
        //membuat background pada lapisan paling bawah sendiri
        this.createBgBottom = function (xPos, yPos) {
            let bgBottom = this.add.image(xPos, yPos, 'BG' + this.lastBgIndex);
            bgBottom.setData('kecepatan', 3);
            bgBottom.setDepth(1);
            bgBottom.flipX = Phaser.Math.Between(0,1);
            this.arrBgBottom.push(bgBottom);
            //menambahkan background transaisi di posisi paling atas background apabila 
            //index/urutan tekstur background sebelumnya berbeda dengan backgorund baru
            //yang akan ditambahkan 
            let newBgindex = Phaser.Math.Between(1, 3);
            if(newBgindex != this.lastBgIndex){
                let bgBottomAddition = this.add.image(
                    xPos,
                    yPos - this.bgBottomSize.height / 2,
                    'GroundTransisi'
                );
                bgBottomAddition.setData('kecepatan', 3);
                bgBottomAddition.setData('tambahan', true);
                bgBottomAddition.setDepth(2);
                bgBottomAddition.flipX = Phaser.Math.Between(0,1);
                this.arrBgBottom.push(bgBottomAddition);
            }

            //menampung index/urutan tekstur background yang baru saja dibuat
            //untuk dibandingkan pada penambahan background berikutnya
            this.lastBgIndex = newBgindex;
        };

        //fungsi untuk menentukan posisi dari background paling bawah sendiri
        //jadi untuk membuat background baru tinggal memanggil fungsi ini
        this.addBGBottom = function () {
            if(this.arrBgBottom.length > 0){
                let lastBG = this.arrBgBottom[this.arrBgBottom.length - 1];
                if(lastBG.getData('tambahan')){
                    lastBG = this.arrBgBottom[this.arrBgBottom.length - 2];
                }
                this.createBgBottom(
                    game.canvas.width / 2,
                    lastBG.y - this.bgBottomSize.height / 2
                );
            }else{
                this.createBgBottom(
                    game.canvas.width / 2,
                    game.canvas.height + this.bgBottomSize.height / 2
                );
            }
        };
        //membuat 3 background pada lapisan paling bawah sendiri
        this.addBGBottom();
        this.addBGBottom();
        this.addBGBottom();

        //membuat background pada lapisan bagian atas
        //membuat penampung data ukuran gambar awan
        this.bgCloudSize = {
            'width': 768,
            'height': 1962
        };

        //array untuk menampung semua background lapisan atas
        this.arrBgTop = [];

        //fungsi dengan parameter posisi x dan posisi y untuk membuat
        //background pada lapisan paling atas sendiri yaitu awan
        this.createBgTop = function (xPos, yPos){
            let bgTop = this.add.image(xPos, yPos, 'cloud');
            bgTop.setData('kecepatan', 6);
            bgTop.setDepth(5);
            bgTop.flipX = Phaser.Math.Between(0,1);
            bgTop.setAlpha(Phaser.Math.Between(4,7)/10);
            this.arrBgTop.push(bgTop);
        };

        //fungsi untuk menentukan posisi dari background paling atas sendiri
        this.addBgTop = function(){
            if(this.arrBgTop.length > 0){
                let lastBG = this.arrBgTop[this.arrBgTop.length - 1];
                this.createBgTop(
                    game.canvas.width / 2,
                    lastBG.y - this.bgCloudSize.height * Phaser.Math.Between(1,4)
                );
            }else{
                this.createBgTop(
                    game.canvas.width / 2,
                    -this.bgCloudSize.height
                );
            }
        };

        //membuat 1 background pada lapisan paling atas
        this.addBgTop();

        //menambahkan pesawat hero ke dalam game
        this.heroShip = this.add.image(
            X_POSITION.CENTER,
            Y_POSITION.BOTTOM - 200,
            'Pesawat' + (currentHero + 1)
        );

        this.heroShip.setDepth(4);
        this.heroShip.setScale(0.35);

        //menyiapkan pendeteksi event untuk tombol arah keyboard
        this.cursorKeyListener = this.input.keyboard.createCursorKeys();

        //membuat variabel penampung skor
        this.scoreValue = 0;

        //membuat tampilan skor
        this.score = this.add.text(
            X_POSITION.CENTER,
            Y_POSITION.TOP + 80,
            '0',
            {
                fontFamily: 'Verdana, Arial',
                fontSize: '70px',
                color: '#ffffff',
                stroke: '#5c5c5c',
                strokeThickness: 2
            }
        );

        //menentukan titik tumpu dari teks
        this.score.setOrigin(0.5);
        //mengatur posisi di lapisan ke berapa akan tampil
        this.score.setDepth(100);

        //mengaktifkan deteksi pergerakan mouse atau touch pada layar
        this.input.on('pointermove', function(pointer){
            let movementX = pointer.x;
            let movementY = pointer.y;
            //membatasi gerakan hero agar tetap di dalam layar
            if(movementX < 70){
                movementX = 70;
            }
            if(movementX > X_POSITION.RIGHT - 70){
                movementX = X_POSITION.RIGHT - 70;
            }
            if(movementY < 70){
                movementY = 70;
            }
            if(movementY > Y_POSITION.BOTTOM - 70){
                movementY = Y_POSITION.BOTTOM - 70;
            }
            this.heroShip.x = movementX;
            this.heroShip.y = movementY;

        }, this);

        //menambahkan beberapa titik posisi untuk membuat pola kiri A
        let pointA = [];
        pointA.push(new Phaser.Math.Vector2(-200, 100));
        pointA.push(new Phaser.Math.Vector2(250, 200));
        pointA.push(new Phaser.Math.Vector2(200, (Y_POSITION.BOTTOM + 200)/2));
        pointA.push(new Phaser.Math.Vector2(200, Y_POSITION.BOTTOM + 200));

        //menambahkan beberapa titik posisi untuk membuat pola kanan A
        let pointB = [];
        pointB.push(new Phaser.Math.Vector2(900, 100));
        pointB.push(new Phaser.Math.Vector2(550, 200));
        pointB.push(new Phaser.Math.Vector2(500, (Y_POSITION.BOTTOM + 200)/2));
        pointB.push(new Phaser.Math.Vector2(500, Y_POSITION.BOTTOM + 200));
        
        //menambahkan beberapa titik posisi untuk membuat pola kiri B
        let pointC = [];
        pointC.push(new Phaser.Math.Vector2(900, 100));
        pointC.push(new Phaser.Math.Vector2(550, 200));
        pointC.push(new Phaser.Math.Vector2(400, (Y_POSITION.BOTTOM + 200)/2));
        pointC.push(new Phaser.Math.Vector2(0, Y_POSITION.BOTTOM + 200));

        let pointD = [];
        pointD.push(new Phaser.Math.Vector2(-200, 100));
        pointD.push(new Phaser.Math.Vector2(550, 200));
        pointD.push(new Phaser.Math.Vector2(650, (Y_POSITION.BOTTOM + 200)/2));
        pointD.push(new Phaser.Math.Vector2(1000, Y_POSITION.BOTTOM + 200));

        //menampung pola-pola yang sudah ditambahkan
        let points = [];
        points.push(pointA);
        points.push(pointB);
        points.push(pointC);
        points.push(pointD);

        //array penampung musuh
        this.arrEnemies = [];

        //membuat class Enemy
        let Enemy = new Phaser.Class({
            Extends: Phaser.GameObjects.Image,
            initialize:
            function Enemy(scene, idxPath){
                Phaser.GameObjects.Image.call(this, scene);
                this.setTexture('Musuh' + Phaser.Math.Between(1,3));
                this.setDepth(4);
                this.setScale(0.35);
                this.curve = new Phaser.Curves.Spline(points[idxPath]);
                this.path = {
                    t: 0,
                    vec: new Phaser.Math.Vector2()
                };

                scene.tweens.add({
                    targets: this.path,
                    t: 1,
                    duration: 3000,
                    onComplete: function(){
                        if(this.active){
                            this.setActive(false);
                        }
                    }.bind(this)
                });

            },

            move: function(){
                this.curve.getPoint(this.path.t, this.path.vec);
                this.x = this.path.vec.x;
                this.y = this.path.vec.y;
            }

        });

        //menambahkan musuh setiap 1/4 detik
        this.time.addEvent({
            delay: 250,
            callback: function(){
                if(this.arrEnemies.length < 3){
                    this.arrEnemies.push(
                        this.children.add(
                            new Enemy(
                                this,
                                Phaser.Math.Between(0, points.length - 1)
                            )
                        )
                    );
                }
            },callbackScope: this,
            loop: true
        });

        //membuat class Bullet
        let Bullet = new Phaser.Class({
            Extends: Phaser.GameObjects.Image,
            initialize:
            function Bullet(scene, x, y){
                Phaser.GameObjects.Image.call(
                    this,
                    scene,
                    x,
                    y,
                    'Peluru'
                );

                this.setDepth(3);
                this.setScale(0.5);
                this.speed = 20;
            },

            move: function(){
                this.y -= this.speed;
                if(this.y < -50){
                    this.setActive(false);
                }
            }
        });

        //array penampung peluru
        this.arrBullets = [];

        //menambahkan peluru setiap 1/4 detik
        this.time.addEvent({
            delay: 250,
            callback: function(){
                this.arrBullets.push(
                    this.children.add(
                        new Bullet(
                            this,
                            this.heroShip.x,
                            this.heroShip.y - 30
                        )
                    )
                );

                if(this.snd_shoot){
                    this.snd_shoot.play();
                }
            },callbackScope: this, loop: true
        });

        //membuat objek partikel
        let partikelExplode = this.add.particles('EfekLedakan');
        partikelExplode.setDepth(4);

        //membuat emitter pertama
        this.emitterExplode1 = partikelExplode.createEmitter({
            speed: {min: -800, max: 800},
            angle: {min: 0, max: 360},
            scale: {start: 0.8, end: 0},
            blendMode: 'SCREEN',
            lifespan: 200,
            tint: 0xffa500
        });
        this.emitterExplode1.setPosition(-100, -100);
        this.emitterExplode1.explode();

        //membuat emitter kedua
        this.emitterExplode2 = partikelExplode.createEmitter({
            speed: {min: -800, max: 800},
            angle: {min: 0, max: 360},
            scale: {start: 0.8, end: 0},
            blendMode: 'SCREEN',
            lifespan: 200,
            tint: 0xffa500
        });
        this.emitterExplode2.setPosition(-100, -100);
        this.emitterExplode2.explode();
        //sound efek
        this.snd_shoot = this.sound.add('snd_shoot');
        this.snd_explode = this.sound.add('snd_explode');
    },

    update: function () {

        //melakukan pengecekan tombol arah pada keyboard yang sedang ditekan
        if(this.cursorKeyListener.left.isDown && this.heroShip.x > 70){
            this.heroShip.x -= 7;
        }

        if(this.cursorKeyListener.right.isDown && this.heroShip.x < X_POSITION.RIGHT - 70){
            this.heroShip.x += 7;
        }

        if(this.cursorKeyListener.up.isDown && this.heroShip.y > 70){
            this.heroShip.y -= 7;
        }

        if(this.cursorKeyListener.down.isDown && this.heroShip.y < Y_POSITION.BOTTOM - 70){
            this.heroShip.y += 7;
        }

        //mengakses array BG bottom untuk digerakkan dan dihapus jika sudah tidak terlihat
        for(let i = 0; i < this.arrBgBottom.length; i++){
            this.arrBgBottom[i].y += this.arrBgBottom[i].getData('kecepatan');
            if(this.arrBgBottom[i].y >= game.canvas.height + this.bgBottomSize.height / 2){
                this.addBGBottom();
                this.arrBgBottom[i].destroy();
                this.arrBgBottom.splice(i,1);
                break;
            }
        }
        //mengakses array BG top untuk digerakkan dan dihapus jika sudah tidak terlihat
        for(let i = 0; i < this.arrBgTop.length; i++){
            this.arrBgTop[i].y += this.arrBgTop[i].getData('kecepatan');
            if(this.arrBgTop[i].y >= game.canvas.height + this.bgCloudSize.height / 2){
                this.arrBgTop[i].destroy();
                this.arrBgTop.splice(i,1);
                this.addBgTop();
                break;
            }
        }
        //menggerakkan musuh
        for(let i = 0; i < this.arrEnemies.length; i++){
            this.arrEnemies[i].move();
        }

        //menghapus musuh yang tidak aktif
        for(let i = 0; i < this.arrEnemies.length; i++){
            if(!this.arrEnemies[i].active){
                this.arrEnemies[i].destroy();
                this.arrEnemies.splice(i,1);
                break;
            }
        }

        //menggerakkan peluru
        for(let i = 0; i < this.arrBullets.length; i++){
            this.arrBullets[i].move();
        }
        //menghapus peluru yang tidak aktif
        for(let i = 0; i < this.arrBullets.length; i++){
            if(!this.arrBullets[i].active){
                this.arrBullets[i].destroy();
                this.arrBullets.splice(i,1);
                break;
            }
        }

        //mendeteksi ketika peluru hero terkena musuh
        for(let i = 0; i < this.arrEnemies.length; i++){
            for(let j = 0; j < this.arrBullets.length; j++){
                if(
                    this.arrEnemies[i]
                    .getBounds()
                    .contains(
                        this.arrBullets[j].x,
                        this.arrBullets[j].y
                    )
                ){
                    this.arrEnemies[i].setActive(false);
                    this.arrBullets[j].setActive(false);
                    this.scoreValue++;
                    this.score.setText(this.scoreValue);

                    this.emitterExplode1.setPosition(
                        this.arrBullets[j].x,
                        this.arrBullets[j].y
                    );

                    this.emitterExplode2.setPosition(
                        this.arrBullets[j].x,
                        this.arrBullets[j].y
                    );

                    this.emitterExplode1.explode();
                    this.emitterExplode2.explode();

                    if(this.snd_explode){
                        this.snd_explode.play();
                    }
                    break;
                }
            }
        }
    },
});