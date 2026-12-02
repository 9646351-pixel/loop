function Forward(Seconds: number) {
    cyberbot.servoSpeed(cyberbot.ServoPin.P18, 75)
    cyberbot.servoSpeed(cyberbot.ServoPin.P19, -75)
    basic.pause(Seconds * 1000)
    cyberbot.servoStop(cyberbot.ServoPin.P18)
    cyberbot.servoStop(cyberbot.ServoPin.P19)
}

function TurnRight(Seconds: number) {
    cyberbot.servoSpeed(cyberbot.ServoPin.P18, 75)
    cyberbot.servoSpeed(cyberbot.ServoPin.P19, 75)
    basic.pause(Seconds * 1000)
    cyberbot.servoStop(cyberbot.ServoPin.P18)
    cyberbot.servoStop(cyberbot.ServoPin.P19)
}

input.onButtonPressed(Button.A, function () {
    // 1. TRIANGLE (3 sides, 120-degree turns)
    for (let index = 0; index < 3; index++) {
        Forward(2.5)
        basic.pause(300)
        TurnRight(0.73)
        basic.pause(300)
    }

    basic.pause(2000)

    // 2. SQUARE (4 sides, 90-degree turns)
    for (let index = 0; index < 4; index++) {
        Forward(2)
        basic.pause(300)
        TurnRight(0.55)
        basic.pause(300)
    }

    basic.pause(2000)

    // 3. HEXAGON (6 sides, 60-degree turns)
    for (let index = 0; index < 6; index++) {
        Forward(1.2)
        basic.pause(300)
        TurnRight(0.37)
        basic.pause(300)
    }
})
