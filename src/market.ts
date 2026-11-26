/**
 * Game binding for the generic economy in `./lib/economy`.
 *
 * Everything game-specific that the economy used to import directly lives
 * here: the tradeable/consumer good sets, iterations per turn, the queen's
 * reduced happiness gain, and bedrock cells not contributing recipes.
 * Game code imports from here; the lib itself knows about none of this.
 */
import { MarketAgent as EconomyAgent } from "./lib/economy";
import type { RecipeX as EconomyRecipeX } from "./lib/economy";
import type { Agent } from "./agent";
import type { Cell } from "./cell";
import { consumerGoods as gameConsumerGoods, tradeables as gameTradeables } from "./resources";
import { iterationsPerTurn as gameIterationsPerTurn } from "./setting";
import { queen } from "./state";

export type { GoodNumbers, MarketAgentParameters, Transfer } from "./lib/economy";
/** In this game a recipe's place is always a herd or a cell. */
export type RecipeX = EconomyRecipeX<Agent | Cell>;
export { gains, losses, marginalUtility, reportRecipeStats, totalGoodUtility, totalStockUtility, totalUtility, utilities } from "./lib/economy";

export class MarketAgent extends EconomyAgent {
  tradeables = gameTradeables
  consumerGoods = gameConsumerGoods
  iterationsPerTurn = gameIterationsPerTurn

  happinessMultiplier() {
    return queen() == (this as any) ? .01 : 1
  }

  includePlace(place: EconomyAgent) {
    return (place as any).biome?.name != "bedrock"
  }
}
