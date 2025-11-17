input.onButtonPressed(Button.AB, function () {
    duty += 1
})
let final_student = 0
let MT = 0
let student = 0
let student_stop = false
let student_table = 0
let student_value = 0
let table_value = 0
// control the function(table)
let table_stop = true
let duty = 0
basic.forever(function () {
    if (student == 1) {
        basic.showString("Tal Talia")
        student = 0
    } else if (student == 2) {
        basic.showString("Hen Henry")
        student = 0
    } else if (student == 3) {
        basic.showString("Kyl Kyle")
        student = 0
    } else if (student == 4) {
        basic.showString("Rach Rachle")
        student = 0
    } else if (student == 5) {
        basic.showString("Cas Casey")
        student = 0
    } else if (student == 6) {
        basic.showString("Ron Robin")
        student = 0
    } else if (student == 7) {
        basic.showString("Son Sonja")
        student = 0
    } else if (student == 8) {
        basic.showString("Har Harald")
        student = 0
    } else if (student == 9) {
        basic.showString("Sha Shawn")
        student = 0
    } else if (student == 10) {
        basic.showString("Tre Trevor")
        student = 0
    } else if (student == 11) {
        basic.showString("Jen Jennifer")
        student = 0
    } else if (student == 12) {
        basic.showString("Jon Jonas")
        student = 0
    } else if (student == 13) {
        basic.showString("Mor Morris")
        student = 0
    } else if (student == 14) {
        basic.showString("Que Queenie")
        student = 0
    } else if (student == 15) {
        basic.showString("Meg Megan")
        student = 0
    } else if (student == 16) {
        basic.showString("Ash Ashley")
        student = 0
    } else if (student == 17) {
        basic.showString("Mac Macey")
        student = 0
    } else if (student == 18) {
        basic.showString("Mick")
        student = 0
    } else if (student == 19) {
        basic.showString("Cai Caitlyn")
        student = 0
    } else if (student == 20) {
        basic.showString("Leon")
        student = 0
    } else {
        MT = 0
    }
})
// show the leds for table
basic.forever(function () {
    while (table_value == 1) {
        basic.pause(50)
        basic.showLeds(`
            . . . # #
            . . . # #
            . . . . .
            # # . # #
            # # . # #
            `)
        basic.pause(50)
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . . .
            # # . # #
            # # . # #
            `)
    }
    while (table_value == 2) {
        basic.pause(50)
        basic.showLeds(`
            # # . . .
            # # . . .
            . . . . .
            # # . # #
            # # . # #
            `)
        basic.pause(50)
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . . .
            # # . # #
            # # . # #
            `)
    }
    while (table_value == 3) {
        basic.pause(50)
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . . .
            # # . . .
            # # . . .
            `)
        basic.pause(50)
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . . .
            # # . # #
            # # . # #
            `)
    }
    while (table_value == 4) {
        basic.pause(50)
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . . .
            . . . # #
            . . . # #
            `)
        basic.pause(50)
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . . .
            # # . # #
            # # . # #
            `)
    }
})
// is at max change to 1
basic.forever(function () {
    if (table_value >= 5 && input.buttonIsPressed(Button.A)) {
        table_value = 1
    }
    if (student_value > 6 && input.buttonIsPressed(Button.A)) {
        student_value = 1
    }
})
basic.forever(function () {
    if (duty == 11) {
        duty = 1
    }
    if (duty == 0) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})
