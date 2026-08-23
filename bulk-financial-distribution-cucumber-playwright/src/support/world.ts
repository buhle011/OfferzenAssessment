import { APIRequestContext, APIResponse, BrowserContext, Page } from "@playwright/test";
import { World, IWorldOptions, setWorldConstructor } from "@cucumber/cucumber";
import { Server } from "http";
import { DistributionStatusPage } from "../pages/DistributionStatusPage";

export class CustomWorld extends World {
  page?: Page;
  context?: BrowserContext;
  request?: APIRequestContext;
  distributionStatusPage?: DistributionStatusPage;
  response?: APIResponse;
  server?: Server;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
