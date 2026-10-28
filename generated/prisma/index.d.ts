
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Location
 * 
 */
export type Location = $Result.DefaultSelection<Prisma.$LocationPayload>
/**
 * Model WeatherLog
 * 
 */
export type WeatherLog = $Result.DefaultSelection<Prisma.$WeatherLogPayload>
/**
 * Model BMKGArea
 * 
 */
export type BMKGArea = $Result.DefaultSelection<Prisma.$BMKGAreaPayload>
/**
 * Model MarineArea
 * 
 */
export type MarineArea = $Result.DefaultSelection<Prisma.$MarineAreaPayload>
/**
 * Model MarineForecast
 * 
 */
export type MarineForecast = $Result.DefaultSelection<Prisma.$MarineForecastPayload>
/**
 * Model TourismSite
 * 
 */
export type TourismSite = $Result.DefaultSelection<Prisma.$TourismSitePayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const OperationalStatus: {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  MAINTENANCE: 'MAINTENANCE'
};

export type OperationalStatus = (typeof OperationalStatus)[keyof typeof OperationalStatus]


export const WeatherDataType: {
  FORECAST: 'FORECAST',
  HISTORICAL: 'HISTORICAL'
};

export type WeatherDataType = (typeof WeatherDataType)[keyof typeof WeatherDataType]


export const TourismStatus: {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  ARCHIVED: 'ARCHIVED'
};

export type TourismStatus = (typeof TourismStatus)[keyof typeof TourismStatus]


export const UserRole: {
  ADMIN: 'ADMIN',
  GUIDE: 'GUIDE',
  WISATAWAN: 'WISATAWAN'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

}

export type OperationalStatus = $Enums.OperationalStatus

export const OperationalStatus: typeof $Enums.OperationalStatus

export type WeatherDataType = $Enums.WeatherDataType

export const WeatherDataType: typeof $Enums.WeatherDataType

export type TourismStatus = $Enums.TourismStatus