// led for students
basic.forever(function () {
    while (student_value == 1) {
        basic.pause(50)
        basic.showLeds(`
            . . . . .
            # . . . .
            . . . . #
            # . . . .
            . . . . #
            `)
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            # . . . .
            . . . . #
            # . . . .
            . . . . #
            `)
    }
    while (student_value == 2) {
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            # . . . .
            . . . . .
            # . . . .
            . . . . #
            `)
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            # . . . .
            . . . . #
            # . . . .
            . . . . #
            `)
    }
    while (student_value == 3) {
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            # . . . .
            . . . . #
            # . . . .
            . . . . .
            `)
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            # . . . .
            . . . . #
            # . . . .
            . . . . #
            `)
    }
    while (student_value == 4) {
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            # . . . .
            . . . . #
            . . . . .
            . . . . #
            `)
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            # . . . .
            . . . . #
            # . . . .
            . . . . #
            `)
    }
    while (student_value == 5) {
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            . . . . .
            . . . . #
            # . . . .
            . . . . #
            `)
        basic.pause(50)
        basic.showLeds(`
            . . . . #
            # . . . .
            . . . . #
            # . . . .
            . . . . #
            `)
    }
})
// table value save+detail
basic.forever(function () {
    if (input.buttonIsPressed(Button.B) && student_value == 1) {
        // stop code
        student_value = 0
        // stop code
        student_stop = false
        // record where the student is
        final_student = 1
        // clear
        basic.clearScreen()
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else if (input.buttonIsPressed(Button.B) && student_value == 2) {
        student_value = 0
        student_stop = false
        final_student = 2
        basic.clearScreen()
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else if (input.buttonIsPressed(Button.B) && student_value == 3) {
        student_value = 0
        student_stop = false
        final_student = 3
        basic.clearScreen()
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else if (input.buttonIsPressed(Button.B) && student_value == 4) {
        student_value = 0
        student_stop = false
        final_student = 4
        basic.clearScreen()
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else if (input.buttonIsPressed(Button.B) && student_value == 5) {
        student_value = 0
        student_stop = false
        final_student = 5
        basic.clearScreen()
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else {
        MT = 0
    }
})
// Final adding all the cords
basic.forever(function () {
    if (student_table == 1) {
        if (final_student == 1) {
            student = 10
        } else if (final_student == 2) {
            student = 20
        } else if (final_student == 3) {
            student = 8
        } else if (final_student == 4) {
            student = 3
        } else if (final_student == 5) {
            student = 6
        } else {
            MT = 0
        }
    } else if (student_table == 2) {
        if (final_student == 1) {
            student = 16
        } else if (final_student == 2) {
            student = 15
        } else if (final_student == 3) {
            student = 19
        } else if (final_student == 4) {
            student = 1
        } else if (final_student == 5) {
            student = 7
        } else {
            MT = 0
        }
    } else if (student_table == 3) {
        if (final_student == 1) {
            student = 5
        } else if (final_student == 2) {
            student = 14
        } else if (final_student == 3) {
            student = 11
        } else if (final_student == 4) {
            student = 17
        } else if (final_student == 5) {
            student = 4
        } else {
            MT = 0
        }
    } else if (student_table == 4) {
        if (final_student == 1) {
            student = 18
        } else if (final_student == 2) {
            student = 2
        } else if (final_student == 3) {
            student = 13
        } else if (final_student == 4) {
            student = 9
        } else if (final_student == 5) {
            student = 12
        } else {
            MT = 0
        }
    } else {
        MT = 0
    }
})
// funcrtion buttons
basic.forever(function () {
    // change tables
    while (table_stop == true && input.buttonIsPressed(Button.A)) {
        table_value += 1
        basic.pause(200)
    }
    // change student
    while (student_stop == true && input.buttonIsPressed(Button.A)) {
        student_value += 1
        basic.pause(200)
    }
})
// table value save+detail
basic.forever(function () {
    if (input.buttonIsPressed(Button.B) && table_value == 1) {
        // clear
        table_value = 0
        // stop button A
        table_stop = false
        // record which table the student is on
        student_table = 1
        // clear
        basic.clearScreen()
        // enabvle the student bitton A
        student_stop = true
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else if (input.buttonIsPressed(Button.B) && table_value == 2) {
        table_value = 0
        table_stop = false
        student_table = 2
        basic.clearScreen()
        student_stop = true
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else if (input.buttonIsPressed(Button.B) && table_value == 3) {
        table_value = 0
        table_stop = false
        student_table = 3
        basic.clearScreen()
        student_stop = true
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else if (input.buttonIsPressed(Button.B) && table_value == 4) {
        table_value = 0
        table_stop = false
        student_table = 4
        basic.clearScreen()
        student_stop = true
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else {
        MT = 0
    }
})
