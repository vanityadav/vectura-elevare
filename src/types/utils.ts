type Direction = 'up' | 'down' | 'neutral'

type Level = {
    name: string;
    distance: number;
    direction: Direction;
}

type LiftStatus = 'idle' | 'moving-up' | 'moving-down' | 'stopped' | 'opening-doors' | 'closing-doors' | 'doors-open' |  'doors-closed'







export type {  LiftStatus,  Direction, Level }



