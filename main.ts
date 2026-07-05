input.onButtonPressed(Button.A, function () {
    edubitTrafficLightBit.setLed(LedColor.All, edubitTrafficLightBit.digitalStatePicker(DigitalIoState.Off))
    edubitRgbBit.clear()
})
basic.forever(function () {
    while (edubitIrBit.isIrSensorTriggered()) {
        if (6 == 6) {
            edubitRgbBit.showColor(0xff0000)
            basic.showString("6 pagi")
            basic.pause(100)
            basic.showIcon(IconNames.Heart)
            basic.showIcon(IconNames.SmallHeart)
            basic.showString("Light ON!")
            music.play(music.createSoundExpression(WaveShape.Noise, 500, 499, 255, 0, 5000, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
            edubitTrafficLightBit.setLed(LedColor.All, edubitTrafficLightBit.digitalStatePicker(DigitalIoState.On))
        } else {
            basic.showString("Belum Subuh")
        }
    }
})
