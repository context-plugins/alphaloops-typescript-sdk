import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Carriers } from "./resources/carriers.js";
import { Contacts } from "./resources/contacts.js";
import { CustomData } from "./resources/custom-data.js";
import { Inspections } from "./resources/inspections.js";
import { McSaleListings } from "./resources/mc-sale-listings.js";
import { McSales } from "./resources/mc-sales.js";
import { PeerGroups } from "./resources/peer-groups.js";
import { Vins } from "./resources/vins.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Fleet intelligence API for looking up FMCSA-registered carriers by DOT number, MC number, or
 * company name. Access carrier profiles with 200+ fields, safety data, authority history, fleet
 * equipment, inspections, crashes, news, and decision-maker contacts.
 *
 * Base URL: https://api.runalphaloops.com
 *
 * API access is available exclusively on the Enterprise plan. Contact sales at
 * https://runalphaloops.com/contact to get your API key.
 */
export class AlphaloopsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #carriers?: Carriers;
  #contacts?: Contacts;
  #customData?: CustomData;
  #inspections?: Inspections;
  #mcSaleListings?: McSaleListings;
  #mcSales?: McSales;
  #peerGroups?: PeerGroups;
  #vins?: Vins;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ALPHALOOPS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AlphaloopsClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get carriers(): Carriers {
    return (this.#carriers ??= new Carriers(this.#rawClient, this.#servers, this.#auth));
  }

  get contacts(): Contacts {
    return (this.#contacts ??= new Contacts(this.#rawClient, this.#servers, this.#auth));
  }

  get customData(): CustomData {
    return (this.#customData ??= new CustomData(this.#rawClient, this.#servers, this.#auth));
  }

  get inspections(): Inspections {
    return (this.#inspections ??= new Inspections(this.#rawClient, this.#servers, this.#auth));
  }

  get mcSaleListings(): McSaleListings {
    return (this.#mcSaleListings ??= new McSaleListings(this.#rawClient, this.#servers, this.#auth));
  }

  get mcSales(): McSales {
    return (this.#mcSales ??= new McSales(this.#rawClient, this.#servers, this.#auth));
  }

  get peerGroups(): PeerGroups {
    return (this.#peerGroups ??= new PeerGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get vins(): Vins {
    return (this.#vins ??= new Vins(this.#rawClient, this.#servers, this.#auth));
  }
}
