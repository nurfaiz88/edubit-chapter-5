basic.forever(function () {
    while (edubitIrBit.isIrSensorTriggered()) {
        basic.showIcon(IconNames.Heart)
        basic.showIcon(IconNames.SmallHeart)
    }
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.BaDing), music.PlaybackMode.InBackground)
    basic.showNumber(randint(1, 6))
    while (!(edubitIrBit.isIrSensorTriggered())) {
    	
    }
})
