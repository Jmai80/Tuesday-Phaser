import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    init ()
    {
        //  We loaded this image in our Boot Scene, so we can display it here
        this.add.image(512, 384, 'background');

        //  A simple progress bar. This is the outline of the bar.
        this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

        //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
        const bar = this.add.rectangle(512-230, 384, 4, 28, 0xffffff);

        //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
        this.load.on('progress', (progress) => {

            //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
            bar.width = 4 + (460 * progress);

        });
    }

    preload ()
    {
        //  Load the assets for the game - Replace with your own assets
        this.load.setPath('assets');

        this.load.image('logo', 'logo.png');

        // ljud att använda i flera spel
        this.load.audio('correct', 'correct.mp3');
        this.load.audio('good', 'good.mp3');
        this.load.audio('yay', 'yay.mp3');
    }

    create ()
    {
        //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
        //  For example, you can define global animations here, so we can use them in other scenes.

        //  Direktlänk till ett spel, t.ex. ?spel=MemoryGame (används av startsidan jmai80.github.io).
        //  Okända namn och menyns egna scener ignoreras, då startar menyn som vanligt.
        const spel = new URLSearchParams(window.location.search).get('spel');
        const ejSpel = ['Boot', 'Preloader', 'MainMenu', 'Game', 'GameOver'];
        if (spel && !ejSpel.includes(spel) && this.scene.get(spel)) {
            this.scene.start(spel);
            return;
        }

        //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
        this.scene.start('MainMenu');
    }
}
