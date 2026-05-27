import type { LiftDirection } from '@/types'

class Lift {
    private name: string

    constructor(name: string) {
        this.name = name
    }

    public call(floor: number, direction: LiftDirection) {
        console.log(`${this.name} is calling the floor ${floor}`)
        this.move(direction)
    }

    public move(direction: LiftDirection) {
        console.log(`${this.name} is moving ${direction}`)
    }

    public stop() {
        console.log(`${this.name} is stopping`)
    }

    public openDoors() {
        console.log(`${this.name} is opening doors`)
    }

    public closeDoors() {
        console.log(`${this.name} is closing doors`)
    }



}

export default Lift