export const TourismStatus: typeof $Enums.TourismStatus

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Locations
 * const locations = await prisma.location.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Locations
   * const locations = await prisma.location.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.location`: Exposes CRUD operations for the **Location** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Locations
    * const locations = await prisma.location.findMany()
    * ```
    */
  get location(): Prisma.LocationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.weatherLog`: Exposes CRUD operations for the **WeatherLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WeatherLogs
    * const weatherLogs = await prisma.weatherLog.findMany()
    * ```
    */
  get weatherLog(): Prisma.WeatherLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bMKGArea`: Exposes CRUD operations for the **BMKGArea** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BMKGAreas
    * const bMKGAreas = await prisma.bMKGArea.findMany()
    * ```
    */
  get bMKGArea(): Prisma.BMKGAreaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.marineArea`: Exposes CRUD operations for the **MarineArea** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MarineAreas
    * const marineAreas = await prisma.marineArea.findMany()
    * ```
    */
  get marineArea(): Prisma.MarineAreaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.marineForecast`: Exposes CRUD operations for the **MarineForecast** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MarineForecasts
    * const marineForecasts = await prisma.marineForecast.findMany()
    * ```
    */
  get marineForecast(): Prisma.MarineForecastDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tourismSite`: Exposes CRUD operations for the **TourismSite** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TourismSites
    * const tourismSites = await prisma.tourismSite.findMany()
    * ```
    */
  get tourismSite(): Prisma.TourismSiteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Location: 'Location',
    WeatherLog: 'WeatherLog',
    BMKGArea: 'BMKGArea',
    MarineArea: 'MarineArea',
    MarineForecast: 'MarineForecast',
    TourismSite: 'TourismSite',
    User: 'User'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "location" | "weatherLog" | "bMKGArea" | "marineArea" | "marineForecast" | "tourismSite" | "user"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Location: {
        payload: Prisma.$LocationPayload<ExtArgs>
        fields: Prisma.LocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          findFirst: {
            args: Prisma.LocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          findMany: {
            args: Prisma.LocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>[]
          }
          create: {
            args: Prisma.LocationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          createMany: {
            args: Prisma.LocationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LocationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>[]
          }
          delete: {
            args: Prisma.LocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          update: {
            args: Prisma.LocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          deleteMany: {
            args: Prisma.LocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LocationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>[]
          }
          upsert: {
            args: Prisma.LocationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LocationPayload>
          }
          aggregate: {
            args: Prisma.LocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLocation>
          }
          groupBy: {
            args: Prisma.LocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<LocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.LocationCountArgs<ExtArgs>
            result: $Utils.Optional<LocationCountAggregateOutputType> | number
          }
        }
      }
      WeatherLog: {
        payload: Prisma.$WeatherLogPayload<ExtArgs>
        fields: Prisma.WeatherLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WeatherLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WeatherLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>
          }
          findFirst: {
            args: Prisma.WeatherLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WeatherLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>
          }
          findMany: {
            args: Prisma.WeatherLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>[]
          }
          create: {
            args: Prisma.WeatherLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>
          }
          createMany: {
            args: Prisma.WeatherLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WeatherLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>[]
          }
          delete: {
            args: Prisma.WeatherLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>
          }
          update: {
            args: Prisma.WeatherLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>
          }
          deleteMany: {
            args: Prisma.WeatherLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WeatherLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WeatherLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>[]
          }
          upsert: {
            args: Prisma.WeatherLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeatherLogPayload>
          }
          aggregate: {
            args: Prisma.WeatherLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWeatherLog>
          }
          groupBy: {
            args: Prisma.WeatherLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<WeatherLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.WeatherLogCountArgs<ExtArgs>
            result: $Utils.Optional<WeatherLogCountAggregateOutputType> | number
          }
        }
      }
      BMKGArea: {
        payload: Prisma.$BMKGAreaPayload<ExtArgs>
        fields: Prisma.BMKGAreaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BMKGAreaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BMKGAreaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>
          }
          findFirst: {
            args: Prisma.BMKGAreaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BMKGAreaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>
          }
          findMany: {
            args: Prisma.BMKGAreaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>[]
          }
          create: {
            args: Prisma.BMKGAreaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>
          }
          createMany: {
            args: Prisma.BMKGAreaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BMKGAreaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>[]
          }
          delete: {
            args: Prisma.BMKGAreaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>
          }
          update: {
            args: Prisma.BMKGAreaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>
          }
          deleteMany: {
            args: Prisma.BMKGAreaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BMKGAreaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BMKGAreaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>[]
          }
          upsert: {
            args: Prisma.BMKGAreaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BMKGAreaPayload>
          }
          aggregate: {
            args: Prisma.BMKGAreaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBMKGArea>
          }
          groupBy: {
            args: Prisma.BMKGAreaGroupByArgs<ExtArgs>
            result: $Utils.Optional<BMKGAreaGroupByOutputType>[]
          }
          count: {
            args: Prisma.BMKGAreaCountArgs<ExtArgs>
            result: $Utils.Optional<BMKGAreaCountAggregateOutputType> | number
          }
        }
      }
      MarineArea: {
        payload: Prisma.$MarineAreaPayload<ExtArgs>
        fields: Prisma.MarineAreaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MarineAreaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MarineAreaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>
          }
          findFirst: {
            args: Prisma.MarineAreaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MarineAreaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>
          }
          findMany: {
            args: Prisma.MarineAreaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>[]
          }
          create: {
            args: Prisma.MarineAreaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>
          }
          createMany: {
            args: Prisma.MarineAreaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MarineAreaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>[]
          }
          delete: {
            args: Prisma.MarineAreaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>
          }
          update: {
            args: Prisma.MarineAreaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>
          }
          deleteMany: {
            args: Prisma.MarineAreaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MarineAreaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MarineAreaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>[]
          }
          upsert: {
            args: Prisma.MarineAreaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineAreaPayload>
          }
          aggregate: {
            args: Prisma.MarineAreaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMarineArea>
          }
          groupBy: {
            args: Prisma.MarineAreaGroupByArgs<ExtArgs>
            result: $Utils.Optional<MarineAreaGroupByOutputType>[]
          }
          count: {
            args: Prisma.MarineAreaCountArgs<ExtArgs>
            result: $Utils.Optional<MarineAreaCountAggregateOutputType> | number
          }
        }
      }
      MarineForecast: {
        payload: Prisma.$MarineForecastPayload<ExtArgs>
        fields: Prisma.MarineForecastFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MarineForecastFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MarineForecastFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>
          }
          findFirst: {
            args: Prisma.MarineForecastFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MarineForecastFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>
          }
          findMany: {
            args: Prisma.MarineForecastFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>[]
          }
          create: {
            args: Prisma.MarineForecastCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>
          }
          createMany: {
            args: Prisma.MarineForecastCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MarineForecastCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>[]
          }
          delete: {
            args: Prisma.MarineForecastDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>
          }
          update: {
            args: Prisma.MarineForecastUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>
          }
          deleteMany: {
            args: Prisma.MarineForecastDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MarineForecastUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MarineForecastUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>[]
          }
          upsert: {
            args: Prisma.MarineForecastUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarineForecastPayload>
          }
          aggregate: {
            args: Prisma.MarineForecastAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMarineForecast>
          }
          groupBy: {
            args: Prisma.MarineForecastGroupByArgs<ExtArgs>
            result: $Utils.Optional<MarineForecastGroupByOutputType>[]
          }
          count: {
            args: Prisma.MarineForecastCountArgs<ExtArgs>
            result: $Utils.Optional<MarineForecastCountAggregateOutputType> | number
          }
        }
      }
      TourismSite: {
        payload: Prisma.$TourismSitePayload<ExtArgs>
        fields: Prisma.TourismSiteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TourismSiteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TourismSiteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>
          }
          findFirst: {
            args: Prisma.TourismSiteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TourismSiteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>
          }
          findMany: {
            args: Prisma.TourismSiteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>[]
          }
          create: {
            args: Prisma.TourismSiteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>
          }
          createMany: {
            args: Prisma.TourismSiteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TourismSiteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>[]
          }
          delete: {
            args: Prisma.TourismSiteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>
          }
          update: {
            args: Prisma.TourismSiteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>
          }
          deleteMany: {
            args: Prisma.TourismSiteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TourismSiteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TourismSiteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>[]
          }
          upsert: {
            args: Prisma.TourismSiteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TourismSitePayload>
          }
          aggregate: {
            args: Prisma.TourismSiteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTourismSite>
          }
          groupBy: {
            args: Prisma.TourismSiteGroupByArgs<ExtArgs>
            result: $Utils.Optional<TourismSiteGroupByOutputType>[]
          }
          count: {
            args: Prisma.TourismSiteCountArgs<ExtArgs>
            result: $Utils.Optional<TourismSiteCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    location?: LocationOmit
    weatherLog?: WeatherLogOmit
    bMKGArea?: BMKGAreaOmit
    marineArea?: MarineAreaOmit
    marineForecast?: MarineForecastOmit
    tourismSite?: TourismSiteOmit
    user?: UserOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type LocationCountOutputType
   */

  export type LocationCountOutputType = {
    weatherLogs: number
    tourismSites: number
  }

  export type LocationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    weatherLogs?: boolean | LocationCountOutputTypeCountWeatherLogsArgs
    tourismSites?: boolean | LocationCountOutputTypeCountTourismSitesArgs
  }

  // Custom InputTypes
  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocationCountOutputType
     */
    select?: LocationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountWeatherLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WeatherLogWhereInput
  }

  /**
   * LocationCountOutputType without action
   */
  export type LocationCountOutputTypeCountTourismSitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TourismSiteWhereInput
  }


  /**
   * Count Type MarineAreaCountOutputType
   */

  export type MarineAreaCountOutputType = {
    forecasts: number
  }

  export type MarineAreaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    forecasts?: boolean | MarineAreaCountOutputTypeCountForecastsArgs
  }

  // Custom InputTypes
  /**
   * MarineAreaCountOutputType without action
   */
  export type MarineAreaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineAreaCountOutputType
     */
    select?: MarineAreaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MarineAreaCountOutputType without action
   */
  export type MarineAreaCountOutputTypeCountForecastsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MarineForecastWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    createdUsers: number
    updatedUsers: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    createdUsers?: boolean | UserCountOutputTypeCountCreatedUsersArgs
    updatedUsers?: boolean | UserCountOutputTypeCountUpdatedUsersArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCreatedUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountUpdatedUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Location
   */

  export type AggregateLocation = {
    _count: LocationCountAggregateOutputType | null
    _avg: LocationAvgAggregateOutputType | null
    _sum: LocationSumAggregateOutputType | null
    _min: LocationMinAggregateOutputType | null
    _max: LocationMaxAggregateOutputType | null
  }

  export type LocationAvgAggregateOutputType = {
    latitude: Decimal | null
    longitude: Decimal | null
  }

  export type LocationSumAggregateOutputType = {
    latitude: Decimal | null
    longitude: Decimal | null
  }

  export type LocationMinAggregateOutputType = {
    id: string | null
    address: string | null
    latitude: Decimal | null
    longitude: Decimal | null
    createdAt: Date | null
    updatedAt: Date | null
    bmkgAreaCode: string | null
    bmkgMarineCode: string | null
  }

  export type LocationMaxAggregateOutputType = {
    id: string | null
    address: string | null
    latitude: Decimal | null
    longitude: Decimal | null
    createdAt: Date | null
    updatedAt: Date | null
    bmkgAreaCode: string | null
    bmkgMarineCode: string | null
  }

  export type LocationCountAggregateOutputType = {
    id: number
    address: number
    latitude: number
    longitude: number
    createdAt: number
    updatedAt: number
    bmkgAreaCode: number
    bmkgMarineCode: number
    _all: number
  }


  export type LocationAvgAggregateInputType = {
    latitude?: true
    longitude?: true
  }

  export type LocationSumAggregateInputType = {
    latitude?: true
    longitude?: true
  }

  export type LocationMinAggregateInputType = {
    id?: true
    address?: true
    latitude?: true
    longitude?: true
    createdAt?: true
    updatedAt?: true
    bmkgAreaCode?: true
    bmkgMarineCode?: true
  }

  export type LocationMaxAggregateInputType = {
    id?: true
    address?: true
    latitude?: true
    longitude?: true
    createdAt?: true
    updatedAt?: true
    bmkgAreaCode?: true
    bmkgMarineCode?: true
  }

  export type LocationCountAggregateInputType = {
    id?: true
    address?: true
    latitude?: true
    longitude?: true
    createdAt?: true
    updatedAt?: true
    bmkgAreaCode?: true
    bmkgMarineCode?: true
    _all?: true
  }

  export type LocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Location to aggregate.
     */
    where?: LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Locations to fetch.
     */
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Locations
    **/
    _count?: true | LocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LocationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LocationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LocationMaxAggregateInputType
  }

  export type GetLocationAggregateType<T extends LocationAggregateArgs> = {
        [P in keyof T & keyof AggregateLocation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLocation[P]>
      : GetScalarType<T[P], AggregateLocation[P]>
  }




  export type LocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LocationWhereInput
    orderBy?: LocationOrderByWithAggregationInput | LocationOrderByWithAggregationInput[]
    by: LocationScalarFieldEnum[] | LocationScalarFieldEnum
    having?: LocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LocationCountAggregateInputType | true
    _avg?: LocationAvgAggregateInputType
    _sum?: LocationSumAggregateInputType
    _min?: LocationMinAggregateInputType
    _max?: LocationMaxAggregateInputType
  }

  export type LocationGroupByOutputType = {
    id: string
    address: string | null
    latitude: Decimal
    longitude: Decimal
    createdAt: Date
    updatedAt: Date
    bmkgAreaCode: string | null
    bmkgMarineCode: string | null
    _count: LocationCountAggregateOutputType | null
    _avg: LocationAvgAggregateOutputType | null
    _sum: LocationSumAggregateOutputType | null
    _min: LocationMinAggregateOutputType | null
    _max: LocationMaxAggregateOutputType | null
  }

  type GetLocationGroupByPayload<T extends LocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LocationGroupByOutputType[P]>
            : GetScalarType<T[P], LocationGroupByOutputType[P]>
        }
      >
    >


  export type LocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    latitude?: boolean
    longitude?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bmkgAreaCode?: boolean
    bmkgMarineCode?: boolean
    weatherLogs?: boolean | Location$weatherLogsArgs<ExtArgs>
    tourismSites?: boolean | Location$tourismSitesArgs<ExtArgs>
    _count?: boolean | LocationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["location"]>

  export type LocationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    latitude?: boolean
    longitude?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bmkgAreaCode?: boolean
    bmkgMarineCode?: boolean
  }, ExtArgs["result"]["location"]>

  export type LocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    latitude?: boolean
    longitude?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bmkgAreaCode?: boolean
    bmkgMarineCode?: boolean
  }, ExtArgs["result"]["location"]>

  export type LocationSelectScalar = {
    id?: boolean
    address?: boolean
    latitude?: boolean
    longitude?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bmkgAreaCode?: boolean
    bmkgMarineCode?: boolean
  }

  export type LocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "address" | "latitude" | "longitude" | "createdAt" | "updatedAt" | "bmkgAreaCode" | "bmkgMarineCode", ExtArgs["result"]["location"]>
  export type LocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    weatherLogs?: boolean | Location$weatherLogsArgs<ExtArgs>
    tourismSites?: boolean | Location$tourismSitesArgs<ExtArgs>
    _count?: boolean | LocationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type LocationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type LocationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $LocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Location"
    objects: {
      weatherLogs: Prisma.$WeatherLogPayload<ExtArgs>[]
      tourismSites: Prisma.$TourismSitePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      address: string | null
      latitude: Prisma.Decimal
      longitude: Prisma.Decimal
      createdAt: Date
      updatedAt: Date
      bmkgAreaCode: string | null
      bmkgMarineCode: string | null
    }, ExtArgs["result"]["location"]>
    composites: {}
  }

  type LocationGetPayload<S extends boolean | null | undefined | LocationDefaultArgs> = $Result.GetResult<Prisma.$LocationPayload, S>

  type LocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LocationCountAggregateInputType | true
    }

  export interface LocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Location'], meta: { name: 'Location' } }
    /**
     * Find zero or one Location that matches the filter.
     * @param {LocationFindUniqueArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LocationFindUniqueArgs>(args: SelectSubset<T, LocationFindUniqueArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Location that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LocationFindUniqueOrThrowArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LocationFindUniqueOrThrowArgs>(args: SelectSubset<T, LocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Location that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindFirstArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LocationFindFirstArgs>(args?: SelectSubset<T, LocationFindFirstArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Location that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindFirstOrThrowArgs} args - Arguments to find a Location
     * @example
     * // Get one Location
     * const location = await prisma.location.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LocationFindFirstOrThrowArgs>(args?: SelectSubset<T, LocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Locations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Locations
     * const locations = await prisma.location.findMany()
     * 
     * // Get first 10 Locations
     * const locations = await prisma.location.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const locationWithIdOnly = await prisma.location.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LocationFindManyArgs>(args?: SelectSubset<T, LocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Location.
     * @param {LocationCreateArgs} args - Arguments to create a Location.
     * @example
     * // Create one Location
     * const Location = await prisma.location.create({
     *   data: {
     *     // ... data to create a Location
     *   }
     * })
     * 
     */
    create<T extends LocationCreateArgs>(args: SelectSubset<T, LocationCreateArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Locations.
     * @param {LocationCreateManyArgs} args - Arguments to create many Locations.
     * @example
     * // Create many Locations
     * const location = await prisma.location.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LocationCreateManyArgs>(args?: SelectSubset<T, LocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Locations and returns the data saved in the database.
     * @param {LocationCreateManyAndReturnArgs} args - Arguments to create many Locations.
     * @example
     * // Create many Locations
     * const location = await prisma.location.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Locations and only return the `id`
     * const locationWithIdOnly = await prisma.location.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LocationCreateManyAndReturnArgs>(args?: SelectSubset<T, LocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Location.
     * @param {LocationDeleteArgs} args - Arguments to delete one Location.
     * @example
     * // Delete one Location
     * const Location = await prisma.location.delete({
     *   where: {
     *     // ... filter to delete one Location
     *   }
     * })
     * 
     */
    delete<T extends LocationDeleteArgs>(args: SelectSubset<T, LocationDeleteArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Location.
     * @param {LocationUpdateArgs} args - Arguments to update one Location.
     * @example
     * // Update one Location
     * const location = await prisma.location.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LocationUpdateArgs>(args: SelectSubset<T, LocationUpdateArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Locations.
     * @param {LocationDeleteManyArgs} args - Arguments to filter Locations to delete.
     * @example
     * // Delete a few Locations
     * const { count } = await prisma.location.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LocationDeleteManyArgs>(args?: SelectSubset<T, LocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Locations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Locations
     * const location = await prisma.location.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LocationUpdateManyArgs>(args: SelectSubset<T, LocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Locations and returns the data updated in the database.
     * @param {LocationUpdateManyAndReturnArgs} args - Arguments to update many Locations.
     * @example
     * // Update many Locations
     * const location = await prisma.location.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Locations and only return the `id`
     * const locationWithIdOnly = await prisma.location.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LocationUpdateManyAndReturnArgs>(args: SelectSubset<T, LocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Location.
     * @param {LocationUpsertArgs} args - Arguments to update or create a Location.
     * @example
     * // Update or create a Location
     * const location = await prisma.location.upsert({
     *   create: {
     *     // ... data to create a Location
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Location we want to update
     *   }
     * })
     */
    upsert<T extends LocationUpsertArgs>(args: SelectSubset<T, LocationUpsertArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Locations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationCountArgs} args - Arguments to filter Locations to count.
     * @example
     * // Count the number of Locations
     * const count = await prisma.location.count({
     *   where: {
     *     // ... the filter for the Locations we want to count
     *   }
     * })
    **/
    count<T extends LocationCountArgs>(
      args?: Subset<T, LocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Location.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LocationAggregateArgs>(args: Subset<T, LocationAggregateArgs>): Prisma.PrismaPromise<GetLocationAggregateType<T>>

    /**
     * Group by Location.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LocationGroupByArgs['orderBy'] }
        : { orderBy?: LocationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Location model
   */
  readonly fields: LocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Location.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    weatherLogs<T extends Location$weatherLogsArgs<ExtArgs> = {}>(args?: Subset<T, Location$weatherLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tourismSites<T extends Location$tourismSitesArgs<ExtArgs> = {}>(args?: Subset<T, Location$tourismSitesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Location model
   */
  interface LocationFieldRefs {
    readonly id: FieldRef<"Location", 'String'>
    readonly address: FieldRef<"Location", 'String'>
    readonly latitude: FieldRef<"Location", 'Decimal'>
    readonly longitude: FieldRef<"Location", 'Decimal'>
    readonly createdAt: FieldRef<"Location", 'DateTime'>
    readonly updatedAt: FieldRef<"Location", 'DateTime'>
    readonly bmkgAreaCode: FieldRef<"Location", 'String'>
    readonly bmkgMarineCode: FieldRef<"Location", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Location findUnique
   */
  export type LocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Location to fetch.
     */
    where: LocationWhereUniqueInput
  }

  /**
   * Location findUniqueOrThrow
   */
  export type LocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Location to fetch.
     */
    where: LocationWhereUniqueInput
  }

  /**
   * Location findFirst
   */
  export type LocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Location to fetch.
     */
    where?: LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Locations to fetch.
     */
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Locations.
     */
    cursor?: LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Locations.
     */
    distinct?: LocationScalarFieldEnum | LocationScalarFieldEnum[]
  }

  /**
   * Location findFirstOrThrow
   */
  export type LocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Location to fetch.
     */
    where?: LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Locations to fetch.
     */
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Locations.
     */
    cursor?: LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Locations.
     */
    distinct?: LocationScalarFieldEnum | LocationScalarFieldEnum[]
  }

  /**
   * Location findMany
   */
  export type LocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter, which Locations to fetch.
     */
    where?: LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Locations to fetch.
     */
    orderBy?: LocationOrderByWithRelationInput | LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Locations.
     */
    cursor?: LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Locations.
     */
    skip?: number
    distinct?: LocationScalarFieldEnum | LocationScalarFieldEnum[]
  }

  /**
   * Location create
   */
  export type LocationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * The data needed to create a Location.
     */
    data: XOR<LocationCreateInput, LocationUncheckedCreateInput>
  }

  /**
   * Location createMany
   */
  export type LocationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Locations.
     */
    data: LocationCreateManyInput | LocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Location createManyAndReturn
   */
  export type LocationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * The data used to create many Locations.
     */
    data: LocationCreateManyInput | LocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Location update
   */
  export type LocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * The data needed to update a Location.
     */
    data: XOR<LocationUpdateInput, LocationUncheckedUpdateInput>
    /**
     * Choose, which Location to update.
     */
    where: LocationWhereUniqueInput
  }

  /**
   * Location updateMany
   */
  export type LocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Locations.
     */
    data: XOR<LocationUpdateManyMutationInput, LocationUncheckedUpdateManyInput>
    /**
     * Filter which Locations to update
     */
    where?: LocationWhereInput
    /**
     * Limit how many Locations to update.
     */
    limit?: number
  }

  /**
   * Location updateManyAndReturn
   */
  export type LocationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * The data used to update Locations.
     */
    data: XOR<LocationUpdateManyMutationInput, LocationUncheckedUpdateManyInput>
    /**
     * Filter which Locations to update
     */
    where?: LocationWhereInput
    /**
     * Limit how many Locations to update.
     */
    limit?: number
  }

  /**
   * Location upsert
   */
  export type LocationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * The filter to search for the Location to update in case it exists.
     */
    where: LocationWhereUniqueInput
    /**
     * In case the Location found by the `where` argument doesn't exist, create a new Location with this data.
     */
    create: XOR<LocationCreateInput, LocationUncheckedCreateInput>
    /**
     * In case the Location was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LocationUpdateInput, LocationUncheckedUpdateInput>
  }

  /**
   * Location delete
   */
  export type LocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
    /**
     * Filter which Location to delete.
     */
    where: LocationWhereUniqueInput
  }

  /**
   * Location deleteMany
   */
  export type LocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Locations to delete
     */
    where?: LocationWhereInput
    /**
     * Limit how many Locations to delete.
     */
    limit?: number
  }

  /**
   * Location.weatherLogs
   */
  export type Location$weatherLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    where?: WeatherLogWhereInput
    orderBy?: WeatherLogOrderByWithRelationInput | WeatherLogOrderByWithRelationInput[]
    cursor?: WeatherLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WeatherLogScalarFieldEnum | WeatherLogScalarFieldEnum[]
  }

  /**
   * Location.tourismSites
   */
  export type Location$tourismSitesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    where?: TourismSiteWhereInput
    orderBy?: TourismSiteOrderByWithRelationInput | TourismSiteOrderByWithRelationInput[]
    cursor?: TourismSiteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TourismSiteScalarFieldEnum | TourismSiteScalarFieldEnum[]
  }

  /**
   * Location without action
   */
  export type LocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Location
     */
    select?: LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Location
     */
    omit?: LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LocationInclude<ExtArgs> | null
  }


  /**
   * Model WeatherLog
   */

  export type AggregateWeatherLog = {
    _count: WeatherLogCountAggregateOutputType | null
    _avg: WeatherLogAvgAggregateOutputType | null
    _sum: WeatherLogSumAggregateOutputType | null
    _min: WeatherLogMinAggregateOutputType | null
    _max: WeatherLogMaxAggregateOutputType | null
  }

  export type WeatherLogAvgAggregateOutputType = {
    temperature: Decimal | null
    humidity: Decimal | null
    windSpeed: Decimal | null
    waveHeight: Decimal | null
  }

  export type WeatherLogSumAggregateOutputType = {
    temperature: Decimal | null
    humidity: Decimal | null
    windSpeed: Decimal | null
    waveHeight: Decimal | null
  }

  export type WeatherLogMinAggregateOutputType = {
    id: string | null
    locationId: string | null
    temperature: Decimal | null
    humidity: Decimal | null
    windSpeed: Decimal | null
    weatherCondition: string | null
    waveHeight: Decimal | null
    recordedAt: Date | null
    source: string | null
    createdAt: Date | null
    dataType: $Enums.WeatherDataType | null
    provider: string | null
    issuedAt: Date | null
    validAt: Date | null
    fetchedAt: Date | null
  }

  export type WeatherLogMaxAggregateOutputType = {
    id: string | null
    locationId: string | null
    temperature: Decimal | null
    humidity: Decimal | null
    windSpeed: Decimal | null
    weatherCondition: string | null
    waveHeight: Decimal | null
    recordedAt: Date | null
    source: string | null
    createdAt: Date | null
    dataType: $Enums.WeatherDataType | null
    provider: string | null
    issuedAt: Date | null
    validAt: Date | null
    fetchedAt: Date | null
  }

  export type WeatherLogCountAggregateOutputType = {
    id: number
    locationId: number
    temperature: number
    humidity: number
    windSpeed: number
    weatherCondition: number
    waveHeight: number
    recordedAt: number
    source: number
    createdAt: number
    dataType: number
    provider: number
    issuedAt: number
    validAt: number
    fetchedAt: number
    _all: number
  }


  export type WeatherLogAvgAggregateInputType = {
    temperature?: true
    humidity?: true
    windSpeed?: true
    waveHeight?: true
  }

  export type WeatherLogSumAggregateInputType = {
    temperature?: true
    humidity?: true
    windSpeed?: true
    waveHeight?: true
  }

  export type WeatherLogMinAggregateInputType = {
    id?: true
    locationId?: true
    temperature?: true
    humidity?: true
    windSpeed?: true
    weatherCondition?: true
    waveHeight?: true
    recordedAt?: true
    source?: true
    createdAt?: true
    dataType?: true
    provider?: true
    issuedAt?: true
    validAt?: true
    fetchedAt?: true
  }

  export type WeatherLogMaxAggregateInputType = {
    id?: true
    locationId?: true
    temperature?: true
    humidity?: true
    windSpeed?: true
    weatherCondition?: true
    waveHeight?: true
    recordedAt?: true
    source?: true
    createdAt?: true
    dataType?: true
    provider?: true
    issuedAt?: true
    validAt?: true
    fetchedAt?: true
  }

  export type WeatherLogCountAggregateInputType = {
    id?: true
    locationId?: true
    temperature?: true
    humidity?: true
    windSpeed?: true
    weatherCondition?: true
    waveHeight?: true
    recordedAt?: true
    source?: true
    createdAt?: true
    dataType?: true
    provider?: true
    issuedAt?: true
    validAt?: true
    fetchedAt?: true
    _all?: true
  }

  export type WeatherLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WeatherLog to aggregate.
     */
    where?: WeatherLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeatherLogs to fetch.
     */
    orderBy?: WeatherLogOrderByWithRelationInput | WeatherLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WeatherLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeatherLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeatherLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WeatherLogs
    **/
    _count?: true | WeatherLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WeatherLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WeatherLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WeatherLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WeatherLogMaxAggregateInputType
  }

  export type GetWeatherLogAggregateType<T extends WeatherLogAggregateArgs> = {
        [P in keyof T & keyof AggregateWeatherLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWeatherLog[P]>
      : GetScalarType<T[P], AggregateWeatherLog[P]>
  }




  export type WeatherLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WeatherLogWhereInput
    orderBy?: WeatherLogOrderByWithAggregationInput | WeatherLogOrderByWithAggregationInput[]
    by: WeatherLogScalarFieldEnum[] | WeatherLogScalarFieldEnum
    having?: WeatherLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WeatherLogCountAggregateInputType | true
    _avg?: WeatherLogAvgAggregateInputType
    _sum?: WeatherLogSumAggregateInputType
    _min?: WeatherLogMinAggregateInputType
    _max?: WeatherLogMaxAggregateInputType
  }

  export type WeatherLogGroupByOutputType = {
    id: string
    locationId: string
    temperature: Decimal | null
    humidity: Decimal | null
    windSpeed: Decimal | null
    weatherCondition: string | null
    waveHeight: Decimal | null
    recordedAt: Date
    source: string | null
    createdAt: Date
    dataType: $Enums.WeatherDataType
    provider: string
    issuedAt: Date | null
    validAt: Date | null
    fetchedAt: Date
    _count: WeatherLogCountAggregateOutputType | null
    _avg: WeatherLogAvgAggregateOutputType | null
    _sum: WeatherLogSumAggregateOutputType | null
    _min: WeatherLogMinAggregateOutputType | null
    _max: WeatherLogMaxAggregateOutputType | null
  }

  type GetWeatherLogGroupByPayload<T extends WeatherLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WeatherLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WeatherLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WeatherLogGroupByOutputType[P]>
            : GetScalarType<T[P], WeatherLogGroupByOutputType[P]>
        }
      >
    >


  export type WeatherLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    temperature?: boolean
    humidity?: boolean
    windSpeed?: boolean
    weatherCondition?: boolean
    waveHeight?: boolean
    recordedAt?: boolean
    source?: boolean
    createdAt?: boolean
    dataType?: boolean
    provider?: boolean
    issuedAt?: boolean
    validAt?: boolean
    fetchedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["weatherLog"]>

  export type WeatherLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    temperature?: boolean
    humidity?: boolean
    windSpeed?: boolean
    weatherCondition?: boolean
    waveHeight?: boolean
    recordedAt?: boolean
    source?: boolean
    createdAt?: boolean
    dataType?: boolean
    provider?: boolean
    issuedAt?: boolean
    validAt?: boolean
    fetchedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["weatherLog"]>

  export type WeatherLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    temperature?: boolean
    humidity?: boolean
    windSpeed?: boolean
    weatherCondition?: boolean
    waveHeight?: boolean
    recordedAt?: boolean
    source?: boolean
    createdAt?: boolean
    dataType?: boolean
    provider?: boolean
    issuedAt?: boolean
    validAt?: boolean
    fetchedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["weatherLog"]>

  export type WeatherLogSelectScalar = {
    id?: boolean
    locationId?: boolean
    temperature?: boolean
    humidity?: boolean
    windSpeed?: boolean
    weatherCondition?: boolean
    waveHeight?: boolean
    recordedAt?: boolean
    source?: boolean
    createdAt?: boolean
    dataType?: boolean
    provider?: boolean
    issuedAt?: boolean
    validAt?: boolean
    fetchedAt?: boolean
  }

  export type WeatherLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "locationId" | "temperature" | "humidity" | "windSpeed" | "weatherCondition" | "waveHeight" | "recordedAt" | "source" | "createdAt" | "dataType" | "provider" | "issuedAt" | "validAt" | "fetchedAt", ExtArgs["result"]["weatherLog"]>
  export type WeatherLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type WeatherLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type WeatherLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }

  export type $WeatherLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WeatherLog"
    objects: {
      location: Prisma.$LocationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      locationId: string
      temperature: Prisma.Decimal | null
      humidity: Prisma.Decimal | null
      windSpeed: Prisma.Decimal | null
      weatherCondition: string | null
      waveHeight: Prisma.Decimal | null
      recordedAt: Date
      source: string | null
      createdAt: Date
      dataType: $Enums.WeatherDataType
      provider: string
      issuedAt: Date | null
      validAt: Date | null
      fetchedAt: Date
    }, ExtArgs["result"]["weatherLog"]>
    composites: {}
  }

  type WeatherLogGetPayload<S extends boolean | null | undefined | WeatherLogDefaultArgs> = $Result.GetResult<Prisma.$WeatherLogPayload, S>

  type WeatherLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WeatherLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WeatherLogCountAggregateInputType | true
    }

  export interface WeatherLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WeatherLog'], meta: { name: 'WeatherLog' } }
    /**
     * Find zero or one WeatherLog that matches the filter.
     * @param {WeatherLogFindUniqueArgs} args - Arguments to find a WeatherLog
     * @example
     * // Get one WeatherLog
     * const weatherLog = await prisma.weatherLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WeatherLogFindUniqueArgs>(args: SelectSubset<T, WeatherLogFindUniqueArgs<ExtArgs>>): Prisma__WeatherLogClient<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WeatherLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WeatherLogFindUniqueOrThrowArgs} args - Arguments to find a WeatherLog
     * @example
     * // Get one WeatherLog
     * const weatherLog = await prisma.weatherLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WeatherLogFindUniqueOrThrowArgs>(args: SelectSubset<T, WeatherLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WeatherLogClient<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WeatherLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeatherLogFindFirstArgs} args - Arguments to find a WeatherLog
     * @example
     * // Get one WeatherLog
     * const weatherLog = await prisma.weatherLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WeatherLogFindFirstArgs>(args?: SelectSubset<T, WeatherLogFindFirstArgs<ExtArgs>>): Prisma__WeatherLogClient<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WeatherLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeatherLogFindFirstOrThrowArgs} args - Arguments to find a WeatherLog
     * @example
     * // Get one WeatherLog
     * const weatherLog = await prisma.weatherLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WeatherLogFindFirstOrThrowArgs>(args?: SelectSubset<T, WeatherLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__WeatherLogClient<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WeatherLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeatherLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WeatherLogs
     * const weatherLogs = await prisma.weatherLog.findMany()
     * 
     * // Get first 10 WeatherLogs
     * const weatherLogs = await prisma.weatherLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const weatherLogWithIdOnly = await prisma.weatherLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WeatherLogFindManyArgs>(args?: SelectSubset<T, WeatherLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WeatherLog.
     * @param {WeatherLogCreateArgs} args - Arguments to create a WeatherLog.
     * @example
     * // Create one WeatherLog
     * const WeatherLog = await prisma.weatherLog.create({
     *   data: {
     *     // ... data to create a WeatherLog
     *   }
     * })
     * 
     */
    create<T extends WeatherLogCreateArgs>(args: SelectSubset<T, WeatherLogCreateArgs<ExtArgs>>): Prisma__WeatherLogClient<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WeatherLogs.
     * @param {WeatherLogCreateManyArgs} args - Arguments to create many WeatherLogs.
     * @example
     * // Create many WeatherLogs
     * const weatherLog = await prisma.weatherLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WeatherLogCreateManyArgs>(args?: SelectSubset<T, WeatherLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WeatherLogs and returns the data saved in the database.
     * @param {WeatherLogCreateManyAndReturnArgs} args - Arguments to create many WeatherLogs.
     * @example
     * // Create many WeatherLogs
     * const weatherLog = await prisma.weatherLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WeatherLogs and only return the `id`
     * const weatherLogWithIdOnly = await prisma.weatherLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WeatherLogCreateManyAndReturnArgs>(args?: SelectSubset<T, WeatherLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WeatherLog.
     * @param {WeatherLogDeleteArgs} args - Arguments to delete one WeatherLog.
     * @example
     * // Delete one WeatherLog
     * const WeatherLog = await prisma.weatherLog.delete({
     *   where: {
     *     // ... filter to delete one WeatherLog
     *   }
     * })
     * 
     */
    delete<T extends WeatherLogDeleteArgs>(args: SelectSubset<T, WeatherLogDeleteArgs<ExtArgs>>): Prisma__WeatherLogClient<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WeatherLog.
     * @param {WeatherLogUpdateArgs} args - Arguments to update one WeatherLog.
     * @example
     * // Update one WeatherLog
     * const weatherLog = await prisma.weatherLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WeatherLogUpdateArgs>(args: SelectSubset<T, WeatherLogUpdateArgs<ExtArgs>>): Prisma__WeatherLogClient<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WeatherLogs.
     * @param {WeatherLogDeleteManyArgs} args - Arguments to filter WeatherLogs to delete.
     * @example
     * // Delete a few WeatherLogs
     * const { count } = await prisma.weatherLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WeatherLogDeleteManyArgs>(args?: SelectSubset<T, WeatherLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WeatherLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeatherLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WeatherLogs
     * const weatherLog = await prisma.weatherLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WeatherLogUpdateManyArgs>(args: SelectSubset<T, WeatherLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WeatherLogs and returns the data updated in the database.
     * @param {WeatherLogUpdateManyAndReturnArgs} args - Arguments to update many WeatherLogs.
     * @example
     * // Update many WeatherLogs
     * const weatherLog = await prisma.weatherLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WeatherLogs and only return the `id`
     * const weatherLogWithIdOnly = await prisma.weatherLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WeatherLogUpdateManyAndReturnArgs>(args: SelectSubset<T, WeatherLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WeatherLog.
     * @param {WeatherLogUpsertArgs} args - Arguments to update or create a WeatherLog.
     * @example
     * // Update or create a WeatherLog
     * const weatherLog = await prisma.weatherLog.upsert({
     *   create: {
     *     // ... data to create a WeatherLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WeatherLog we want to update
     *   }
     * })
     */
    upsert<T extends WeatherLogUpsertArgs>(args: SelectSubset<T, WeatherLogUpsertArgs<ExtArgs>>): Prisma__WeatherLogClient<$Result.GetResult<Prisma.$WeatherLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WeatherLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeatherLogCountArgs} args - Arguments to filter WeatherLogs to count.
     * @example
     * // Count the number of WeatherLogs
     * const count = await prisma.weatherLog.count({
     *   where: {
     *     // ... the filter for the WeatherLogs we want to count
     *   }
     * })
    **/
    count<T extends WeatherLogCountArgs>(
      args?: Subset<T, WeatherLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WeatherLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WeatherLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeatherLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WeatherLogAggregateArgs>(args: Subset<T, WeatherLogAggregateArgs>): Prisma.PrismaPromise<GetWeatherLogAggregateType<T>>

    /**
     * Group by WeatherLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeatherLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WeatherLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WeatherLogGroupByArgs['orderBy'] }
        : { orderBy?: WeatherLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WeatherLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWeatherLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WeatherLog model
   */
  readonly fields: WeatherLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WeatherLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WeatherLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WeatherLog model
   */
  interface WeatherLogFieldRefs {
    readonly id: FieldRef<"WeatherLog", 'String'>
    readonly locationId: FieldRef<"WeatherLog", 'String'>
    readonly temperature: FieldRef<"WeatherLog", 'Decimal'>
    readonly humidity: FieldRef<"WeatherLog", 'Decimal'>
    readonly windSpeed: FieldRef<"WeatherLog", 'Decimal'>
    readonly weatherCondition: FieldRef<"WeatherLog", 'String'>
    readonly waveHeight: FieldRef<"WeatherLog", 'Decimal'>
    readonly recordedAt: FieldRef<"WeatherLog", 'DateTime'>
    readonly source: FieldRef<"WeatherLog", 'String'>
    readonly createdAt: FieldRef<"WeatherLog", 'DateTime'>
    readonly dataType: FieldRef<"WeatherLog", 'WeatherDataType'>
    readonly provider: FieldRef<"WeatherLog", 'String'>
    readonly issuedAt: FieldRef<"WeatherLog", 'DateTime'>
    readonly validAt: FieldRef<"WeatherLog", 'DateTime'>
    readonly fetchedAt: FieldRef<"WeatherLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WeatherLog findUnique
   */
  export type WeatherLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * Filter, which WeatherLog to fetch.
     */
    where: WeatherLogWhereUniqueInput
  }

  /**
   * WeatherLog findUniqueOrThrow
   */
  export type WeatherLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * Filter, which WeatherLog to fetch.
     */
    where: WeatherLogWhereUniqueInput
  }

  /**
   * WeatherLog findFirst
   */
  export type WeatherLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * Filter, which WeatherLog to fetch.
     */
    where?: WeatherLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeatherLogs to fetch.
     */
    orderBy?: WeatherLogOrderByWithRelationInput | WeatherLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WeatherLogs.
     */
    cursor?: WeatherLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeatherLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeatherLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WeatherLogs.
     */
    distinct?: WeatherLogScalarFieldEnum | WeatherLogScalarFieldEnum[]
  }

  /**
   * WeatherLog findFirstOrThrow
   */
  export type WeatherLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * Filter, which WeatherLog to fetch.
     */
    where?: WeatherLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeatherLogs to fetch.
     */
    orderBy?: WeatherLogOrderByWithRelationInput | WeatherLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WeatherLogs.
     */
    cursor?: WeatherLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeatherLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeatherLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WeatherLogs.
     */
    distinct?: WeatherLogScalarFieldEnum | WeatherLogScalarFieldEnum[]
  }

  /**
   * WeatherLog findMany
   */
  export type WeatherLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * Filter, which WeatherLogs to fetch.
     */
    where?: WeatherLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeatherLogs to fetch.
     */
    orderBy?: WeatherLogOrderByWithRelationInput | WeatherLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WeatherLogs.
     */
    cursor?: WeatherLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeatherLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeatherLogs.
     */
    skip?: number
    distinct?: WeatherLogScalarFieldEnum | WeatherLogScalarFieldEnum[]
  }

  /**
   * WeatherLog create
   */
  export type WeatherLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * The data needed to create a WeatherLog.
     */
    data: XOR<WeatherLogCreateInput, WeatherLogUncheckedCreateInput>
  }

  /**
   * WeatherLog createMany
   */
  export type WeatherLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WeatherLogs.
     */
    data: WeatherLogCreateManyInput | WeatherLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WeatherLog createManyAndReturn
   */
  export type WeatherLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * The data used to create many WeatherLogs.
     */
    data: WeatherLogCreateManyInput | WeatherLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WeatherLog update
   */
  export type WeatherLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * The data needed to update a WeatherLog.
     */
    data: XOR<WeatherLogUpdateInput, WeatherLogUncheckedUpdateInput>
    /**
     * Choose, which WeatherLog to update.
     */
    where: WeatherLogWhereUniqueInput
  }

  /**
   * WeatherLog updateMany
   */
  export type WeatherLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WeatherLogs.
     */
    data: XOR<WeatherLogUpdateManyMutationInput, WeatherLogUncheckedUpdateManyInput>
    /**
     * Filter which WeatherLogs to update
     */
    where?: WeatherLogWhereInput
    /**
     * Limit how many WeatherLogs to update.
     */
    limit?: number
  }

  /**
   * WeatherLog updateManyAndReturn
   */
  export type WeatherLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * The data used to update WeatherLogs.
     */
    data: XOR<WeatherLogUpdateManyMutationInput, WeatherLogUncheckedUpdateManyInput>
    /**
     * Filter which WeatherLogs to update
     */
    where?: WeatherLogWhereInput
    /**
     * Limit how many WeatherLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WeatherLog upsert
   */
  export type WeatherLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * The filter to search for the WeatherLog to update in case it exists.
     */
    where: WeatherLogWhereUniqueInput
    /**
     * In case the WeatherLog found by the `where` argument doesn't exist, create a new WeatherLog with this data.
     */
    create: XOR<WeatherLogCreateInput, WeatherLogUncheckedCreateInput>
    /**
     * In case the WeatherLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WeatherLogUpdateInput, WeatherLogUncheckedUpdateInput>
  }

  /**
   * WeatherLog delete
   */
  export type WeatherLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
    /**
     * Filter which WeatherLog to delete.
     */
    where: WeatherLogWhereUniqueInput
  }

  /**
   * WeatherLog deleteMany
   */
  export type WeatherLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WeatherLogs to delete
     */
    where?: WeatherLogWhereInput
    /**
     * Limit how many WeatherLogs to delete.
     */
    limit?: number
  }

  /**
   * WeatherLog without action
   */
  export type WeatherLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeatherLog
     */
    select?: WeatherLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeatherLog
     */
    omit?: WeatherLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WeatherLogInclude<ExtArgs> | null
  }


  /**
   * Model BMKGArea
   */

  export type AggregateBMKGArea = {
    _count: BMKGAreaCountAggregateOutputType | null
    _min: BMKGAreaMinAggregateOutputType | null
    _max: BMKGAreaMaxAggregateOutputType | null
  }

  export type BMKGAreaMinAggregateOutputType = {
    id: string | null
    adm1: string | null
    adm2: string | null
    adm3: string | null
    adm4: string | null
    province: string | null
    regency: string | null
    district: string | null
    village: string | null
  }

  export type BMKGAreaMaxAggregateOutputType = {
    id: string | null
    adm1: string | null
    adm2: string | null
    adm3: string | null
    adm4: string | null
    province: string | null
    regency: string | null
    district: string | null
    village: string | null
  }

  export type BMKGAreaCountAggregateOutputType = {
    id: number
    adm1: number
    adm2: number
    adm3: number
    adm4: number
    province: number
    regency: number
    district: number
    village: number
    _all: number
  }


  export type BMKGAreaMinAggregateInputType = {
    id?: true
    adm1?: true
    adm2?: true
    adm3?: true
    adm4?: true
    province?: true
    regency?: true
    district?: true
    village?: true
  }

  export type BMKGAreaMaxAggregateInputType = {
    id?: true
    adm1?: true
    adm2?: true
    adm3?: true
    adm4?: true
    province?: true
    regency?: true
    district?: true
    village?: true
  }

  export type BMKGAreaCountAggregateInputType = {
    id?: true
    adm1?: true
    adm2?: true
    adm3?: true
    adm4?: true
    province?: true
    regency?: true
    district?: true
    village?: true
    _all?: true
  }

  export type BMKGAreaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BMKGArea to aggregate.
     */
    where?: BMKGAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BMKGAreas to fetch.
     */
    orderBy?: BMKGAreaOrderByWithRelationInput | BMKGAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BMKGAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BMKGAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BMKGAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BMKGAreas
    **/
    _count?: true | BMKGAreaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BMKGAreaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BMKGAreaMaxAggregateInputType
  }

  export type GetBMKGAreaAggregateType<T extends BMKGAreaAggregateArgs> = {
        [P in keyof T & keyof AggregateBMKGArea]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBMKGArea[P]>
      : GetScalarType<T[P], AggregateBMKGArea[P]>
  }




  export type BMKGAreaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BMKGAreaWhereInput
    orderBy?: BMKGAreaOrderByWithAggregationInput | BMKGAreaOrderByWithAggregationInput[]
    by: BMKGAreaScalarFieldEnum[] | BMKGAreaScalarFieldEnum
    having?: BMKGAreaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BMKGAreaCountAggregateInputType | true
    _min?: BMKGAreaMinAggregateInputType
    _max?: BMKGAreaMaxAggregateInputType
  }

  export type BMKGAreaGroupByOutputType = {
    id: string
    adm1: string
    adm2: string
    adm3: string
    adm4: string
    province: string
    regency: string
    district: string
    village: string
    _count: BMKGAreaCountAggregateOutputType | null
    _min: BMKGAreaMinAggregateOutputType | null
    _max: BMKGAreaMaxAggregateOutputType | null
  }

  type GetBMKGAreaGroupByPayload<T extends BMKGAreaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BMKGAreaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BMKGAreaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BMKGAreaGroupByOutputType[P]>
            : GetScalarType<T[P], BMKGAreaGroupByOutputType[P]>
        }
      >
    >


  export type BMKGAreaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    adm1?: boolean
    adm2?: boolean
    adm3?: boolean
    adm4?: boolean
    province?: boolean
    regency?: boolean
    district?: boolean
    village?: boolean
  }, ExtArgs["result"]["bMKGArea"]>

  export type BMKGAreaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    adm1?: boolean
    adm2?: boolean
    adm3?: boolean
    adm4?: boolean
    province?: boolean
    regency?: boolean
    district?: boolean
    village?: boolean
  }, ExtArgs["result"]["bMKGArea"]>

  export type BMKGAreaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    adm1?: boolean
    adm2?: boolean
    adm3?: boolean
    adm4?: boolean
    province?: boolean
    regency?: boolean
    district?: boolean
    village?: boolean
  }, ExtArgs["result"]["bMKGArea"]>

  export type BMKGAreaSelectScalar = {
    id?: boolean
    adm1?: boolean
    adm2?: boolean
    adm3?: boolean
    adm4?: boolean
    province?: boolean
    regency?: boolean
    district?: boolean
    village?: boolean
  }

  export type BMKGAreaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "adm1" | "adm2" | "adm3" | "adm4" | "province" | "regency" | "district" | "village", ExtArgs["result"]["bMKGArea"]>

  export type $BMKGAreaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BMKGArea"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      adm1: string
      adm2: string
      adm3: string
      adm4: string
      province: string
      regency: string
      district: string
      village: string
    }, ExtArgs["result"]["bMKGArea"]>
    composites: {}
  }

  type BMKGAreaGetPayload<S extends boolean | null | undefined | BMKGAreaDefaultArgs> = $Result.GetResult<Prisma.$BMKGAreaPayload, S>

  type BMKGAreaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BMKGAreaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BMKGAreaCountAggregateInputType | true
    }

  export interface BMKGAreaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BMKGArea'], meta: { name: 'BMKGArea' } }
    /**
     * Find zero or one BMKGArea that matches the filter.
     * @param {BMKGAreaFindUniqueArgs} args - Arguments to find a BMKGArea
     * @example
     * // Get one BMKGArea
     * const bMKGArea = await prisma.bMKGArea.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BMKGAreaFindUniqueArgs>(args: SelectSubset<T, BMKGAreaFindUniqueArgs<ExtArgs>>): Prisma__BMKGAreaClient<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BMKGArea that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BMKGAreaFindUniqueOrThrowArgs} args - Arguments to find a BMKGArea
     * @example
     * // Get one BMKGArea
     * const bMKGArea = await prisma.bMKGArea.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BMKGAreaFindUniqueOrThrowArgs>(args: SelectSubset<T, BMKGAreaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BMKGAreaClient<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BMKGArea that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BMKGAreaFindFirstArgs} args - Arguments to find a BMKGArea
     * @example
     * // Get one BMKGArea
     * const bMKGArea = await prisma.bMKGArea.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BMKGAreaFindFirstArgs>(args?: SelectSubset<T, BMKGAreaFindFirstArgs<ExtArgs>>): Prisma__BMKGAreaClient<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BMKGArea that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BMKGAreaFindFirstOrThrowArgs} args - Arguments to find a BMKGArea
     * @example
     * // Get one BMKGArea
     * const bMKGArea = await prisma.bMKGArea.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BMKGAreaFindFirstOrThrowArgs>(args?: SelectSubset<T, BMKGAreaFindFirstOrThrowArgs<ExtArgs>>): Prisma__BMKGAreaClient<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BMKGAreas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BMKGAreaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BMKGAreas
     * const bMKGAreas = await prisma.bMKGArea.findMany()
     * 
     * // Get first 10 BMKGAreas
     * const bMKGAreas = await prisma.bMKGArea.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bMKGAreaWithIdOnly = await prisma.bMKGArea.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BMKGAreaFindManyArgs>(args?: SelectSubset<T, BMKGAreaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BMKGArea.
     * @param {BMKGAreaCreateArgs} args - Arguments to create a BMKGArea.
     * @example
     * // Create one BMKGArea
     * const BMKGArea = await prisma.bMKGArea.create({
     *   data: {
     *     // ... data to create a BMKGArea
     *   }
     * })
     * 
     */
    create<T extends BMKGAreaCreateArgs>(args: SelectSubset<T, BMKGAreaCreateArgs<ExtArgs>>): Prisma__BMKGAreaClient<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BMKGAreas.
     * @param {BMKGAreaCreateManyArgs} args - Arguments to create many BMKGAreas.
     * @example
     * // Create many BMKGAreas
     * const bMKGArea = await prisma.bMKGArea.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BMKGAreaCreateManyArgs>(args?: SelectSubset<T, BMKGAreaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BMKGAreas and returns the data saved in the database.
     * @param {BMKGAreaCreateManyAndReturnArgs} args - Arguments to create many BMKGAreas.
     * @example
     * // Create many BMKGAreas
     * const bMKGArea = await prisma.bMKGArea.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BMKGAreas and only return the `id`
     * const bMKGAreaWithIdOnly = await prisma.bMKGArea.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BMKGAreaCreateManyAndReturnArgs>(args?: SelectSubset<T, BMKGAreaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BMKGArea.
     * @param {BMKGAreaDeleteArgs} args - Arguments to delete one BMKGArea.
     * @example
     * // Delete one BMKGArea
     * const BMKGArea = await prisma.bMKGArea.delete({
     *   where: {
     *     // ... filter to delete one BMKGArea
     *   }
     * })
     * 
     */
    delete<T extends BMKGAreaDeleteArgs>(args: SelectSubset<T, BMKGAreaDeleteArgs<ExtArgs>>): Prisma__BMKGAreaClient<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BMKGArea.
     * @param {BMKGAreaUpdateArgs} args - Arguments to update one BMKGArea.
     * @example
     * // Update one BMKGArea
     * const bMKGArea = await prisma.bMKGArea.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BMKGAreaUpdateArgs>(args: SelectSubset<T, BMKGAreaUpdateArgs<ExtArgs>>): Prisma__BMKGAreaClient<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BMKGAreas.
     * @param {BMKGAreaDeleteManyArgs} args - Arguments to filter BMKGAreas to delete.
     * @example
     * // Delete a few BMKGAreas
     * const { count } = await prisma.bMKGArea.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BMKGAreaDeleteManyArgs>(args?: SelectSubset<T, BMKGAreaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BMKGAreas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BMKGAreaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BMKGAreas
     * const bMKGArea = await prisma.bMKGArea.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BMKGAreaUpdateManyArgs>(args: SelectSubset<T, BMKGAreaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BMKGAreas and returns the data updated in the database.
     * @param {BMKGAreaUpdateManyAndReturnArgs} args - Arguments to update many BMKGAreas.
     * @example
     * // Update many BMKGAreas
     * const bMKGArea = await prisma.bMKGArea.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BMKGAreas and only return the `id`
     * const bMKGAreaWithIdOnly = await prisma.bMKGArea.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BMKGAreaUpdateManyAndReturnArgs>(args: SelectSubset<T, BMKGAreaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BMKGArea.
     * @param {BMKGAreaUpsertArgs} args - Arguments to update or create a BMKGArea.
     * @example
     * // Update or create a BMKGArea
     * const bMKGArea = await prisma.bMKGArea.upsert({
     *   create: {
     *     // ... data to create a BMKGArea
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BMKGArea we want to update
     *   }
     * })
     */
    upsert<T extends BMKGAreaUpsertArgs>(args: SelectSubset<T, BMKGAreaUpsertArgs<ExtArgs>>): Prisma__BMKGAreaClient<$Result.GetResult<Prisma.$BMKGAreaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BMKGAreas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BMKGAreaCountArgs} args - Arguments to filter BMKGAreas to count.
     * @example
     * // Count the number of BMKGAreas
     * const count = await prisma.bMKGArea.count({
     *   where: {
     *     // ... the filter for the BMKGAreas we want to count
     *   }
     * })
    **/
    count<T extends BMKGAreaCountArgs>(
      args?: Subset<T, BMKGAreaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BMKGAreaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BMKGArea.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BMKGAreaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BMKGAreaAggregateArgs>(args: Subset<T, BMKGAreaAggregateArgs>): Prisma.PrismaPromise<GetBMKGAreaAggregateType<T>>

    /**
     * Group by BMKGArea.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BMKGAreaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BMKGAreaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BMKGAreaGroupByArgs['orderBy'] }
        : { orderBy?: BMKGAreaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BMKGAreaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBMKGAreaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BMKGArea model
   */
  readonly fields: BMKGAreaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BMKGArea.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BMKGAreaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BMKGArea model
   */
  interface BMKGAreaFieldRefs {
    readonly id: FieldRef<"BMKGArea", 'String'>
    readonly adm1: FieldRef<"BMKGArea", 'String'>
    readonly adm2: FieldRef<"BMKGArea", 'String'>
    readonly adm3: FieldRef<"BMKGArea", 'String'>
    readonly adm4: FieldRef<"BMKGArea", 'String'>
    readonly province: FieldRef<"BMKGArea", 'String'>
    readonly regency: FieldRef<"BMKGArea", 'String'>
    readonly district: FieldRef<"BMKGArea", 'String'>
    readonly village: FieldRef<"BMKGArea", 'String'>
  }
    

  // Custom InputTypes
  /**
   * BMKGArea findUnique
   */
  export type BMKGAreaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * Filter, which BMKGArea to fetch.
     */
    where: BMKGAreaWhereUniqueInput
  }

  /**
   * BMKGArea findUniqueOrThrow
   */
  export type BMKGAreaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * Filter, which BMKGArea to fetch.
     */
    where: BMKGAreaWhereUniqueInput
  }

  /**
   * BMKGArea findFirst
   */
  export type BMKGAreaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * Filter, which BMKGArea to fetch.
     */
    where?: BMKGAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BMKGAreas to fetch.
     */
    orderBy?: BMKGAreaOrderByWithRelationInput | BMKGAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BMKGAreas.
     */
    cursor?: BMKGAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BMKGAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BMKGAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BMKGAreas.
     */
    distinct?: BMKGAreaScalarFieldEnum | BMKGAreaScalarFieldEnum[]
  }

  /**
   * BMKGArea findFirstOrThrow
   */
  export type BMKGAreaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * Filter, which BMKGArea to fetch.
     */
    where?: BMKGAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BMKGAreas to fetch.
     */
    orderBy?: BMKGAreaOrderByWithRelationInput | BMKGAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BMKGAreas.
     */
    cursor?: BMKGAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BMKGAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BMKGAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BMKGAreas.
     */
    distinct?: BMKGAreaScalarFieldEnum | BMKGAreaScalarFieldEnum[]
  }

  /**
   * BMKGArea findMany
   */
  export type BMKGAreaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * Filter, which BMKGAreas to fetch.
     */
    where?: BMKGAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BMKGAreas to fetch.
     */
    orderBy?: BMKGAreaOrderByWithRelationInput | BMKGAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BMKGAreas.
     */
    cursor?: BMKGAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BMKGAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BMKGAreas.
     */
    skip?: number
    distinct?: BMKGAreaScalarFieldEnum | BMKGAreaScalarFieldEnum[]
  }

  /**
   * BMKGArea create
   */
  export type BMKGAreaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * The data needed to create a BMKGArea.
     */
    data: XOR<BMKGAreaCreateInput, BMKGAreaUncheckedCreateInput>
  }

  /**
   * BMKGArea createMany
   */
  export type BMKGAreaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BMKGAreas.
     */
    data: BMKGAreaCreateManyInput | BMKGAreaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BMKGArea createManyAndReturn
   */
  export type BMKGAreaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * The data used to create many BMKGAreas.
     */
    data: BMKGAreaCreateManyInput | BMKGAreaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BMKGArea update
   */
  export type BMKGAreaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * The data needed to update a BMKGArea.
     */
    data: XOR<BMKGAreaUpdateInput, BMKGAreaUncheckedUpdateInput>
    /**
     * Choose, which BMKGArea to update.
     */
    where: BMKGAreaWhereUniqueInput
  }

  /**
   * BMKGArea updateMany
   */
  export type BMKGAreaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BMKGAreas.
     */
    data: XOR<BMKGAreaUpdateManyMutationInput, BMKGAreaUncheckedUpdateManyInput>
    /**
     * Filter which BMKGAreas to update
     */
    where?: BMKGAreaWhereInput
    /**
     * Limit how many BMKGAreas to update.
     */
    limit?: number
  }

  /**
   * BMKGArea updateManyAndReturn
   */
  export type BMKGAreaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * The data used to update BMKGAreas.
     */
    data: XOR<BMKGAreaUpdateManyMutationInput, BMKGAreaUncheckedUpdateManyInput>
    /**
     * Filter which BMKGAreas to update
     */
    where?: BMKGAreaWhereInput
    /**
     * Limit how many BMKGAreas to update.
     */
    limit?: number
  }

  /**
   * BMKGArea upsert
   */
  export type BMKGAreaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * The filter to search for the BMKGArea to update in case it exists.
     */
    where: BMKGAreaWhereUniqueInput
    /**
     * In case the BMKGArea found by the `where` argument doesn't exist, create a new BMKGArea with this data.
     */
    create: XOR<BMKGAreaCreateInput, BMKGAreaUncheckedCreateInput>
    /**
     * In case the BMKGArea was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BMKGAreaUpdateInput, BMKGAreaUncheckedUpdateInput>
  }

  /**
   * BMKGArea delete
   */
  export type BMKGAreaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
    /**
     * Filter which BMKGArea to delete.
     */
    where: BMKGAreaWhereUniqueInput
  }

  /**
   * BMKGArea deleteMany
   */
  export type BMKGAreaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BMKGAreas to delete
     */
    where?: BMKGAreaWhereInput
    /**
     * Limit how many BMKGAreas to delete.
     */
    limit?: number
  }

  /**
   * BMKGArea without action
   */
  export type BMKGAreaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BMKGArea
     */
    select?: BMKGAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BMKGArea
     */
    omit?: BMKGAreaOmit<ExtArgs> | null
  }


  /**
   * Model MarineArea
   */

  export type AggregateMarineArea = {
    _count: MarineAreaCountAggregateOutputType | null
    _avg: MarineAreaAvgAggregateOutputType | null
    _sum: MarineAreaSumAggregateOutputType | null
    _min: MarineAreaMinAggregateOutputType | null
    _max: MarineAreaMaxAggregateOutputType | null
  }

  export type MarineAreaAvgAggregateOutputType = {
    id: number | null
  }

  export type MarineAreaSumAggregateOutputType = {
    id: number | null
  }

  export type MarineAreaMinAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    noSurat: string | null
    namaPrakirawan: string | null
    namaStasiun: string | null
    alamatStasiun: string | null
    telpStasiun: string | null
    emailStasiun: string | null
    issued: Date | null
    validFrom: Date | null
    validTo: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MarineAreaMaxAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    noSurat: string | null
    namaPrakirawan: string | null
    namaStasiun: string | null
    alamatStasiun: string | null
    telpStasiun: string | null
    emailStasiun: string | null
    issued: Date | null
    validFrom: Date | null
    validTo: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MarineAreaCountAggregateOutputType = {
    id: number
    code: number
    name: number
    noSurat: number
    namaPrakirawan: number
    namaStasiun: number
    alamatStasiun: number
    telpStasiun: number
    emailStasiun: number
    issued: number
    validFrom: number
    validTo: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MarineAreaAvgAggregateInputType = {
    id?: true
  }

  export type MarineAreaSumAggregateInputType = {
    id?: true
  }

  export type MarineAreaMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    noSurat?: true
    namaPrakirawan?: true
    namaStasiun?: true
    alamatStasiun?: true
    telpStasiun?: true
    emailStasiun?: true
    issued?: true
    validFrom?: true
    validTo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MarineAreaMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    noSurat?: true
    namaPrakirawan?: true
    namaStasiun?: true
    alamatStasiun?: true
    telpStasiun?: true
    emailStasiun?: true
    issued?: true
    validFrom?: true
    validTo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MarineAreaCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    noSurat?: true
    namaPrakirawan?: true
    namaStasiun?: true
    alamatStasiun?: true
    telpStasiun?: true
    emailStasiun?: true
    issued?: true
    validFrom?: true
    validTo?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MarineAreaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MarineArea to aggregate.
     */
    where?: MarineAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarineAreas to fetch.
     */
    orderBy?: MarineAreaOrderByWithRelationInput | MarineAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MarineAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarineAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarineAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MarineAreas
    **/
    _count?: true | MarineAreaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MarineAreaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MarineAreaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MarineAreaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MarineAreaMaxAggregateInputType
  }

  export type GetMarineAreaAggregateType<T extends MarineAreaAggregateArgs> = {
        [P in keyof T & keyof AggregateMarineArea]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMarineArea[P]>
      : GetScalarType<T[P], AggregateMarineArea[P]>
  }




  export type MarineAreaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MarineAreaWhereInput
    orderBy?: MarineAreaOrderByWithAggregationInput | MarineAreaOrderByWithAggregationInput[]
    by: MarineAreaScalarFieldEnum[] | MarineAreaScalarFieldEnum
    having?: MarineAreaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MarineAreaCountAggregateInputType | true
    _avg?: MarineAreaAvgAggregateInputType
    _sum?: MarineAreaSumAggregateInputType
    _min?: MarineAreaMinAggregateInputType
    _max?: MarineAreaMaxAggregateInputType
  }

  export type MarineAreaGroupByOutputType = {
    id: number
    code: string
    name: string
    noSurat: string | null
    namaPrakirawan: string | null
    namaStasiun: string | null
    alamatStasiun: string | null
    telpStasiun: string | null
    emailStasiun: string | null
    issued: Date | null
    validFrom: Date | null
    validTo: Date | null
    createdAt: Date
    updatedAt: Date
    _count: MarineAreaCountAggregateOutputType | null
    _avg: MarineAreaAvgAggregateOutputType | null
    _sum: MarineAreaSumAggregateOutputType | null
    _min: MarineAreaMinAggregateOutputType | null
    _max: MarineAreaMaxAggregateOutputType | null
  }

  type GetMarineAreaGroupByPayload<T extends MarineAreaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MarineAreaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MarineAreaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MarineAreaGroupByOutputType[P]>
            : GetScalarType<T[P], MarineAreaGroupByOutputType[P]>
        }
      >
    >


  export type MarineAreaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    noSurat?: boolean
    namaPrakirawan?: boolean
    namaStasiun?: boolean
    alamatStasiun?: boolean
    telpStasiun?: boolean
    emailStasiun?: boolean
    issued?: boolean
    validFrom?: boolean
    validTo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    forecasts?: boolean | MarineArea$forecastsArgs<ExtArgs>
    _count?: boolean | MarineAreaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["marineArea"]>

  export type MarineAreaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    noSurat?: boolean
    namaPrakirawan?: boolean
    namaStasiun?: boolean
    alamatStasiun?: boolean
    telpStasiun?: boolean
    emailStasiun?: boolean
    issued?: boolean
    validFrom?: boolean
    validTo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["marineArea"]>

  export type MarineAreaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    noSurat?: boolean
    namaPrakirawan?: boolean
    namaStasiun?: boolean
    alamatStasiun?: boolean
    telpStasiun?: boolean
    emailStasiun?: boolean
    issued?: boolean
    validFrom?: boolean
    validTo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["marineArea"]>

  export type MarineAreaSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    noSurat?: boolean
    namaPrakirawan?: boolean
    namaStasiun?: boolean
    alamatStasiun?: boolean
    telpStasiun?: boolean
    emailStasiun?: boolean
    issued?: boolean
    validFrom?: boolean
    validTo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MarineAreaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "noSurat" | "namaPrakirawan" | "namaStasiun" | "alamatStasiun" | "telpStasiun" | "emailStasiun" | "issued" | "validFrom" | "validTo" | "createdAt" | "updatedAt", ExtArgs["result"]["marineArea"]>
  export type MarineAreaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    forecasts?: boolean | MarineArea$forecastsArgs<ExtArgs>
    _count?: boolean | MarineAreaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MarineAreaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MarineAreaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MarineAreaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MarineArea"
    objects: {
      forecasts: Prisma.$MarineForecastPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      name: string
      noSurat: string | null
      namaPrakirawan: string | null
      namaStasiun: string | null
      alamatStasiun: string | null
      telpStasiun: string | null
      emailStasiun: string | null
      issued: Date | null
      validFrom: Date | null
      validTo: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["marineArea"]>
    composites: {}
  }

  type MarineAreaGetPayload<S extends boolean | null | undefined | MarineAreaDefaultArgs> = $Result.GetResult<Prisma.$MarineAreaPayload, S>

  type MarineAreaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MarineAreaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MarineAreaCountAggregateInputType | true
    }

  export interface MarineAreaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MarineArea'], meta: { name: 'MarineArea' } }
    /**
     * Find zero or one MarineArea that matches the filter.
     * @param {MarineAreaFindUniqueArgs} args - Arguments to find a MarineArea
     * @example
     * // Get one MarineArea
     * const marineArea = await prisma.marineArea.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MarineAreaFindUniqueArgs>(args: SelectSubset<T, MarineAreaFindUniqueArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MarineArea that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MarineAreaFindUniqueOrThrowArgs} args - Arguments to find a MarineArea
     * @example
     * // Get one MarineArea
     * const marineArea = await prisma.marineArea.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MarineAreaFindUniqueOrThrowArgs>(args: SelectSubset<T, MarineAreaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MarineArea that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineAreaFindFirstArgs} args - Arguments to find a MarineArea
     * @example
     * // Get one MarineArea
     * const marineArea = await prisma.marineArea.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MarineAreaFindFirstArgs>(args?: SelectSubset<T, MarineAreaFindFirstArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MarineArea that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineAreaFindFirstOrThrowArgs} args - Arguments to find a MarineArea
     * @example
     * // Get one MarineArea
     * const marineArea = await prisma.marineArea.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MarineAreaFindFirstOrThrowArgs>(args?: SelectSubset<T, MarineAreaFindFirstOrThrowArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MarineAreas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineAreaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MarineAreas
     * const marineAreas = await prisma.marineArea.findMany()
     * 
     * // Get first 10 MarineAreas
     * const marineAreas = await prisma.marineArea.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const marineAreaWithIdOnly = await prisma.marineArea.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MarineAreaFindManyArgs>(args?: SelectSubset<T, MarineAreaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MarineArea.
     * @param {MarineAreaCreateArgs} args - Arguments to create a MarineArea.
     * @example
     * // Create one MarineArea
     * const MarineArea = await prisma.marineArea.create({
     *   data: {
     *     // ... data to create a MarineArea
     *   }
     * })
     * 
     */
    create<T extends MarineAreaCreateArgs>(args: SelectSubset<T, MarineAreaCreateArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MarineAreas.
     * @param {MarineAreaCreateManyArgs} args - Arguments to create many MarineAreas.
     * @example
     * // Create many MarineAreas
     * const marineArea = await prisma.marineArea.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MarineAreaCreateManyArgs>(args?: SelectSubset<T, MarineAreaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MarineAreas and returns the data saved in the database.
     * @param {MarineAreaCreateManyAndReturnArgs} args - Arguments to create many MarineAreas.
     * @example
     * // Create many MarineAreas
     * const marineArea = await prisma.marineArea.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MarineAreas and only return the `id`
     * const marineAreaWithIdOnly = await prisma.marineArea.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MarineAreaCreateManyAndReturnArgs>(args?: SelectSubset<T, MarineAreaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MarineArea.
     * @param {MarineAreaDeleteArgs} args - Arguments to delete one MarineArea.
     * @example
     * // Delete one MarineArea
     * const MarineArea = await prisma.marineArea.delete({
     *   where: {
     *     // ... filter to delete one MarineArea
     *   }
     * })
     * 
     */
    delete<T extends MarineAreaDeleteArgs>(args: SelectSubset<T, MarineAreaDeleteArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MarineArea.
     * @param {MarineAreaUpdateArgs} args - Arguments to update one MarineArea.
     * @example
     * // Update one MarineArea
     * const marineArea = await prisma.marineArea.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MarineAreaUpdateArgs>(args: SelectSubset<T, MarineAreaUpdateArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MarineAreas.
     * @param {MarineAreaDeleteManyArgs} args - Arguments to filter MarineAreas to delete.
     * @example
     * // Delete a few MarineAreas
     * const { count } = await prisma.marineArea.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MarineAreaDeleteManyArgs>(args?: SelectSubset<T, MarineAreaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MarineAreas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineAreaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MarineAreas
     * const marineArea = await prisma.marineArea.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MarineAreaUpdateManyArgs>(args: SelectSubset<T, MarineAreaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MarineAreas and returns the data updated in the database.
     * @param {MarineAreaUpdateManyAndReturnArgs} args - Arguments to update many MarineAreas.
     * @example
     * // Update many MarineAreas
     * const marineArea = await prisma.marineArea.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MarineAreas and only return the `id`
     * const marineAreaWithIdOnly = await prisma.marineArea.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MarineAreaUpdateManyAndReturnArgs>(args: SelectSubset<T, MarineAreaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MarineArea.
     * @param {MarineAreaUpsertArgs} args - Arguments to update or create a MarineArea.
     * @example
     * // Update or create a MarineArea
     * const marineArea = await prisma.marineArea.upsert({
     *   create: {
     *     // ... data to create a MarineArea
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MarineArea we want to update
     *   }
     * })
     */
    upsert<T extends MarineAreaUpsertArgs>(args: SelectSubset<T, MarineAreaUpsertArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MarineAreas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineAreaCountArgs} args - Arguments to filter MarineAreas to count.
     * @example
     * // Count the number of MarineAreas
     * const count = await prisma.marineArea.count({
     *   where: {
     *     // ... the filter for the MarineAreas we want to count
     *   }
     * })
    **/
    count<T extends MarineAreaCountArgs>(
      args?: Subset<T, MarineAreaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MarineAreaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MarineArea.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineAreaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MarineAreaAggregateArgs>(args: Subset<T, MarineAreaAggregateArgs>): Prisma.PrismaPromise<GetMarineAreaAggregateType<T>>

    /**
     * Group by MarineArea.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineAreaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MarineAreaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MarineAreaGroupByArgs['orderBy'] }
        : { orderBy?: MarineAreaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MarineAreaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMarineAreaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MarineArea model
   */
  readonly fields: MarineAreaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MarineArea.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MarineAreaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    forecasts<T extends MarineArea$forecastsArgs<ExtArgs> = {}>(args?: Subset<T, MarineArea$forecastsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MarineArea model
   */
  interface MarineAreaFieldRefs {
    readonly id: FieldRef<"MarineArea", 'Int'>
    readonly code: FieldRef<"MarineArea", 'String'>
    readonly name: FieldRef<"MarineArea", 'String'>
    readonly noSurat: FieldRef<"MarineArea", 'String'>
    readonly namaPrakirawan: FieldRef<"MarineArea", 'String'>
    readonly namaStasiun: FieldRef<"MarineArea", 'String'>
    readonly alamatStasiun: FieldRef<"MarineArea", 'String'>
    readonly telpStasiun: FieldRef<"MarineArea", 'String'>
    readonly emailStasiun: FieldRef<"MarineArea", 'String'>
    readonly issued: FieldRef<"MarineArea", 'DateTime'>
    readonly validFrom: FieldRef<"MarineArea", 'DateTime'>
    readonly validTo: FieldRef<"MarineArea", 'DateTime'>
    readonly createdAt: FieldRef<"MarineArea", 'DateTime'>
    readonly updatedAt: FieldRef<"MarineArea", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MarineArea findUnique
   */
  export type MarineAreaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * Filter, which MarineArea to fetch.
     */
    where: MarineAreaWhereUniqueInput
  }

  /**
   * MarineArea findUniqueOrThrow
   */
  export type MarineAreaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * Filter, which MarineArea to fetch.
     */
    where: MarineAreaWhereUniqueInput
  }

  /**
   * MarineArea findFirst
   */
  export type MarineAreaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * Filter, which MarineArea to fetch.
     */
    where?: MarineAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarineAreas to fetch.
     */
    orderBy?: MarineAreaOrderByWithRelationInput | MarineAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MarineAreas.
     */
    cursor?: MarineAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarineAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarineAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MarineAreas.
     */
    distinct?: MarineAreaScalarFieldEnum | MarineAreaScalarFieldEnum[]
  }

  /**
   * MarineArea findFirstOrThrow
   */
  export type MarineAreaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * Filter, which MarineArea to fetch.
     */
    where?: MarineAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarineAreas to fetch.
     */
    orderBy?: MarineAreaOrderByWithRelationInput | MarineAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MarineAreas.
     */
    cursor?: MarineAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarineAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarineAreas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MarineAreas.
     */
    distinct?: MarineAreaScalarFieldEnum | MarineAreaScalarFieldEnum[]
  }

  /**
   * MarineArea findMany
   */
  export type MarineAreaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * Filter, which MarineAreas to fetch.
     */
    where?: MarineAreaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarineAreas to fetch.
     */
    orderBy?: MarineAreaOrderByWithRelationInput | MarineAreaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MarineAreas.
     */
    cursor?: MarineAreaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarineAreas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarineAreas.
     */
    skip?: number
    distinct?: MarineAreaScalarFieldEnum | MarineAreaScalarFieldEnum[]
  }

  /**
   * MarineArea create
   */
  export type MarineAreaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * The data needed to create a MarineArea.
     */
    data: XOR<MarineAreaCreateInput, MarineAreaUncheckedCreateInput>
  }

  /**
   * MarineArea createMany
   */
  export type MarineAreaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MarineAreas.
     */
    data: MarineAreaCreateManyInput | MarineAreaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MarineArea createManyAndReturn
   */
  export type MarineAreaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * The data used to create many MarineAreas.
     */
    data: MarineAreaCreateManyInput | MarineAreaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MarineArea update
   */
  export type MarineAreaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * The data needed to update a MarineArea.
     */
    data: XOR<MarineAreaUpdateInput, MarineAreaUncheckedUpdateInput>
    /**
     * Choose, which MarineArea to update.
     */
    where: MarineAreaWhereUniqueInput
  }

  /**
   * MarineArea updateMany
   */
  export type MarineAreaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MarineAreas.
     */
    data: XOR<MarineAreaUpdateManyMutationInput, MarineAreaUncheckedUpdateManyInput>
    /**
     * Filter which MarineAreas to update
     */
    where?: MarineAreaWhereInput
    /**
     * Limit how many MarineAreas to update.
     */
    limit?: number
  }

  /**
   * MarineArea updateManyAndReturn
   */
  export type MarineAreaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * The data used to update MarineAreas.
     */
    data: XOR<MarineAreaUpdateManyMutationInput, MarineAreaUncheckedUpdateManyInput>
    /**
     * Filter which MarineAreas to update
     */
    where?: MarineAreaWhereInput
    /**
     * Limit how many MarineAreas to update.
     */
    limit?: number
  }

  /**
   * MarineArea upsert
   */
  export type MarineAreaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * The filter to search for the MarineArea to update in case it exists.
     */
    where: MarineAreaWhereUniqueInput
    /**
     * In case the MarineArea found by the `where` argument doesn't exist, create a new MarineArea with this data.
     */
    create: XOR<MarineAreaCreateInput, MarineAreaUncheckedCreateInput>
    /**
     * In case the MarineArea was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MarineAreaUpdateInput, MarineAreaUncheckedUpdateInput>
  }

  /**
   * MarineArea delete
   */
  export type MarineAreaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
    /**
     * Filter which MarineArea to delete.
     */
    where: MarineAreaWhereUniqueInput
  }

  /**
   * MarineArea deleteMany
   */
  export type MarineAreaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MarineAreas to delete
     */
    where?: MarineAreaWhereInput
    /**
     * Limit how many MarineAreas to delete.
     */
    limit?: number
  }

  /**
   * MarineArea.forecasts
   */
  export type MarineArea$forecastsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    where?: MarineForecastWhereInput
    orderBy?: MarineForecastOrderByWithRelationInput | MarineForecastOrderByWithRelationInput[]
    cursor?: MarineForecastWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MarineForecastScalarFieldEnum | MarineForecastScalarFieldEnum[]
  }

  /**
   * MarineArea without action
   */
  export type MarineAreaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineArea
     */
    select?: MarineAreaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineArea
     */
    omit?: MarineAreaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineAreaInclude<ExtArgs> | null
  }


  /**
   * Model MarineForecast
   */

  export type AggregateMarineForecast = {
    _count: MarineForecastCountAggregateOutputType | null
    _avg: MarineForecastAvgAggregateOutputType | null
    _sum: MarineForecastSumAggregateOutputType | null
    _min: MarineForecastMinAggregateOutputType | null
    _max: MarineForecastMaxAggregateOutputType | null
  }

  export type MarineForecastAvgAggregateOutputType = {
    id: number | null
    areaId: number | null
    tempAvg: number | null
    rhAvg: number | null
    windSpeed: number | null
    windGust: number | null
    waveHeight: number | null
    currentSpeed: number | null
  }

  export type MarineForecastSumAggregateOutputType = {
    id: number | null
    areaId: number | null
    tempAvg: number | null
    rhAvg: number | null
    windSpeed: number | null
    windGust: number | null
    waveHeight: number | null
    currentSpeed: number | null
  }

  export type MarineForecastMinAggregateOutputType = {
    id: number | null
    areaId: number | null
    time: Date | null
    weather: string | null
    tempAvg: number | null
    rhAvg: number | null
    windFrom: string | null
    windSpeed: number | null
    windGust: number | null
    waveCat: string | null
    waveHeight: number | null
    currentTo: string | null
    currentSpeed: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MarineForecastMaxAggregateOutputType = {
    id: number | null
    areaId: number | null
    time: Date | null
    weather: string | null
    tempAvg: number | null
    rhAvg: number | null
    windFrom: string | null
    windSpeed: number | null
    windGust: number | null
    waveCat: string | null
    waveHeight: number | null
    currentTo: string | null
    currentSpeed: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MarineForecastCountAggregateOutputType = {
    id: number
    areaId: number
    time: number
    weather: number
    tempAvg: number
    rhAvg: number
    windFrom: number
    windSpeed: number
    windGust: number
    waveCat: number
    waveHeight: number
    currentTo: number
    currentSpeed: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MarineForecastAvgAggregateInputType = {
    id?: true
    areaId?: true
    tempAvg?: true
    rhAvg?: true
    windSpeed?: true
    windGust?: true
    waveHeight?: true
    currentSpeed?: true
  }

  export type MarineForecastSumAggregateInputType = {
    id?: true
    areaId?: true
    tempAvg?: true
    rhAvg?: true
    windSpeed?: true
    windGust?: true
    waveHeight?: true
    currentSpeed?: true
  }

  export type MarineForecastMinAggregateInputType = {
    id?: true
    areaId?: true
    time?: true
    weather?: true
    tempAvg?: true
    rhAvg?: true
    windFrom?: true
    windSpeed?: true
    windGust?: true
    waveCat?: true
    waveHeight?: true
    currentTo?: true
    currentSpeed?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MarineForecastMaxAggregateInputType = {
    id?: true
    areaId?: true
    time?: true
    weather?: true
    tempAvg?: true
    rhAvg?: true
    windFrom?: true
    windSpeed?: true
    windGust?: true
    waveCat?: true
    waveHeight?: true
    currentTo?: true
    currentSpeed?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MarineForecastCountAggregateInputType = {
    id?: true
    areaId?: true
    time?: true
    weather?: true
    tempAvg?: true
    rhAvg?: true
    windFrom?: true
    windSpeed?: true
    windGust?: true
    waveCat?: true
    waveHeight?: true
    currentTo?: true
    currentSpeed?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MarineForecastAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MarineForecast to aggregate.
     */
    where?: MarineForecastWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarineForecasts to fetch.
     */
    orderBy?: MarineForecastOrderByWithRelationInput | MarineForecastOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MarineForecastWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarineForecasts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarineForecasts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MarineForecasts
    **/
    _count?: true | MarineForecastCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MarineForecastAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MarineForecastSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MarineForecastMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MarineForecastMaxAggregateInputType
  }

  export type GetMarineForecastAggregateType<T extends MarineForecastAggregateArgs> = {
        [P in keyof T & keyof AggregateMarineForecast]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMarineForecast[P]>
      : GetScalarType<T[P], AggregateMarineForecast[P]>
  }




  export type MarineForecastGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MarineForecastWhereInput
    orderBy?: MarineForecastOrderByWithAggregationInput | MarineForecastOrderByWithAggregationInput[]
    by: MarineForecastScalarFieldEnum[] | MarineForecastScalarFieldEnum
    having?: MarineForecastScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MarineForecastCountAggregateInputType | true
    _avg?: MarineForecastAvgAggregateInputType
    _sum?: MarineForecastSumAggregateInputType
    _min?: MarineForecastMinAggregateInputType
    _max?: MarineForecastMaxAggregateInputType
  }

  export type MarineForecastGroupByOutputType = {
    id: number
    areaId: number
    time: Date
    weather: string | null
    tempAvg: number | null
    rhAvg: number | null
    windFrom: string | null
    windSpeed: number | null
    windGust: number | null
    waveCat: string | null
    waveHeight: number | null
    currentTo: string | null
    currentSpeed: number | null
    createdAt: Date
    updatedAt: Date
    _count: MarineForecastCountAggregateOutputType | null
    _avg: MarineForecastAvgAggregateOutputType | null
    _sum: MarineForecastSumAggregateOutputType | null
    _min: MarineForecastMinAggregateOutputType | null
    _max: MarineForecastMaxAggregateOutputType | null
  }

  type GetMarineForecastGroupByPayload<T extends MarineForecastGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MarineForecastGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MarineForecastGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MarineForecastGroupByOutputType[P]>
            : GetScalarType<T[P], MarineForecastGroupByOutputType[P]>
        }
      >
    >


  export type MarineForecastSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    areaId?: boolean
    time?: boolean
    weather?: boolean
    tempAvg?: boolean
    rhAvg?: boolean
    windFrom?: boolean
    windSpeed?: boolean
    windGust?: boolean
    waveCat?: boolean
    waveHeight?: boolean
    currentTo?: boolean
    currentSpeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    area?: boolean | MarineAreaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["marineForecast"]>

  export type MarineForecastSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    areaId?: boolean
    time?: boolean
    weather?: boolean
    tempAvg?: boolean
    rhAvg?: boolean
    windFrom?: boolean
    windSpeed?: boolean
    windGust?: boolean
    waveCat?: boolean
    waveHeight?: boolean
    currentTo?: boolean
    currentSpeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    area?: boolean | MarineAreaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["marineForecast"]>

  export type MarineForecastSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    areaId?: boolean
    time?: boolean
    weather?: boolean
    tempAvg?: boolean
    rhAvg?: boolean
    windFrom?: boolean
    windSpeed?: boolean
    windGust?: boolean
    waveCat?: boolean
    waveHeight?: boolean
    currentTo?: boolean
    currentSpeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    area?: boolean | MarineAreaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["marineForecast"]>

  export type MarineForecastSelectScalar = {
    id?: boolean
    areaId?: boolean
    time?: boolean
    weather?: boolean
    tempAvg?: boolean
    rhAvg?: boolean
    windFrom?: boolean
    windSpeed?: boolean
    windGust?: boolean
    waveCat?: boolean
    waveHeight?: boolean
    currentTo?: boolean
    currentSpeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MarineForecastOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "areaId" | "time" | "weather" | "tempAvg" | "rhAvg" | "windFrom" | "windSpeed" | "windGust" | "waveCat" | "waveHeight" | "currentTo" | "currentSpeed" | "createdAt" | "updatedAt", ExtArgs["result"]["marineForecast"]>
  export type MarineForecastInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    area?: boolean | MarineAreaDefaultArgs<ExtArgs>
  }
  export type MarineForecastIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    area?: boolean | MarineAreaDefaultArgs<ExtArgs>
  }
  export type MarineForecastIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    area?: boolean | MarineAreaDefaultArgs<ExtArgs>
  }

  export type $MarineForecastPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MarineForecast"
    objects: {
      area: Prisma.$MarineAreaPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      areaId: number
      time: Date
      weather: string | null
      tempAvg: number | null
      rhAvg: number | null
      windFrom: string | null
      windSpeed: number | null
      windGust: number | null
      waveCat: string | null
      waveHeight: number | null
      currentTo: string | null
      currentSpeed: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["marineForecast"]>
    composites: {}
  }

  type MarineForecastGetPayload<S extends boolean | null | undefined | MarineForecastDefaultArgs> = $Result.GetResult<Prisma.$MarineForecastPayload, S>

  type MarineForecastCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MarineForecastFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MarineForecastCountAggregateInputType | true
    }

  export interface MarineForecastDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MarineForecast'], meta: { name: 'MarineForecast' } }
    /**
     * Find zero or one MarineForecast that matches the filter.
     * @param {MarineForecastFindUniqueArgs} args - Arguments to find a MarineForecast
     * @example
     * // Get one MarineForecast
     * const marineForecast = await prisma.marineForecast.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MarineForecastFindUniqueArgs>(args: SelectSubset<T, MarineForecastFindUniqueArgs<ExtArgs>>): Prisma__MarineForecastClient<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MarineForecast that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MarineForecastFindUniqueOrThrowArgs} args - Arguments to find a MarineForecast
     * @example
     * // Get one MarineForecast
     * const marineForecast = await prisma.marineForecast.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MarineForecastFindUniqueOrThrowArgs>(args: SelectSubset<T, MarineForecastFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MarineForecastClient<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MarineForecast that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineForecastFindFirstArgs} args - Arguments to find a MarineForecast
     * @example
     * // Get one MarineForecast
     * const marineForecast = await prisma.marineForecast.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MarineForecastFindFirstArgs>(args?: SelectSubset<T, MarineForecastFindFirstArgs<ExtArgs>>): Prisma__MarineForecastClient<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MarineForecast that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineForecastFindFirstOrThrowArgs} args - Arguments to find a MarineForecast
     * @example
     * // Get one MarineForecast
     * const marineForecast = await prisma.marineForecast.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MarineForecastFindFirstOrThrowArgs>(args?: SelectSubset<T, MarineForecastFindFirstOrThrowArgs<ExtArgs>>): Prisma__MarineForecastClient<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MarineForecasts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineForecastFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MarineForecasts
     * const marineForecasts = await prisma.marineForecast.findMany()
     * 
     * // Get first 10 MarineForecasts
     * const marineForecasts = await prisma.marineForecast.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const marineForecastWithIdOnly = await prisma.marineForecast.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MarineForecastFindManyArgs>(args?: SelectSubset<T, MarineForecastFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MarineForecast.
     * @param {MarineForecastCreateArgs} args - Arguments to create a MarineForecast.
     * @example
     * // Create one MarineForecast
     * const MarineForecast = await prisma.marineForecast.create({
     *   data: {
     *     // ... data to create a MarineForecast
     *   }
     * })
     * 
     */
    create<T extends MarineForecastCreateArgs>(args: SelectSubset<T, MarineForecastCreateArgs<ExtArgs>>): Prisma__MarineForecastClient<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MarineForecasts.
     * @param {MarineForecastCreateManyArgs} args - Arguments to create many MarineForecasts.
     * @example
     * // Create many MarineForecasts
     * const marineForecast = await prisma.marineForecast.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MarineForecastCreateManyArgs>(args?: SelectSubset<T, MarineForecastCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MarineForecasts and returns the data saved in the database.
     * @param {MarineForecastCreateManyAndReturnArgs} args - Arguments to create many MarineForecasts.
     * @example
     * // Create many MarineForecasts
     * const marineForecast = await prisma.marineForecast.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MarineForecasts and only return the `id`
     * const marineForecastWithIdOnly = await prisma.marineForecast.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MarineForecastCreateManyAndReturnArgs>(args?: SelectSubset<T, MarineForecastCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MarineForecast.
     * @param {MarineForecastDeleteArgs} args - Arguments to delete one MarineForecast.
     * @example
     * // Delete one MarineForecast
     * const MarineForecast = await prisma.marineForecast.delete({
     *   where: {
     *     // ... filter to delete one MarineForecast
     *   }
     * })
     * 
     */
    delete<T extends MarineForecastDeleteArgs>(args: SelectSubset<T, MarineForecastDeleteArgs<ExtArgs>>): Prisma__MarineForecastClient<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MarineForecast.
     * @param {MarineForecastUpdateArgs} args - Arguments to update one MarineForecast.
     * @example
     * // Update one MarineForecast
     * const marineForecast = await prisma.marineForecast.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MarineForecastUpdateArgs>(args: SelectSubset<T, MarineForecastUpdateArgs<ExtArgs>>): Prisma__MarineForecastClient<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MarineForecasts.
     * @param {MarineForecastDeleteManyArgs} args - Arguments to filter MarineForecasts to delete.
     * @example
     * // Delete a few MarineForecasts
     * const { count } = await prisma.marineForecast.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MarineForecastDeleteManyArgs>(args?: SelectSubset<T, MarineForecastDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MarineForecasts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineForecastUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MarineForecasts
     * const marineForecast = await prisma.marineForecast.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MarineForecastUpdateManyArgs>(args: SelectSubset<T, MarineForecastUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MarineForecasts and returns the data updated in the database.
     * @param {MarineForecastUpdateManyAndReturnArgs} args - Arguments to update many MarineForecasts.
     * @example
     * // Update many MarineForecasts
     * const marineForecast = await prisma.marineForecast.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MarineForecasts and only return the `id`
     * const marineForecastWithIdOnly = await prisma.marineForecast.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MarineForecastUpdateManyAndReturnArgs>(args: SelectSubset<T, MarineForecastUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MarineForecast.
     * @param {MarineForecastUpsertArgs} args - Arguments to update or create a MarineForecast.
     * @example
     * // Update or create a MarineForecast
     * const marineForecast = await prisma.marineForecast.upsert({
     *   create: {
     *     // ... data to create a MarineForecast
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MarineForecast we want to update
     *   }
     * })
     */
    upsert<T extends MarineForecastUpsertArgs>(args: SelectSubset<T, MarineForecastUpsertArgs<ExtArgs>>): Prisma__MarineForecastClient<$Result.GetResult<Prisma.$MarineForecastPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MarineForecasts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineForecastCountArgs} args - Arguments to filter MarineForecasts to count.
     * @example
     * // Count the number of MarineForecasts
     * const count = await prisma.marineForecast.count({
     *   where: {
     *     // ... the filter for the MarineForecasts we want to count
     *   }
     * })
    **/
    count<T extends MarineForecastCountArgs>(
      args?: Subset<T, MarineForecastCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MarineForecastCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MarineForecast.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineForecastAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MarineForecastAggregateArgs>(args: Subset<T, MarineForecastAggregateArgs>): Prisma.PrismaPromise<GetMarineForecastAggregateType<T>>

    /**
     * Group by MarineForecast.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarineForecastGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MarineForecastGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MarineForecastGroupByArgs['orderBy'] }
        : { orderBy?: MarineForecastGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MarineForecastGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMarineForecastGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MarineForecast model
   */
  readonly fields: MarineForecastFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MarineForecast.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MarineForecastClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    area<T extends MarineAreaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MarineAreaDefaultArgs<ExtArgs>>): Prisma__MarineAreaClient<$Result.GetResult<Prisma.$MarineAreaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MarineForecast model
   */
  interface MarineForecastFieldRefs {
    readonly id: FieldRef<"MarineForecast", 'Int'>
    readonly areaId: FieldRef<"MarineForecast", 'Int'>
    readonly time: FieldRef<"MarineForecast", 'DateTime'>
    readonly weather: FieldRef<"MarineForecast", 'String'>
    readonly tempAvg: FieldRef<"MarineForecast", 'Float'>
    readonly rhAvg: FieldRef<"MarineForecast", 'Float'>
    readonly windFrom: FieldRef<"MarineForecast", 'String'>
    readonly windSpeed: FieldRef<"MarineForecast", 'Float'>
    readonly windGust: FieldRef<"MarineForecast", 'Float'>
    readonly waveCat: FieldRef<"MarineForecast", 'String'>
    readonly waveHeight: FieldRef<"MarineForecast", 'Float'>
    readonly currentTo: FieldRef<"MarineForecast", 'String'>
    readonly currentSpeed: FieldRef<"MarineForecast", 'Float'>
    readonly createdAt: FieldRef<"MarineForecast", 'DateTime'>
    readonly updatedAt: FieldRef<"MarineForecast", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MarineForecast findUnique
   */
  export type MarineForecastFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * Filter, which MarineForecast to fetch.
     */
    where: MarineForecastWhereUniqueInput
  }

  /**
   * MarineForecast findUniqueOrThrow
   */
  export type MarineForecastFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * Filter, which MarineForecast to fetch.
     */
    where: MarineForecastWhereUniqueInput
  }

  /**
   * MarineForecast findFirst
   */
  export type MarineForecastFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * Filter, which MarineForecast to fetch.
     */
    where?: MarineForecastWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarineForecasts to fetch.
     */
    orderBy?: MarineForecastOrderByWithRelationInput | MarineForecastOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MarineForecasts.
     */
    cursor?: MarineForecastWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarineForecasts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarineForecasts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MarineForecasts.
     */
    distinct?: MarineForecastScalarFieldEnum | MarineForecastScalarFieldEnum[]
  }

  /**
   * MarineForecast findFirstOrThrow
   */
  export type MarineForecastFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * Filter, which MarineForecast to fetch.
     */
    where?: MarineForecastWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarineForecasts to fetch.
     */
    orderBy?: MarineForecastOrderByWithRelationInput | MarineForecastOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MarineForecasts.
     */
    cursor?: MarineForecastWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarineForecasts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarineForecasts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MarineForecasts.
     */
    distinct?: MarineForecastScalarFieldEnum | MarineForecastScalarFieldEnum[]
  }

  /**
   * MarineForecast findMany
   */
  export type MarineForecastFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * Filter, which MarineForecasts to fetch.
     */
    where?: MarineForecastWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarineForecasts to fetch.
     */
    orderBy?: MarineForecastOrderByWithRelationInput | MarineForecastOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MarineForecasts.
     */
    cursor?: MarineForecastWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarineForecasts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarineForecasts.
     */
    skip?: number
    distinct?: MarineForecastScalarFieldEnum | MarineForecastScalarFieldEnum[]
  }

  /**
   * MarineForecast create
   */
  export type MarineForecastCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * The data needed to create a MarineForecast.
     */
    data: XOR<MarineForecastCreateInput, MarineForecastUncheckedCreateInput>
  }

  /**
   * MarineForecast createMany
   */
  export type MarineForecastCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MarineForecasts.
     */
    data: MarineForecastCreateManyInput | MarineForecastCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MarineForecast createManyAndReturn
   */
  export type MarineForecastCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * The data used to create many MarineForecasts.
     */
    data: MarineForecastCreateManyInput | MarineForecastCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MarineForecast update
   */
  export type MarineForecastUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * The data needed to update a MarineForecast.
     */
    data: XOR<MarineForecastUpdateInput, MarineForecastUncheckedUpdateInput>
    /**
     * Choose, which MarineForecast to update.
     */
    where: MarineForecastWhereUniqueInput
  }

  /**
   * MarineForecast updateMany
   */
  export type MarineForecastUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MarineForecasts.
     */
    data: XOR<MarineForecastUpdateManyMutationInput, MarineForecastUncheckedUpdateManyInput>
    /**
     * Filter which MarineForecasts to update
     */
    where?: MarineForecastWhereInput
    /**
     * Limit how many MarineForecasts to update.
     */
    limit?: number
  }

  /**
   * MarineForecast updateManyAndReturn
   */
  export type MarineForecastUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * The data used to update MarineForecasts.
     */
    data: XOR<MarineForecastUpdateManyMutationInput, MarineForecastUncheckedUpdateManyInput>
    /**
     * Filter which MarineForecasts to update
     */
    where?: MarineForecastWhereInput
    /**
     * Limit how many MarineForecasts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MarineForecast upsert
   */
  export type MarineForecastUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * The filter to search for the MarineForecast to update in case it exists.
     */
    where: MarineForecastWhereUniqueInput
    /**
     * In case the MarineForecast found by the `where` argument doesn't exist, create a new MarineForecast with this data.
     */
    create: XOR<MarineForecastCreateInput, MarineForecastUncheckedCreateInput>
    /**
     * In case the MarineForecast was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MarineForecastUpdateInput, MarineForecastUncheckedUpdateInput>
  }

  /**
   * MarineForecast delete
   */
  export type MarineForecastDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
    /**
     * Filter which MarineForecast to delete.
     */
    where: MarineForecastWhereUniqueInput
  }

  /**
   * MarineForecast deleteMany
   */
  export type MarineForecastDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MarineForecasts to delete
     */
    where?: MarineForecastWhereInput
    /**
     * Limit how many MarineForecasts to delete.
     */
    limit?: number
  }

  /**
   * MarineForecast without action
   */
  export type MarineForecastDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarineForecast
     */
    select?: MarineForecastSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarineForecast
     */
    omit?: MarineForecastOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarineForecastInclude<ExtArgs> | null
  }


  /**
   * Model TourismSite
   */

  export type AggregateTourismSite = {
    _count: TourismSiteCountAggregateOutputType | null
    _avg: TourismSiteAvgAggregateOutputType | null
    _sum: TourismSiteSumAggregateOutputType | null
    _min: TourismSiteMinAggregateOutputType | null
    _max: TourismSiteMaxAggregateOutputType | null
  }

  export type TourismSiteAvgAggregateOutputType = {
    capacityLimit: number | null
  }

  export type TourismSiteSumAggregateOutputType = {
    capacityLimit: number | null
  }

  export type TourismSiteMinAggregateOutputType = {
    id: string | null
    locationId: string | null
    name: string | null
    description: string | null
    category: string | null
    address: string | null
    imageUrl: string | null
    status: $Enums.TourismStatus | null
    operationalStatus: $Enums.OperationalStatus | null
    capacityLimit: number | null
    openingTime: Date | null
    closingTime: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TourismSiteMaxAggregateOutputType = {
    id: string | null
    locationId: string | null
    name: string | null
    description: string | null
    category: string | null
    address: string | null
    imageUrl: string | null
    status: $Enums.TourismStatus | null
    operationalStatus: $Enums.OperationalStatus | null
    capacityLimit: number | null
    openingTime: Date | null
    closingTime: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TourismSiteCountAggregateOutputType = {
    id: number
    locationId: number
    name: number
    description: number
    category: number
    address: number
    imageUrl: number
    status: number
    operationalStatus: number
    capacityLimit: number
    openingTime: number
    closingTime: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TourismSiteAvgAggregateInputType = {
    capacityLimit?: true
  }

  export type TourismSiteSumAggregateInputType = {
    capacityLimit?: true
  }

  export type TourismSiteMinAggregateInputType = {
    id?: true
    locationId?: true
    name?: true
    description?: true
    category?: true
    address?: true
    imageUrl?: true
    status?: true
    operationalStatus?: true
    capacityLimit?: true
    openingTime?: true
    closingTime?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TourismSiteMaxAggregateInputType = {
    id?: true
    locationId?: true
    name?: true
    description?: true
    category?: true
    address?: true
    imageUrl?: true
    status?: true
    operationalStatus?: true
    capacityLimit?: true
    openingTime?: true
    closingTime?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TourismSiteCountAggregateInputType = {
    id?: true
    locationId?: true
    name?: true
    description?: true
    category?: true
    address?: true
    imageUrl?: true
    status?: true
    operationalStatus?: true
    capacityLimit?: true
    openingTime?: true
    closingTime?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TourismSiteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TourismSite to aggregate.
     */
    where?: TourismSiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TourismSites to fetch.
     */
    orderBy?: TourismSiteOrderByWithRelationInput | TourismSiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TourismSiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TourismSites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TourismSites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TourismSites
    **/
    _count?: true | TourismSiteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TourismSiteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TourismSiteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TourismSiteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TourismSiteMaxAggregateInputType
  }

  export type GetTourismSiteAggregateType<T extends TourismSiteAggregateArgs> = {
        [P in keyof T & keyof AggregateTourismSite]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTourismSite[P]>
      : GetScalarType<T[P], AggregateTourismSite[P]>
  }




  export type TourismSiteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TourismSiteWhereInput
    orderBy?: TourismSiteOrderByWithAggregationInput | TourismSiteOrderByWithAggregationInput[]
    by: TourismSiteScalarFieldEnum[] | TourismSiteScalarFieldEnum
    having?: TourismSiteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TourismSiteCountAggregateInputType | true
    _avg?: TourismSiteAvgAggregateInputType
    _sum?: TourismSiteSumAggregateInputType
    _min?: TourismSiteMinAggregateInputType
    _max?: TourismSiteMaxAggregateInputType
  }

  export type TourismSiteGroupByOutputType = {
    id: string
    locationId: string
    name: string
    description: string | null
    category: string
    address: string | null
    imageUrl: string | null
    status: $Enums.TourismStatus
    operationalStatus: $Enums.OperationalStatus
    capacityLimit: number | null
    openingTime: Date | null
    closingTime: Date | null
    createdAt: Date
    updatedAt: Date
    _count: TourismSiteCountAggregateOutputType | null
    _avg: TourismSiteAvgAggregateOutputType | null
    _sum: TourismSiteSumAggregateOutputType | null
    _min: TourismSiteMinAggregateOutputType | null
    _max: TourismSiteMaxAggregateOutputType | null
  }

  type GetTourismSiteGroupByPayload<T extends TourismSiteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TourismSiteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TourismSiteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TourismSiteGroupByOutputType[P]>
            : GetScalarType<T[P], TourismSiteGroupByOutputType[P]>
        }
      >
    >


  export type TourismSiteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    name?: boolean
    description?: boolean
    category?: boolean
    address?: boolean
    imageUrl?: boolean
    status?: boolean
    operationalStatus?: boolean
    capacityLimit?: boolean
    openingTime?: boolean
    closingTime?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tourismSite"]>

  export type TourismSiteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    name?: boolean
    description?: boolean
    category?: boolean
    address?: boolean
    imageUrl?: boolean
    status?: boolean
    operationalStatus?: boolean
    capacityLimit?: boolean
    openingTime?: boolean
    closingTime?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tourismSite"]>

  export type TourismSiteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    locationId?: boolean
    name?: boolean
    description?: boolean
    category?: boolean
    address?: boolean
    imageUrl?: boolean
    status?: boolean
    operationalStatus?: boolean
    capacityLimit?: boolean
    openingTime?: boolean
    closingTime?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tourismSite"]>

  export type TourismSiteSelectScalar = {
    id?: boolean
    locationId?: boolean
    name?: boolean
    description?: boolean
    category?: boolean
    address?: boolean
    imageUrl?: boolean
    status?: boolean
    operationalStatus?: boolean
    capacityLimit?: boolean
    openingTime?: boolean
    closingTime?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TourismSiteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "locationId" | "name" | "description" | "category" | "address" | "imageUrl" | "status" | "operationalStatus" | "capacityLimit" | "openingTime" | "closingTime" | "createdAt" | "updatedAt", ExtArgs["result"]["tourismSite"]>
  export type TourismSiteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type TourismSiteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }
  export type TourismSiteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    location?: boolean | LocationDefaultArgs<ExtArgs>
  }

  export type $TourismSitePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TourismSite"
    objects: {
      location: Prisma.$LocationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      locationId: string
      name: string
      description: string | null
      category: string
      address: string | null
      imageUrl: string | null
      status: $Enums.TourismStatus
      operationalStatus: $Enums.OperationalStatus
      capacityLimit: number | null
      openingTime: Date | null
      closingTime: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["tourismSite"]>
    composites: {}
  }

  type TourismSiteGetPayload<S extends boolean | null | undefined | TourismSiteDefaultArgs> = $Result.GetResult<Prisma.$TourismSitePayload, S>

  type TourismSiteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TourismSiteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TourismSiteCountAggregateInputType | true
    }

  export interface TourismSiteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TourismSite'], meta: { name: 'TourismSite' } }
    /**
     * Find zero or one TourismSite that matches the filter.
     * @param {TourismSiteFindUniqueArgs} args - Arguments to find a TourismSite
     * @example
     * // Get one TourismSite
     * const tourismSite = await prisma.tourismSite.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TourismSiteFindUniqueArgs>(args: SelectSubset<T, TourismSiteFindUniqueArgs<ExtArgs>>): Prisma__TourismSiteClient<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TourismSite that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TourismSiteFindUniqueOrThrowArgs} args - Arguments to find a TourismSite
     * @example
     * // Get one TourismSite
     * const tourismSite = await prisma.tourismSite.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TourismSiteFindUniqueOrThrowArgs>(args: SelectSubset<T, TourismSiteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TourismSiteClient<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TourismSite that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourismSiteFindFirstArgs} args - Arguments to find a TourismSite
     * @example
     * // Get one TourismSite
     * const tourismSite = await prisma.tourismSite.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TourismSiteFindFirstArgs>(args?: SelectSubset<T, TourismSiteFindFirstArgs<ExtArgs>>): Prisma__TourismSiteClient<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TourismSite that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourismSiteFindFirstOrThrowArgs} args - Arguments to find a TourismSite
     * @example
     * // Get one TourismSite
     * const tourismSite = await prisma.tourismSite.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TourismSiteFindFirstOrThrowArgs>(args?: SelectSubset<T, TourismSiteFindFirstOrThrowArgs<ExtArgs>>): Prisma__TourismSiteClient<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TourismSites that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourismSiteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TourismSites
     * const tourismSites = await prisma.tourismSite.findMany()
     * 
     * // Get first 10 TourismSites
     * const tourismSites = await prisma.tourismSite.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tourismSiteWithIdOnly = await prisma.tourismSite.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TourismSiteFindManyArgs>(args?: SelectSubset<T, TourismSiteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TourismSite.
     * @param {TourismSiteCreateArgs} args - Arguments to create a TourismSite.
     * @example
     * // Create one TourismSite
     * const TourismSite = await prisma.tourismSite.create({
     *   data: {
     *     // ... data to create a TourismSite
     *   }
     * })
     * 
     */
    create<T extends TourismSiteCreateArgs>(args: SelectSubset<T, TourismSiteCreateArgs<ExtArgs>>): Prisma__TourismSiteClient<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TourismSites.
     * @param {TourismSiteCreateManyArgs} args - Arguments to create many TourismSites.
     * @example
     * // Create many TourismSites
     * const tourismSite = await prisma.tourismSite.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TourismSiteCreateManyArgs>(args?: SelectSubset<T, TourismSiteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TourismSites and returns the data saved in the database.
     * @param {TourismSiteCreateManyAndReturnArgs} args - Arguments to create many TourismSites.
     * @example
     * // Create many TourismSites
     * const tourismSite = await prisma.tourismSite.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TourismSites and only return the `id`
     * const tourismSiteWithIdOnly = await prisma.tourismSite.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TourismSiteCreateManyAndReturnArgs>(args?: SelectSubset<T, TourismSiteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TourismSite.
     * @param {TourismSiteDeleteArgs} args - Arguments to delete one TourismSite.
     * @example
     * // Delete one TourismSite
     * const TourismSite = await prisma.tourismSite.delete({
     *   where: {
     *     // ... filter to delete one TourismSite
     *   }
     * })
     * 
     */
    delete<T extends TourismSiteDeleteArgs>(args: SelectSubset<T, TourismSiteDeleteArgs<ExtArgs>>): Prisma__TourismSiteClient<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TourismSite.
     * @param {TourismSiteUpdateArgs} args - Arguments to update one TourismSite.
     * @example
     * // Update one TourismSite
     * const tourismSite = await prisma.tourismSite.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TourismSiteUpdateArgs>(args: SelectSubset<T, TourismSiteUpdateArgs<ExtArgs>>): Prisma__TourismSiteClient<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TourismSites.
     * @param {TourismSiteDeleteManyArgs} args - Arguments to filter TourismSites to delete.
     * @example
     * // Delete a few TourismSites
     * const { count } = await prisma.tourismSite.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TourismSiteDeleteManyArgs>(args?: SelectSubset<T, TourismSiteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TourismSites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourismSiteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TourismSites
     * const tourismSite = await prisma.tourismSite.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TourismSiteUpdateManyArgs>(args: SelectSubset<T, TourismSiteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TourismSites and returns the data updated in the database.
     * @param {TourismSiteUpdateManyAndReturnArgs} args - Arguments to update many TourismSites.
     * @example
     * // Update many TourismSites
     * const tourismSite = await prisma.tourismSite.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TourismSites and only return the `id`
     * const tourismSiteWithIdOnly = await prisma.tourismSite.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TourismSiteUpdateManyAndReturnArgs>(args: SelectSubset<T, TourismSiteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TourismSite.
     * @param {TourismSiteUpsertArgs} args - Arguments to update or create a TourismSite.
     * @example
     * // Update or create a TourismSite
     * const tourismSite = await prisma.tourismSite.upsert({
     *   create: {
     *     // ... data to create a TourismSite
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TourismSite we want to update
     *   }
     * })
     */
    upsert<T extends TourismSiteUpsertArgs>(args: SelectSubset<T, TourismSiteUpsertArgs<ExtArgs>>): Prisma__TourismSiteClient<$Result.GetResult<Prisma.$TourismSitePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TourismSites.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourismSiteCountArgs} args - Arguments to filter TourismSites to count.
     * @example
     * // Count the number of TourismSites
     * const count = await prisma.tourismSite.count({
     *   where: {
     *     // ... the filter for the TourismSites we want to count
     *   }
     * })
    **/
    count<T extends TourismSiteCountArgs>(
      args?: Subset<T, TourismSiteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TourismSiteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TourismSite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourismSiteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TourismSiteAggregateArgs>(args: Subset<T, TourismSiteAggregateArgs>): Prisma.PrismaPromise<GetTourismSiteAggregateType<T>>

    /**
     * Group by TourismSite.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TourismSiteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TourismSiteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TourismSiteGroupByArgs['orderBy'] }
        : { orderBy?: TourismSiteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TourismSiteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTourismSiteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TourismSite model
   */
  readonly fields: TourismSiteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TourismSite.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TourismSiteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    location<T extends LocationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LocationDefaultArgs<ExtArgs>>): Prisma__LocationClient<$Result.GetResult<Prisma.$LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TourismSite model
   */
  interface TourismSiteFieldRefs {
    readonly id: FieldRef<"TourismSite", 'String'>
    readonly locationId: FieldRef<"TourismSite", 'String'>
    readonly name: FieldRef<"TourismSite", 'String'>
    readonly description: FieldRef<"TourismSite", 'String'>
    readonly category: FieldRef<"TourismSite", 'String'>
    readonly address: FieldRef<"TourismSite", 'String'>
    readonly imageUrl: FieldRef<"TourismSite", 'String'>
    readonly status: FieldRef<"TourismSite", 'TourismStatus'>
    readonly operationalStatus: FieldRef<"TourismSite", 'OperationalStatus'>
    readonly capacityLimit: FieldRef<"TourismSite", 'Int'>
    readonly openingTime: FieldRef<"TourismSite", 'DateTime'>
    readonly closingTime: FieldRef<"TourismSite", 'DateTime'>
    readonly createdAt: FieldRef<"TourismSite", 'DateTime'>
    readonly updatedAt: FieldRef<"TourismSite", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TourismSite findUnique
   */
  export type TourismSiteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * Filter, which TourismSite to fetch.
     */
    where: TourismSiteWhereUniqueInput
  }

  /**
   * TourismSite findUniqueOrThrow
   */
  export type TourismSiteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * Filter, which TourismSite to fetch.
     */
    where: TourismSiteWhereUniqueInput
  }

  /**
   * TourismSite findFirst
   */
  export type TourismSiteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * Filter, which TourismSite to fetch.
     */
    where?: TourismSiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TourismSites to fetch.
     */
    orderBy?: TourismSiteOrderByWithRelationInput | TourismSiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TourismSites.
     */
    cursor?: TourismSiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TourismSites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TourismSites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TourismSites.
     */
    distinct?: TourismSiteScalarFieldEnum | TourismSiteScalarFieldEnum[]
  }

  /**
   * TourismSite findFirstOrThrow
   */
  export type TourismSiteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * Filter, which TourismSite to fetch.
     */
    where?: TourismSiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TourismSites to fetch.
     */
    orderBy?: TourismSiteOrderByWithRelationInput | TourismSiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TourismSites.
     */
    cursor?: TourismSiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TourismSites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TourismSites.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TourismSites.
     */
    distinct?: TourismSiteScalarFieldEnum | TourismSiteScalarFieldEnum[]
  }

  /**
   * TourismSite findMany
   */
  export type TourismSiteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * Filter, which TourismSites to fetch.
     */
    where?: TourismSiteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TourismSites to fetch.
     */
    orderBy?: TourismSiteOrderByWithRelationInput | TourismSiteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TourismSites.
     */
    cursor?: TourismSiteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TourismSites from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TourismSites.
     */
    skip?: number
    distinct?: TourismSiteScalarFieldEnum | TourismSiteScalarFieldEnum[]
  }

  /**
   * TourismSite create
   */
  export type TourismSiteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * The data needed to create a TourismSite.
     */
    data: XOR<TourismSiteCreateInput, TourismSiteUncheckedCreateInput>
  }

  /**
   * TourismSite createMany
   */
  export type TourismSiteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TourismSites.
     */
    data: TourismSiteCreateManyInput | TourismSiteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TourismSite createManyAndReturn
   */
  export type TourismSiteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * The data used to create many TourismSites.
     */
    data: TourismSiteCreateManyInput | TourismSiteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TourismSite update
   */
  export type TourismSiteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * The data needed to update a TourismSite.
     */
    data: XOR<TourismSiteUpdateInput, TourismSiteUncheckedUpdateInput>
    /**
     * Choose, which TourismSite to update.
     */
    where: TourismSiteWhereUniqueInput
  }

  /**
   * TourismSite updateMany
   */
  export type TourismSiteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TourismSites.
     */
    data: XOR<TourismSiteUpdateManyMutationInput, TourismSiteUncheckedUpdateManyInput>
    /**
     * Filter which TourismSites to update
     */
    where?: TourismSiteWhereInput
    /**
     * Limit how many TourismSites to update.
     */
    limit?: number
  }

  /**
   * TourismSite updateManyAndReturn
   */
  export type TourismSiteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * The data used to update TourismSites.
     */
    data: XOR<TourismSiteUpdateManyMutationInput, TourismSiteUncheckedUpdateManyInput>
    /**
     * Filter which TourismSites to update
     */
    where?: TourismSiteWhereInput
    /**
     * Limit how many TourismSites to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TourismSite upsert
   */
  export type TourismSiteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * The filter to search for the TourismSite to update in case it exists.
     */
    where: TourismSiteWhereUniqueInput
    /**
     * In case the TourismSite found by the `where` argument doesn't exist, create a new TourismSite with this data.
     */
    create: XOR<TourismSiteCreateInput, TourismSiteUncheckedCreateInput>
    /**
     * In case the TourismSite was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TourismSiteUpdateInput, TourismSiteUncheckedUpdateInput>
  }

  /**
   * TourismSite delete
   */
  export type TourismSiteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
    /**
     * Filter which TourismSite to delete.
     */
    where: TourismSiteWhereUniqueInput
  }

  /**
   * TourismSite deleteMany
   */
  export type TourismSiteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TourismSites to delete
     */
    where?: TourismSiteWhereInput
    /**
     * Limit how many TourismSites to delete.
     */
    limit?: number
  }

  /**
   * TourismSite without action
   */
  export type TourismSiteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TourismSite
     */
    select?: TourismSiteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TourismSite
     */
    omit?: TourismSiteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TourismSiteInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    role: $Enums.UserRole | null
    name: string | null
    email: string | null
    password: string | null
    phone: string | null
    photo: string | null
    isActive: boolean | null
    emailVerified: boolean | null
    lastLoginAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    role: $Enums.UserRole | null
    name: string | null
    email: string | null
    password: string | null
    phone: string | null
    photo: string | null
    isActive: boolean | null
    emailVerified: boolean | null
    lastLoginAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    role: number
    name: number
    email: number
    password: number
    phone: number
    photo: number
    isActive: number
    emailVerified: number
    lastLoginAt: number
    createdAt: number
    updatedAt: number
    createdBy: number
    updatedBy: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    role?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    photo?: true
    isActive?: true
    emailVerified?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
    updatedBy?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    role?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    photo?: true
    isActive?: true
    emailVerified?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
    updatedBy?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    role?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    photo?: true
    isActive?: true
    emailVerified?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
    createdBy?: true
    updatedBy?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    role: $Enums.UserRole
    name: string
    email: string
    password: string
    phone: string | null
    photo: string | null
    isActive: boolean
    emailVerified: boolean
    lastLoginAt: Date | null
    createdAt: Date
    updatedAt: Date
    createdBy: string | null
    updatedBy: string | null
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    role?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    photo?: boolean
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    creator?: boolean | User$creatorArgs<ExtArgs>
    createdUsers?: boolean | User$createdUsersArgs<ExtArgs>
    updater?: boolean | User$updaterArgs<ExtArgs>
    updatedUsers?: boolean | User$updatedUsersArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    role?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    photo?: boolean
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    creator?: boolean | User$creatorArgs<ExtArgs>
    updater?: boolean | User$updaterArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    role?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    photo?: boolean
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    creator?: boolean | User$creatorArgs<ExtArgs>
    updater?: boolean | User$updaterArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    role?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    photo?: boolean
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "role" | "name" | "email" | "password" | "phone" | "photo" | "isActive" | "emailVerified" | "lastLoginAt" | "createdAt" | "updatedAt" | "createdBy" | "updatedBy", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    creator?: boolean | User$creatorArgs<ExtArgs>
    createdUsers?: boolean | User$createdUsersArgs<ExtArgs>
    updater?: boolean | User$updaterArgs<ExtArgs>
    updatedUsers?: boolean | User$updatedUsersArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    creator?: boolean | User$creatorArgs<ExtArgs>
    updater?: boolean | User$updaterArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    creator?: boolean | User$creatorArgs<ExtArgs>
    updater?: boolean | User$updaterArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      creator: Prisma.$UserPayload<ExtArgs> | null
      createdUsers: Prisma.$UserPayload<ExtArgs>[]
      updater: Prisma.$UserPayload<ExtArgs> | null
      updatedUsers: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      role: $Enums.UserRole
      name: string
      email: string
      password: string
      phone: string | null
      photo: string | null
      isActive: boolean
      emailVerified: boolean
      lastLoginAt: Date | null
      createdAt: Date
      updatedAt: Date
      createdBy: string | null
      updatedBy: string | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    creator<T extends User$creatorArgs<ExtArgs> = {}>(args?: Subset<T, User$creatorArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    createdUsers<T extends User$createdUsersArgs<ExtArgs> = {}>(args?: Subset<T, User$createdUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    updater<T extends User$updaterArgs<ExtArgs> = {}>(args?: Subset<T, User$updaterArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    updatedUsers<T extends User$updatedUsersArgs<ExtArgs> = {}>(args?: Subset<T, User$updatedUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly phone: FieldRef<"User", 'String'>
    readonly photo: FieldRef<"User", 'String'>
    readonly isActive: FieldRef<"User", 'Boolean'>
    readonly emailVerified: FieldRef<"User", 'Boolean'>
    readonly lastLoginAt: FieldRef<"User", 'DateTime'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
    readonly createdBy: FieldRef<"User", 'String'>
    readonly updatedBy: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.creator
   */
  export type User$creatorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * User.createdUsers
   */
  export type User$createdUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User.updater
   */
  export type User$updaterArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * User.updatedUsers
   */
  export type User$updatedUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const LocationScalarFieldEnum: {
    id: 'id',
    address: 'address',
    latitude: 'latitude',
    longitude: 'longitude',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    bmkgAreaCode: 'bmkgAreaCode',
    bmkgMarineCode: 'bmkgMarineCode'
  };

  export type LocationScalarFieldEnum = (typeof LocationScalarFieldEnum)[keyof typeof LocationScalarFieldEnum]


  export const WeatherLogScalarFieldEnum: {
    id: 'id',
    locationId: 'locationId',
    temperature: 'temperature',
    humidity: 'humidity',
    windSpeed: 'windSpeed',
    weatherCondition: 'weatherCondition',
    waveHeight: 'waveHeight',
    recordedAt: 'recordedAt',
    source: 'source',
    createdAt: 'createdAt',
    dataType: 'dataType',
    provider: 'provider',
    issuedAt: 'issuedAt',
    validAt: 'validAt',
    fetchedAt: 'fetchedAt'
  };

  export type WeatherLogScalarFieldEnum = (typeof WeatherLogScalarFieldEnum)[keyof typeof WeatherLogScalarFieldEnum]


  export const BMKGAreaScalarFieldEnum: {
    id: 'id',
    adm1: 'adm1',
    adm2: 'adm2',
    adm3: 'adm3',
    adm4: 'adm4',
    province: 'province',
    regency: 'regency',
    district: 'district',
    village: 'village'
  };

  export type BMKGAreaScalarFieldEnum = (typeof BMKGAreaScalarFieldEnum)[keyof typeof BMKGAreaScalarFieldEnum]


  export const MarineAreaScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    noSurat: 'noSurat',
    namaPrakirawan: 'namaPrakirawan',
    namaStasiun: 'namaStasiun',
    alamatStasiun: 'alamatStasiun',
    telpStasiun: 'telpStasiun',
    emailStasiun: 'emailStasiun',
    issued: 'issued',
    validFrom: 'validFrom',
    validTo: 'validTo',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MarineAreaScalarFieldEnum = (typeof MarineAreaScalarFieldEnum)[keyof typeof MarineAreaScalarFieldEnum]


  export const MarineForecastScalarFieldEnum: {
    id: 'id',
    areaId: 'areaId',
    time: 'time',
    weather: 'weather',
    tempAvg: 'tempAvg',
    rhAvg: 'rhAvg',
    windFrom: 'windFrom',
    windSpeed: 'windSpeed',
    windGust: 'windGust',
    waveCat: 'waveCat',
    waveHeight: 'waveHeight',
    currentTo: 'currentTo',
    currentSpeed: 'currentSpeed',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MarineForecastScalarFieldEnum = (typeof MarineForecastScalarFieldEnum)[keyof typeof MarineForecastScalarFieldEnum]


  export const TourismSiteScalarFieldEnum: {
    id: 'id',
    locationId: 'locationId',
    name: 'name',
    description: 'description',
    category: 'category',
    address: 'address',
    imageUrl: 'imageUrl',
    status: 'status',
    operationalStatus: 'operationalStatus',
    capacityLimit: 'capacityLimit',
    openingTime: 'openingTime',
    closingTime: 'closingTime',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TourismSiteScalarFieldEnum = (typeof TourismSiteScalarFieldEnum)[keyof typeof TourismSiteScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    role: 'role',
    name: 'name',
    email: 'email',
    password: 'password',
    phone: 'phone',
    photo: 'photo',
    isActive: 'isActive',
    emailVerified: 'emailVerified',
    lastLoginAt: 'lastLoginAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'WeatherDataType'
   */
  export type EnumWeatherDataTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WeatherDataType'>
    


  /**
   * Reference to a field of type 'WeatherDataType[]'
   */
  export type ListEnumWeatherDataTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WeatherDataType[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'TourismStatus'
   */
  export type EnumTourismStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TourismStatus'>
    


  /**
   * Reference to a field of type 'TourismStatus[]'
   */
  export type ListEnumTourismStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TourismStatus[]'>
    


  /**
   * Reference to a field of type 'OperationalStatus'
   */
  export type EnumOperationalStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OperationalStatus'>
    


  /**
   * Reference to a field of type 'OperationalStatus[]'
   */
  export type ListEnumOperationalStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OperationalStatus[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    
  /**
   * Deep Input Types
   */


  export type LocationWhereInput = {
    AND?: LocationWhereInput | LocationWhereInput[]
    OR?: LocationWhereInput[]
    NOT?: LocationWhereInput | LocationWhereInput[]
    id?: UuidFilter<"Location"> | string
    address?: StringNullableFilter<"Location"> | string | null
    latitude?: DecimalFilter<"Location"> | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFilter<"Location"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"Location"> | Date | string
    updatedAt?: DateTimeFilter<"Location"> | Date | string
    bmkgAreaCode?: StringNullableFilter<"Location"> | string | null
    bmkgMarineCode?: StringNullableFilter<"Location"> | string | null
    weatherLogs?: WeatherLogListRelationFilter
    tourismSites?: TourismSiteListRelationFilter
  }

  export type LocationOrderByWithRelationInput = {
    id?: SortOrder
    address?: SortOrderInput | SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bmkgAreaCode?: SortOrderInput | SortOrder
    bmkgMarineCode?: SortOrderInput | SortOrder
    weatherLogs?: WeatherLogOrderByRelationAggregateInput
    tourismSites?: TourismSiteOrderByRelationAggregateInput
  }

  export type LocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LocationWhereInput | LocationWhereInput[]
    OR?: LocationWhereInput[]
    NOT?: LocationWhereInput | LocationWhereInput[]
    address?: StringNullableFilter<"Location"> | string | null
    latitude?: DecimalFilter<"Location"> | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFilter<"Location"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"Location"> | Date | string
    updatedAt?: DateTimeFilter<"Location"> | Date | string
    bmkgAreaCode?: StringNullableFilter<"Location"> | string | null
    bmkgMarineCode?: StringNullableFilter<"Location"> | string | null
    weatherLogs?: WeatherLogListRelationFilter
    tourismSites?: TourismSiteListRelationFilter
  }, "id">

  export type LocationOrderByWithAggregationInput = {
    id?: SortOrder
    address?: SortOrderInput | SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bmkgAreaCode?: SortOrderInput | SortOrder
    bmkgMarineCode?: SortOrderInput | SortOrder
    _count?: LocationCountOrderByAggregateInput
    _avg?: LocationAvgOrderByAggregateInput
    _max?: LocationMaxOrderByAggregateInput
    _min?: LocationMinOrderByAggregateInput
    _sum?: LocationSumOrderByAggregateInput
  }

  export type LocationScalarWhereWithAggregatesInput = {
    AND?: LocationScalarWhereWithAggregatesInput | LocationScalarWhereWithAggregatesInput[]
    OR?: LocationScalarWhereWithAggregatesInput[]
    NOT?: LocationScalarWhereWithAggregatesInput | LocationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Location"> | string
    address?: StringNullableWithAggregatesFilter<"Location"> | string | null
    latitude?: DecimalWithAggregatesFilter<"Location"> | Decimal | DecimalJsLike | number | string
    longitude?: DecimalWithAggregatesFilter<"Location"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeWithAggregatesFilter<"Location"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Location"> | Date | string
    bmkgAreaCode?: StringNullableWithAggregatesFilter<"Location"> | string | null
    bmkgMarineCode?: StringNullableWithAggregatesFilter<"Location"> | string | null
  }

  export type WeatherLogWhereInput = {
    AND?: WeatherLogWhereInput | WeatherLogWhereInput[]
    OR?: WeatherLogWhereInput[]
    NOT?: WeatherLogWhereInput | WeatherLogWhereInput[]
    id?: UuidFilter<"WeatherLog"> | string
    locationId?: UuidFilter<"WeatherLog"> | string
    temperature?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    humidity?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    windSpeed?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: StringNullableFilter<"WeatherLog"> | string | null
    waveHeight?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFilter<"WeatherLog"> | Date | string
    source?: StringNullableFilter<"WeatherLog"> | string | null
    createdAt?: DateTimeFilter<"WeatherLog"> | Date | string
    dataType?: EnumWeatherDataTypeFilter<"WeatherLog"> | $Enums.WeatherDataType
    provider?: StringFilter<"WeatherLog"> | string
    issuedAt?: DateTimeNullableFilter<"WeatherLog"> | Date | string | null
    validAt?: DateTimeNullableFilter<"WeatherLog"> | Date | string | null
    fetchedAt?: DateTimeFilter<"WeatherLog"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }

  export type WeatherLogOrderByWithRelationInput = {
    id?: SortOrder
    locationId?: SortOrder
    temperature?: SortOrderInput | SortOrder
    humidity?: SortOrderInput | SortOrder
    windSpeed?: SortOrderInput | SortOrder
    weatherCondition?: SortOrderInput | SortOrder
    waveHeight?: SortOrderInput | SortOrder
    recordedAt?: SortOrder
    source?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    dataType?: SortOrder
    provider?: SortOrder
    issuedAt?: SortOrderInput | SortOrder
    validAt?: SortOrderInput | SortOrder
    fetchedAt?: SortOrder
    location?: LocationOrderByWithRelationInput
  }

  export type WeatherLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WeatherLogWhereInput | WeatherLogWhereInput[]
    OR?: WeatherLogWhereInput[]
    NOT?: WeatherLogWhereInput | WeatherLogWhereInput[]
    locationId?: UuidFilter<"WeatherLog"> | string
    temperature?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    humidity?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    windSpeed?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: StringNullableFilter<"WeatherLog"> | string | null
    waveHeight?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFilter<"WeatherLog"> | Date | string
    source?: StringNullableFilter<"WeatherLog"> | string | null
    createdAt?: DateTimeFilter<"WeatherLog"> | Date | string
    dataType?: EnumWeatherDataTypeFilter<"WeatherLog"> | $Enums.WeatherDataType
    provider?: StringFilter<"WeatherLog"> | string
    issuedAt?: DateTimeNullableFilter<"WeatherLog"> | Date | string | null
    validAt?: DateTimeNullableFilter<"WeatherLog"> | Date | string | null
    fetchedAt?: DateTimeFilter<"WeatherLog"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }, "id">

  export type WeatherLogOrderByWithAggregationInput = {
    id?: SortOrder
    locationId?: SortOrder
    temperature?: SortOrderInput | SortOrder
    humidity?: SortOrderInput | SortOrder
    windSpeed?: SortOrderInput | SortOrder
    weatherCondition?: SortOrderInput | SortOrder
    waveHeight?: SortOrderInput | SortOrder
    recordedAt?: SortOrder
    source?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    dataType?: SortOrder
    provider?: SortOrder
    issuedAt?: SortOrderInput | SortOrder
    validAt?: SortOrderInput | SortOrder
    fetchedAt?: SortOrder
    _count?: WeatherLogCountOrderByAggregateInput
    _avg?: WeatherLogAvgOrderByAggregateInput
    _max?: WeatherLogMaxOrderByAggregateInput
    _min?: WeatherLogMinOrderByAggregateInput
    _sum?: WeatherLogSumOrderByAggregateInput
  }

  export type WeatherLogScalarWhereWithAggregatesInput = {
    AND?: WeatherLogScalarWhereWithAggregatesInput | WeatherLogScalarWhereWithAggregatesInput[]
    OR?: WeatherLogScalarWhereWithAggregatesInput[]
    NOT?: WeatherLogScalarWhereWithAggregatesInput | WeatherLogScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"WeatherLog"> | string
    locationId?: UuidWithAggregatesFilter<"WeatherLog"> | string
    temperature?: DecimalNullableWithAggregatesFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    humidity?: DecimalNullableWithAggregatesFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    windSpeed?: DecimalNullableWithAggregatesFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: StringNullableWithAggregatesFilter<"WeatherLog"> | string | null
    waveHeight?: DecimalNullableWithAggregatesFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeWithAggregatesFilter<"WeatherLog"> | Date | string
    source?: StringNullableWithAggregatesFilter<"WeatherLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WeatherLog"> | Date | string
    dataType?: EnumWeatherDataTypeWithAggregatesFilter<"WeatherLog"> | $Enums.WeatherDataType
    provider?: StringWithAggregatesFilter<"WeatherLog"> | string
    issuedAt?: DateTimeNullableWithAggregatesFilter<"WeatherLog"> | Date | string | null
    validAt?: DateTimeNullableWithAggregatesFilter<"WeatherLog"> | Date | string | null
    fetchedAt?: DateTimeWithAggregatesFilter<"WeatherLog"> | Date | string
  }

  export type BMKGAreaWhereInput = {
    AND?: BMKGAreaWhereInput | BMKGAreaWhereInput[]
    OR?: BMKGAreaWhereInput[]
    NOT?: BMKGAreaWhereInput | BMKGAreaWhereInput[]
    id?: UuidFilter<"BMKGArea"> | string
    adm1?: StringFilter<"BMKGArea"> | string
    adm2?: StringFilter<"BMKGArea"> | string
    adm3?: StringFilter<"BMKGArea"> | string
    adm4?: StringFilter<"BMKGArea"> | string
    province?: StringFilter<"BMKGArea"> | string
    regency?: StringFilter<"BMKGArea"> | string
    district?: StringFilter<"BMKGArea"> | string
    village?: StringFilter<"BMKGArea"> | string
  }

  export type BMKGAreaOrderByWithRelationInput = {
    id?: SortOrder
    adm1?: SortOrder
    adm2?: SortOrder
    adm3?: SortOrder
    adm4?: SortOrder
    province?: SortOrder
    regency?: SortOrder
    district?: SortOrder
    village?: SortOrder
  }

  export type BMKGAreaWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    adm4?: string
    AND?: BMKGAreaWhereInput | BMKGAreaWhereInput[]
    OR?: BMKGAreaWhereInput[]
    NOT?: BMKGAreaWhereInput | BMKGAreaWhereInput[]
    adm1?: StringFilter<"BMKGArea"> | string
    adm2?: StringFilter<"BMKGArea"> | string
    adm3?: StringFilter<"BMKGArea"> | string
    province?: StringFilter<"BMKGArea"> | string
    regency?: StringFilter<"BMKGArea"> | string
    district?: StringFilter<"BMKGArea"> | string
    village?: StringFilter<"BMKGArea"> | string
  }, "id" | "adm4">

  export type BMKGAreaOrderByWithAggregationInput = {
    id?: SortOrder
    adm1?: SortOrder
    adm2?: SortOrder
    adm3?: SortOrder
    adm4?: SortOrder
    province?: SortOrder
    regency?: SortOrder
    district?: SortOrder
    village?: SortOrder
    _count?: BMKGAreaCountOrderByAggregateInput
    _max?: BMKGAreaMaxOrderByAggregateInput
    _min?: BMKGAreaMinOrderByAggregateInput
  }

  export type BMKGAreaScalarWhereWithAggregatesInput = {
    AND?: BMKGAreaScalarWhereWithAggregatesInput | BMKGAreaScalarWhereWithAggregatesInput[]
    OR?: BMKGAreaScalarWhereWithAggregatesInput[]
    NOT?: BMKGAreaScalarWhereWithAggregatesInput | BMKGAreaScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"BMKGArea"> | string
    adm1?: StringWithAggregatesFilter<"BMKGArea"> | string
    adm2?: StringWithAggregatesFilter<"BMKGArea"> | string
    adm3?: StringWithAggregatesFilter<"BMKGArea"> | string
    adm4?: StringWithAggregatesFilter<"BMKGArea"> | string
    province?: StringWithAggregatesFilter<"BMKGArea"> | string
    regency?: StringWithAggregatesFilter<"BMKGArea"> | string
    district?: StringWithAggregatesFilter<"BMKGArea"> | string
    village?: StringWithAggregatesFilter<"BMKGArea"> | string
  }

  export type MarineAreaWhereInput = {
    AND?: MarineAreaWhereInput | MarineAreaWhereInput[]
    OR?: MarineAreaWhereInput[]
    NOT?: MarineAreaWhereInput | MarineAreaWhereInput[]
    id?: IntFilter<"MarineArea"> | number
    code?: StringFilter<"MarineArea"> | string
    name?: StringFilter<"MarineArea"> | string
    noSurat?: StringNullableFilter<"MarineArea"> | string | null
    namaPrakirawan?: StringNullableFilter<"MarineArea"> | string | null
    namaStasiun?: StringNullableFilter<"MarineArea"> | string | null
    alamatStasiun?: StringNullableFilter<"MarineArea"> | string | null
    telpStasiun?: StringNullableFilter<"MarineArea"> | string | null
    emailStasiun?: StringNullableFilter<"MarineArea"> | string | null
    issued?: DateTimeNullableFilter<"MarineArea"> | Date | string | null
    validFrom?: DateTimeNullableFilter<"MarineArea"> | Date | string | null
    validTo?: DateTimeNullableFilter<"MarineArea"> | Date | string | null
    createdAt?: DateTimeFilter<"MarineArea"> | Date | string
    updatedAt?: DateTimeFilter<"MarineArea"> | Date | string
    forecasts?: MarineForecastListRelationFilter
  }

  export type MarineAreaOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    noSurat?: SortOrderInput | SortOrder
    namaPrakirawan?: SortOrderInput | SortOrder
    namaStasiun?: SortOrderInput | SortOrder
    alamatStasiun?: SortOrderInput | SortOrder
    telpStasiun?: SortOrderInput | SortOrder
    emailStasiun?: SortOrderInput | SortOrder
    issued?: SortOrderInput | SortOrder
    validFrom?: SortOrderInput | SortOrder
    validTo?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    forecasts?: MarineForecastOrderByRelationAggregateInput
  }

  export type MarineAreaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: MarineAreaWhereInput | MarineAreaWhereInput[]
    OR?: MarineAreaWhereInput[]
    NOT?: MarineAreaWhereInput | MarineAreaWhereInput[]
    name?: StringFilter<"MarineArea"> | string
    noSurat?: StringNullableFilter<"MarineArea"> | string | null
    namaPrakirawan?: StringNullableFilter<"MarineArea"> | string | null
    namaStasiun?: StringNullableFilter<"MarineArea"> | string | null
    alamatStasiun?: StringNullableFilter<"MarineArea"> | string | null
    telpStasiun?: StringNullableFilter<"MarineArea"> | string | null
    emailStasiun?: StringNullableFilter<"MarineArea"> | string | null
    issued?: DateTimeNullableFilter<"MarineArea"> | Date | string | null
    validFrom?: DateTimeNullableFilter<"MarineArea"> | Date | string | null
    validTo?: DateTimeNullableFilter<"MarineArea"> | Date | string | null
    createdAt?: DateTimeFilter<"MarineArea"> | Date | string
    updatedAt?: DateTimeFilter<"MarineArea"> | Date | string
    forecasts?: MarineForecastListRelationFilter
  }, "id" | "code">

  export type MarineAreaOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    noSurat?: SortOrderInput | SortOrder
    namaPrakirawan?: SortOrderInput | SortOrder
    namaStasiun?: SortOrderInput | SortOrder
    alamatStasiun?: SortOrderInput | SortOrder
    telpStasiun?: SortOrderInput | SortOrder
    emailStasiun?: SortOrderInput | SortOrder
    issued?: SortOrderInput | SortOrder
    validFrom?: SortOrderInput | SortOrder
    validTo?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MarineAreaCountOrderByAggregateInput
    _avg?: MarineAreaAvgOrderByAggregateInput
    _max?: MarineAreaMaxOrderByAggregateInput
    _min?: MarineAreaMinOrderByAggregateInput
    _sum?: MarineAreaSumOrderByAggregateInput
  }

  export type MarineAreaScalarWhereWithAggregatesInput = {
    AND?: MarineAreaScalarWhereWithAggregatesInput | MarineAreaScalarWhereWithAggregatesInput[]
    OR?: MarineAreaScalarWhereWithAggregatesInput[]
    NOT?: MarineAreaScalarWhereWithAggregatesInput | MarineAreaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MarineArea"> | number
    code?: StringWithAggregatesFilter<"MarineArea"> | string
    name?: StringWithAggregatesFilter<"MarineArea"> | string
    noSurat?: StringNullableWithAggregatesFilter<"MarineArea"> | string | null
    namaPrakirawan?: StringNullableWithAggregatesFilter<"MarineArea"> | string | null
    namaStasiun?: StringNullableWithAggregatesFilter<"MarineArea"> | string | null
    alamatStasiun?: StringNullableWithAggregatesFilter<"MarineArea"> | string | null
    telpStasiun?: StringNullableWithAggregatesFilter<"MarineArea"> | string | null
    emailStasiun?: StringNullableWithAggregatesFilter<"MarineArea"> | string | null
    issued?: DateTimeNullableWithAggregatesFilter<"MarineArea"> | Date | string | null
    validFrom?: DateTimeNullableWithAggregatesFilter<"MarineArea"> | Date | string | null
    validTo?: DateTimeNullableWithAggregatesFilter<"MarineArea"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"MarineArea"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MarineArea"> | Date | string
  }

  export type MarineForecastWhereInput = {
    AND?: MarineForecastWhereInput | MarineForecastWhereInput[]
    OR?: MarineForecastWhereInput[]
    NOT?: MarineForecastWhereInput | MarineForecastWhereInput[]
    id?: IntFilter<"MarineForecast"> | number
    areaId?: IntFilter<"MarineForecast"> | number
    time?: DateTimeFilter<"MarineForecast"> | Date | string
    weather?: StringNullableFilter<"MarineForecast"> | string | null
    tempAvg?: FloatNullableFilter<"MarineForecast"> | number | null
    rhAvg?: FloatNullableFilter<"MarineForecast"> | number | null
    windFrom?: StringNullableFilter<"MarineForecast"> | string | null
    windSpeed?: FloatNullableFilter<"MarineForecast"> | number | null
    windGust?: FloatNullableFilter<"MarineForecast"> | number | null
    waveCat?: StringNullableFilter<"MarineForecast"> | string | null
    waveHeight?: FloatNullableFilter<"MarineForecast"> | number | null
    currentTo?: StringNullableFilter<"MarineForecast"> | string | null
    currentSpeed?: FloatNullableFilter<"MarineForecast"> | number | null
    createdAt?: DateTimeFilter<"MarineForecast"> | Date | string
    updatedAt?: DateTimeFilter<"MarineForecast"> | Date | string
    area?: XOR<MarineAreaScalarRelationFilter, MarineAreaWhereInput>
  }

  export type MarineForecastOrderByWithRelationInput = {
    id?: SortOrder
    areaId?: SortOrder
    time?: SortOrder
    weather?: SortOrderInput | SortOrder
    tempAvg?: SortOrderInput | SortOrder
    rhAvg?: SortOrderInput | SortOrder
    windFrom?: SortOrderInput | SortOrder
    windSpeed?: SortOrderInput | SortOrder
    windGust?: SortOrderInput | SortOrder
    waveCat?: SortOrderInput | SortOrder
    waveHeight?: SortOrderInput | SortOrder
    currentTo?: SortOrderInput | SortOrder
    currentSpeed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    area?: MarineAreaOrderByWithRelationInput
  }

  export type MarineForecastWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    areaId_time?: MarineForecastAreaIdTimeCompoundUniqueInput
    AND?: MarineForecastWhereInput | MarineForecastWhereInput[]
    OR?: MarineForecastWhereInput[]
    NOT?: MarineForecastWhereInput | MarineForecastWhereInput[]
    areaId?: IntFilter<"MarineForecast"> | number
    time?: DateTimeFilter<"MarineForecast"> | Date | string
    weather?: StringNullableFilter<"MarineForecast"> | string | null
    tempAvg?: FloatNullableFilter<"MarineForecast"> | number | null
    rhAvg?: FloatNullableFilter<"MarineForecast"> | number | null
    windFrom?: StringNullableFilter<"MarineForecast"> | string | null
    windSpeed?: FloatNullableFilter<"MarineForecast"> | number | null
    windGust?: FloatNullableFilter<"MarineForecast"> | number | null
    waveCat?: StringNullableFilter<"MarineForecast"> | string | null
    waveHeight?: FloatNullableFilter<"MarineForecast"> | number | null
    currentTo?: StringNullableFilter<"MarineForecast"> | string | null
    currentSpeed?: FloatNullableFilter<"MarineForecast"> | number | null
    createdAt?: DateTimeFilter<"MarineForecast"> | Date | string
    updatedAt?: DateTimeFilter<"MarineForecast"> | Date | string
    area?: XOR<MarineAreaScalarRelationFilter, MarineAreaWhereInput>
  }, "id" | "areaId_time">

  export type MarineForecastOrderByWithAggregationInput = {
    id?: SortOrder
    areaId?: SortOrder
    time?: SortOrder
    weather?: SortOrderInput | SortOrder
    tempAvg?: SortOrderInput | SortOrder
    rhAvg?: SortOrderInput | SortOrder
    windFrom?: SortOrderInput | SortOrder
    windSpeed?: SortOrderInput | SortOrder
    windGust?: SortOrderInput | SortOrder
    waveCat?: SortOrderInput | SortOrder
    waveHeight?: SortOrderInput | SortOrder
    currentTo?: SortOrderInput | SortOrder
    currentSpeed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MarineForecastCountOrderByAggregateInput
    _avg?: MarineForecastAvgOrderByAggregateInput
    _max?: MarineForecastMaxOrderByAggregateInput
    _min?: MarineForecastMinOrderByAggregateInput
    _sum?: MarineForecastSumOrderByAggregateInput
  }

  export type MarineForecastScalarWhereWithAggregatesInput = {
    AND?: MarineForecastScalarWhereWithAggregatesInput | MarineForecastScalarWhereWithAggregatesInput[]
    OR?: MarineForecastScalarWhereWithAggregatesInput[]
    NOT?: MarineForecastScalarWhereWithAggregatesInput | MarineForecastScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MarineForecast"> | number
    areaId?: IntWithAggregatesFilter<"MarineForecast"> | number
    time?: DateTimeWithAggregatesFilter<"MarineForecast"> | Date | string
    weather?: StringNullableWithAggregatesFilter<"MarineForecast"> | string | null
    tempAvg?: FloatNullableWithAggregatesFilter<"MarineForecast"> | number | null
    rhAvg?: FloatNullableWithAggregatesFilter<"MarineForecast"> | number | null
    windFrom?: StringNullableWithAggregatesFilter<"MarineForecast"> | string | null
    windSpeed?: FloatNullableWithAggregatesFilter<"MarineForecast"> | number | null
    windGust?: FloatNullableWithAggregatesFilter<"MarineForecast"> | number | null
    waveCat?: StringNullableWithAggregatesFilter<"MarineForecast"> | string | null
    waveHeight?: FloatNullableWithAggregatesFilter<"MarineForecast"> | number | null
    currentTo?: StringNullableWithAggregatesFilter<"MarineForecast"> | string | null
    currentSpeed?: FloatNullableWithAggregatesFilter<"MarineForecast"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"MarineForecast"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MarineForecast"> | Date | string
  }

  export type TourismSiteWhereInput = {
    AND?: TourismSiteWhereInput | TourismSiteWhereInput[]
    OR?: TourismSiteWhereInput[]
    NOT?: TourismSiteWhereInput | TourismSiteWhereInput[]
    id?: UuidFilter<"TourismSite"> | string
    locationId?: UuidFilter<"TourismSite"> | string
    name?: StringFilter<"TourismSite"> | string
    description?: StringNullableFilter<"TourismSite"> | string | null
    category?: StringFilter<"TourismSite"> | string
    address?: StringNullableFilter<"TourismSite"> | string | null
    imageUrl?: StringNullableFilter<"TourismSite"> | string | null
    status?: EnumTourismStatusFilter<"TourismSite"> | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFilter<"TourismSite"> | $Enums.OperationalStatus
    capacityLimit?: IntNullableFilter<"TourismSite"> | number | null
    openingTime?: DateTimeNullableFilter<"TourismSite"> | Date | string | null
    closingTime?: DateTimeNullableFilter<"TourismSite"> | Date | string | null
    createdAt?: DateTimeFilter<"TourismSite"> | Date | string
    updatedAt?: DateTimeFilter<"TourismSite"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }

  export type TourismSiteOrderByWithRelationInput = {
    id?: SortOrder
    locationId?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    category?: SortOrder
    address?: SortOrderInput | SortOrder
    imageUrl?: SortOrderInput | SortOrder
    status?: SortOrder
    operationalStatus?: SortOrder
    capacityLimit?: SortOrderInput | SortOrder
    openingTime?: SortOrderInput | SortOrder
    closingTime?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    location?: LocationOrderByWithRelationInput
  }

  export type TourismSiteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TourismSiteWhereInput | TourismSiteWhereInput[]
    OR?: TourismSiteWhereInput[]
    NOT?: TourismSiteWhereInput | TourismSiteWhereInput[]
    locationId?: UuidFilter<"TourismSite"> | string
    name?: StringFilter<"TourismSite"> | string
    description?: StringNullableFilter<"TourismSite"> | string | null
    category?: StringFilter<"TourismSite"> | string
    address?: StringNullableFilter<"TourismSite"> | string | null
    imageUrl?: StringNullableFilter<"TourismSite"> | string | null
    status?: EnumTourismStatusFilter<"TourismSite"> | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFilter<"TourismSite"> | $Enums.OperationalStatus
    capacityLimit?: IntNullableFilter<"TourismSite"> | number | null
    openingTime?: DateTimeNullableFilter<"TourismSite"> | Date | string | null
    closingTime?: DateTimeNullableFilter<"TourismSite"> | Date | string | null
    createdAt?: DateTimeFilter<"TourismSite"> | Date | string
    updatedAt?: DateTimeFilter<"TourismSite"> | Date | string
    location?: XOR<LocationScalarRelationFilter, LocationWhereInput>
  }, "id">

  export type TourismSiteOrderByWithAggregationInput = {
    id?: SortOrder
    locationId?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    category?: SortOrder
    address?: SortOrderInput | SortOrder
    imageUrl?: SortOrderInput | SortOrder
    status?: SortOrder
    operationalStatus?: SortOrder
    capacityLimit?: SortOrderInput | SortOrder
    openingTime?: SortOrderInput | SortOrder
    closingTime?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TourismSiteCountOrderByAggregateInput
    _avg?: TourismSiteAvgOrderByAggregateInput
    _max?: TourismSiteMaxOrderByAggregateInput
    _min?: TourismSiteMinOrderByAggregateInput
    _sum?: TourismSiteSumOrderByAggregateInput
  }

  export type TourismSiteScalarWhereWithAggregatesInput = {
    AND?: TourismSiteScalarWhereWithAggregatesInput | TourismSiteScalarWhereWithAggregatesInput[]
    OR?: TourismSiteScalarWhereWithAggregatesInput[]
    NOT?: TourismSiteScalarWhereWithAggregatesInput | TourismSiteScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"TourismSite"> | string
    locationId?: UuidWithAggregatesFilter<"TourismSite"> | string
    name?: StringWithAggregatesFilter<"TourismSite"> | string
    description?: StringNullableWithAggregatesFilter<"TourismSite"> | string | null
    category?: StringWithAggregatesFilter<"TourismSite"> | string
    address?: StringNullableWithAggregatesFilter<"TourismSite"> | string | null
    imageUrl?: StringNullableWithAggregatesFilter<"TourismSite"> | string | null
    status?: EnumTourismStatusWithAggregatesFilter<"TourismSite"> | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusWithAggregatesFilter<"TourismSite"> | $Enums.OperationalStatus
    capacityLimit?: IntNullableWithAggregatesFilter<"TourismSite"> | number | null
    openingTime?: DateTimeNullableWithAggregatesFilter<"TourismSite"> | Date | string | null
    closingTime?: DateTimeNullableWithAggregatesFilter<"TourismSite"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"TourismSite"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TourismSite"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    photo?: StringNullableFilter<"User"> | string | null
    isActive?: BoolFilter<"User"> | boolean
    emailVerified?: BoolFilter<"User"> | boolean
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    createdBy?: StringNullableFilter<"User"> | string | null
    updatedBy?: StringNullableFilter<"User"> | string | null
    creator?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    createdUsers?: UserListRelationFilter
    updater?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    updatedUsers?: UserListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    role?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrderInput | SortOrder
    photo?: SortOrderInput | SortOrder
    isActive?: SortOrder
    emailVerified?: SortOrder
    lastLoginAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    creator?: UserOrderByWithRelationInput
    createdUsers?: UserOrderByRelationAggregateInput
    updater?: UserOrderByWithRelationInput
    updatedUsers?: UserOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    phone?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    photo?: StringNullableFilter<"User"> | string | null
    isActive?: BoolFilter<"User"> | boolean
    emailVerified?: BoolFilter<"User"> | boolean
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    createdBy?: StringNullableFilter<"User"> | string | null
    updatedBy?: StringNullableFilter<"User"> | string | null
    creator?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    createdUsers?: UserListRelationFilter
    updater?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    updatedUsers?: UserListRelationFilter
  }, "id" | "email" | "phone">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    role?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrderInput | SortOrder
    photo?: SortOrderInput | SortOrder
    isActive?: SortOrder
    emailVerified?: SortOrder
    lastLoginAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    phone?: StringNullableWithAggregatesFilter<"User"> | string | null
    photo?: StringNullableWithAggregatesFilter<"User"> | string | null
    isActive?: BoolWithAggregatesFilter<"User"> | boolean
    emailVerified?: BoolWithAggregatesFilter<"User"> | boolean
    lastLoginAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    createdBy?: StringNullableWithAggregatesFilter<"User"> | string | null
    updatedBy?: StringNullableWithAggregatesFilter<"User"> | string | null
  }

  export type LocationCreateInput = {
    id?: string
    address?: string | null
    latitude: Decimal | DecimalJsLike | number | string
    longitude: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    bmkgAreaCode?: string | null
    bmkgMarineCode?: string | null
    weatherLogs?: WeatherLogCreateNestedManyWithoutLocationInput
    tourismSites?: TourismSiteCreateNestedManyWithoutLocationInput
  }

  export type LocationUncheckedCreateInput = {
    id?: string
    address?: string | null
    latitude: Decimal | DecimalJsLike | number | string
    longitude: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    bmkgAreaCode?: string | null
    bmkgMarineCode?: string | null
    weatherLogs?: WeatherLogUncheckedCreateNestedManyWithoutLocationInput
    tourismSites?: TourismSiteUncheckedCreateNestedManyWithoutLocationInput
  }

  export type LocationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bmkgAreaCode?: NullableStringFieldUpdateOperationsInput | string | null
    bmkgMarineCode?: NullableStringFieldUpdateOperationsInput | string | null
    weatherLogs?: WeatherLogUpdateManyWithoutLocationNestedInput
    tourismSites?: TourismSiteUpdateManyWithoutLocationNestedInput
  }

  export type LocationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bmkgAreaCode?: NullableStringFieldUpdateOperationsInput | string | null
    bmkgMarineCode?: NullableStringFieldUpdateOperationsInput | string | null
    weatherLogs?: WeatherLogUncheckedUpdateManyWithoutLocationNestedInput
    tourismSites?: TourismSiteUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type LocationCreateManyInput = {
    id?: string
    address?: string | null
    latitude: Decimal | DecimalJsLike | number | string
    longitude: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    bmkgAreaCode?: string | null
    bmkgMarineCode?: string | null
  }

  export type LocationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bmkgAreaCode?: NullableStringFieldUpdateOperationsInput | string | null
    bmkgMarineCode?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type LocationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bmkgAreaCode?: NullableStringFieldUpdateOperationsInput | string | null
    bmkgMarineCode?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WeatherLogCreateInput = {
    id?: string
    temperature?: Decimal | DecimalJsLike | number | string | null
    humidity?: Decimal | DecimalJsLike | number | string | null
    windSpeed?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    waveHeight?: Decimal | DecimalJsLike | number | string | null
    recordedAt: Date | string
    source?: string | null
    createdAt?: Date | string
    dataType?: $Enums.WeatherDataType
    provider: string
    issuedAt?: Date | string | null
    validAt?: Date | string | null
    fetchedAt?: Date | string
    location: LocationCreateNestedOneWithoutWeatherLogsInput
  }

  export type WeatherLogUncheckedCreateInput = {
    id?: string
    locationId: string
    temperature?: Decimal | DecimalJsLike | number | string | null
    humidity?: Decimal | DecimalJsLike | number | string | null
    windSpeed?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    waveHeight?: Decimal | DecimalJsLike | number | string | null
    recordedAt: Date | string
    source?: string | null
    createdAt?: Date | string
    dataType?: $Enums.WeatherDataType
    provider: string
    issuedAt?: Date | string | null
    validAt?: Date | string | null
    fetchedAt?: Date | string
  }

  export type WeatherLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    humidity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    windSpeed?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dataType?: EnumWeatherDataTypeFieldUpdateOperationsInput | $Enums.WeatherDataType
    provider?: StringFieldUpdateOperationsInput | string
    issuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fetchedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutWeatherLogsNestedInput
  }

  export type WeatherLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    humidity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    windSpeed?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dataType?: EnumWeatherDataTypeFieldUpdateOperationsInput | $Enums.WeatherDataType
    provider?: StringFieldUpdateOperationsInput | string
    issuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fetchedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WeatherLogCreateManyInput = {
    id?: string
    locationId: string
    temperature?: Decimal | DecimalJsLike | number | string | null
    humidity?: Decimal | DecimalJsLike | number | string | null
    windSpeed?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    waveHeight?: Decimal | DecimalJsLike | number | string | null
    recordedAt: Date | string
    source?: string | null
    createdAt?: Date | string
    dataType?: $Enums.WeatherDataType
    provider: string
    issuedAt?: Date | string | null
    validAt?: Date | string | null
    fetchedAt?: Date | string
  }

  export type WeatherLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    humidity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    windSpeed?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dataType?: EnumWeatherDataTypeFieldUpdateOperationsInput | $Enums.WeatherDataType
    provider?: StringFieldUpdateOperationsInput | string
    issuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fetchedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WeatherLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    humidity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    windSpeed?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dataType?: EnumWeatherDataTypeFieldUpdateOperationsInput | $Enums.WeatherDataType
    provider?: StringFieldUpdateOperationsInput | string
    issuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fetchedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BMKGAreaCreateInput = {
    id?: string
    adm1: string
    adm2: string
    adm3: string
    adm4: string
    province: string
    regency: string
    district: string
    village: string
  }

  export type BMKGAreaUncheckedCreateInput = {
    id?: string
    adm1: string
    adm2: string
    adm3: string
    adm4: string
    province: string
    regency: string
    district: string
    village: string
  }

  export type BMKGAreaUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    adm1?: StringFieldUpdateOperationsInput | string
    adm2?: StringFieldUpdateOperationsInput | string
    adm3?: StringFieldUpdateOperationsInput | string
    adm4?: StringFieldUpdateOperationsInput | string
    province?: StringFieldUpdateOperationsInput | string
    regency?: StringFieldUpdateOperationsInput | string
    district?: StringFieldUpdateOperationsInput | string
    village?: StringFieldUpdateOperationsInput | string
  }

  export type BMKGAreaUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    adm1?: StringFieldUpdateOperationsInput | string
    adm2?: StringFieldUpdateOperationsInput | string
    adm3?: StringFieldUpdateOperationsInput | string
    adm4?: StringFieldUpdateOperationsInput | string
    province?: StringFieldUpdateOperationsInput | string
    regency?: StringFieldUpdateOperationsInput | string
    district?: StringFieldUpdateOperationsInput | string
    village?: StringFieldUpdateOperationsInput | string
  }

  export type BMKGAreaCreateManyInput = {
    id?: string
    adm1: string
    adm2: string
    adm3: string
    adm4: string
    province: string
    regency: string
    district: string
    village: string
  }

  export type BMKGAreaUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    adm1?: StringFieldUpdateOperationsInput | string
    adm2?: StringFieldUpdateOperationsInput | string
    adm3?: StringFieldUpdateOperationsInput | string
    adm4?: StringFieldUpdateOperationsInput | string
    province?: StringFieldUpdateOperationsInput | string
    regency?: StringFieldUpdateOperationsInput | string
    district?: StringFieldUpdateOperationsInput | string
    village?: StringFieldUpdateOperationsInput | string
  }

  export type BMKGAreaUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    adm1?: StringFieldUpdateOperationsInput | string
    adm2?: StringFieldUpdateOperationsInput | string
    adm3?: StringFieldUpdateOperationsInput | string
    adm4?: StringFieldUpdateOperationsInput | string
    province?: StringFieldUpdateOperationsInput | string
    regency?: StringFieldUpdateOperationsInput | string
    district?: StringFieldUpdateOperationsInput | string
    village?: StringFieldUpdateOperationsInput | string
  }

  export type MarineAreaCreateInput = {
    code: string
    name: string
    noSurat?: string | null
    namaPrakirawan?: string | null
    namaStasiun?: string | null
    alamatStasiun?: string | null
    telpStasiun?: string | null
    emailStasiun?: string | null
    issued?: Date | string | null
    validFrom?: Date | string | null
    validTo?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    forecasts?: MarineForecastCreateNestedManyWithoutAreaInput
  }

  export type MarineAreaUncheckedCreateInput = {
    id?: number
    code: string
    name: string
    noSurat?: string | null
    namaPrakirawan?: string | null
    namaStasiun?: string | null
    alamatStasiun?: string | null
    telpStasiun?: string | null
    emailStasiun?: string | null
    issued?: Date | string | null
    validFrom?: Date | string | null
    validTo?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    forecasts?: MarineForecastUncheckedCreateNestedManyWithoutAreaInput
  }

  export type MarineAreaUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    noSurat?: NullableStringFieldUpdateOperationsInput | string | null
    namaPrakirawan?: NullableStringFieldUpdateOperationsInput | string | null
    namaStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    alamatStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    telpStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    emailStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    issued?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validFrom?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    forecasts?: MarineForecastUpdateManyWithoutAreaNestedInput
  }

  export type MarineAreaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    noSurat?: NullableStringFieldUpdateOperationsInput | string | null
    namaPrakirawan?: NullableStringFieldUpdateOperationsInput | string | null
    namaStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    alamatStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    telpStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    emailStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    issued?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validFrom?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    forecasts?: MarineForecastUncheckedUpdateManyWithoutAreaNestedInput
  }

  export type MarineAreaCreateManyInput = {
    id?: number
    code: string
    name: string
    noSurat?: string | null
    namaPrakirawan?: string | null
    namaStasiun?: string | null
    alamatStasiun?: string | null
    telpStasiun?: string | null
    emailStasiun?: string | null
    issued?: Date | string | null
    validFrom?: Date | string | null
    validTo?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MarineAreaUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    noSurat?: NullableStringFieldUpdateOperationsInput | string | null
    namaPrakirawan?: NullableStringFieldUpdateOperationsInput | string | null
    namaStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    alamatStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    telpStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    emailStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    issued?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validFrom?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarineAreaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    noSurat?: NullableStringFieldUpdateOperationsInput | string | null
    namaPrakirawan?: NullableStringFieldUpdateOperationsInput | string | null
    namaStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    alamatStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    telpStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    emailStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    issued?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validFrom?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarineForecastCreateInput = {
    time: Date | string
    weather?: string | null
    tempAvg?: number | null
    rhAvg?: number | null
    windFrom?: string | null
    windSpeed?: number | null
    windGust?: number | null
    waveCat?: string | null
    waveHeight?: number | null
    currentTo?: string | null
    currentSpeed?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    area: MarineAreaCreateNestedOneWithoutForecastsInput
  }

  export type MarineForecastUncheckedCreateInput = {
    id?: number
    areaId: number
    time: Date | string
    weather?: string | null
    tempAvg?: number | null
    rhAvg?: number | null
    windFrom?: string | null
    windSpeed?: number | null
    windGust?: number | null
    waveCat?: string | null
    waveHeight?: number | null
    currentTo?: string | null
    currentSpeed?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MarineForecastUpdateInput = {
    time?: DateTimeFieldUpdateOperationsInput | Date | string
    weather?: NullableStringFieldUpdateOperationsInput | string | null
    tempAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    rhAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    windFrom?: NullableStringFieldUpdateOperationsInput | string | null
    windSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    windGust?: NullableFloatFieldUpdateOperationsInput | number | null
    waveCat?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTo?: NullableStringFieldUpdateOperationsInput | string | null
    currentSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    area?: MarineAreaUpdateOneRequiredWithoutForecastsNestedInput
  }

  export type MarineForecastUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    areaId?: IntFieldUpdateOperationsInput | number
    time?: DateTimeFieldUpdateOperationsInput | Date | string
    weather?: NullableStringFieldUpdateOperationsInput | string | null
    tempAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    rhAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    windFrom?: NullableStringFieldUpdateOperationsInput | string | null
    windSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    windGust?: NullableFloatFieldUpdateOperationsInput | number | null
    waveCat?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTo?: NullableStringFieldUpdateOperationsInput | string | null
    currentSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarineForecastCreateManyInput = {
    id?: number
    areaId: number
    time: Date | string
    weather?: string | null
    tempAvg?: number | null
    rhAvg?: number | null
    windFrom?: string | null
    windSpeed?: number | null
    windGust?: number | null
    waveCat?: string | null
    waveHeight?: number | null
    currentTo?: string | null
    currentSpeed?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MarineForecastUpdateManyMutationInput = {
    time?: DateTimeFieldUpdateOperationsInput | Date | string
    weather?: NullableStringFieldUpdateOperationsInput | string | null
    tempAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    rhAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    windFrom?: NullableStringFieldUpdateOperationsInput | string | null
    windSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    windGust?: NullableFloatFieldUpdateOperationsInput | number | null
    waveCat?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTo?: NullableStringFieldUpdateOperationsInput | string | null
    currentSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarineForecastUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    areaId?: IntFieldUpdateOperationsInput | number
    time?: DateTimeFieldUpdateOperationsInput | Date | string
    weather?: NullableStringFieldUpdateOperationsInput | string | null
    tempAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    rhAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    windFrom?: NullableStringFieldUpdateOperationsInput | string | null
    windSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    windGust?: NullableFloatFieldUpdateOperationsInput | number | null
    waveCat?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTo?: NullableStringFieldUpdateOperationsInput | string | null
    currentSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TourismSiteCreateInput = {
    id?: string
    name: string
    description?: string | null
    category: string
    address?: string | null
    imageUrl?: string | null
    status?: $Enums.TourismStatus
    operationalStatus?: $Enums.OperationalStatus
    capacityLimit?: number | null
    openingTime?: Date | string | null
    closingTime?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    location: LocationCreateNestedOneWithoutTourismSitesInput
  }

  export type TourismSiteUncheckedCreateInput = {
    id?: string
    locationId: string
    name: string
    description?: string | null
    category: string
    address?: string | null
    imageUrl?: string | null
    status?: $Enums.TourismStatus
    operationalStatus?: $Enums.OperationalStatus
    capacityLimit?: number | null
    openingTime?: Date | string | null
    closingTime?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TourismSiteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTourismStatusFieldUpdateOperationsInput | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFieldUpdateOperationsInput | $Enums.OperationalStatus
    capacityLimit?: NullableIntFieldUpdateOperationsInput | number | null
    openingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    location?: LocationUpdateOneRequiredWithoutTourismSitesNestedInput
  }

  export type TourismSiteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTourismStatusFieldUpdateOperationsInput | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFieldUpdateOperationsInput | $Enums.OperationalStatus
    capacityLimit?: NullableIntFieldUpdateOperationsInput | number | null
    openingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TourismSiteCreateManyInput = {
    id?: string
    locationId: string
    name: string
    description?: string | null
    category: string
    address?: string | null
    imageUrl?: string | null
    status?: $Enums.TourismStatus
    operationalStatus?: $Enums.OperationalStatus
    capacityLimit?: number | null
    openingTime?: Date | string | null
    closingTime?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TourismSiteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTourismStatusFieldUpdateOperationsInput | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFieldUpdateOperationsInput | $Enums.OperationalStatus
    capacityLimit?: NullableIntFieldUpdateOperationsInput | number | null
    openingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TourismSiteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    locationId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTourismStatusFieldUpdateOperationsInput | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFieldUpdateOperationsInput | $Enums.OperationalStatus
    capacityLimit?: NullableIntFieldUpdateOperationsInput | number | null
    openingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    creator?: UserCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UserCreateNestedManyWithoutCreatorInput
    updater?: UserCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UserCreateNestedManyWithoutUpdaterInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    createdUsers?: UserUncheckedCreateNestedManyWithoutCreatorInput
    updatedUsers?: UserUncheckedCreateNestedManyWithoutUpdaterInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creator?: UserUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UserUpdateManyWithoutCreatorNestedInput
    updater?: UserUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UserUpdateManyWithoutUpdaterNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdUsers?: UserUncheckedUpdateManyWithoutCreatorNestedInput
    updatedUsers?: UserUncheckedUpdateManyWithoutUpdaterNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type WeatherLogListRelationFilter = {
    every?: WeatherLogWhereInput
    some?: WeatherLogWhereInput
    none?: WeatherLogWhereInput
  }

  export type TourismSiteListRelationFilter = {
    every?: TourismSiteWhereInput
    some?: TourismSiteWhereInput
    none?: TourismSiteWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type WeatherLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TourismSiteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LocationCountOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bmkgAreaCode?: SortOrder
    bmkgMarineCode?: SortOrder
  }

  export type LocationAvgOrderByAggregateInput = {
    latitude?: SortOrder
    longitude?: SortOrder
  }

  export type LocationMaxOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bmkgAreaCode?: SortOrder
    bmkgMarineCode?: SortOrder
  }

  export type LocationMinOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bmkgAreaCode?: SortOrder
    bmkgMarineCode?: SortOrder
  }

  export type LocationSumOrderByAggregateInput = {
    latitude?: SortOrder
    longitude?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type EnumWeatherDataTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.WeatherDataType | EnumWeatherDataTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WeatherDataType[] | ListEnumWeatherDataTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WeatherDataType[] | ListEnumWeatherDataTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWeatherDataTypeFilter<$PrismaModel> | $Enums.WeatherDataType
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type LocationScalarRelationFilter = {
    is?: LocationWhereInput
    isNot?: LocationWhereInput
  }

  export type WeatherLogCountOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    temperature?: SortOrder
    humidity?: SortOrder
    windSpeed?: SortOrder
    weatherCondition?: SortOrder
    waveHeight?: SortOrder
    recordedAt?: SortOrder
    source?: SortOrder
    createdAt?: SortOrder
    dataType?: SortOrder
    provider?: SortOrder
    issuedAt?: SortOrder
    validAt?: SortOrder
    fetchedAt?: SortOrder
  }

  export type WeatherLogAvgOrderByAggregateInput = {
    temperature?: SortOrder
    humidity?: SortOrder
    windSpeed?: SortOrder
    waveHeight?: SortOrder
  }

  export type WeatherLogMaxOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    temperature?: SortOrder
    humidity?: SortOrder
    windSpeed?: SortOrder
    weatherCondition?: SortOrder
    waveHeight?: SortOrder
    recordedAt?: SortOrder
    source?: SortOrder
    createdAt?: SortOrder
    dataType?: SortOrder
    provider?: SortOrder
    issuedAt?: SortOrder
    validAt?: SortOrder
    fetchedAt?: SortOrder
  }

  export type WeatherLogMinOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    temperature?: SortOrder
    humidity?: SortOrder
    windSpeed?: SortOrder
    weatherCondition?: SortOrder
    waveHeight?: SortOrder
    recordedAt?: SortOrder
    source?: SortOrder
    createdAt?: SortOrder
    dataType?: SortOrder
    provider?: SortOrder
    issuedAt?: SortOrder
    validAt?: SortOrder
    fetchedAt?: SortOrder
  }

  export type WeatherLogSumOrderByAggregateInput = {
    temperature?: SortOrder
    humidity?: SortOrder
    windSpeed?: SortOrder
    waveHeight?: SortOrder
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type EnumWeatherDataTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WeatherDataType | EnumWeatherDataTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WeatherDataType[] | ListEnumWeatherDataTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WeatherDataType[] | ListEnumWeatherDataTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWeatherDataTypeWithAggregatesFilter<$PrismaModel> | $Enums.WeatherDataType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWeatherDataTypeFilter<$PrismaModel>
    _max?: NestedEnumWeatherDataTypeFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BMKGAreaCountOrderByAggregateInput = {
    id?: SortOrder
    adm1?: SortOrder
    adm2?: SortOrder
    adm3?: SortOrder
    adm4?: SortOrder
    province?: SortOrder
    regency?: SortOrder
    district?: SortOrder
    village?: SortOrder
  }

  export type BMKGAreaMaxOrderByAggregateInput = {
    id?: SortOrder
    adm1?: SortOrder
    adm2?: SortOrder
    adm3?: SortOrder
    adm4?: SortOrder
    province?: SortOrder
    regency?: SortOrder
    district?: SortOrder
    village?: SortOrder
  }

  export type BMKGAreaMinOrderByAggregateInput = {
    id?: SortOrder
    adm1?: SortOrder
    adm2?: SortOrder
    adm3?: SortOrder
    adm4?: SortOrder
    province?: SortOrder
    regency?: SortOrder
    district?: SortOrder
    village?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type MarineForecastListRelationFilter = {
    every?: MarineForecastWhereInput
    some?: MarineForecastWhereInput
    none?: MarineForecastWhereInput
  }

  export type MarineForecastOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MarineAreaCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    noSurat?: SortOrder
    namaPrakirawan?: SortOrder
    namaStasiun?: SortOrder
    alamatStasiun?: SortOrder
    telpStasiun?: SortOrder
    emailStasiun?: SortOrder
    issued?: SortOrder
    validFrom?: SortOrder
    validTo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MarineAreaAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type MarineAreaMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    noSurat?: SortOrder
    namaPrakirawan?: SortOrder
    namaStasiun?: SortOrder
    alamatStasiun?: SortOrder
    telpStasiun?: SortOrder
    emailStasiun?: SortOrder
    issued?: SortOrder
    validFrom?: SortOrder
    validTo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MarineAreaMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    noSurat?: SortOrder
    namaPrakirawan?: SortOrder
    namaStasiun?: SortOrder
    alamatStasiun?: SortOrder
    telpStasiun?: SortOrder
    emailStasiun?: SortOrder
    issued?: SortOrder
    validFrom?: SortOrder
    validTo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MarineAreaSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type MarineAreaScalarRelationFilter = {
    is?: MarineAreaWhereInput
    isNot?: MarineAreaWhereInput
  }

  export type MarineForecastAreaIdTimeCompoundUniqueInput = {
    areaId: number
    time: Date | string
  }

  export type MarineForecastCountOrderByAggregateInput = {
    id?: SortOrder
    areaId?: SortOrder
    time?: SortOrder
    weather?: SortOrder
    tempAvg?: SortOrder
    rhAvg?: SortOrder
    windFrom?: SortOrder
    windSpeed?: SortOrder
    windGust?: SortOrder
    waveCat?: SortOrder
    waveHeight?: SortOrder
    currentTo?: SortOrder
    currentSpeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MarineForecastAvgOrderByAggregateInput = {
    id?: SortOrder
    areaId?: SortOrder
    tempAvg?: SortOrder
    rhAvg?: SortOrder
    windSpeed?: SortOrder
    windGust?: SortOrder
    waveHeight?: SortOrder
    currentSpeed?: SortOrder
  }

  export type MarineForecastMaxOrderByAggregateInput = {
    id?: SortOrder
    areaId?: SortOrder
    time?: SortOrder
    weather?: SortOrder
    tempAvg?: SortOrder
    rhAvg?: SortOrder
    windFrom?: SortOrder
    windSpeed?: SortOrder
    windGust?: SortOrder
    waveCat?: SortOrder
    waveHeight?: SortOrder
    currentTo?: SortOrder
    currentSpeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MarineForecastMinOrderByAggregateInput = {
    id?: SortOrder
    areaId?: SortOrder
    time?: SortOrder
    weather?: SortOrder
    tempAvg?: SortOrder
    rhAvg?: SortOrder
    windFrom?: SortOrder
    windSpeed?: SortOrder
    windGust?: SortOrder
    waveCat?: SortOrder
    waveHeight?: SortOrder
    currentTo?: SortOrder
    currentSpeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MarineForecastSumOrderByAggregateInput = {
    id?: SortOrder
    areaId?: SortOrder
    tempAvg?: SortOrder
    rhAvg?: SortOrder
    windSpeed?: SortOrder
    windGust?: SortOrder
    waveHeight?: SortOrder
    currentSpeed?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type EnumTourismStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TourismStatus | EnumTourismStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TourismStatus[] | ListEnumTourismStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TourismStatus[] | ListEnumTourismStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTourismStatusFilter<$PrismaModel> | $Enums.TourismStatus
  }

  export type EnumOperationalStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OperationalStatus | EnumOperationalStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OperationalStatus[] | ListEnumOperationalStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OperationalStatus[] | ListEnumOperationalStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOperationalStatusFilter<$PrismaModel> | $Enums.OperationalStatus
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type TourismSiteCountOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    name?: SortOrder
    description?: SortOrder
    category?: SortOrder
    address?: SortOrder
    imageUrl?: SortOrder
    status?: SortOrder
    operationalStatus?: SortOrder
    capacityLimit?: SortOrder
    openingTime?: SortOrder
    closingTime?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TourismSiteAvgOrderByAggregateInput = {
    capacityLimit?: SortOrder
  }

  export type TourismSiteMaxOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    name?: SortOrder
    description?: SortOrder
    category?: SortOrder
    address?: SortOrder
    imageUrl?: SortOrder
    status?: SortOrder
    operationalStatus?: SortOrder
    capacityLimit?: SortOrder
    openingTime?: SortOrder
    closingTime?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TourismSiteMinOrderByAggregateInput = {
    id?: SortOrder
    locationId?: SortOrder
    name?: SortOrder
    description?: SortOrder
    category?: SortOrder
    address?: SortOrder
    imageUrl?: SortOrder
    status?: SortOrder
    operationalStatus?: SortOrder
    capacityLimit?: SortOrder
    openingTime?: SortOrder
    closingTime?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TourismSiteSumOrderByAggregateInput = {
    capacityLimit?: SortOrder
  }

  export type EnumTourismStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TourismStatus | EnumTourismStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TourismStatus[] | ListEnumTourismStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TourismStatus[] | ListEnumTourismStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTourismStatusWithAggregatesFilter<$PrismaModel> | $Enums.TourismStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTourismStatusFilter<$PrismaModel>
    _max?: NestedEnumTourismStatusFilter<$PrismaModel>
  }

  export type EnumOperationalStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OperationalStatus | EnumOperationalStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OperationalStatus[] | ListEnumOperationalStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OperationalStatus[] | ListEnumOperationalStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOperationalStatusWithAggregatesFilter<$PrismaModel> | $Enums.OperationalStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOperationalStatusFilter<$PrismaModel>
    _max?: NestedEnumOperationalStatusFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    role?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    photo?: SortOrder
    isActive?: SortOrder
    emailVerified?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    role?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    photo?: SortOrder
    isActive?: SortOrder
    emailVerified?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    role?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    photo?: SortOrder
    isActive?: SortOrder
    emailVerified?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type WeatherLogCreateNestedManyWithoutLocationInput = {
    create?: XOR<WeatherLogCreateWithoutLocationInput, WeatherLogUncheckedCreateWithoutLocationInput> | WeatherLogCreateWithoutLocationInput[] | WeatherLogUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: WeatherLogCreateOrConnectWithoutLocationInput | WeatherLogCreateOrConnectWithoutLocationInput[]
    createMany?: WeatherLogCreateManyLocationInputEnvelope
    connect?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
  }

  export type TourismSiteCreateNestedManyWithoutLocationInput = {
    create?: XOR<TourismSiteCreateWithoutLocationInput, TourismSiteUncheckedCreateWithoutLocationInput> | TourismSiteCreateWithoutLocationInput[] | TourismSiteUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: TourismSiteCreateOrConnectWithoutLocationInput | TourismSiteCreateOrConnectWithoutLocationInput[]
    createMany?: TourismSiteCreateManyLocationInputEnvelope
    connect?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
  }

  export type WeatherLogUncheckedCreateNestedManyWithoutLocationInput = {
    create?: XOR<WeatherLogCreateWithoutLocationInput, WeatherLogUncheckedCreateWithoutLocationInput> | WeatherLogCreateWithoutLocationInput[] | WeatherLogUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: WeatherLogCreateOrConnectWithoutLocationInput | WeatherLogCreateOrConnectWithoutLocationInput[]
    createMany?: WeatherLogCreateManyLocationInputEnvelope
    connect?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
  }

  export type TourismSiteUncheckedCreateNestedManyWithoutLocationInput = {
    create?: XOR<TourismSiteCreateWithoutLocationInput, TourismSiteUncheckedCreateWithoutLocationInput> | TourismSiteCreateWithoutLocationInput[] | TourismSiteUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: TourismSiteCreateOrConnectWithoutLocationInput | TourismSiteCreateOrConnectWithoutLocationInput[]
    createMany?: TourismSiteCreateManyLocationInputEnvelope
    connect?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type WeatherLogUpdateManyWithoutLocationNestedInput = {
    create?: XOR<WeatherLogCreateWithoutLocationInput, WeatherLogUncheckedCreateWithoutLocationInput> | WeatherLogCreateWithoutLocationInput[] | WeatherLogUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: WeatherLogCreateOrConnectWithoutLocationInput | WeatherLogCreateOrConnectWithoutLocationInput[]
    upsert?: WeatherLogUpsertWithWhereUniqueWithoutLocationInput | WeatherLogUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: WeatherLogCreateManyLocationInputEnvelope
    set?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
    disconnect?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
    delete?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
    connect?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
    update?: WeatherLogUpdateWithWhereUniqueWithoutLocationInput | WeatherLogUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: WeatherLogUpdateManyWithWhereWithoutLocationInput | WeatherLogUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: WeatherLogScalarWhereInput | WeatherLogScalarWhereInput[]
  }

  export type TourismSiteUpdateManyWithoutLocationNestedInput = {
    create?: XOR<TourismSiteCreateWithoutLocationInput, TourismSiteUncheckedCreateWithoutLocationInput> | TourismSiteCreateWithoutLocationInput[] | TourismSiteUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: TourismSiteCreateOrConnectWithoutLocationInput | TourismSiteCreateOrConnectWithoutLocationInput[]
    upsert?: TourismSiteUpsertWithWhereUniqueWithoutLocationInput | TourismSiteUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: TourismSiteCreateManyLocationInputEnvelope
    set?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
    disconnect?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
    delete?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
    connect?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
    update?: TourismSiteUpdateWithWhereUniqueWithoutLocationInput | TourismSiteUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: TourismSiteUpdateManyWithWhereWithoutLocationInput | TourismSiteUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: TourismSiteScalarWhereInput | TourismSiteScalarWhereInput[]
  }

  export type WeatherLogUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<WeatherLogCreateWithoutLocationInput, WeatherLogUncheckedCreateWithoutLocationInput> | WeatherLogCreateWithoutLocationInput[] | WeatherLogUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: WeatherLogCreateOrConnectWithoutLocationInput | WeatherLogCreateOrConnectWithoutLocationInput[]
    upsert?: WeatherLogUpsertWithWhereUniqueWithoutLocationInput | WeatherLogUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: WeatherLogCreateManyLocationInputEnvelope
    set?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
    disconnect?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
    delete?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
    connect?: WeatherLogWhereUniqueInput | WeatherLogWhereUniqueInput[]
    update?: WeatherLogUpdateWithWhereUniqueWithoutLocationInput | WeatherLogUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: WeatherLogUpdateManyWithWhereWithoutLocationInput | WeatherLogUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: WeatherLogScalarWhereInput | WeatherLogScalarWhereInput[]
  }

  export type TourismSiteUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<TourismSiteCreateWithoutLocationInput, TourismSiteUncheckedCreateWithoutLocationInput> | TourismSiteCreateWithoutLocationInput[] | TourismSiteUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: TourismSiteCreateOrConnectWithoutLocationInput | TourismSiteCreateOrConnectWithoutLocationInput[]
    upsert?: TourismSiteUpsertWithWhereUniqueWithoutLocationInput | TourismSiteUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: TourismSiteCreateManyLocationInputEnvelope
    set?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
    disconnect?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
    delete?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
    connect?: TourismSiteWhereUniqueInput | TourismSiteWhereUniqueInput[]
    update?: TourismSiteUpdateWithWhereUniqueWithoutLocationInput | TourismSiteUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: TourismSiteUpdateManyWithWhereWithoutLocationInput | TourismSiteUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: TourismSiteScalarWhereInput | TourismSiteScalarWhereInput[]
  }

  export type LocationCreateNestedOneWithoutWeatherLogsInput = {
    create?: XOR<LocationCreateWithoutWeatherLogsInput, LocationUncheckedCreateWithoutWeatherLogsInput>
    connectOrCreate?: LocationCreateOrConnectWithoutWeatherLogsInput
    connect?: LocationWhereUniqueInput
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type EnumWeatherDataTypeFieldUpdateOperationsInput = {
    set?: $Enums.WeatherDataType
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type LocationUpdateOneRequiredWithoutWeatherLogsNestedInput = {
    create?: XOR<LocationCreateWithoutWeatherLogsInput, LocationUncheckedCreateWithoutWeatherLogsInput>
    connectOrCreate?: LocationCreateOrConnectWithoutWeatherLogsInput
    upsert?: LocationUpsertWithoutWeatherLogsInput
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutWeatherLogsInput, LocationUpdateWithoutWeatherLogsInput>, LocationUncheckedUpdateWithoutWeatherLogsInput>
  }

  export type MarineForecastCreateNestedManyWithoutAreaInput = {
    create?: XOR<MarineForecastCreateWithoutAreaInput, MarineForecastUncheckedCreateWithoutAreaInput> | MarineForecastCreateWithoutAreaInput[] | MarineForecastUncheckedCreateWithoutAreaInput[]
    connectOrCreate?: MarineForecastCreateOrConnectWithoutAreaInput | MarineForecastCreateOrConnectWithoutAreaInput[]
    createMany?: MarineForecastCreateManyAreaInputEnvelope
    connect?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
  }

  export type MarineForecastUncheckedCreateNestedManyWithoutAreaInput = {
    create?: XOR<MarineForecastCreateWithoutAreaInput, MarineForecastUncheckedCreateWithoutAreaInput> | MarineForecastCreateWithoutAreaInput[] | MarineForecastUncheckedCreateWithoutAreaInput[]
    connectOrCreate?: MarineForecastCreateOrConnectWithoutAreaInput | MarineForecastCreateOrConnectWithoutAreaInput[]
    createMany?: MarineForecastCreateManyAreaInputEnvelope
    connect?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
  }

  export type MarineForecastUpdateManyWithoutAreaNestedInput = {
    create?: XOR<MarineForecastCreateWithoutAreaInput, MarineForecastUncheckedCreateWithoutAreaInput> | MarineForecastCreateWithoutAreaInput[] | MarineForecastUncheckedCreateWithoutAreaInput[]
    connectOrCreate?: MarineForecastCreateOrConnectWithoutAreaInput | MarineForecastCreateOrConnectWithoutAreaInput[]
    upsert?: MarineForecastUpsertWithWhereUniqueWithoutAreaInput | MarineForecastUpsertWithWhereUniqueWithoutAreaInput[]
    createMany?: MarineForecastCreateManyAreaInputEnvelope
    set?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
    disconnect?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
    delete?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
    connect?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
    update?: MarineForecastUpdateWithWhereUniqueWithoutAreaInput | MarineForecastUpdateWithWhereUniqueWithoutAreaInput[]
    updateMany?: MarineForecastUpdateManyWithWhereWithoutAreaInput | MarineForecastUpdateManyWithWhereWithoutAreaInput[]
    deleteMany?: MarineForecastScalarWhereInput | MarineForecastScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type MarineForecastUncheckedUpdateManyWithoutAreaNestedInput = {
    create?: XOR<MarineForecastCreateWithoutAreaInput, MarineForecastUncheckedCreateWithoutAreaInput> | MarineForecastCreateWithoutAreaInput[] | MarineForecastUncheckedCreateWithoutAreaInput[]
    connectOrCreate?: MarineForecastCreateOrConnectWithoutAreaInput | MarineForecastCreateOrConnectWithoutAreaInput[]
    upsert?: MarineForecastUpsertWithWhereUniqueWithoutAreaInput | MarineForecastUpsertWithWhereUniqueWithoutAreaInput[]
    createMany?: MarineForecastCreateManyAreaInputEnvelope
    set?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
    disconnect?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
    delete?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
    connect?: MarineForecastWhereUniqueInput | MarineForecastWhereUniqueInput[]
    update?: MarineForecastUpdateWithWhereUniqueWithoutAreaInput | MarineForecastUpdateWithWhereUniqueWithoutAreaInput[]
    updateMany?: MarineForecastUpdateManyWithWhereWithoutAreaInput | MarineForecastUpdateManyWithWhereWithoutAreaInput[]
    deleteMany?: MarineForecastScalarWhereInput | MarineForecastScalarWhereInput[]
  }

  export type MarineAreaCreateNestedOneWithoutForecastsInput = {
    create?: XOR<MarineAreaCreateWithoutForecastsInput, MarineAreaUncheckedCreateWithoutForecastsInput>
    connectOrCreate?: MarineAreaCreateOrConnectWithoutForecastsInput
    connect?: MarineAreaWhereUniqueInput
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type MarineAreaUpdateOneRequiredWithoutForecastsNestedInput = {
    create?: XOR<MarineAreaCreateWithoutForecastsInput, MarineAreaUncheckedCreateWithoutForecastsInput>
    connectOrCreate?: MarineAreaCreateOrConnectWithoutForecastsInput
    upsert?: MarineAreaUpsertWithoutForecastsInput
    connect?: MarineAreaWhereUniqueInput
    update?: XOR<XOR<MarineAreaUpdateToOneWithWhereWithoutForecastsInput, MarineAreaUpdateWithoutForecastsInput>, MarineAreaUncheckedUpdateWithoutForecastsInput>
  }

  export type LocationCreateNestedOneWithoutTourismSitesInput = {
    create?: XOR<LocationCreateWithoutTourismSitesInput, LocationUncheckedCreateWithoutTourismSitesInput>
    connectOrCreate?: LocationCreateOrConnectWithoutTourismSitesInput
    connect?: LocationWhereUniqueInput
  }

  export type EnumTourismStatusFieldUpdateOperationsInput = {
    set?: $Enums.TourismStatus
  }

  export type EnumOperationalStatusFieldUpdateOperationsInput = {
    set?: $Enums.OperationalStatus
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type LocationUpdateOneRequiredWithoutTourismSitesNestedInput = {
    create?: XOR<LocationCreateWithoutTourismSitesInput, LocationUncheckedCreateWithoutTourismSitesInput>
    connectOrCreate?: LocationCreateOrConnectWithoutTourismSitesInput
    upsert?: LocationUpsertWithoutTourismSitesInput
    connect?: LocationWhereUniqueInput
    update?: XOR<XOR<LocationUpdateToOneWithWhereWithoutTourismSitesInput, LocationUpdateWithoutTourismSitesInput>, LocationUncheckedUpdateWithoutTourismSitesInput>
  }

  export type UserCreateNestedOneWithoutCreatedUsersInput = {
    create?: XOR<UserCreateWithoutCreatedUsersInput, UserUncheckedCreateWithoutCreatedUsersInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreatedUsersInput
    connect?: UserWhereUniqueInput
  }

  export type UserCreateNestedManyWithoutCreatorInput = {
    create?: XOR<UserCreateWithoutCreatorInput, UserUncheckedCreateWithoutCreatorInput> | UserCreateWithoutCreatorInput[] | UserUncheckedCreateWithoutCreatorInput[]
    connectOrCreate?: UserCreateOrConnectWithoutCreatorInput | UserCreateOrConnectWithoutCreatorInput[]
    createMany?: UserCreateManyCreatorInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutUpdatedUsersInput = {
    create?: XOR<UserCreateWithoutUpdatedUsersInput, UserUncheckedCreateWithoutUpdatedUsersInput>
    connectOrCreate?: UserCreateOrConnectWithoutUpdatedUsersInput
    connect?: UserWhereUniqueInput
  }

  export type UserCreateNestedManyWithoutUpdaterInput = {
    create?: XOR<UserCreateWithoutUpdaterInput, UserUncheckedCreateWithoutUpdaterInput> | UserCreateWithoutUpdaterInput[] | UserUncheckedCreateWithoutUpdaterInput[]
    connectOrCreate?: UserCreateOrConnectWithoutUpdaterInput | UserCreateOrConnectWithoutUpdaterInput[]
    createMany?: UserCreateManyUpdaterInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutCreatorInput = {
    create?: XOR<UserCreateWithoutCreatorInput, UserUncheckedCreateWithoutCreatorInput> | UserCreateWithoutCreatorInput[] | UserUncheckedCreateWithoutCreatorInput[]
    connectOrCreate?: UserCreateOrConnectWithoutCreatorInput | UserCreateOrConnectWithoutCreatorInput[]
    createMany?: UserCreateManyCreatorInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutUpdaterInput = {
    create?: XOR<UserCreateWithoutUpdaterInput, UserUncheckedCreateWithoutUpdaterInput> | UserCreateWithoutUpdaterInput[] | UserUncheckedCreateWithoutUpdaterInput[]
    connectOrCreate?: UserCreateOrConnectWithoutUpdaterInput | UserCreateOrConnectWithoutUpdaterInput[]
    createMany?: UserCreateManyUpdaterInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type UserUpdateOneWithoutCreatedUsersNestedInput = {
    create?: XOR<UserCreateWithoutCreatedUsersInput, UserUncheckedCreateWithoutCreatedUsersInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreatedUsersInput
    upsert?: UserUpsertWithoutCreatedUsersInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCreatedUsersInput, UserUpdateWithoutCreatedUsersInput>, UserUncheckedUpdateWithoutCreatedUsersInput>
  }

  export type UserUpdateManyWithoutCreatorNestedInput = {
    create?: XOR<UserCreateWithoutCreatorInput, UserUncheckedCreateWithoutCreatorInput> | UserCreateWithoutCreatorInput[] | UserUncheckedCreateWithoutCreatorInput[]
    connectOrCreate?: UserCreateOrConnectWithoutCreatorInput | UserCreateOrConnectWithoutCreatorInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutCreatorInput | UserUpsertWithWhereUniqueWithoutCreatorInput[]
    createMany?: UserCreateManyCreatorInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutCreatorInput | UserUpdateWithWhereUniqueWithoutCreatorInput[]
    updateMany?: UserUpdateManyWithWhereWithoutCreatorInput | UserUpdateManyWithWhereWithoutCreatorInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUpdateOneWithoutUpdatedUsersNestedInput = {
    create?: XOR<UserCreateWithoutUpdatedUsersInput, UserUncheckedCreateWithoutUpdatedUsersInput>
    connectOrCreate?: UserCreateOrConnectWithoutUpdatedUsersInput
    upsert?: UserUpsertWithoutUpdatedUsersInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutUpdatedUsersInput, UserUpdateWithoutUpdatedUsersInput>, UserUncheckedUpdateWithoutUpdatedUsersInput>
  }

  export type UserUpdateManyWithoutUpdaterNestedInput = {
    create?: XOR<UserCreateWithoutUpdaterInput, UserUncheckedCreateWithoutUpdaterInput> | UserCreateWithoutUpdaterInput[] | UserUncheckedCreateWithoutUpdaterInput[]
    connectOrCreate?: UserCreateOrConnectWithoutUpdaterInput | UserCreateOrConnectWithoutUpdaterInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutUpdaterInput | UserUpsertWithWhereUniqueWithoutUpdaterInput[]
    createMany?: UserCreateManyUpdaterInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutUpdaterInput | UserUpdateWithWhereUniqueWithoutUpdaterInput[]
    updateMany?: UserUpdateManyWithWhereWithoutUpdaterInput | UserUpdateManyWithWhereWithoutUpdaterInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutCreatorNestedInput = {
    create?: XOR<UserCreateWithoutCreatorInput, UserUncheckedCreateWithoutCreatorInput> | UserCreateWithoutCreatorInput[] | UserUncheckedCreateWithoutCreatorInput[]
    connectOrCreate?: UserCreateOrConnectWithoutCreatorInput | UserCreateOrConnectWithoutCreatorInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutCreatorInput | UserUpsertWithWhereUniqueWithoutCreatorInput[]
    createMany?: UserCreateManyCreatorInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutCreatorInput | UserUpdateWithWhereUniqueWithoutCreatorInput[]
    updateMany?: UserUpdateManyWithWhereWithoutCreatorInput | UserUpdateManyWithWhereWithoutCreatorInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutUpdaterNestedInput = {
    create?: XOR<UserCreateWithoutUpdaterInput, UserUncheckedCreateWithoutUpdaterInput> | UserCreateWithoutUpdaterInput[] | UserUncheckedCreateWithoutUpdaterInput[]
    connectOrCreate?: UserCreateOrConnectWithoutUpdaterInput | UserCreateOrConnectWithoutUpdaterInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutUpdaterInput | UserUpsertWithWhereUniqueWithoutUpdaterInput[]
    createMany?: UserCreateManyUpdaterInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutUpdaterInput | UserUpdateWithWhereUniqueWithoutUpdaterInput[]
    updateMany?: UserUpdateManyWithWhereWithoutUpdaterInput | UserUpdateManyWithWhereWithoutUpdaterInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedEnumWeatherDataTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.WeatherDataType | EnumWeatherDataTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WeatherDataType[] | ListEnumWeatherDataTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WeatherDataType[] | ListEnumWeatherDataTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWeatherDataTypeFilter<$PrismaModel> | $Enums.WeatherDataType
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedEnumWeatherDataTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WeatherDataType | EnumWeatherDataTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WeatherDataType[] | ListEnumWeatherDataTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WeatherDataType[] | ListEnumWeatherDataTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWeatherDataTypeWithAggregatesFilter<$PrismaModel> | $Enums.WeatherDataType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWeatherDataTypeFilter<$PrismaModel>
    _max?: NestedEnumWeatherDataTypeFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedEnumTourismStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TourismStatus | EnumTourismStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TourismStatus[] | ListEnumTourismStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TourismStatus[] | ListEnumTourismStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTourismStatusFilter<$PrismaModel> | $Enums.TourismStatus
  }

  export type NestedEnumOperationalStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OperationalStatus | EnumOperationalStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OperationalStatus[] | ListEnumOperationalStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OperationalStatus[] | ListEnumOperationalStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOperationalStatusFilter<$PrismaModel> | $Enums.OperationalStatus
  }

  export type NestedEnumTourismStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TourismStatus | EnumTourismStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TourismStatus[] | ListEnumTourismStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TourismStatus[] | ListEnumTourismStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTourismStatusWithAggregatesFilter<$PrismaModel> | $Enums.TourismStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTourismStatusFilter<$PrismaModel>
    _max?: NestedEnumTourismStatusFilter<$PrismaModel>
  }

  export type NestedEnumOperationalStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OperationalStatus | EnumOperationalStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OperationalStatus[] | ListEnumOperationalStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OperationalStatus[] | ListEnumOperationalStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOperationalStatusWithAggregatesFilter<$PrismaModel> | $Enums.OperationalStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOperationalStatusFilter<$PrismaModel>
    _max?: NestedEnumOperationalStatusFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type WeatherLogCreateWithoutLocationInput = {
    id?: string
    temperature?: Decimal | DecimalJsLike | number | string | null
    humidity?: Decimal | DecimalJsLike | number | string | null
    windSpeed?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    waveHeight?: Decimal | DecimalJsLike | number | string | null
    recordedAt: Date | string
    source?: string | null
    createdAt?: Date | string
    dataType?: $Enums.WeatherDataType
    provider: string
    issuedAt?: Date | string | null
    validAt?: Date | string | null
    fetchedAt?: Date | string
  }

  export type WeatherLogUncheckedCreateWithoutLocationInput = {
    id?: string
    temperature?: Decimal | DecimalJsLike | number | string | null
    humidity?: Decimal | DecimalJsLike | number | string | null
    windSpeed?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    waveHeight?: Decimal | DecimalJsLike | number | string | null
    recordedAt: Date | string
    source?: string | null
    createdAt?: Date | string
    dataType?: $Enums.WeatherDataType
    provider: string
    issuedAt?: Date | string | null
    validAt?: Date | string | null
    fetchedAt?: Date | string
  }

  export type WeatherLogCreateOrConnectWithoutLocationInput = {
    where: WeatherLogWhereUniqueInput
    create: XOR<WeatherLogCreateWithoutLocationInput, WeatherLogUncheckedCreateWithoutLocationInput>
  }

  export type WeatherLogCreateManyLocationInputEnvelope = {
    data: WeatherLogCreateManyLocationInput | WeatherLogCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type TourismSiteCreateWithoutLocationInput = {
    id?: string
    name: string
    description?: string | null
    category: string
    address?: string | null
    imageUrl?: string | null
    status?: $Enums.TourismStatus
    operationalStatus?: $Enums.OperationalStatus
    capacityLimit?: number | null
    openingTime?: Date | string | null
    closingTime?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TourismSiteUncheckedCreateWithoutLocationInput = {
    id?: string
    name: string
    description?: string | null
    category: string
    address?: string | null
    imageUrl?: string | null
    status?: $Enums.TourismStatus
    operationalStatus?: $Enums.OperationalStatus
    capacityLimit?: number | null
    openingTime?: Date | string | null
    closingTime?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TourismSiteCreateOrConnectWithoutLocationInput = {
    where: TourismSiteWhereUniqueInput
    create: XOR<TourismSiteCreateWithoutLocationInput, TourismSiteUncheckedCreateWithoutLocationInput>
  }

  export type TourismSiteCreateManyLocationInputEnvelope = {
    data: TourismSiteCreateManyLocationInput | TourismSiteCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type WeatherLogUpsertWithWhereUniqueWithoutLocationInput = {
    where: WeatherLogWhereUniqueInput
    update: XOR<WeatherLogUpdateWithoutLocationInput, WeatherLogUncheckedUpdateWithoutLocationInput>
    create: XOR<WeatherLogCreateWithoutLocationInput, WeatherLogUncheckedCreateWithoutLocationInput>
  }

  export type WeatherLogUpdateWithWhereUniqueWithoutLocationInput = {
    where: WeatherLogWhereUniqueInput
    data: XOR<WeatherLogUpdateWithoutLocationInput, WeatherLogUncheckedUpdateWithoutLocationInput>
  }

  export type WeatherLogUpdateManyWithWhereWithoutLocationInput = {
    where: WeatherLogScalarWhereInput
    data: XOR<WeatherLogUpdateManyMutationInput, WeatherLogUncheckedUpdateManyWithoutLocationInput>
  }

  export type WeatherLogScalarWhereInput = {
    AND?: WeatherLogScalarWhereInput | WeatherLogScalarWhereInput[]
    OR?: WeatherLogScalarWhereInput[]
    NOT?: WeatherLogScalarWhereInput | WeatherLogScalarWhereInput[]
    id?: UuidFilter<"WeatherLog"> | string
    locationId?: UuidFilter<"WeatherLog"> | string
    temperature?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    humidity?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    windSpeed?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: StringNullableFilter<"WeatherLog"> | string | null
    waveHeight?: DecimalNullableFilter<"WeatherLog"> | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFilter<"WeatherLog"> | Date | string
    source?: StringNullableFilter<"WeatherLog"> | string | null
    createdAt?: DateTimeFilter<"WeatherLog"> | Date | string
    dataType?: EnumWeatherDataTypeFilter<"WeatherLog"> | $Enums.WeatherDataType
    provider?: StringFilter<"WeatherLog"> | string
    issuedAt?: DateTimeNullableFilter<"WeatherLog"> | Date | string | null
    validAt?: DateTimeNullableFilter<"WeatherLog"> | Date | string | null
    fetchedAt?: DateTimeFilter<"WeatherLog"> | Date | string
  }

  export type TourismSiteUpsertWithWhereUniqueWithoutLocationInput = {
    where: TourismSiteWhereUniqueInput
    update: XOR<TourismSiteUpdateWithoutLocationInput, TourismSiteUncheckedUpdateWithoutLocationInput>
    create: XOR<TourismSiteCreateWithoutLocationInput, TourismSiteUncheckedCreateWithoutLocationInput>
  }

  export type TourismSiteUpdateWithWhereUniqueWithoutLocationInput = {
    where: TourismSiteWhereUniqueInput
    data: XOR<TourismSiteUpdateWithoutLocationInput, TourismSiteUncheckedUpdateWithoutLocationInput>
  }

  export type TourismSiteUpdateManyWithWhereWithoutLocationInput = {
    where: TourismSiteScalarWhereInput
    data: XOR<TourismSiteUpdateManyMutationInput, TourismSiteUncheckedUpdateManyWithoutLocationInput>
  }

  export type TourismSiteScalarWhereInput = {
    AND?: TourismSiteScalarWhereInput | TourismSiteScalarWhereInput[]
    OR?: TourismSiteScalarWhereInput[]
    NOT?: TourismSiteScalarWhereInput | TourismSiteScalarWhereInput[]
    id?: UuidFilter<"TourismSite"> | string
    locationId?: UuidFilter<"TourismSite"> | string
    name?: StringFilter<"TourismSite"> | string
    description?: StringNullableFilter<"TourismSite"> | string | null
    category?: StringFilter<"TourismSite"> | string
    address?: StringNullableFilter<"TourismSite"> | string | null
    imageUrl?: StringNullableFilter<"TourismSite"> | string | null
    status?: EnumTourismStatusFilter<"TourismSite"> | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFilter<"TourismSite"> | $Enums.OperationalStatus
    capacityLimit?: IntNullableFilter<"TourismSite"> | number | null
    openingTime?: DateTimeNullableFilter<"TourismSite"> | Date | string | null
    closingTime?: DateTimeNullableFilter<"TourismSite"> | Date | string | null
    createdAt?: DateTimeFilter<"TourismSite"> | Date | string
    updatedAt?: DateTimeFilter<"TourismSite"> | Date | string
  }

  export type LocationCreateWithoutWeatherLogsInput = {
    id?: string
    address?: string | null
    latitude: Decimal | DecimalJsLike | number | string
    longitude: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    bmkgAreaCode?: string | null
    bmkgMarineCode?: string | null
    tourismSites?: TourismSiteCreateNestedManyWithoutLocationInput
  }

  export type LocationUncheckedCreateWithoutWeatherLogsInput = {
    id?: string
    address?: string | null
    latitude: Decimal | DecimalJsLike | number | string
    longitude: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    bmkgAreaCode?: string | null
    bmkgMarineCode?: string | null
    tourismSites?: TourismSiteUncheckedCreateNestedManyWithoutLocationInput
  }

  export type LocationCreateOrConnectWithoutWeatherLogsInput = {
    where: LocationWhereUniqueInput
    create: XOR<LocationCreateWithoutWeatherLogsInput, LocationUncheckedCreateWithoutWeatherLogsInput>
  }

  export type LocationUpsertWithoutWeatherLogsInput = {
    update: XOR<LocationUpdateWithoutWeatherLogsInput, LocationUncheckedUpdateWithoutWeatherLogsInput>
    create: XOR<LocationCreateWithoutWeatherLogsInput, LocationUncheckedCreateWithoutWeatherLogsInput>
    where?: LocationWhereInput
  }

  export type LocationUpdateToOneWithWhereWithoutWeatherLogsInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutWeatherLogsInput, LocationUncheckedUpdateWithoutWeatherLogsInput>
  }

  export type LocationUpdateWithoutWeatherLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bmkgAreaCode?: NullableStringFieldUpdateOperationsInput | string | null
    bmkgMarineCode?: NullableStringFieldUpdateOperationsInput | string | null
    tourismSites?: TourismSiteUpdateManyWithoutLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutWeatherLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bmkgAreaCode?: NullableStringFieldUpdateOperationsInput | string | null
    bmkgMarineCode?: NullableStringFieldUpdateOperationsInput | string | null
    tourismSites?: TourismSiteUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type MarineForecastCreateWithoutAreaInput = {
    time: Date | string
    weather?: string | null
    tempAvg?: number | null
    rhAvg?: number | null
    windFrom?: string | null
    windSpeed?: number | null
    windGust?: number | null
    waveCat?: string | null
    waveHeight?: number | null
    currentTo?: string | null
    currentSpeed?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MarineForecastUncheckedCreateWithoutAreaInput = {
    id?: number
    time: Date | string
    weather?: string | null
    tempAvg?: number | null
    rhAvg?: number | null
    windFrom?: string | null
    windSpeed?: number | null
    windGust?: number | null
    waveCat?: string | null
    waveHeight?: number | null
    currentTo?: string | null
    currentSpeed?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MarineForecastCreateOrConnectWithoutAreaInput = {
    where: MarineForecastWhereUniqueInput
    create: XOR<MarineForecastCreateWithoutAreaInput, MarineForecastUncheckedCreateWithoutAreaInput>
  }

  export type MarineForecastCreateManyAreaInputEnvelope = {
    data: MarineForecastCreateManyAreaInput | MarineForecastCreateManyAreaInput[]
    skipDuplicates?: boolean
  }

  export type MarineForecastUpsertWithWhereUniqueWithoutAreaInput = {
    where: MarineForecastWhereUniqueInput
    update: XOR<MarineForecastUpdateWithoutAreaInput, MarineForecastUncheckedUpdateWithoutAreaInput>
    create: XOR<MarineForecastCreateWithoutAreaInput, MarineForecastUncheckedCreateWithoutAreaInput>
  }

  export type MarineForecastUpdateWithWhereUniqueWithoutAreaInput = {
    where: MarineForecastWhereUniqueInput
    data: XOR<MarineForecastUpdateWithoutAreaInput, MarineForecastUncheckedUpdateWithoutAreaInput>
  }

  export type MarineForecastUpdateManyWithWhereWithoutAreaInput = {
    where: MarineForecastScalarWhereInput
    data: XOR<MarineForecastUpdateManyMutationInput, MarineForecastUncheckedUpdateManyWithoutAreaInput>
  }

  export type MarineForecastScalarWhereInput = {
    AND?: MarineForecastScalarWhereInput | MarineForecastScalarWhereInput[]
    OR?: MarineForecastScalarWhereInput[]
    NOT?: MarineForecastScalarWhereInput | MarineForecastScalarWhereInput[]
    id?: IntFilter<"MarineForecast"> | number
    areaId?: IntFilter<"MarineForecast"> | number
    time?: DateTimeFilter<"MarineForecast"> | Date | string
    weather?: StringNullableFilter<"MarineForecast"> | string | null
    tempAvg?: FloatNullableFilter<"MarineForecast"> | number | null
    rhAvg?: FloatNullableFilter<"MarineForecast"> | number | null
    windFrom?: StringNullableFilter<"MarineForecast"> | string | null
    windSpeed?: FloatNullableFilter<"MarineForecast"> | number | null
    windGust?: FloatNullableFilter<"MarineForecast"> | number | null
    waveCat?: StringNullableFilter<"MarineForecast"> | string | null
    waveHeight?: FloatNullableFilter<"MarineForecast"> | number | null
    currentTo?: StringNullableFilter<"MarineForecast"> | string | null
    currentSpeed?: FloatNullableFilter<"MarineForecast"> | number | null
    createdAt?: DateTimeFilter<"MarineForecast"> | Date | string
    updatedAt?: DateTimeFilter<"MarineForecast"> | Date | string
  }

  export type MarineAreaCreateWithoutForecastsInput = {
    code: string
    name: string
    noSurat?: string | null
    namaPrakirawan?: string | null
    namaStasiun?: string | null
    alamatStasiun?: string | null
    telpStasiun?: string | null
    emailStasiun?: string | null
    issued?: Date | string | null
    validFrom?: Date | string | null
    validTo?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MarineAreaUncheckedCreateWithoutForecastsInput = {
    id?: number
    code: string
    name: string
    noSurat?: string | null
    namaPrakirawan?: string | null
    namaStasiun?: string | null
    alamatStasiun?: string | null
    telpStasiun?: string | null
    emailStasiun?: string | null
    issued?: Date | string | null
    validFrom?: Date | string | null
    validTo?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MarineAreaCreateOrConnectWithoutForecastsInput = {
    where: MarineAreaWhereUniqueInput
    create: XOR<MarineAreaCreateWithoutForecastsInput, MarineAreaUncheckedCreateWithoutForecastsInput>
  }

  export type MarineAreaUpsertWithoutForecastsInput = {
    update: XOR<MarineAreaUpdateWithoutForecastsInput, MarineAreaUncheckedUpdateWithoutForecastsInput>
    create: XOR<MarineAreaCreateWithoutForecastsInput, MarineAreaUncheckedCreateWithoutForecastsInput>
    where?: MarineAreaWhereInput
  }

  export type MarineAreaUpdateToOneWithWhereWithoutForecastsInput = {
    where?: MarineAreaWhereInput
    data: XOR<MarineAreaUpdateWithoutForecastsInput, MarineAreaUncheckedUpdateWithoutForecastsInput>
  }

  export type MarineAreaUpdateWithoutForecastsInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    noSurat?: NullableStringFieldUpdateOperationsInput | string | null
    namaPrakirawan?: NullableStringFieldUpdateOperationsInput | string | null
    namaStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    alamatStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    telpStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    emailStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    issued?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validFrom?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarineAreaUncheckedUpdateWithoutForecastsInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    noSurat?: NullableStringFieldUpdateOperationsInput | string | null
    namaPrakirawan?: NullableStringFieldUpdateOperationsInput | string | null
    namaStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    alamatStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    telpStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    emailStasiun?: NullableStringFieldUpdateOperationsInput | string | null
    issued?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validFrom?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LocationCreateWithoutTourismSitesInput = {
    id?: string
    address?: string | null
    latitude: Decimal | DecimalJsLike | number | string
    longitude: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    bmkgAreaCode?: string | null
    bmkgMarineCode?: string | null
    weatherLogs?: WeatherLogCreateNestedManyWithoutLocationInput
  }

  export type LocationUncheckedCreateWithoutTourismSitesInput = {
    id?: string
    address?: string | null
    latitude: Decimal | DecimalJsLike | number | string
    longitude: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    bmkgAreaCode?: string | null
    bmkgMarineCode?: string | null
    weatherLogs?: WeatherLogUncheckedCreateNestedManyWithoutLocationInput
  }

  export type LocationCreateOrConnectWithoutTourismSitesInput = {
    where: LocationWhereUniqueInput
    create: XOR<LocationCreateWithoutTourismSitesInput, LocationUncheckedCreateWithoutTourismSitesInput>
  }

  export type LocationUpsertWithoutTourismSitesInput = {
    update: XOR<LocationUpdateWithoutTourismSitesInput, LocationUncheckedUpdateWithoutTourismSitesInput>
    create: XOR<LocationCreateWithoutTourismSitesInput, LocationUncheckedCreateWithoutTourismSitesInput>
    where?: LocationWhereInput
  }

  export type LocationUpdateToOneWithWhereWithoutTourismSitesInput = {
    where?: LocationWhereInput
    data: XOR<LocationUpdateWithoutTourismSitesInput, LocationUncheckedUpdateWithoutTourismSitesInput>
  }

  export type LocationUpdateWithoutTourismSitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bmkgAreaCode?: NullableStringFieldUpdateOperationsInput | string | null
    bmkgMarineCode?: NullableStringFieldUpdateOperationsInput | string | null
    weatherLogs?: WeatherLogUpdateManyWithoutLocationNestedInput
  }

  export type LocationUncheckedUpdateWithoutTourismSitesInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    latitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    longitude?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bmkgAreaCode?: NullableStringFieldUpdateOperationsInput | string | null
    bmkgMarineCode?: NullableStringFieldUpdateOperationsInput | string | null
    weatherLogs?: WeatherLogUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type UserCreateWithoutCreatedUsersInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    creator?: UserCreateNestedOneWithoutCreatedUsersInput
    updater?: UserCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UserCreateNestedManyWithoutUpdaterInput
  }

  export type UserUncheckedCreateWithoutCreatedUsersInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    updatedUsers?: UserUncheckedCreateNestedManyWithoutUpdaterInput
  }

  export type UserCreateOrConnectWithoutCreatedUsersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCreatedUsersInput, UserUncheckedCreateWithoutCreatedUsersInput>
  }

  export type UserCreateWithoutCreatorInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdUsers?: UserCreateNestedManyWithoutCreatorInput
    updater?: UserCreateNestedOneWithoutUpdatedUsersInput
    updatedUsers?: UserCreateNestedManyWithoutUpdaterInput
  }

  export type UserUncheckedCreateWithoutCreatorInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedBy?: string | null
    createdUsers?: UserUncheckedCreateNestedManyWithoutCreatorInput
    updatedUsers?: UserUncheckedCreateNestedManyWithoutUpdaterInput
  }

  export type UserCreateOrConnectWithoutCreatorInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCreatorInput, UserUncheckedCreateWithoutCreatorInput>
  }

  export type UserCreateManyCreatorInputEnvelope = {
    data: UserCreateManyCreatorInput | UserCreateManyCreatorInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutUpdatedUsersInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    creator?: UserCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UserCreateNestedManyWithoutCreatorInput
    updater?: UserCreateNestedOneWithoutUpdatedUsersInput
  }

  export type UserUncheckedCreateWithoutUpdatedUsersInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    updatedBy?: string | null
    createdUsers?: UserUncheckedCreateNestedManyWithoutCreatorInput
  }

  export type UserCreateOrConnectWithoutUpdatedUsersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutUpdatedUsersInput, UserUncheckedCreateWithoutUpdatedUsersInput>
  }

  export type UserCreateWithoutUpdaterInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    creator?: UserCreateNestedOneWithoutCreatedUsersInput
    createdUsers?: UserCreateNestedManyWithoutCreatorInput
    updatedUsers?: UserCreateNestedManyWithoutUpdaterInput
  }

  export type UserUncheckedCreateWithoutUpdaterInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
    createdUsers?: UserUncheckedCreateNestedManyWithoutCreatorInput
    updatedUsers?: UserUncheckedCreateNestedManyWithoutUpdaterInput
  }

  export type UserCreateOrConnectWithoutUpdaterInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutUpdaterInput, UserUncheckedCreateWithoutUpdaterInput>
  }

  export type UserCreateManyUpdaterInputEnvelope = {
    data: UserCreateManyUpdaterInput | UserCreateManyUpdaterInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutCreatedUsersInput = {
    update: XOR<UserUpdateWithoutCreatedUsersInput, UserUncheckedUpdateWithoutCreatedUsersInput>
    create: XOR<UserCreateWithoutCreatedUsersInput, UserUncheckedCreateWithoutCreatedUsersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCreatedUsersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCreatedUsersInput, UserUncheckedUpdateWithoutCreatedUsersInput>
  }

  export type UserUpdateWithoutCreatedUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creator?: UserUpdateOneWithoutCreatedUsersNestedInput
    updater?: UserUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UserUpdateManyWithoutUpdaterNestedInput
  }

  export type UserUncheckedUpdateWithoutCreatedUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedUsers?: UserUncheckedUpdateManyWithoutUpdaterNestedInput
  }

  export type UserUpsertWithWhereUniqueWithoutCreatorInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutCreatorInput, UserUncheckedUpdateWithoutCreatorInput>
    create: XOR<UserCreateWithoutCreatorInput, UserUncheckedCreateWithoutCreatorInput>
  }

  export type UserUpdateWithWhereUniqueWithoutCreatorInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutCreatorInput, UserUncheckedUpdateWithoutCreatorInput>
  }

  export type UserUpdateManyWithWhereWithoutCreatorInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutCreatorInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: StringFilter<"User"> | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    photo?: StringNullableFilter<"User"> | string | null
    isActive?: BoolFilter<"User"> | boolean
    emailVerified?: BoolFilter<"User"> | boolean
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    createdBy?: StringNullableFilter<"User"> | string | null
    updatedBy?: StringNullableFilter<"User"> | string | null
  }

  export type UserUpsertWithoutUpdatedUsersInput = {
    update: XOR<UserUpdateWithoutUpdatedUsersInput, UserUncheckedUpdateWithoutUpdatedUsersInput>
    create: XOR<UserCreateWithoutUpdatedUsersInput, UserUncheckedCreateWithoutUpdatedUsersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutUpdatedUsersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutUpdatedUsersInput, UserUncheckedUpdateWithoutUpdatedUsersInput>
  }

  export type UserUpdateWithoutUpdatedUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creator?: UserUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UserUpdateManyWithoutCreatorNestedInput
    updater?: UserUpdateOneWithoutUpdatedUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutUpdatedUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdUsers?: UserUncheckedUpdateManyWithoutCreatorNestedInput
  }

  export type UserUpsertWithWhereUniqueWithoutUpdaterInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutUpdaterInput, UserUncheckedUpdateWithoutUpdaterInput>
    create: XOR<UserCreateWithoutUpdaterInput, UserUncheckedCreateWithoutUpdaterInput>
  }

  export type UserUpdateWithWhereUniqueWithoutUpdaterInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutUpdaterInput, UserUncheckedUpdateWithoutUpdaterInput>
  }

  export type UserUpdateManyWithWhereWithoutUpdaterInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutUpdaterInput>
  }

  export type WeatherLogCreateManyLocationInput = {
    id?: string
    temperature?: Decimal | DecimalJsLike | number | string | null
    humidity?: Decimal | DecimalJsLike | number | string | null
    windSpeed?: Decimal | DecimalJsLike | number | string | null
    weatherCondition?: string | null
    waveHeight?: Decimal | DecimalJsLike | number | string | null
    recordedAt: Date | string
    source?: string | null
    createdAt?: Date | string
    dataType?: $Enums.WeatherDataType
    provider: string
    issuedAt?: Date | string | null
    validAt?: Date | string | null
    fetchedAt?: Date | string
  }

  export type TourismSiteCreateManyLocationInput = {
    id?: string
    name: string
    description?: string | null
    category: string
    address?: string | null
    imageUrl?: string | null
    status?: $Enums.TourismStatus
    operationalStatus?: $Enums.OperationalStatus
    capacityLimit?: number | null
    openingTime?: Date | string | null
    closingTime?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WeatherLogUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    humidity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    windSpeed?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dataType?: EnumWeatherDataTypeFieldUpdateOperationsInput | $Enums.WeatherDataType
    provider?: StringFieldUpdateOperationsInput | string
    issuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fetchedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WeatherLogUncheckedUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    humidity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    windSpeed?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dataType?: EnumWeatherDataTypeFieldUpdateOperationsInput | $Enums.WeatherDataType
    provider?: StringFieldUpdateOperationsInput | string
    issuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fetchedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WeatherLogUncheckedUpdateManyWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    humidity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    windSpeed?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    weatherCondition?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    source?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dataType?: EnumWeatherDataTypeFieldUpdateOperationsInput | $Enums.WeatherDataType
    provider?: StringFieldUpdateOperationsInput | string
    issuedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    validAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fetchedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TourismSiteUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTourismStatusFieldUpdateOperationsInput | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFieldUpdateOperationsInput | $Enums.OperationalStatus
    capacityLimit?: NullableIntFieldUpdateOperationsInput | number | null
    openingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TourismSiteUncheckedUpdateWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTourismStatusFieldUpdateOperationsInput | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFieldUpdateOperationsInput | $Enums.OperationalStatus
    capacityLimit?: NullableIntFieldUpdateOperationsInput | number | null
    openingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TourismSiteUncheckedUpdateManyWithoutLocationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    category?: StringFieldUpdateOperationsInput | string
    address?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTourismStatusFieldUpdateOperationsInput | $Enums.TourismStatus
    operationalStatus?: EnumOperationalStatusFieldUpdateOperationsInput | $Enums.OperationalStatus
    capacityLimit?: NullableIntFieldUpdateOperationsInput | number | null
    openingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closingTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarineForecastCreateManyAreaInput = {
    id?: number
    time: Date | string
    weather?: string | null
    tempAvg?: number | null
    rhAvg?: number | null
    windFrom?: string | null
    windSpeed?: number | null
    windGust?: number | null
    waveCat?: string | null
    waveHeight?: number | null
    currentTo?: string | null
    currentSpeed?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MarineForecastUpdateWithoutAreaInput = {
    time?: DateTimeFieldUpdateOperationsInput | Date | string
    weather?: NullableStringFieldUpdateOperationsInput | string | null
    tempAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    rhAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    windFrom?: NullableStringFieldUpdateOperationsInput | string | null
    windSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    windGust?: NullableFloatFieldUpdateOperationsInput | number | null
    waveCat?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTo?: NullableStringFieldUpdateOperationsInput | string | null
    currentSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarineForecastUncheckedUpdateWithoutAreaInput = {
    id?: IntFieldUpdateOperationsInput | number
    time?: DateTimeFieldUpdateOperationsInput | Date | string
    weather?: NullableStringFieldUpdateOperationsInput | string | null
    tempAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    rhAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    windFrom?: NullableStringFieldUpdateOperationsInput | string | null
    windSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    windGust?: NullableFloatFieldUpdateOperationsInput | number | null
    waveCat?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTo?: NullableStringFieldUpdateOperationsInput | string | null
    currentSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MarineForecastUncheckedUpdateManyWithoutAreaInput = {
    id?: IntFieldUpdateOperationsInput | number
    time?: DateTimeFieldUpdateOperationsInput | Date | string
    weather?: NullableStringFieldUpdateOperationsInput | string | null
    tempAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    rhAvg?: NullableFloatFieldUpdateOperationsInput | number | null
    windFrom?: NullableStringFieldUpdateOperationsInput | string | null
    windSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    windGust?: NullableFloatFieldUpdateOperationsInput | number | null
    waveCat?: NullableStringFieldUpdateOperationsInput | string | null
    waveHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    currentTo?: NullableStringFieldUpdateOperationsInput | string | null
    currentSpeed?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyCreatorInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    updatedBy?: string | null
  }

  export type UserCreateManyUpdaterInput = {
    id?: string
    role?: $Enums.UserRole
    name: string
    email: string
    password: string
    phone?: string | null
    photo?: string | null
    isActive?: boolean
    emailVerified?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    createdBy?: string | null
  }

  export type UserUpdateWithoutCreatorInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdUsers?: UserUpdateManyWithoutCreatorNestedInput
    updater?: UserUpdateOneWithoutUpdatedUsersNestedInput
    updatedUsers?: UserUpdateManyWithoutUpdaterNestedInput
  }

  export type UserUncheckedUpdateWithoutCreatorInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdUsers?: UserUncheckedUpdateManyWithoutCreatorNestedInput
    updatedUsers?: UserUncheckedUpdateManyWithoutUpdaterNestedInput
  }

  export type UserUncheckedUpdateManyWithoutCreatorInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserUpdateWithoutUpdaterInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creator?: UserUpdateOneWithoutCreatedUsersNestedInput
    createdUsers?: UserUpdateManyWithoutCreatorNestedInput
    updatedUsers?: UserUpdateManyWithoutUpdaterNestedInput
  }

  export type UserUncheckedUpdateWithoutUpdaterInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    createdUsers?: UserUncheckedUpdateManyWithoutCreatorNestedInput
    updatedUsers?: UserUncheckedUpdateManyWithoutUpdaterNestedInput
  }

  export type UserUncheckedUpdateManyWithoutUpdaterInput = {
    id?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    emailVerified?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}