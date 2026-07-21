import type { Direction, Level } from "@/types/utils";
import { generateId } from "@/utils/id-generator";

class Levels {
  private baseLevelId: string;
  private levels: Map<string, Level>;

  constructor(baseLevelName: string) {
    this.levels = new Map();

    const [baseLevelId, baseLevel] = this.createLevel(baseLevelName);

    this.baseLevelId = baseLevelId;

    this.upsertLevel(baseLevelId, baseLevel);
  }

  public createLevel(
    name: string,
    distance: number = 0,
    direction: Direction = "neutral",
  ): [string, Level] {
    const levelId = generateId();

    const level = { name, distance, direction };

    return [levelId, level];
  }

  public upsertLevel(levelId: string, level: Level): boolean {
    this.levels.set(levelId, level);
    return this.levels.has(levelId);
  }

  public removeLevel(levelId: string): boolean {
    return this.levels.delete(levelId);
  }

  public getAllLevels() {
    return this.levels;
  }

  public getLevel(levelId: string): Level | undefined {
    return this.levels.get(levelId);
  }

  public getLevelsCount() {
    return this.levels.size;
  }

  public getBaseLevelId() {
    return this.baseLevelId;
  }

  public getDisplacementBetweenLevels(levelId1: string, levelId2?: string) {
    const level1 = this.getLevel(levelId1);

    if (!level1) {
      throw new Error("Level with id " + levelId1 + " not found");
    }

    if (!levelId2) {
      return {
        distance: level1.distance,
        direction: level1.direction,
      };
    }

    if (levelId1 === levelId2) {
      return {
        distance: 0,
        direction: "neutral",
      };
    }

    const level2 = this.getLevel(levelId2);

    if (!level2) {
      throw new Error("Level with id " + levelId2 + " not found");
    }

    const distance = level1.distance - level2.distance;
    const direction = this.getDirectionFromDistance(distance);

    return {
      distance,
      direction,
    };
  }

  public getDirectionFromDistance(distance: number): Direction {
    if (distance === 0) {
      return "neutral";
    }

    if (distance > 0) {
      return "up";
    }

    return "down";
  }
}

export { Levels };
