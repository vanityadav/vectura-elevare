import type { LiftStatus } from "@/types/utils";

class Lift {
  private id: string;
  private name: string;

  private maxSpeed: number;
  private maxNumberOfPeople: number;
  private maxWeightCapacity: number;

  private currentStatus: LiftStatus;
  private currentSpeed: number;
  private currentNumberOfPeople: number;
  private currentWeight: number;
  private currentDistance: string;


  constructor(id: string, name: string, maxSpeed: number, maxNumberOfPeople: number, maxWeightCapacity: number) {
    this.id = id;
    this.name = name;
    this.maxSpeed = maxSpeed;
    this.maxNumberOfPeople = maxNumberOfPeople;
    this.maxWeightCapacity = maxWeightCapacity;
    this.currentStatus = "idle";
    this.currentSpeed = 0;
  }


  // GET LIFT STATUS

  public get status() {
    return this.status;
  }

  public get isAvailable() {
    return this.status === "idle";
  }

  public get isMoving() {
    return this.status === "moving-up" || this.status === "moving-down";
  }

  public get isMovingUp() {
    return this.status === "moving-up";
  }

  public get isMovingDown() {
    return this.status === "moving-down";
  }

  public get isStopped() {
    return this.status === "stopped";
  }

  public get isOpeningDoors() {
    return this.status === "opening-doors";
  }

  public get isDoorsOpen() {
    return this.status === "doors-open";
  }

  public get isClosingDoors() {
    return this.status === "closing-doors";
  }

  public get isDoorsClosed() {
    return this.status === "doors-closed";
  }

 
}

export default Lift;
