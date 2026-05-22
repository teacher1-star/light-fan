input.onButtonPressed(Button.A, function () {
    if (input.lightLevel() > 128) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else if (input.lightLevel() > 85) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            # # # # #
            # # # # #
            `)
    } else {
        basic.showLeds(`
            . . . . .
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    }
})
input.onButtonPressed(Button.B, function () {
	
})
basic.forever(function () {
    if (input.temperature() > 30) {
        basic.showLeds(`
            . # . . .
            . . # . .
            # . # . .
            # # . # #
            . . . . #
            `)
        basic.pause(0)
        basic.showLeds(`
            # . . . .
            # # . # #
            . . # . #
            . . # . .
            # # # . .
            `)
        basic.pause(0)
    } else if (input.temperature() > 25) {
        basic.showLeds(`
            . # . . .
            . . # . .
            # . # . .
            # # . # #
            . . . . #
            `)
        basic.pause(100)
        basic.showLeds(`
            # . . . .
            # # . # #
            . . # . #
            . . # . .
            # # # . .
            `)
        basic.pause(100)
    } else if (input.temperature() > 22) {
        basic.showLeds(`
            . # . . .
            . . # . .
            # . # . .
            # # . # #
            . . . . #
            `)
        basic.pause(500)
        basic.showLeds(`
            # . . . #
            # # . # #
            . . # . #
            . . # . .
            # # # . .
            `)
        basic.pause(500)
    } else {
        basic.showLeds(`
            . # . . #
            . . # . #
            # . # . .
            # # . # #
            . . . . #
            `)
        basic.pause(1000)
        basic.showLeds(`
            # . . . #
            # # . # #
            . . # . #
            . . # . .
            # # # . .
            `)
        basic.pause(1000)
    }
})
