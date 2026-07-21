import type Lift from "./lift"

class LiftManager {
    private lifts: Map<string, Lift>

    constructor() {
        this.lifts = new Map();

    }

   
}

export { LiftManager }