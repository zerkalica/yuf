declare let _$_: {
    new (): {};
} & typeof globalThis;
declare class $ extends _$_ {
}
declare namespace $ {
    export type $ = typeof $$;
    export class $$ extends $ {
        static $: $;
    }
    namespace $$ {
        type $$ = $;
    }
    export {};
}

declare namespace $ {
    function $mol_offline(): void;
}

declare namespace $ {
}

declare namespace $ {
    var $mol_dom_context: typeof globalThis;
}

declare namespace $ {
    function $node_internal_check(name: string): boolean;
}

declare namespace $ {
    function $mol_promise_like(val: any): val is Promise<any>;
}

declare namespace $ {
    function $mol_fail(error: any): never;
}

declare namespace $ {
    function $mol_fail_hidden(error: any): never;
}

declare namespace $ {
    function $mol_fail_catch(error: unknown): boolean;
}

declare namespace $ {
    function $mol_try<Result>(handler: () => Result): Result | Error;
}

declare namespace $ {
    function $mol_fail_log(error: unknown): boolean;
}

declare namespace $ {
    function $node_autoinstall(this: typeof $, name: string): void;
}

interface $node {
    [key: string]: any;
}
declare var $node: $node;

declare namespace $ {
    function $mol_func_name(this: $, func: Function): string;
    function $mol_func_name_from<Target extends Function>(target: Target, source: Function): Target;
}

declare namespace $ {
    class $mol_error_mix<Cause extends {} = {}> extends AggregateError {
        readonly cause: Cause;
        name: string;
        constructor(message: string, cause?: Cause, ...errors: readonly Error[]);
        static [Symbol.toPrimitive](): string;
        static toString(): string;
        static make(...params: ConstructorParameters<typeof $mol_error_mix>): $mol_error_mix<{}>;
    }
}

declare namespace $ {
    const $mol_ambient_ref: unique symbol;
    /** @deprecated use $ instead */
    type $mol_ambient_context = $;
    function $mol_ambient(this: $ | void, overrides: Partial<$>): $;
}

declare namespace $ {
    /**
     * Proxy that delegates all to lazy returned target.
     *
     * 	$mol_delegate( Array.prototype , ()=> fetch_array() )
     */
    function $mol_delegate<Value extends object>(proto: Value, target: () => Value): Value;
}

declare namespace $ {
    const $mol_owning_map: WeakMap<any, any>;
    function $mol_owning_allow<Having>(having: Having): having is Having & {
        destructor(): void;
    };
    function $mol_owning_get<Having, Owner extends object>(having: Having, Owner?: {
        new (): Owner;
    }): Owner | null;
    function $mol_owning_check<Owner, Having>(owner: Owner, having: Having): having is Having & {
        destructor(): void;
    };
    function $mol_owning_catch<Owner, Having>(owner: Owner, having: Having): boolean;
}

declare namespace $ {
    type $mol_type_writable<T> = {
        -readonly [P in keyof T]: T[P];
    };
}

declare namespace $ {
    const $mol_key_handle: unique symbol;
    const $mol_key_store: WeakMap<object, string>;
}

declare namespace $ {
    class $mol_object2 {
        static $: $;
        [Symbol.toStringTag]: string;
        [$mol_ambient_ref]: $;
        get $(): $;
        set $(next: $);
        static create<Instance>(this: new (init?: (instance: any) => void) => Instance, init?: (instance: $mol_type_writable<Instance>) => void): Instance;
        static [Symbol.toPrimitive](): any;
        static toString(): any;
        static toJSON(): any;
        static [$mol_key_handle](): any;
        destructor(): void;
        static destructor(): void;
        [Symbol.dispose](): void;
        toString(): string;
    }
}

declare namespace $ {
    namespace $$ { }
    const $mol_object_field: unique symbol;
    class $mol_object extends $mol_object2 {
        static make<This extends typeof $mol_object>(this: This, config: Partial<InstanceType<This>>): InstanceType<This>;
    }
}

declare namespace $ {
    function $mol_env(): Record<string, string | undefined>;
}

declare namespace $ {
}

declare namespace $ {
    /** Generates unique identifier. */
    function $mol_guid(length?: number, exists?: (id: string) => boolean): string;
}

declare namespace $ {
    /** Special status statuses. */
    enum $mol_wire_cursor {
        /** Update required. */
        stale = -1,
        /** Some of (transitive) pub update required. */
        doubt = -2,
        /** Actual state but may be dropped. */
        fresh = -3,
        /** State will never be changed. */
        final = -4
    }
}

declare namespace $ {
    /**
     * Collects subscribers in compact array. 28B
     */
    class $mol_wire_pub extends Object {
        constructor(id?: string);
        [Symbol.toStringTag]: string;
        data: unknown[];
        static get [Symbol.species](): ArrayConstructor;
        /**
         * Index of first subscriber.
         */
        protected sub_from: number;
        /**
         * All current subscribers.
         */
        get sub_list(): readonly $mol_wire_sub[];
        /**
         * Has any subscribers or not.
         */
        get sub_empty(): boolean;
        /**
         * Subscribe subscriber to this publisher events and return position of subscriber that required to unsubscribe.
         */
        sub_on(sub: $mol_wire_pub, pub_pos: number): number;
        /**
         * Unsubscribe subscriber from this publisher events by subscriber position provided by `on(pub)`.
         */
        sub_off(sub_pos: number): void;
        /**
         * Called when last sub was unsubscribed.
         **/
        reap(): void;
        /**
         * Autowire this publisher with current subscriber.
         **/
        promote(): void;
        /**
         * Enforce actualization. Should not throw errors.
         */
        fresh(): void;
        /**
         * Allow to put data to caches in the subtree.
         */
        complete(): void;
        get incompleted(): boolean;
        /**
         * Notify subscribers about self changes.
         */
        emit(quant?: $mol_wire_cursor): void;
        /**
         * Moves peer from one position to another. Doesn't clear data at old position!
         */
        peer_move(from_pos: number, to_pos: number): void;
        /**
         * Updates self position in the peer.
         */
        peer_repos(peer_pos: number, self_pos: number): void;
    }
}

declare namespace $ {
    /** Generic subscriber interface */
    interface $mol_wire_sub extends $mol_wire_pub {
        temp: boolean;
        pub_list: $mol_wire_pub[];
        /**
         * Begin auto wire to publishers.
         * Returns previous auto subscriber that must me transfer to the `end`.
         */
        track_on(): $mol_wire_sub | null;
        /**
         * Returns next auto wired publisher. It can be easely repormoted.
         * Or promotes next publisher to auto wire its togeter.
         * Must be used only between `track_on` and `track_off`.
         */
        track_next(pub?: $mol_wire_pub): $mol_wire_pub | null;
        pub_off(pub_pos: number): void;
        /**
         * Unsubscribes from unpromoted publishers.
         */
        track_cut(sub: $mol_wire_pub | null): void;
        /**
         * Ends auto wire to publishers.
         */
        track_off(sub: $mol_wire_pub | null): void;
        /**
         * Receive notification about publisher changes.
         */
        absorb(quant: $mol_wire_cursor, pos: number): void;
        /**
         * Unsubscribes from all publishers.
         */
        destructor(): void;
    }
}

declare namespace $ {
    let $mol_wire_auto_sub: $mol_wire_sub | null;
    /**
     * When fulfilled, all publishers are promoted to this subscriber on access to its.
     */
    function $mol_wire_auto(next?: $mol_wire_sub | null): $mol_wire_sub | null;
    /**
     * Affection queue. Used to prevent accidental stack overflow on emit.
     */
    const $mol_wire_affected: ($mol_wire_sub | number)[];
}

declare namespace $ {
    function $mol_dev_format_register(config: {
        header: (val: any, config: any) => any;
        hasBody: (val: any, config: any) => false;
    } | {
        header: (val: any, config: any) => any;
        hasBody: (val: any, config: any) => boolean;
        body: (val: any, config: any) => any;
    }): void;
    const $mol_dev_format_head: unique symbol;
    const $mol_dev_format_body: unique symbol;
    function $mol_dev_format_native(obj: any): any[];
    function $mol_dev_format_auto(obj: any): any[];
    function $mol_dev_format_element(element: string, style: object, ...content: any[]): any[];
    let $mol_dev_format_span: (style: object, ...content: any[]) => any[];
    let $mol_dev_format_div: (style: object, ...content: any[]) => any[];
    let $mol_dev_format_ol: (style: object, ...content: any[]) => any[];
    let $mol_dev_format_li: (style: object, ...content: any[]) => any[];
    let $mol_dev_format_table: (style: object, ...content: any[]) => any[];
    let $mol_dev_format_tr: (style: object, ...content: any[]) => any[];
    let $mol_dev_format_td: (style: object, ...content: any[]) => any[];
    let $mol_dev_format_accent: (...args: any[]) => any[];
    let $mol_dev_format_strong: (...args: any[]) => any[];
    let $mol_dev_format_string: (...args: any[]) => any[];
    let $mol_dev_format_shade: (...args: any[]) => any[];
    let $mol_dev_format_indent: (...args: any[]) => any[];
}

declare namespace $ {
    /**
     * Publisher that can auto collect other publishers. 32B
     *
     * 	P1 P2 P3 P4 S1 S2 S3
     * 	^           ^
     * 	pubs_from   subs_from
     */
    class $mol_wire_pub_sub extends $mol_wire_pub implements $mol_wire_sub {
        protected pub_from: number;
        protected cursor: $mol_wire_cursor;
        get temp(): boolean;
        get pub_list(): $mol_wire_pub[];
        track_on(): $mol_wire_sub | null;
        promote(): void;
        track_next(pub?: $mol_wire_pub): $mol_wire_pub | null;
        track_off(sub: $mol_wire_sub | null): void;
        pub_off(sub_pos: number): void;
        destructor(): void;
        track_cut(): void;
        complete(): void;
        complete_pubs(): void;
        absorb(quant?: $mol_wire_cursor, pos?: number): void;
        [$mol_dev_format_head](): any[];
        /**
         * Is subscribed to any publisher or not.
         */
        get pub_empty(): boolean;
    }
}

declare namespace $ {
    class $mol_after_tick extends $mol_object2 {
        task: () => void;
        static promise: Promise<void> | null;
        cancelled: boolean;
        constructor(task: () => void);
        destructor(): void;
    }
}

declare namespace $ {
    /**
     * Suspendable task with support both sync/async api.
     *
     * 	A1 A2 A3 A4 P1 P2 P3 P4 S1 S2 S3
     * 	^           ^           ^
     * 	args_from   pubs_from   subs_from
     **/
    abstract class $mol_wire_fiber<Host, Args extends readonly unknown[], Result> extends $mol_wire_pub_sub {
        readonly task: (this: Host, ...args: Args) => Result;
        readonly host?: Host | undefined;
        static warm: boolean;
        static planning: Set<$mol_wire_fiber<any, any, any>>;
        static reaping: Set<$mol_wire_fiber<any, any, any>>;
        static plan_task: $mol_after_tick | null;
        static plan(): void;
        static sync(): void;
        cache: Result | Error | Promise<Result | Error>;
        get args(): Args;
        result(): Result | undefined;
        get incompleted(): boolean;
        field(): string;
        constructor(id: string, task: (this: Host, ...args: Args) => Result, host?: Host | undefined, args?: Args);
        plan(): this;
        reap(): void;
        toString(): string;
        toJSON(): string;
        [$mol_dev_format_head](): any[];
        [$mol_dev_format_body](): null;
        get $(): any;
        emit(quant?: $mol_wire_cursor): void;
        fresh(): this | undefined;
        refresh(): void;
        abstract put(next: Result | Error | Promise<Result | Error>): Result | Error | Promise<Result | Error>;
        /**
         * Synchronous execution. Throws Promise when waits async task (SuspenseAPI provider).
         * Should be called inside SuspenseAPI consumer (ie fiber).
         */
        sync(): Awaited<Result>;
        /**
         * Asynchronous execution.
         * It's SuspenseAPI consumer. So SuspenseAPI providers can be called inside.
         */
        async_raw(): Promise<Result>;
        async(): Promise<Result> & {
            destructor(): void;
        };
        step(): Promise<null>;
        destructor(): void;
    }
}

declare namespace $ {
    let $mol_compare_deep_cache: WeakMap<any, WeakMap<any, boolean>>;
    /**
     * Deeply compares two values. Returns true if equal.
     * Define `Symbol.toPrimitive` to customize.
     */
    function $mol_compare_deep<Value>(left: Value, right: Value): boolean;
}

declare namespace $ {
    /** Logger event data */
    type $mol_log3_event<Fields> = {
        [key in string]: unknown;
    } & {
        /** Time of event creation */
        time?: string;
        /** Place of event creation */
        place: unknown;
        /** Short description of event */
        message: string;
    } & Fields;
    /** Logger function */
    type $mol_log3_logger<Fields, Res = void> = (this: $, event: $mol_log3_event<Fields>) => Res;
    /** Log begin of some task */
    let $mol_log3_come: $mol_log3_logger<{}>;
    /** Log end of some task */
    let $mol_log3_done: $mol_log3_logger<{}>;
    /** Log error */
    let $mol_log3_fail: $mol_log3_logger<{}>;
    /** Log warning message */
    let $mol_log3_warn: $mol_log3_logger<{
        hint: string;
    }>;
    /** Log some generic event */
    let $mol_log3_rise: $mol_log3_logger<{}>;
    /** Log begin of log group, returns func to close group */
    let $mol_log3_area: $mol_log3_logger<{}, () => void>;
    /** Log begin of collapsed group only when some logged inside, returns func to close group */
    function $mol_log3_area_lazy(this: $, event: $mol_log3_event<{}>): () => void;
    let $mol_log3_stack: (() => void)[];
}

declare namespace $ {
    /** Position in any resource. */
    class $mol_span extends $mol_object2 {
        readonly uri: string;
        readonly source: string;
        readonly row: number;
        readonly col: number;
        readonly length: number;
        constructor(uri: string, source: string, row: number, col: number, length: number);
        /** Span for begin of unknown resource */
        static unknown: $mol_span;
        /** Makes new span for begin of resource. */
        static begin(uri: string, source?: string): $mol_span;
        /** Makes new span for end of resource. */
        static end(uri: string, source: string): $mol_span;
        /** Makes new span for entire resource. */
        static entire(uri: string, source: string): $mol_span;
        toString(): string;
        toJSON(): {
            uri: string;
            row: number;
            col: number;
            length: number;
        };
        /** Makes new error for this span. */
        error(message: string, Class?: ErrorConstructor): Error;
        /** Makes new span for same uri. */
        span(row: number, col: number, length: number): $mol_span;
        /** Makes new span after end of this. */
        after(length?: number): $mol_span;
        /** Makes new span between begin and end. */
        slice(begin: number, end?: number): $mol_span;
    }
}

declare namespace $ {
    /** Serializes tree to string in tree format. */
    function $mol_tree2_to_string(this: $, tree: $mol_tree2): string;
}

declare namespace $ {
    function $mol_maybe<Value>(value: Value | null | undefined): Value[];
}

declare namespace $ {
    /** Path by types in tree. */
    type $mol_tree2_path = Array<string | number | null>;
    /** Hask tool for processing node. */
    type $mol_tree2_hack<Context> = (input: $mol_tree2, belt: $mol_tree2_belt<Context>, context: Context) => readonly $mol_tree2[];
    /** Collection of hask tools for processing tree. */
    type $mol_tree2_belt<Context> = Record<string, $mol_tree2_hack<Context>>;
    /**
     * Abstract Syntax Tree with human readable serialization.
     * Avoid direct instantiation. Use static factories instead.
     * @see https://github.com/nin-jin/tree.d
     */
    class $mol_tree2 extends Object {
        /** Type of structural node, `value` should be empty */
        readonly type: string;
        /** Content of data node, `type` should be empty */
        readonly value: string;
        /** Child nodes */
        readonly kids: readonly $mol_tree2[];
        /** Position in most far source resource */
        readonly span: $mol_span;
        constructor(
        /** Type of structural node, `value` should be empty */
        type: string, 
        /** Content of data node, `type` should be empty */
        value: string, 
        /** Child nodes */
        kids: readonly $mol_tree2[], 
        /** Position in most far source resource */
        span: $mol_span);
        /** Makes collection node. */
        static list(kids: readonly $mol_tree2[], span?: $mol_span): $mol_tree2;
        /** Makes new derived collection node. */
        list(kids: readonly $mol_tree2[]): $mol_tree2;
        /** Makes data node for any string. */
        static data(value: string, kids?: readonly $mol_tree2[], span?: $mol_span): $mol_tree2;
        /** Makes new derived data node. */
        data(value: string, kids?: readonly $mol_tree2[]): $mol_tree2;
        /** Makes struct node. */
        static struct(type: string, kids?: readonly $mol_tree2[], span?: $mol_span): $mol_tree2;
        /** Makes new derived structural node. */
        struct(type: string, kids?: readonly $mol_tree2[]): $mol_tree2;
        /** Makes new derived node with different kids id defined. */
        clone(kids: readonly $mol_tree2[], span?: $mol_span): $mol_tree2;
        /** Returns multiline text content. */
        text(): string;
        /** Parses tree format. */
        /** @deprecated Use $mol_tree2_from_string */
        static fromString(str: string, uri?: string): $mol_tree2;
        /** Serializes to tree format. */
        toString(): string;
        /** Makes new tree with node overrided by path. */
        insert(value: $mol_tree2 | null, ...path: $mol_tree2_path): $mol_tree2;
        /** Makes new tree with node overrided by path. */
        update(value: readonly $mol_tree2[], ...path: $mol_tree2_path): readonly $mol_tree2[];
        /** Query nodes by path. */
        select(...path: $mol_tree2_path): $mol_tree2;
        /** Filter kids by path or value. */
        filter(path: string[], value?: string): $mol_tree2;
        hack_self<Context extends {
            span?: $mol_span;
            [key: string]: unknown;
        } = {}>(belt: $mol_tree2_belt<Context>, context?: Context): readonly $mol_tree2[];
        /** Transform tree through context with transformers */
        hack<Context extends {
            span?: $mol_span;
            [key: string]: unknown;
        } = {}>(belt: $mol_tree2_belt<Context>, context?: Context): $mol_tree2[];
        /** Makes Error with node coordinates. */
        error(message: string, Class?: ErrorConstructor): Error;
    }
    class $mol_tree2_empty extends $mol_tree2 {
        constructor();
    }
}

declare namespace $ {
    /** Syntax error with cordinates and source line snippet. */
    class $mol_error_syntax extends SyntaxError {
        reason: string;
        line: string;
        span: $mol_span;
        constructor(reason: string, line: string, span: $mol_span);
    }
}

declare namespace $ {
    /** Parses tree format from string. */
    function $mol_tree2_from_string(this: $, str: string, uri?: string): $mol_tree2;
}

declare namespace $ {
    function $mol_array_chunks<Item>(array: readonly Item[], rule: number | ((item: Item, index: number) => boolean)): Item[][];
}

declare namespace $ {
    function $mol_tree2_from_json(json: any, span?: $mol_span): $mol_tree2;
}

declare namespace $ {
    /** Module for working with terminal. Text coloring when output in terminal */
    class $mol_term_color {
        static reset: (str: string) => string;
        static bold: (str: string) => string;
        static italic: (str: string) => string;
        static underline: (str: string) => string;
        static inverse: (str: string) => string;
        static hidden: (str: string) => string;
        static strike: (str: string) => string;
        static gray: (str: string) => string;
        static red: (str: string) => string;
        static green: (str: string) => string;
        static yellow: (str: string) => string;
        static blue: (str: string) => string;
        static magenta: (str: string) => string;
        static cyan: (str: string) => string;
        static Gray: (str: string) => string;
        static Red: (str: string) => string;
        static Green: (str: string) => string;
        static Yellow: (str: string) => string;
        static Blue: (str: string) => string;
        static Magenta: (str: string) => string;
        static Cyan: (str: string) => string;
        static ansi(open: number, close: number): (str: string) => string;
    }
}

declare namespace $ {
    function $mol_log3_node_make(level: keyof Console, output: 'stdout' | 'stderr', type: string, color: (str: string) => string): (this: $, event: $mol_log3_event<{}>) => () => void;
}

declare namespace $ {
    /** One-shot fiber */
    class $mol_wire_task<Host, Args extends readonly unknown[], Result> extends $mol_wire_fiber<Host, Args, Result> {
        static getter<Host, Args extends readonly unknown[], Result>(task: (this: Host, ...args: Args) => Result): (host: Host, args: Args) => $mol_wire_task<Host, Args, Result>;
        get temp(): boolean;
        complete(): void;
        put(next: Result | Error | Promise<Result | Error>): Error | Result | Promise<Error | Result>;
        destructor(): void;
    }
}

declare namespace $ {
    /**
     * Convert asynchronous (promise-based) API to synchronous by wrapping function and method calls in a fiber.
     * @see https://mol.hyoo.ru/#!section=docs/=1fcpsq_1wh0h2
     */
    export function $mol_wire_sync<Host extends object>(obj: Host): ObjectOrFunctionResultAwaited<Host>;
    type FunctionResultAwaited<Some> = Some extends (...args: infer Args) => infer Res ? (...args: Args) => Awaited<Res> : Some;
    type ConstructorResultAwaited<Some> = Some extends new (...args: infer Args) => infer Res ? new (...args: Args) => Res : {};
    type MethodsResultAwaited<Host extends Object> = {
        [K in keyof Host]: FunctionResultAwaited<Host[K]>;
    };
    type ObjectOrFunctionResultAwaited<Some> = (Some extends (...args: any) => unknown ? FunctionResultAwaited<Some> : {}) & (Some extends Object ? MethodsResultAwaited<Some> & ConstructorResultAwaited<Some> : Some);
    export {};
}

declare namespace $ {
    type $mol_run_error_context = {
        pid?: number;
        stdout: Buffer | string;
        stderr: Buffer | string;
    };
    class $mol_run_error extends $mol_error_mix<{
        timeout_kill?: boolean;
        pid?: number;
        signal?: NodeJS.Signals | null;
        status?: number | null;
        command: string;
        dir: string;
    }> {
    }
    const $mol_run_spawn: (...args: Parameters<(typeof $node)["child_process"]["spawn"]>) => import("node:child_process").ChildProcess;
    const $mol_run_spawn_sync: (...args: Parameters<(typeof $node)["child_process"]["spawnSync"]>) => import("node:child_process").SpawnSyncReturns<string | NonSharedBuffer>;
    type $mol_run_options = {
        command: readonly string[] | string;
        dir: string;
        timeout?: number;
        env?: Record<string, string | undefined>;
    };
    class $mol_run extends $mol_object {
        static async_enabled(): boolean;
        static spawn(options: $mol_run_options): import("node:child_process").SpawnSyncReturns<string | NonSharedBuffer> | $mol_run_error_context;
        static spawn_async({ dir, sync, timeout, command, env }: $mol_run_options & {
            sync?: boolean;
        }): import("node:child_process").SpawnSyncReturns<string | NonSharedBuffer> | (Promise<$mol_run_error_context> & {
            destructor: () => void;
        });
        static error_message(res?: $mol_run_error_context): string;
    }
}

declare namespace $ {
}

declare namespace $ {
    var $mol_dom: typeof globalThis;
}

declare namespace $ {
    function $mol_style_attach(id: string, text: string): HTMLStyleElement | null;
}

declare namespace $ {
    class $mol_promise<Result = void> extends Promise<Result> {
        done: (value: Result | PromiseLike<Result>) => void;
        fail: (reason?: any) => void;
        constructor(executor?: (done: (value: Result | PromiseLike<Result>) => void, fail: (reason?: any) => void) => void);
    }
}

declare namespace $ {
    class $mol_promise_blocker<Result> extends $mol_promise<Result> {
        static [Symbol.toStringTag]: string;
    }
}

declare namespace $ {
    class $mol_decor<Value> {
        readonly value: Value;
        constructor(value: Value);
        prefix(): string;
        valueOf(): Value;
        postfix(): string;
        toString(): string;
    }
}

declare namespace $ {
    type $mol_style_unit_length = '%' | 'px' | 'cm' | 'mm' | 'Q' | 'in' | 'pc' | 'pt' | 'cap' | 'ch' | 'em' | 'rem' | 'ex' | 'ic' | 'lh' | 'rlh' | 'vh' | 'vw' | 'vi' | 'vb' | 'vmin' | 'vmax';
    type $mol_style_unit_angle = 'deg' | 'rad' | 'grad' | 'turn';
    type $mol_style_unit_time = 's' | 'ms';
    type $mol_style_unit_any = $mol_style_unit_length | $mol_style_unit_angle | $mol_style_unit_time;
    type $mol_style_unit_str<Quanity extends $mol_style_unit_any = $mol_style_unit_any> = `${number}${Quanity}`;
    /**
     * CSS Units
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    class $mol_style_unit<Literal extends $mol_style_unit_any> extends $mol_decor<number> {
        readonly literal: Literal;
        constructor(value: number, literal: Literal);
        postfix(): Literal;
        static per(value: number): `${number}%`;
        static px(value: number): `${number}px`;
        static mm(value: number): `${number}mm`;
        static cm(value: number): `${number}cm`;
        static Q(value: number): `${number}Q`;
        static in(value: number): `${number}in`;
        static pc(value: number): `${number}pc`;
        static pt(value: number): `${number}pt`;
        static cap(value: number): `${number}cap`;
        static ch(value: number): `${number}ch`;
        static em(value: number): `${number}em`;
        static rem(value: number): `${number}rem`;
        static ex(value: number): `${number}ex`;
        static ic(value: number): `${number}ic`;
        static lh(value: number): `${number}lh`;
        static rlh(value: number): `${number}rlh`;
        static vh(value: number): `${number}vh`;
        static vw(value: number): `${number}vw`;
        static vi(value: number): `${number}vi`;
        static vb(value: number): `${number}vb`;
        static vmin(value: number): `${number}vmin`;
        static vmax(value: number): `${number}vmax`;
        static deg(value: number): `${number}deg`;
        static rad(value: number): `${number}rad`;
        static grad(value: number): `${number}grad`;
        static turn(value: number): `${number}turn`;
        static s(value: number): `${number}s`;
        static ms(value: number): `${number}ms`;
    }
}

declare namespace $ {
    type $mol_style_func_name = 'calc' | 'hsla' | 'rgba' | 'var' | 'clamp' | 'scale' | 'cubic-bezier' | 'linear' | 'steps' | $mol_style_func_image | $mol_style_func_filter;
    type $mol_style_func_image = 'url' | 'linear-gradient' | 'radial-gradient' | 'conic-gradient';
    type $mol_style_func_filter = 'blur' | 'brightness' | 'contrast' | 'drop-shadow' | 'grayscale' | 'hue-rotate' | 'invert' | 'opacity' | 'sepia' | 'saturate';
    /**
     * CSS Functions
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    class $mol_style_func<Name extends $mol_style_func_name, Value = unknown> extends $mol_decor<Value> {
        readonly name: Name;
        constructor(name: Name, value: Value);
        prefix(): string;
        postfix(): string;
        static linear_gradient<Value>(value: Value): $mol_style_func<"linear-gradient", Value>;
        static radial_gradient<Value>(value: Value): $mol_style_func<"radial-gradient", Value>;
        static calc<Value>(value: Value): $mol_style_func<"calc", Value>;
        static vary<Name extends string, Value extends string>(name: Name, defaultValue?: Value): $mol_style_func<"var", Name | (Name | Value)[]>;
        static url<Href extends string>(href: Href): $mol_style_func<"url", string>;
        static hsla(hue: number | $mol_style_func<'var'>, saturation: number, lightness: number, alpha: number): $mol_style_func<"hsla", (number | `${number}%` | $mol_style_func<"var", unknown>)[]>;
        static clamp(min: $mol_style_unit_str<any>, mid: $mol_style_unit_str<any>, max: $mol_style_unit_str<any>): $mol_style_func<"clamp", `${number}${any}`[]>;
        static rgba(red: number | $mol_style_func<'var'>, green: number | $mol_style_func<'var'>, blue: number | $mol_style_func<'var'>, alpha: number | $mol_style_func<'var'>): $mol_style_func<"rgba", (number | $mol_style_func<"var", unknown>)[]>;
        static scale(zoom: number): $mol_style_func<"scale", number[]>;
        static linear(...breakpoints: Array<number | [number, number | $mol_style_unit_str<'%'>]>): $mol_style_func<"linear", string[]>;
        static cubic_bezier(x1: number, y1: number, x2: number, y2: number): $mol_style_func<"cubic-bezier", number[]>;
        static steps(value: number, step_position: 'jump-start' | 'jump-end' | 'jump-none' | 'jump-both' | 'start' | 'end'): $mol_style_func<"steps", (number | "end" | "start" | "jump-start" | "jump-end" | "jump-none" | "jump-both")[]>;
        static blur(value?: $mol_style_unit_str<$mol_style_unit_length>): $mol_style_func<"blur", string>;
        static brightness(value?: number | $mol_style_unit_str<'%'>): $mol_style_func<"brightness", string | number>;
        static contrast(value?: number | $mol_style_unit_str<'%'>): $mol_style_func<"contrast", string | number>;
        static drop_shadow(color: $mol_style_properties_color, x_offset: $mol_style_unit_str<$mol_style_unit_length>, y_offset: $mol_style_unit_str<$mol_style_unit_length>, blur_radius?: $mol_style_unit_str<$mol_style_unit_length>): $mol_style_func<"drop-shadow", readonly [$mol_style_properties_color, `${number}%` | `${number}px` | `${number}mm` | `${number}cm` | `${number}Q` | `${number}in` | `${number}pc` | `${number}pt` | `${number}cap` | `${number}ch` | `${number}em` | `${number}rem` | `${number}ex` | `${number}ic` | `${number}lh` | `${number}rlh` | `${number}vh` | `${number}vw` | `${number}vi` | `${number}vb` | `${number}vmin` | `${number}vmax`, `${number}%` | `${number}px` | `${number}mm` | `${number}cm` | `${number}Q` | `${number}in` | `${number}pc` | `${number}pt` | `${number}cap` | `${number}ch` | `${number}em` | `${number}rem` | `${number}ex` | `${number}ic` | `${number}lh` | `${number}rlh` | `${number}vh` | `${number}vw` | `${number}vi` | `${number}vb` | `${number}vmin` | `${number}vmax`, `${number}%` | `${number}px` | `${number}mm` | `${number}cm` | `${number}Q` | `${number}in` | `${number}pc` | `${number}pt` | `${number}cap` | `${number}ch` | `${number}em` | `${number}rem` | `${number}ex` | `${number}ic` | `${number}lh` | `${number}rlh` | `${number}vh` | `${number}vw` | `${number}vi` | `${number}vb` | `${number}vmin` | `${number}vmax`] | readonly [$mol_style_properties_color, `${number}%` | `${number}px` | `${number}mm` | `${number}cm` | `${number}Q` | `${number}in` | `${number}pc` | `${number}pt` | `${number}cap` | `${number}ch` | `${number}em` | `${number}rem` | `${number}ex` | `${number}ic` | `${number}lh` | `${number}rlh` | `${number}vh` | `${number}vw` | `${number}vi` | `${number}vb` | `${number}vmin` | `${number}vmax`, `${number}%` | `${number}px` | `${number}mm` | `${number}cm` | `${number}Q` | `${number}in` | `${number}pc` | `${number}pt` | `${number}cap` | `${number}ch` | `${number}em` | `${number}rem` | `${number}ex` | `${number}ic` | `${number}lh` | `${number}rlh` | `${number}vh` | `${number}vw` | `${number}vi` | `${number}vb` | `${number}vmin` | `${number}vmax`]>;
        static grayscale(value?: number | $mol_style_unit_str<'%'>): $mol_style_func<"grayscale", string | number>;
        static hue_rotate(value?: 0 | $mol_style_unit_str<$mol_style_unit_angle>): $mol_style_func<"hue-rotate", string | 0>;
        static invert(value?: number | $mol_style_unit_str<'%'>): $mol_style_func<"invert", string | number>;
        static opacity(value?: number | $mol_style_unit_str<'%'>): $mol_style_func<"opacity", string | number>;
        static sepia(value?: number | $mol_style_unit_str<'%'>): $mol_style_func<"sepia", string | number>;
        static saturate(value?: number | $mol_style_unit_str<'%'>): $mol_style_func<"saturate", string | number>;
    }
}

declare namespace $ {
    /** Replaces properties of `Base` record by properties from `Over`. */
    type $mol_type_override<Base, Over> = Omit<Base, keyof Over> & Over;
}

declare namespace $ {
    export type $mol_style_properties = Partial<$mol_type_override<CSSStyleDeclaration, Overrides>>;
    type Common = 'inherit' | 'initial' | 'unset' | 'revert' | 'revert-layer' | 'none' | $mol_style_func<'var'>;
    type Portion = `${number}${'%'}` | number;
    type Space = '' | ' ';
    type Var = `var(--${string})`;
    type Calc = `calc(${string})`;
    type Angle = number | `${number}${'deg' | 'turn'}` | Var | Calc | 'none';
    export type $mol_style_properties_color = 'aliceblue' | 'antiquewhite' | 'aqua' | 'aquamarine' | 'azure' | 'beige' | 'bisque' | 'black' | 'blanchedalmond' | 'blue' | 'blueviolet' | 'brown' | 'burlywood' | 'cadetblue' | 'chartreuse' | 'chocolate' | 'coral' | 'cornflowerblue' | 'cornsilk' | 'crimson' | 'cyan' | 'darkblue' | 'darkcyan' | 'darkgoldenrod' | 'darkgray' | 'darkgreen' | 'darkgrey' | 'darkkhaki' | 'darkmagenta' | 'darkolivegreen' | 'darkorange' | 'darkorchid' | 'darkred' | 'darksalmon' | 'darkseagreen' | 'darkslateblue' | 'darkslategrey' | 'darkturquoise' | 'darkviolet' | 'deeppink' | 'deepskyblue' | 'dimgray' | 'dimgrey' | 'dodgerblue' | 'firebrick' | 'floralwhite' | 'forestgreen' | 'fuchsia' | 'gainsboro' | 'ghostwhite' | 'gold' | 'goldenrod' | 'gray' | 'green' | 'greenyellow' | 'grey' | 'honeydew' | 'hotpink' | 'indianred' | 'indigo' | 'ivory' | 'khaki' | 'lavender' | 'lavenderblush' | 'lawngreen' | 'lemonchiffon' | 'lightblue' | 'lightcoral' | 'lightcyan' | 'lightgoldenrodyellow' | 'lightgray' | 'lightgreen' | 'lightgrey' | 'lightpink' | 'lightsalmon' | 'lightseagreen' | 'lightskyblue' | 'lightslategray' | 'lightslategrey' | 'lightsteelblue' | 'lightyellow' | 'lime' | 'limegreen' | 'linen' | 'magenta' | 'maroon' | 'mediumaquamarine' | 'mediumblue' | 'mediumorchid' | 'mediumpurple' | 'mediumseagreen' | 'mediumslateblue' | 'mediumspringgreen' | 'mediumturquoise' | 'mediumvioletred' | 'midnightblue' | 'mintcream' | 'mistyrose' | 'moccasin' | 'navajowhite' | 'navy' | 'oldlace' | 'olive' | 'olivedrab' | 'orange' | 'orangered' | 'orchid' | 'palegoldenrod' | 'palegreen' | 'paleturquoise' | 'palevioletred' | 'papayawhip' | 'peachpuff' | 'peru' | 'pink' | 'plum' | 'powderblue' | 'purple' | 'rebeccapurple' | 'red' | 'rosybrown' | 'royalblue' | 'saddlebrown' | 'salmon' | 'sandybrown' | 'seagreen' | 'seashell' | 'sienna' | 'silver' | 'skyblue' | 'slateblue' | 'slategray' | 'slategrey' | 'snow' | 'springgreen' | 'steelblue' | 'tan' | 'teal' | 'thistle' | 'tomato' | 'turquoise' | 'violet' | 'wheat' | 'white' | 'whitesmoke' | 'yellow' | 'yellowgreen' | 'transparent' | 'currentColor' | $mol_style_func<'hsla' | 'rgba' | 'var'> | `#${string}` | `hsl(${Space}${Angle} ${Portion} ${Portion}${'' | `${Space}/${Space}${Portion}`}${Space})`;
    type Length = 0 | `${number}${$mol_style_unit_length}` | $mol_style_func<'calc' | 'var' | 'clamp'>;
    type Size = 'auto' | 'max-content' | 'min-content' | 'fit-content' | Length | Common;
    type Sides<Value> = {
        top?: Value;
        right?: Value;
        bottom?: Value;
        left?: Value;
        blockStart?: Value;
        blockEnd?: Value;
        inlineStart?: Value;
        inlineEnd?: Value;
    };
    type Directions<Value> = Value | readonly [Value, Value] | Sides<Value>;
    type Edges<Value> = {
        topLeft?: Value;
        topRight?: Value;
        bottomLeft?: Value;
        bottomRight?: Value;
    };
    type Borders<Value> = Value | readonly [Value, Value] | (Sides<Value> & Edges<Value>);
    type Single_animation_composition = 'replace' | 'add' | 'accumulate';
    type Single_animation_direction = 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
    type Single_animation_fill_mode = 'none' | 'forwards' | 'backwards' | 'both';
    type Single_animation_iteration_count = 'infinite' | number;
    type Single_animation_play_state = 'running' | 'paused';
    type Easing_function = Linear_easing_function | Cubic_bezier_easing_function | Step_easing_function;
    type Linear_easing_function = 'linear' | $mol_style_func<'linear'>;
    type Cubic_bezier_easing_function = 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | $mol_style_func<'cubic-bezier'>;
    type Step_easing_function = 'step-start' | 'step-end' | $mol_style_func<'steps'>;
    type Compat_auto = 'searchfield' | 'textarea' | 'push-button' | 'slider-horizontal' | 'checkbox' | 'radio' | 'menulist' | 'listbox' | 'meter' | 'progress-bar' | 'button';
    type Compat_special = 'textfield' | 'menulist-button';
    type Mix_blend_mode = Blend_mode | 'plus-darker' | 'plus-lighter';
    type Blend_mode = 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten' | 'color-dodge' | 'color-burn' | 'hard-light' | 'soft-light' | 'difference' | 'exclusion' | 'hue' | 'saturation' | 'color' | 'luminosity';
    type Box = 'border-box' | 'padding-box' | 'content-box';
    type Baseline_position = 'baseline' | `${'first' | 'last'} baseline`;
    type Content_distribution = 'space-between' | 'space-around' | 'space-evenly' | 'stretch';
    type Self_position = 'center' | 'start' | 'end' | 'self-start' | 'self-end' | 'flex-start' | 'flex-end';
    type Content_position = 'center' | 'start' | 'end' | 'flex-start' | 'flex-end';
    type Span_align = 'none' | 'start' | 'end' | 'center' | $mol_style_func<'var'>;
    type Snap_axis = 'x' | 'y' | 'block' | 'inline' | 'both' | $mol_style_func<'var'>;
    type Overflow = 'visible' | 'hidden' | 'clip' | 'scroll' | 'auto' | 'overlay' | Common;
    type Overflow_position = 'unsafe' | 'safe';
    type ContainRule = 'size' | 'layout' | 'style' | 'paint' | $mol_style_func<'var'>;
    type Repeat = 'repeat-x' | 'repeat-y' | 'repeat' | 'space' | 'round' | 'no-repeat' | $mol_style_func<'var'>;
    type BG_size = Length | 'auto' | 'contain' | 'cover';
    interface Overrides {
        /**
         * Sets the accent color for user-interface controls generated by some elements.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/accent-color
         */
        accentColor?: $mol_style_properties_color | Common;
        align?: {
            /**
             * Distribution of space between and around content items along a flexbox's cross-axis or a grid's block axis.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/align-content
             */
            content?: 'normal' | Baseline_position | Content_distribution | Content_position | `${Overflow_position} ${Content_position}` | Common;
            /**
             * Sets the align-self value on all direct children as a group.
             * In Flexbox, it controls the alignment of items on the Cross Axis.
             * In Grid Layout, it controls the alignment of items on the Block Axis within their grid area.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/align-items
             */
            items?: 'normal' | 'stretch' | Baseline_position | Self_position | `${Overflow_position} ${Self_position}` | Common;
            /**
             * Overrides a grid or flex item's align-items value.
             * In Grid, it aligns the item inside the grid area.
             * In Flexbox, it aligns the item on the cross axis.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/align-self
             */
            self?: 'auto' | 'normal' | 'stretch' | Baseline_position | Self_position | `${Overflow_position} ${Self_position}` | Common;
        };
        justify?: {
            /**
             * Distribution of space between and around content items along the main-axis of a flex container, and the inline axis of a grid container.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content
             */
            content?: 'normal' | Baseline_position | Content_distribution | Content_position | `${Overflow_position} ${Content_position}` | Common;
            /**
             * Sets the justify-self value on all direct children as a group.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/justify-items
             */
            items?: 'normal' | 'stretch' | Baseline_position | Self_position | `${Overflow_position} ${Self_position}` | Common;
            /**
             * Way a box is justified inside its alignment container along the appropriate axis.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/justify-self
             */
            self?: 'auto' | 'normal' | 'stretch' | Baseline_position | Self_position | `${Overflow_position} ${Self_position}` | Common;
        };
        /**
         * resets all of an element's properties except unicode-bidi, direction, and CSS Custom Properties.
         * It can set properties to their initial or inherited values, or to the values specified in another cascade layer or stylesheet origin.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/all
         */
        all?: Common;
        animation?: {
            /**
             * Specifies the composite operation to use when multiple animations affect the same property simultaneously.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-composition
             */
            composition?: Single_animation_composition | Single_animation_composition[][] | Common;
            /**
             * Specifies the amount of time to wait from applying the animation to an element before beginning to perform the animation.
             * The animation can start later, immediately from its beginning, or immediately and partway through the animation.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
             */
            delay?: $mol_style_unit_str<$mol_style_unit_time> | $mol_style_unit_str<$mol_style_unit_time>[][] | Common;
            /**
             * Sets whether an animation should play forward, backward, or alternate back and forth between playing the sequence forward and backward.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-direction
             */
            direction?: Single_animation_direction | Single_animation_direction[][] | Common;
            /**
             * Sets the length of time that an animation takes to complete one cycle.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration
             */
            duration?: $mol_style_unit_str<$mol_style_unit_time> | $mol_style_unit_str<$mol_style_unit_time>[][] | Common;
            /**
             * Sets how a CSS animation applies styles to its target before and after its execution.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
             */
            fillMode?: Single_animation_fill_mode | Single_animation_fill_mode[][] | Common;
            /**
             * Sets the number of times an animation sequence should be played before stopping.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count
             */
            iterationCount?: Single_animation_iteration_count | Single_animation_iteration_count[][] | Common;
            /**
             * Specifies the names of one or more keyframes at-rules that describe the animation to apply to an element.
             * Multiple keyframe at-rules are specified as a comma-separated list of names.
             * If the specified name does not match any keyframe at-rule, no properties are animated.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-name
             */
            name?: 'none' | string & {} | ('none' | string & {})[][] | Common;
            /**
             * Sets whether an animation is running or paused.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state
             */
            playState?: Single_animation_play_state | Single_animation_play_state[][] | Common;
            /**
             * Sets how an animation progresses through the duration of each cycle.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timing-function
             */
            timingFunction?: Easing_function | Easing_function[][] | Common;
        };
        /**
         * Used to control native appearance of UI controls, that are based on operating system's theme.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/appearance
         */
        appearance?: 'none' | 'auto' | Compat_auto | Compat_special | Common;
        /**
         * Sets a preferred aspect ratio for the box, which will be used in the calculation of auto sizes and some other layout functions.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio
         */
        aspectRatio?: 'auto' | number | `${number} / ${number}`;
        /**
         * lets you apply graphical effects such as blurring or color shifting to the area behind an element.
         * Because it applies to everything behind the element, to see the effect you must make the element
         * or its background at least partially transparent.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter
         */
        backdropFilter: $mol_style_func<$mol_style_func_filter> | $mol_style_func<'url'> | ($mol_style_func<$mol_style_func_filter> | $mol_style_func<'url'>)[][] | 'none' | Common;
        /**
         * Sets whether the back face of an element is visible when turned towards the user.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/backface-visibility
         */
        backfaceVisibility: 'visible' | 'hidden' | Common;
        /**
         * How the browser distributes space between and around content items along the main-axis of a flex container, and the inline axis of a grid container.
         * @see https://developer.mozilla.org/ru/docs/Web/CSS/justify-content
         */
        justifyContent?: 'start' | 'end' | 'flex-start' | 'flex-end' | 'left' | 'right' | 'space-between' | 'space-around' | 'space-evenly' | 'normal' | 'stretch' | 'center' | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/gap */
        gap?: Length | readonly [Length, Length] | Common;
        /**
         * All background style properties.
         * @see https://developer.mozilla.org/ru/docs/Web/CSS/background
         * */
        background?: 'none' | {
            /**
             * Sets whether a background image's position is fixed within the viewport, or scrolls with its containing block.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/background-attachment
             */
            attachment?: 'scroll' | 'fixed' | 'local' | ('scroll' | 'fixed' | 'local')[][] | Common;
            /**
             * Sets how an element's background images should blend with each other and with the element's background color.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/background-blend-mode
             */
            blendMode?: Mix_blend_mode | Mix_blend_mode[][] | Common;
            /**
             * Sets whether an element's background extends underneath its border box, padding box, or content box.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip
             */
            clip?: Box | Box[][] | Common;
            /**
             * Background color.
             * @see https://developer.mozilla.org/ru/docs/Web/CSS/background-color
             */
            color?: $mol_style_properties_color | Common;
            /**
             * Background images.
             * @see https://developer.mozilla.org/ru/docs/Web/CSS/background-image
             */
            image?: readonly (readonly [$mol_style_func<$mol_style_func_image> | string & {}])[] | 'none' | Common;
            /**
             * How background images are repeated.
             * @see https://developer.mozilla.org/ru/docs/Web/CSS/background-repeat
             */
            repeat?: Repeat | [Repeat, Repeat] | Common;
            /** @see https://developer.mozilla.org/ru/docs/Web/CSS/background-position */
            position?: 'left' | 'right' | 'top' | 'bottom' | 'center' | Common;
            /** @see https://developer.mozilla.org/ru/docs/Web/CSS/background-size */
            size?: (BG_size | [BG_size] | [BG_size, BG_size])[];
        };
        /** @see https://developer.mozilla.org/ru/docs/Web/CSS/box-shadow */
        box?: {
            /**
             * Shadow effects around an element's frame.
             * @see https://developer.mozilla.org/ru/docs/Web/CSS/box-shadow
             */
            shadow?: readonly ([
                ...[inset: 'inset'] | [],
                x: Length,
                y: Length,
                blur: Length,
                spread: Length,
                color: $mol_style_properties_color
            ] | {
                inset?: boolean;
                x: Length;
                y: Length;
                blur: Length;
                spread: Length;
                color: $mol_style_properties_color;
            })[] | 'none' | Common;
        };
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rx */
        rx?: Length | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/ry */
        ry?: Length | Common;
        /** @see https://developer.mozilla.org/ru/docs/Web/CSS/font */
        font?: {
            /**
             * Whether a font should be styled.
             * @see https://developer.mozilla.org/ru/docs/Web/CSS/font-style
             */
            style?: 'normal' | 'italic' | Common;
            /**
             * Weight (or boldness) of the font.
             * @see https://developer.mozilla.org/ru/docs/Web/CSS/font-weight
             */
            weight?: 'normal' | 'bold' | 'lighter' | 'bolder' | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | Common;
            /**
             * Size of the font. Changing the font size also updates the sizes of the font size-relative length units.
             * @see https://developer.mozilla.org/ru/docs/Web/CSS/font-size
             */
            size?: 'xx-small' | 'x-small' | 'small' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'xxx-large' | 'smaller' | 'larger' | Length | Common;
            /**
             * Prioritized list of one or more font family names and/or generic family names.
             * @see https://developer.mozilla.org/ru/docs/Web/CSS/font-family
             */
            family?: string & {} | 'serif' | 'sans-serif' | 'monospace' | 'cursive' | 'fantasy' | 'system-ui' | 'ui-serif' | 'ui-sans-serif' | 'ui-monospace' | 'ui-rounded' | 'emoji' | 'math' | 'fangsong' | Common;
        };
        /**
         * Foreground color value of text and text decorations, and sets the `currentcolor` value.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/color
         */
        color?: $mol_style_properties_color | Common;
        /**
         * Whether an element is treated as a block or inline element and the layout used for its children, such as flow layout, grid or flex.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/display
         */
        display?: 'block' | 'inline' | 'run-in' | 'list-item' | 'none' | 'flow' | 'flow-root' | 'table' | 'flex' | 'grid' | 'contents' | 'table-row-group' | 'table-header-group' | 'table-footer-group' | 'table-column-group' | 'table-row' | 'table-cell' | 'table-column' | 'table-caption' | 'inline-block' | 'inline-table' | 'inline-flex' | 'inline-grid' | 'ruby' | 'ruby-base' | 'ruby-text' | 'ruby-base-container' | 'ruby-text-container' | Common;
        /**
         * What to do when an element's content is too big to fit in its block formatting context. It is a shorthand for `overflowX` and `overflowY`.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/overflow
         */
        overflow?: Overflow | {
            /**
             * What shows when content overflows a block-level element's left and right edges.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-x
             */
            x?: Overflow | Common;
            /**
             * What shows when content overflows a block-level element's top and bottom edges.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-y
             */
            y?: Overflow | Common;
            /**
             * A way to opt out of the browser's scroll anchoring behavior, which adjusts scroll position to minimize content shifts.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-anchor
             */
            anchor?: 'auto' | 'none' | Common;
        };
        /**
         * Indicate that an element and its contents are, as much as possible, independent of the rest of the document tree. This allows the browser to recalculate layout, style, paint, size, or any combination of them for a limited area of the DOM and not the entire page, leading to obvious performance benefits.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/contain
         */
        contain?: 'none' | 'strict' | 'content' | ContainRule | readonly ContainRule[] | Common;
        /**
         * How white space inside an element is handled.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/white-space
         */
        whiteSpace?: 'normal' | 'nowrap' | 'break-spaces' | 'pre' | 'pre-wrap' | 'pre-line' | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-overflow-scrolling */
        webkitOverflowScrolling?: 'auto' | 'touch' | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-color */
        scrollbar?: {
            /**
             * Color of thumb and track of scrollbars.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-color
             */
            color?: readonly [$mol_style_properties_color, $mol_style_properties_color] | 'auto' | Common;
            /**
             * Maximum thickness of scrollbars.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-width
             */
            width?: 'auto' | 'thin' | 'none' | Common;
        };
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-behavior */
        scroll?: {
            /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-marker-group */
            marker?: {
                group?: 'before' | 'after' | Common;
            };
            /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-align */
            snap?: {
                /**
                 * How strictly snap points are enforced on the scroll container in case there is one.
                 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-type
                 */
                type: 'none' | Snap_axis | readonly [Snap_axis, 'mandatory' | 'proximity'] | Common;
                /**
                 * Whether the scroll container is allowed to "pass over" possible snap positions.
                 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-stop
                 */
                stop: 'normal' | 'always' | Common;
                /**
                 * The box’s snap position as an alignment of its snap area (as the alignment subject) within its snap container’s snapport (as the alignment container). The two values specify the snapping alignment in the block axis and inline axis, respectively. If only one value is specified, the second value defaults to the same value.
                 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-align
                 */
                align: Span_align | readonly [Span_align, Span_align] | Common;
            };
            /**
             * Offsets for the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding
             */
            padding?: Directions<Length | 'auto'>;
        };
        /**
         * Element's width. By default, it sets the width of the content area, but if `boxSizing` is set to `border-box`, it sets the width of the border area.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/width
         */
        width?: Size;
        /**
         * Minimum width of an element. It prevents the used value of the `width` property from becoming smaller than the value specified for `minWidth`.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/min-width
         */
        minWidth?: Size;
        /**
         * Maximum width of an element. It prevents the used value of the `width` property from becoming larger than the value specified for `maxWidth`.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/max-width
         */
        maxWidth?: Size;
        /**
         * Height of an element. By default, the property defines the height of the content area. If box-sizing is set to border-box, however, it instead determines the height of the border area.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/height
         */
        height?: Size;
        /**
         * Minimum height of an element. It prevents the used value of the `height` property from becoming smaller than the value specified for `minHeight`.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/min-height
         */
        minHeight?: Size;
        /**
         * Maximum height of an element. It prevents the used value of the `height` property from becoming larger than the value specified for `maxHeight`.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/max-height
         */
        maxHeight?: Size;
        /**
         * Margin area on all four sides of an element.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/margin
         */
        margin?: Directions<Length | 'auto'>;
        /**
         * Padding area on all four sides of an element.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/padding
         */
        padding?: Directions<Length | 'auto'>;
        /**
         * How an element is positioned in a document. The `top`, `right`, `bottom`, and `left` properties determine the final location of positioned elements.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/position
         */
        position?: 'static' | 'relative' | 'absolute' | 'sticky' | 'fixed' | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/top */
        top?: Length | 'auto' | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/right */
        right?: Length | 'auto' | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/bottom */
        bottom?: Length | 'auto' | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/left */
        left?: Length | 'auto' | Common;
        /** @see https://developer.mozilla.org/en-US/docs/Web/CSS/border */
        border?: Borders<{
            /**
             * Rounds the corners of an element's outer border edge. You can set a single radius to make circular corners, or two radii to make elliptical corners.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius
             */
            radius?: Length | [Length, Length];
            /**
             * Line style for all four sides of an element's border.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius
             */
            style?: 'none' | 'hidden' | 'dotted' | 'dashed' | 'solid' | 'double' | 'groove' | 'ridge' | 'inset' | 'outset' | Common;
            /**
             * Color of element's border.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/border-color
             */
            color?: $mol_style_properties_color | Common;
            /**
             * Width of element's border.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/border-width
             */
            width?: Length | Common;
        }>;
        /**
         * How a flex item will grow or shrink to fit the space available in its flex container. It is a shorthand for `flexGrow`, `flexShrink`, and `flexBasis`.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/flex
         */
        flex?: 'none' | 'auto' | {
            /**
             * Growing weight of the flex item. Negative values are considered invalid. Defaults to 1 when omitted.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/flex-grow
             */
            grow?: number | Common;
            /**
             * Shrinking weight of the flex item. Negative values are considered invalid. Defaults to 1 when omitted.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/flex-shrink
             */
            shrink?: number | Common;
            /**
             * Preferred size of the flex item. A value of 0 must have a unit to avoid being interpreted as a flexibility. Defaults to 0 when omitted.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/flex-basis
             */
            basis?: Size | Common;
            /**
             * How flex items are placed in the flex container defining the main axis and the direction (normal or reversed).
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/flex-basis
             */
            direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse' | Common;
            /**
             * Whether flex items are forced onto one line or can wrap onto multiple lines. If wrapping is allowed, it sets the direction that lines are stacked.
             * @see https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap
             */
            wrap?: 'wrap' | 'nowrap' | 'wrap-reverse' | Common;
        };
        container?: {
            name?: string;
            type?: Container_type | readonly Container_type[];
        };
        /**
         * Z-order of a positioned element and its descendants or flex items. Overlapping elements with a larger z-index cover those with a smaller one.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/z-index
         */
        zIndex: number | Common;
        /**
         * Degree to which content behind an element is hidden, and is the opposite of transparency.
         * @see https://developer.mozilla.org/en-US/docs/Web/CSS/opacity
         */
        opacity: number | Common;
    }
    type Container_type = 'normal' | 'size' | 'inline-size' | 'scroll-state' | 'anchored';
    export {};
}

declare namespace $ {
    /** Create record of CSS variables. */
    function $mol_style_prop<Keys extends string[]>(prefix: string, keys: Keys): Record<Keys[number], $mol_style_func<"var", unknown>>;
}

declare namespace $ {
    /**
     * Theme css variables
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_textarea_demo
     */
    const $mol_theme: Record<"image" | "line" | "text" | "field" | "focus" | "hue" | "back" | "hover" | "card" | "current" | "special" | "control" | "shade" | "spirit" | "hue_spread", $mol_style_func<"var", unknown>>;
}

declare namespace $ {
}

declare namespace $ {
    /**
     * Gap in CSS
     * @see https://page.hyoo.ru/#!=msdb74_bm7nsq
     */
    let $mol_gap: Record<"text" | "block" | "blur" | "page" | "space" | "round" | "emoji", $mol_style_func<"var", unknown>>;
}

declare namespace $ {
}

declare namespace $ {
    function $mol_dom_render_children(el: Element | DocumentFragment, childNodes: NodeList | Array<Node | string | null>): void;
}

declare namespace $ {
    /**
     * Recursive `Partial`.
     *
     * 	let props : $mol_type_partial_deep< HTMLElement > = { style : { display : 'block' } }
     */
    type $mol_type_partial_deep<Val> = Val extends object ? Val extends Function ? Val : {
        [field in keyof Val]?: $mol_type_partial_deep<Val[field]> | undefined;
    } : Val;
}

declare namespace $ {
    let $mol_jsx_prefix: string;
    let $mol_jsx_crumbs: string;
    let $mol_jsx_booked: null | Set<string>;
    let $mol_jsx_document: $mol_jsx.JSX.ElementClass['ownerDocument'];
    const $mol_jsx_frag = "";
    /**
     * JSX adapter that makes DOM tree.
     * Generates global unique ids for every DOM-element by components tree with ids.
     * Ensures all local ids are unique.
     * Can reuse an existing nodes by GUIDs when used inside [`mol_jsx_attach`](https://github.com/hyoo-ru/mam_mol/tree/master/jsx/attach).
     */
    function $mol_jsx<Props extends $mol_jsx.JSX.IntrinsicAttributes, Children extends Array<Node | string>>(Elem: string | ((props: Props, ...children: Children) => Element), props: Props, ...childNodes: Children): Element | DocumentFragment;
    namespace $mol_jsx.JSX {
        interface Element extends HTMLElement {
            class?: string;
        }
        interface ElementClass {
            attributes: {};
            ownerDocument: Pick<Document, 'getElementById' | 'createElementNS' | 'createDocumentFragment'>;
            childNodes: Array<Node | string>;
            valueOf(): Element;
        }
        type OrString<Dict> = {
            [key in keyof Dict]: Dict[key] | string;
        };
        /** Props for html elements */
        type IntrinsicElements = {
            [key in keyof ElementTagNameMap]?: $.$mol_type_partial_deep<OrString<Element & IntrinsicAttributes & ElementTagNameMap[key]>>;
        };
        /** Additional undeclared props */
        interface IntrinsicAttributes {
            id?: string;
            xmlns?: string;
        }
        interface ElementAttributesProperty {
            attributes: {};
        }
        interface ElementChildrenAttribute {
        }
    }
}

declare namespace $ {
    class $mol_window extends $mol_object {
        static size(): {
            width: number;
            height: number;
        };
    }
}

declare namespace $ {
    /** Returns string key for any value. */
    function $mol_key<Value>(value: Value): string;
}

declare namespace $ {
    class $mol_after_timeout extends $mol_object2 {
        delay: number;
        task: () => void;
        id: any;
        constructor(delay: number, task: () => void);
        destructor(): void;
    }
}

declare namespace $ {
    class $mol_after_frame extends $mol_after_timeout {
        task: () => void;
        constructor(task: () => void);
    }
}

declare namespace $ {
    /**
     * Decorates method to fiber to ensure it is executed only once inside other fiber.
     */
    function $mol_wire_method<Host extends object, Args extends readonly any[]>(host: Host, field: PropertyKey, descr?: TypedPropertyDescriptor<(...args: Args) => any>): {
        value: (this: Host, ...args: Args) => any;
        enumerable?: boolean;
        configurable?: boolean;
        writable?: boolean;
        get?: (() => (...args: Args) => any) | undefined;
        set?: ((value: (...args: Args) => any) => void) | undefined;
    };
}

declare namespace $ {
    /**
     * Returns `Tuple` without first element.
     *
     * 	$mol_type_tail<[ 1 , 2 , 3 ]> // [ 2, 3 ]
     */
    type $mol_type_tail<Tuple extends readonly any[]> = ((...tail: Tuple) => any) extends ((head: any, ...tail: infer Tail) => any) ? Tail : never;
}

declare namespace $ {
    /**
     * Returns last element of `Tuple`.
     *
     * 	$mol_type_tail<[ 1 , 2 , 3 ]> // 3
     */
    type $mol_type_foot<Tuple extends readonly any[]> = Tuple['length'] extends 0 ? never : Tuple[$mol_type_tail<Tuple>['length']];
}

declare namespace $ {
    /** Long-living fiber. */
    class $mol_wire_atom<Host, Args extends readonly unknown[], Result> extends $mol_wire_fiber<Host, Args, Result> {
        static solo<Host, Args extends readonly unknown[], Result>(host: Host, task: (this: Host, ...args: Args) => Result): $mol_wire_atom<Host, Args, Result>;
        static plex<Host, Args extends readonly unknown[], Result>(host: Host, task: (this: Host, ...args: Args) => Result, key: Args[0]): $mol_wire_atom<Host, Args, Result>;
        static watching: Set<$mol_wire_atom<any, any, any>>;
        static watcher: $mol_after_frame | null;
        static watch(): void;
        watch(): void;
        /**
         * Update atom value through another temp fiber.
         */
        resync(args: Args): Error | Result | Promise<Error | Result>;
        once(): Awaited<Result>;
        channel(): ((next?: $mol_type_foot<Args>) => Awaited<Result>) & {
            atom: $mol_wire_atom<Host, Args, Result>;
        };
        destructor(): void;
        put(next: Result | Error | Promise<Result | Error>): Error | Result | Promise<Error | Result>;
    }
}

declare namespace $ {
    /** Decorates solo object channel to [mol_wire_atom](../atom/atom.ts). */
    export function $mol_wire_solo<Args extends any[]>(host: object, field: string, descr?: TypedPropertyDescriptor<(...args: Args) => any>): TypedPropertyDescriptor<(...args: First_optional<Args>) => any>;
    type First_optional<Args extends any[]> = Args extends [] ? [] : [Args[0] | undefined, ...$mol_type_tail<Args>];
    export {};
}

declare namespace $ {
    /** Reactive memoizing multiplexed property decorator. */
    function $mol_wire_plex<Args extends [any, ...any[]]>(host: object, field: string, descr?: TypedPropertyDescriptor<(...args: Args) => any>): {
        value: (this: typeof host, ...args: Args) => any;
        enumerable?: boolean;
        configurable?: boolean;
        writable?: boolean;
        get?: (() => (...args: Args) => any) | undefined;
        set?: ((value: (...args: Args) => any) => void) | undefined;
    };
}

declare namespace $ {
    /**
     * Reactive memoizing solo property decorator from [mol_wire](../wire/README.md)
     * @example
     * '@' $mol_mem
     * name(next?: string) {
     * 	return next ?? 'default'
     * }
     * @see https://mol.hyoo.ru/#!section=docs/=qxmh6t_sinbmb
     */
    let $mol_mem: typeof $mol_wire_solo;
    /**
     * Reactive memoizing multiplexed property decorator [mol_wire](../wire/README.md)
     * @example
     * '@' $mol_mem_key
     * name(id: number, next?: string) {
     *  return next ?? 'default'
     * }
     * @see https://mol.hyoo.ru/#!section=docs/=qxmh6t_sinbmb
     */
    let $mol_mem_key: typeof $mol_wire_plex;
}

declare namespace $ {
    function $mol_guard_defined<T>(value: T): value is NonNullable<T>;
}

declare namespace $ {
    class $mol_view_selection extends $mol_object {
        static focused(next?: Element[], notify?: 'notify'): Element[];
    }
}

declare namespace $ {
    class $mol_wrapper extends $mol_object2 {
        static wrap: (task: (...ags: any[]) => any) => (...ags: any[]) => any;
        static run<Result>(task: () => Result): Result;
        static func<Args extends any[], Result, Host = void>(func: (this: Host, ...args: Args) => Result): (this: Host, ...args: Args) => Result;
        static get class(): <Class extends new (...args: any[]) => any>(Class: Class) => Class;
        static get method(): (obj: object, name: PropertyKey, descr?: TypedPropertyDescriptor<any>) => TypedPropertyDescriptor<any>;
        static get field(): <Host extends object, Field extends keyof Host, Args extends any[], Result>(obj: Host, name: Field, descr?: TypedPropertyDescriptor<Result>) => TypedPropertyDescriptor<Result>;
    }
}

declare namespace $ {
    class $mol_memo extends $mol_wrapper {
        static wrap<This extends object, Value>(task: (this: This, next?: Value) => Value): (this: This, next?: Value) => Value | undefined;
    }
}

declare namespace $ {
    function $mol_dom_qname(name: string): string;
}

declare namespace $ {
    /** Run code without state changes */
    function $mol_wire_probe<Value>(task: () => Value, def?: Value): Value | undefined;
}

declare namespace $ {
    /**
     * Real-time refresh current atom.
     * Don't use if possible. May reduce performance.
     */
    function $mol_wire_watch(): void;
}

declare namespace $ {
    /**
     * Returns closure that returns constant value.
     * @example
     * const rnd = $mol_const( Math.random() )
     */
    function $mol_const<Value>(value: Value): {
        (): Value;
        '()': Value;
    };
}

declare namespace $ {
    function $mol_dom_render_attributes(el: Element, attrs: {
        [key: string]: string | number | boolean | null;
    }): void;
}

declare namespace $ {
    function $mol_dom_render_events(el: Element, events: {
        [key: string]: (event: Event) => any;
    }, passive?: boolean): void;
}

declare namespace $ {
    function $mol_error_message(this: $, error: unknown): string;
}

declare namespace $ {
    function $mol_dom_render_styles(el: Element, styles: {
        [key: string]: string | number;
    }): void;
}

declare namespace $ {
    function $mol_dom_render_fields(el: Element, fields: {
        [key: string]: any;
    }): void;
}

declare namespace $ {
    /** Convert a pseudo-synchronous (Suspense API) API to an explicit asynchronous one (for integrating with external systems). */
    export function $mol_wire_async<Host extends object>(obj: Host): ObjectOrFunctionResultPromisify<Host>;
    type FunctionResultPromisify<Some> = Some extends (...args: infer Args) => infer Res ? Res extends PromiseLike<unknown> ? Some : (...args: Args) => Promise<Res> : Some;
    type MethodsResultPromisify<Host extends Object> = {
        [K in keyof Host]: FunctionResultPromisify<Host[K]>;
    };
    type ObjectOrFunctionResultPromisify<Some> = (Some extends (...args: any) => unknown ? FunctionResultPromisify<Some> : {}) & (Some extends Object ? MethodsResultPromisify<Some> : Some);
    export {};
}

declare namespace $ {
    /**
     * Extracts keys from `Input` which values extends `Upper` and extendable by `Lower`.
     *
     * 	type MathConstants = $mol_type_keys_extract< Math , number > // "E" | "PI" ...
     */
    type $mol_type_keys_extract<Input, Upper, Lower = never> = {
        [Field in keyof Input]: unknown extends Input[Field] ? never : Input[Field] extends never ? never : Input[Field] extends Upper ? [
            Lower
        ] extends [Input[Field]] ? Field : never : never;
    }[keyof Input];
}

declare namespace $ {
    /**
     * Picks keys from `Input` which values extends `Upper`.
     *
     * 	type MathConstants = $mol_type_pick< Math , number > // { E , PI , ... }
     */
    type $mol_type_pick<Input, Upper> = Pick<Input, $mol_type_keys_extract<Input, Upper>>;
}

declare namespace $ {
}

/** @jsx $mol_jsx */
declare namespace $ {
    type $mol_view_content = $mol_view | Node | string | number | boolean | null;
    function $mol_view_visible_width(): number;
    function $mol_view_visible_height(): number;
    function $mol_view_state_key(suffix: string): string;
    /**
     * The base class for all visual components. It provides the infrastructure for reactive lazy rendering, handling exceptions.
     * @see https://mol.hyoo.ru/#!section=docs/=vv2nig_s5zr0f
     */
    class $mol_view extends $mol_object {
        static Root<This extends typeof $mol_view>(this: This, id: number): InstanceType<This>;
        static roots(): $mol_view[];
        static auto(): void;
        title(): string;
        hint(): string;
        focused(next?: boolean): boolean;
        state_key(suffix?: string): string;
        dom_name(): string;
        dom_name_space(): string;
        sub(): readonly $mol_view_content[];
        sub_visible(): readonly $mol_view_content[];
        minimal_width(): number;
        maximal_width(): number;
        minimal_height(): number;
        static watchers: Set<$mol_view>;
        view_rect(): {
            width: number;
            height: number;
            left: number;
            right: number;
            top: number;
            bottom: number;
        } | null;
        dom_id(): string;
        dom_node_external(next?: Element): Element;
        dom_node(next?: Element): Element;
        dom_final(): Element | undefined;
        dom_tree(next?: Element): Element;
        dom_node_actual(): Element;
        auto(): any;
        render(): void;
        static view_classes(): (typeof $mol_view)[];
        static _view_names?: Map<string, string[]>;
        static view_names(suffix: string): string[];
        view_names_owned(): string[];
        view_names(): Set<string>;
        theme(next?: string | null): string | null | undefined;
        attr_static(): {
            [key: string]: string | number | boolean | null;
        };
        attr(): {};
        style(): {
            [key: string]: string | number;
        };
        field(): {
            [key: string]: any;
        };
        event(): {
            [key: string]: (event: Event) => void;
        };
        event_async(): {
            [x: string]: (event: Event) => Promise<void>;
        };
        plugins(): readonly $mol_view[];
        [$mol_dev_format_head](): any[];
        /** Deep search view by predicate. */
        view_find(check: (path: $mol_view, text?: string) => boolean, path?: $mol_view[]): Generator<$mol_view[]>;
        /** Renders path of views to DOM. */
        force_render(path: Set<$mol_view>): void;
        /** Renders view to DOM and scroll to it. */
        ensure_visible(view: $mol_view, align?: ScrollLogicalPosition): void;
        bring(): void;
        destructor(): void;
    }
    type $mol_view_all = $mol_type_pick<$, typeof $mol_view>;
}

declare namespace $ {
    /** Plugin is component without its own DOM element, but instead uses the owner DOM element */
    class $mol_plugin extends $mol_view {
        dom_node_external(next?: Element): Element;
        render(): void;
    }
}

declare namespace $ {
    class $mol_dom_listener extends $mol_object {
        _node: any;
        _event: string;
        _handler: (event: any) => any;
        _config: boolean | {
            passive: boolean;
        };
        constructor(_node: any, _event: string, _handler: (event: any) => any, _config?: boolean | {
            passive: boolean;
        });
        destructor(): void;
    }
}

declare namespace $ {
    class $mol_print extends $mol_object {
        static before(): $mol_dom_listener;
        static after(): $mol_dom_listener;
        static active(next?: boolean): boolean;
    }
}

declare namespace $ {
    type $mol_style_pseudo_class = ':active' | ':any' | ':any-link' | ':checked' | ':default' | ':defined' | ':dir(rtl)' | ':dir(ltr)' | ':disabled' | ':empty' | ':enabled' | ':first' | ':first-child' | ':first-of-type' | ':fullscreen' | ':focus' | ':focus-visible' | ':focus-within' | ':hover' | ':indeterminate' | ':in-range' | ':invalid' | ':last-child' | ':last-of-type' | ':left' | ':link' | `:not(${string})` | `:nth-child(${string})` | `:nth-last-child(${string})` | `:nth-of-type(${string})` | `:nth-last-of-type(${string})` | ':only-child' | ':only-of-type' | ':optional' | ':out-of-range' | ':placeholder-shown' | ':read-only' | ':read-write' | ':required' | ':right' | ':root' | ':scope' | ':target' | ':target-current' | ':valid' | ':visited';
}

declare namespace $ {
    type $mol_style_pseudo_element = '::after' | '::before' | '::cue' | '::first-letter' | '::first-line' | '::selection' | '::slotted' | '::backdrop' | '::placeholder' | '::marker' | '::spelling-error' | '::grammar-error' | '::scroll-marker' | '::scroll-marker-group' | '::-webkit-calendar-picker-indicator' | '::-webkit-color-swatch' | '::-webkit-color-swatch-wrapper' | '::-webkit-details-marker' | '::-webkit-file-upload-button' | '::-webkit-image-inner-element' | '::-webkit-inner-spin-button' | '::-webkit-input-placeholder' | '::-webkit-input-speech-button' | '::-webkit-keygen-select' | '::-webkit-media-controls-panel' | '::-webkit-media-controls-timeline-container' | '::-webkit-media-slider-container' | '::-webkit-meter-bar' | '::-webkit-meter-even-less-good-value' | '::-webkit-meter-optimum-value' | '::-webkit-meter-suboptimal-value' | '::-webkit-progress-bar' | '::-webkit-progress-value' | '::-webkit-resizer' | '::-webkit-resizer:window-inactive' | '::-webkit-scrollbar' | '::-webkit-scrollbar-button' | '::-webkit-scrollbar-button:disabled' | '::-webkit-scrollbar-button:double-button:horizontal:end:decrement' | '::-webkit-scrollbar-button:double-button:horizontal:end:increment' | '::-webkit-scrollbar-button:double-button:horizontal:end:increment:corner-present' | '::-webkit-scrollbar-button:double-button:horizontal:start:decrement' | '::-webkit-scrollbar-button:double-button:horizontal:start:increment' | '::-webkit-scrollbar-button:double-button:vertical:end:decrement' | '::-webkit-scrollbar-button:double-button:vertical:end:increment' | '::-webkit-scrollbar-button:double-button:vertical:end:increment:corner-present' | '::-webkit-scrollbar-button:double-button:vertical:start:decrement' | '::-webkit-scrollbar-button:double-button:vertical:start:increment' | '::-webkit-scrollbar-button:end' | '::-webkit-scrollbar-button:end:decrement' | '::-webkit-scrollbar-button:end:increment' | '::-webkit-scrollbar-button:horizontal' | '::-webkit-scrollbar-button:horizontal:decrement' | '::-webkit-scrollbar-button:horizontal:decrement:active' | '::-webkit-scrollbar-button:horizontal:decrement:hover' | '::-webkit-scrollbar-button:horizontal:decrement:window-inactive' | '::-webkit-scrollbar-button:horizontal:end' | '::-webkit-scrollbar-button:horizontal:end:decrement' | '::-webkit-scrollbar-button:horizontal:end:increment' | '::-webkit-scrollbar-button:horizontal:end:increment:corner-present' | '::-webkit-scrollbar-button:horizontal:increment' | '::-webkit-scrollbar-button:horizontal:increment:active' | '::-webkit-scrollbar-button:horizontal:increment:hover' | '::-webkit-scrollbar-button:horizontal:increment:window-inactive' | '::-webkit-scrollbar-button:horizontal:start' | '::-webkit-scrollbar-button:horizontal:start:decrement' | '::-webkit-scrollbar-button:horizontal:start:increment' | '::-webkit-scrollbar-button:start' | '::-webkit-scrollbar-button:start:decrement' | '::-webkit-scrollbar-button:start:increment' | '::-webkit-scrollbar-button:vertical' | '::-webkit-scrollbar-button:vertical:decrement' | '::-webkit-scrollbar-button:vertical:decrement:active' | '::-webkit-scrollbar-button:vertical:decrement:hover' | '::-webkit-scrollbar-button:vertical:decrement:window-inactive' | '::-webkit-scrollbar-button:vertical:end' | '::-webkit-scrollbar-button:vertical:end:decrement' | '::-webkit-scrollbar-button:vertical:end:increment' | '::-webkit-scrollbar-button:vertical:end:increment:corner-present' | '::-webkit-scrollbar-button:vertical:increment' | '::-webkit-scrollbar-button:vertical:increment:active' | '::-webkit-scrollbar-button:vertical:increment:hover' | '::-webkit-scrollbar-button:vertical:increment:window-inactive' | '::-webkit-scrollbar-button:vertical:start' | '::-webkit-scrollbar-button:vertical:start:decrement' | '::-webkit-scrollbar-button:vertical:start:increment' | '::-webkit-scrollbar-corner' | '::-webkit-scrollbar-corner:window-inactive' | '::-webkit-scrollbar-thumb' | '::-webkit-scrollbar-thumb:horizontal' | '::-webkit-scrollbar-thumb:horizontal:active' | '::-webkit-scrollbar-thumb:horizontal:hover' | '::-webkit-scrollbar-thumb:horizontal:window-inactive' | '::-webkit-scrollbar-thumb:vertical' | '::-webkit-scrollbar-thumb:vertical:active' | '::-webkit-scrollbar-thumb:vertical:hover' | '::-webkit-scrollbar-thumb:vertical:window-inactive' | '::-webkit-scrollbar-track' | '::-webkit-scrollbar-track-piece' | '::-webkit-scrollbar-track-piece:disabled' | '::-webkit-scrollbar-track-piece:end' | '::-webkit-scrollbar-track-piece:horizontal:decrement' | '::-webkit-scrollbar-track-piece:horizontal:decrement:active' | '::-webkit-scrollbar-track-piece:horizontal:decrement:hover' | '::-webkit-scrollbar-track-piece:horizontal:end' | '::-webkit-scrollbar-track-piece:horizontal:end:corner-present' | '::-webkit-scrollbar-track-piece:horizontal:end:double-button' | '::-webkit-scrollbar-track-piece:horizontal:end:no-button' | '::-webkit-scrollbar-track-piece:horizontal:end:no-button:corner-present' | '::-webkit-scrollbar-track-piece:horizontal:end:single-button' | '::-webkit-scrollbar-track-piece:horizontal:increment' | '::-webkit-scrollbar-track-piece:horizontal:increment:active' | '::-webkit-scrollbar-track-piece:horizontal:increment:hover' | '::-webkit-scrollbar-track-piece:horizontal:start' | '::-webkit-scrollbar-track-piece:horizontal:start:double-button' | '::-webkit-scrollbar-track-piece:horizontal:start:no-button' | '::-webkit-scrollbar-track-piece:horizontal:start:single-button' | '::-webkit-scrollbar-track-piece:start' | '::-webkit-scrollbar-track-piece:vertical:decrement' | '::-webkit-scrollbar-track-piece:vertical:decrement:active' | '::-webkit-scrollbar-track-piece:vertical:decrement:hover' | '::-webkit-scrollbar-track-piece:vertical:end' | '::-webkit-scrollbar-track-piece:vertical:end:corner-present' | '::-webkit-scrollbar-track-piece:vertical:end:double-button' | '::-webkit-scrollbar-track-piece:vertical:end:no-button' | '::-webkit-scrollbar-track-piece:vertical:end:no-button:corner-present' | '::-webkit-scrollbar-track-piece:vertical:end:single-button' | '::-webkit-scrollbar-track-piece:vertical:increment' | '::-webkit-scrollbar-track-piece:vertical:increment:active' | '::-webkit-scrollbar-track-piece:vertical:increment:hover' | '::-webkit-scrollbar-track-piece:vertical:start' | '::-webkit-scrollbar-track-piece:vertical:start:double-button' | '::-webkit-scrollbar-track-piece:vertical:start:no-button' | '::-webkit-scrollbar-track-piece:vertical:start:single-button' | '::-webkit-scrollbar-track:disabled' | '::-webkit-scrollbar-track:horizontal' | '::-webkit-scrollbar-track:horizontal:disabled' | '::-webkit-scrollbar-track:horizontal:disabled:corner-present' | '::-webkit-scrollbar-track:vertical:disabled' | '::-webkit-scrollbar-track:vertical:disabled:corner-present' | '::-webkit-scrollbar:horizontal' | '::-webkit-scrollbar:horizontal:corner-present' | '::-webkit-scrollbar:horizontal:window-inactive' | '::-webkit-scrollbar:vertical' | '::-webkit-scrollbar:vertical:corner-present' | '::-webkit-scrollbar:vertical:window-inactive' | '::-webkit-search-cancel-button' | '::-webkit-search-decoration' | '::-webkit-search-results-button' | '::-webkit-search-results-decoration' | '::-webkit-slider-container' | '::-webkit-slider-runnable-track' | '::-webkit-slider-thumb' | '::-webkit-slider-thumb:disabled' | '::-webkit-slider-thumb:hover' | '::-webkit-textfield-decoration-container' | '::-webkit-validation-bubble' | '::-webkit-validation-bubble-arrow' | '::-webkit-validation-bubble-arrow-clipper' | '::-webkit-validation-bubble-heading' | '::-webkit-validation-bubble-message' | '::-webkit-validation-bubble-text-block';
}

declare namespace $ {
    /** Returns error type, that don't match to normal value. */
    type $mol_type_error<Message, Info = {}> = Message & {
        $mol_type_error: Info;
    };
}

declare namespace $ {
    type Attrs<View extends $mol_view, Config, Attrs = ReturnType<View['attr']>> = {
        [name in keyof Attrs]?: {
            [val in keyof Config[Extract<name, keyof Config>]]: $mol_style_guard<View, Config[Extract<name, keyof Config>][val]>;
        };
    };
    type Medias<View extends $mol_view, Config> = {
        [query in keyof Config]: $mol_style_guard<View, Config[query]>;
    };
    type Keys<View extends $mol_view> = '>' | '@' | keyof $mol_style_properties | $mol_style_pseudo_element | $mol_style_pseudo_class | $mol_type_keys_extract<View, () => $mol_view> | `$${string}`;
    export type $mol_style_guard<View extends $mol_view, Config> = {
        [key in Keys<View>]?: unknown;
    } & $mol_style_properties & {
        [key in keyof Config]: key extends keyof $mol_style_properties ? $mol_style_properties[key] : key extends '>' | $mol_style_pseudo_class | $mol_style_pseudo_element ? $mol_style_guard<View, Config[key]> : key extends '@' ? Attrs<View, Config[key]> : key extends ('@media' | '@container' | '@supports') ? Medias<View, Config[key]> : key extends '@starting-style' ? $mol_style_guard<View, Config[key]> : key extends `[${string}]` ? {
            [val in keyof Config[key]]: $mol_style_guard<View, Config[key][val]>;
        } : key extends `--${string}` ? any : key extends keyof $ ? $mol_style_guard<InstanceType<Extract<$[key], typeof $mol_view>>, Config[key]> : key extends keyof View ? View[key] extends (id?: any) => infer Sub ? Sub extends $mol_view ? key extends Capitalize<Extract<key, string>> ? $mol_style_guard<Sub, Config[key]> : $mol_type_error<'Only components whose names start with an uppercase letter can be styled', {
            Use: Capitalize<Extract<key, string>>;
        }> : $mol_type_error<'Property returns non $mol_view', {
            Returns: Sub;
        }> : $mol_type_error<'Field is not a Property'> : key extends `$${string}` ? $mol_type_error<'Unknown View Class'> : $mol_type_error<'Unknown CSS Property'>;
    };
    export {};
}

declare namespace $ {
    function $mol_style_sheet<Component extends $mol_view, Config extends $mol_style_guard<Component, Config>>(Component: new () => Component, config0: Config): string;
}

declare namespace $ {
    /**
     * CSS in TS.
     * Statically typed CSS style sheets. Following samples show which CSS code are generated from TS code.
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    function $mol_style_define<Component extends $mol_view, Config extends $mol_style_guard<Component, Config>>(Component: new () => Component, config: Config): HTMLStyleElement | null;
}

declare namespace $ {

	export class $mol_scroll extends $mol_view {
		tabindex( ): number
		event_scroll( next?: any ): any
		scroll_top( next?: number ): number
		scroll_left( next?: number ): number
		attr( ): ({ 
			'tabindex': ReturnType< $mol_scroll['tabindex'] >,
		})  & ReturnType< $mol_view['attr'] >
		event( ): ({ 
			scroll( next?: ReturnType< $mol_scroll['event_scroll'] > ): ReturnType< $mol_scroll['event_scroll'] >,
		})  & ReturnType< $mol_view['event'] >
	}
	
}

//# sourceMappingURL=scroll.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Scrolling pane.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_scroll_demo
     */
    class $mol_scroll extends $.$mol_scroll {
        scroll_top(next?: number, cache?: 'cache'): number;
        scroll_left(next?: number, cache?: 'cache'): number;
        event_scroll(next?: Event): void;
        minimal_height(): number;
        minimal_width(): number;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
    let $mol_mem_cached: typeof $mol_wire_probe;
}

declare namespace $ {
    /**
     * Z-index values for layers
     * https://page.hyoo.ru/#!=xthcpx_wqmiba
     */
    let $mol_layer: Record<"focus" | "float" | "hover" | "speck" | "popup", $mol_style_func<"var", unknown>>;
}

declare namespace $ {
}

declare namespace $ {
    /**
     * Fails if `Actual` type is not subtype of `Expected`.
     */
    type $mol_type_enforce<Actual extends Expected, Expected> = Actual;
}

declare namespace $ {

	type $mol_book2_sub__1 = $mol_type_enforce<
		ReturnType< $mol_book2['pages'] >[number]
		,
		$mol_view
	>
	type $mol_book2_sub__2 = $mol_type_enforce<
		ReturnType< $mol_book2['placeholders'] >[number]
		,
		$mol_view
	>
	type $mol_view__title_mol_book2_3 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_view['title'] >
	>
	export class $mol_book2 extends $mol_scroll {
		pages_deep( ): readonly($mol_view)[]
		pages( ): ReturnType< $mol_book2['pages_deep'] >
		Placeholder( ): $mol_view
		placeholders( ): readonly($mol_view)[]
		menu_title( ): string
		sub( ): readonly($mol_view)[]
		minimal_width( ): number
		Gap( id: any): $mol_view
	}
	
}

//# sourceMappingURL=book2.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Root component for adaptivity to various screen sizes. Implements booklet UX.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_book2_demo
     */
    class $mol_book2 extends $.$mol_book2 {
        pages_deep(): $mol_view[];
        title(): string;
        menu_title(): string;
        sub(): $mol_view[];
        bring(): void;
    }
}

declare namespace $ {
}

declare namespace $ {
    class $mol_media extends $mol_object2 {
        static match(query: string, next?: boolean): boolean;
    }
}

declare namespace $ {
    /**
     * Decorates method to fiber to ensure it is executed only once inside other fiber from [mol_wire](../wire/README.md)
     * @see https://mol.hyoo.ru/#!section=docs/=1fcpsq_1wh0h2
     */
    let $mol_action: typeof $mol_wire_method;
}

declare namespace $ {
    /** State of arguments like `foo=bar xxx` */
    class $mol_state_arg extends $mol_object {
        prefix: string;
        static prolog: string;
        static separator: string;
        static href(next?: string): string;
        static href_normal(): string;
        static dict(next?: {
            [key: string]: string | null;
        }): Readonly<{
            [key: string]: string;
        }>;
        static value(key: string, next?: string | null): string | null;
        static link(next: Record<string, string | null>): string;
        static make_link(next: Record<string, string | null>): string;
        static go(next: {
            [key: string]: string | null;
        }): void;
        static commit(): void;
        constructor(prefix?: string);
        value(key: string, next?: string): string | null;
        sub(postfix: string): $mol_state_arg;
        link(next: Record<string, string | null>): string;
    }
}

declare namespace $ {
    class $mol_storage extends $mol_object2 {
        /** Is storage a long term. */
        static persisted(next?: boolean): boolean;
        /** Total storage quota in bytes. */
        static total(): number;
        /** Total storage usage in bytes. */
        static used(): number;
        /** Minimum available free space in bytes. */
        static free(): number;
        /** Fulfillness of storage. */
        static portion(): number;
        /**
         * Fulfillness logarithmic level.
         * `0` - empty
         * `1` - half free
         * `2` - quart free
         * `Infinity` - fulfilled
         */
        static level(): number;
    }
}

declare namespace $ {
    /**
     * Disable reaping of current subscriber
     */
    function $mol_wire_solid(): void;
}

declare namespace $ {
    let $mol_mem_persist: typeof $mol_wire_solid;
}

declare namespace $ {
    /** State of time moment */
    class $mol_state_time extends $mol_object {
        static task(precision: number, reset?: null): $mol_after_timeout | $mol_after_frame;
        static now(precision: number): number;
    }
}

declare namespace $ {
    class $mol_storage_node extends $mol_storage {
        static persisted(): boolean;
        static stats(): import("node:fs").StatsFs;
        static total(): number;
        static used(): number;
        static free(): number;
        static portion(): number;
    }
}

declare namespace $ {
    class $mol_state_local<Value> extends $mol_object {
        static 'native()': Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
        static native(): Storage | {
            getItem(key: string): any;
            setItem(key: string, value: string): void;
            removeItem(key: string): void;
        };
        static changes(next?: StorageEvent): StorageEvent | undefined;
        static value<Value>(key: string, next?: Value | null): Value | null;
        prefix(): string;
        value(key: string, next?: Value): Value | null;
    }
}

declare namespace $ {
    class $mol_lock extends $mol_object {
        protected promise: null | Promise<void>;
        wait(): Promise<() => void>;
        grab(): () => void;
    }
}

declare namespace $ {
    function $mol_compare_array<Value extends ArrayLike<unknown>>(a: Value, b: Value): boolean;
}

declare namespace $ {
    type $mol_charset_encoding = 'utf8' | 'utf-16le' | 'utf-16be' | 'ibm866' | 'iso-8859-2' | 'iso-8859-3' | 'iso-8859-4' | 'iso-8859-5' | 'iso-8859-6' | 'iso-8859-7' | 'iso-8859-8' | 'iso-8859-8i' | 'iso-8859-10' | 'iso-8859-13' | 'iso-8859-14' | 'iso-8859-15' | 'iso-8859-16' | 'koi8-r' | 'koi8-u' | 'koi8-r' | 'macintosh' | 'windows-874' | 'windows-1250' | 'windows-1251' | 'windows-1252' | 'windows-1253' | 'windows-1254' | 'windows-1255' | 'windows-1256' | 'windows-1257' | 'windows-1258' | 'x-mac-cyrillic' | 'gbk' | 'gb18030' | 'hz-gb-2312' | 'big5' | 'euc-jp' | 'iso-2022-jp' | 'shift-jis' | 'euc-kr' | 'iso-2022-kr';
}

declare namespace $ {
    function $mol_charset_decode(buffer: AllowSharedBufferSource, encoding?: $mol_charset_encoding): string;
}

declare namespace $ {
    /** Temporary buffer. Recursive usage isn't supported. */
    function $mol_charset_buffer(size: number): Uint8Array<ArrayBuffer>;
}

declare namespace $ {
    function $mol_charset_encode(str: string): Uint8Array<ArrayBuffer>;
    function $mol_charset_encode_to(str: string, buf: Uint8Array<ArrayBuffer>, from?: number): number;
    function $mol_charset_encode_size(str: string): number;
}

declare namespace $ {
    type $mol_file_transaction_mode = 'create' | 'exists_truncate' | 'exists_fail' | 'read_only' | 'write_only' | 'read_write' | 'append';
    type $mol_file_transaction_buffer = ArrayBufferView;
    class $mol_file_transaction extends $mol_object {
        path(): string;
        modes(): readonly $mol_file_transaction_mode[];
        write(options: {
            buffer: ArrayBufferView | string | readonly ArrayBufferView[];
            offset?: number | null;
            length?: number | null;
            position?: number | null;
        }): number;
        stat(): $mol_file_stat;
        read(): Uint8Array<ArrayBuffer>;
        truncate(size: number): void;
        flush(): void;
        close(): void;
        destructor(): void;
    }
}

declare namespace $ {
    class $mol_file_transaction_node extends $mol_file_transaction {
        protected descr(): number;
        write({ buffer, offset, length, position }: {
            buffer: ArrayBufferView | string | readonly ArrayBufferView[];
            offset?: number | null;
            length?: number | null;
            position?: number | null;
        }): number;
        truncate(size: number): void;
        stat(): $mol_file_stat;
        read(): Uint8Array<ArrayBuffer>;
        flush(): void;
        close(): void;
    }
}

declare namespace $ {
    type Change_type = 'change' | 'rename' | 'unknown';
    export class $mol_file_base extends $mol_object {
        static absolute<This extends typeof $mol_file_base>(this: This, path: string): InstanceType<This>;
        static relative<This extends typeof $mol_file_base>(this: This, path: string): InstanceType<This>;
        static base: string;
        path(): string;
        parent(): this;
        exists_cut(): boolean;
        protected root(): boolean;
        protected stat(next?: $mol_file_stat | null, virt?: 'virt'): $mol_file_stat | null;
        protected static changed: Map<$mol_file_base, Change_type>;
        protected static frame: null | undefined | $mol_after_timeout;
        protected static watching: boolean;
        protected static changed_add(type: Change_type, path: string): void;
        /**
         * Должно быть больше, чем время между событиями от вотчера при записи внешним процессом.
         * Иначе запуск ресетов паралельно с изменением может привести к неконсистентности.
         */
        static watch_debounce(): number;
        static flush(): void;
        protected static lock: $mol_lock;
        protected static watch_off(path: string): void;
        static unwatched<Result>(side_effect: () => Result, affected_dir: string): Result;
        created(): Date | null;
        modified(): Date | null;
        version(reset?: null): string;
        protected version_make(time?: number | bigint): string;
        reset(): void;
        protected info(path: string): null | $mol_file_stat;
        protected ensure(): void;
        protected drop(): void;
        protected copy(to: string): void;
        protected read(): Uint8Array<ArrayBuffer>;
        protected write(buffer: Uint8Array<ArrayBuffer>): void;
        protected kids(): readonly this[];
        readable(opts: {
            start?: number;
            end?: number;
        }): ReadableStream<Uint8Array<ArrayBuffer>>;
        writable(opts: {
            start?: number;
        }): WritableStream<Uint8Array<ArrayBuffer>>;
        buffer(next?: Uint8Array<ArrayBuffer>): Uint8Array<ArrayBuffer>;
        stat_make(size: number, now?: number): $mol_file_stat;
        clone(to: string): this | null;
        watcher(reset?: null): null | {
            created: number | bigint;
            destructor(): void;
        };
        exists(next?: boolean): boolean;
        type(): "" | $mol_file_type;
        name(): string;
        ext(): string;
        text(next?: string, virt?: 'virt'): string;
        text_int(next?: string, virt?: 'virt'): string;
        sub(): this[];
        resolve(path: string): this;
        relate(base?: $mol_file_base): string;
        find(include?: RegExp, exclude?: RegExp): this[];
        size(): number | bigint;
        toJSON(): string;
        open(...modes: readonly $mol_file_transaction_mode[]): $mol_file_transaction;
    }
    export {};
}

declare namespace $ {
    type $mol_file_type = 'file' | 'dir' | 'link';
    interface $mol_file_stat {
        type: $mol_file_type;
        size: number | bigint;
        modified: number | bigint;
        created: number | bigint;
    }
    class $mol_file extends $mol_file_base {
    }
}

declare namespace $ {
    function $mol_file_node_stat_convert(stat: ReturnType<typeof $node.fs.statSync>): null | $mol_file_stat;
    function $mol_file_node_buffer_normalize(buf: Buffer<ArrayBuffer>): Uint8Array<ArrayBuffer>;
    class $mol_file_node extends $mol_file {
        static relative<This extends typeof $mol_file>(this: This, path: string): InstanceType<This>;
        watcher(reset?: null): null | {
            created: number | bigint;
            destructor(): void;
        };
        protected info(path: string): $mol_file_stat | null;
        protected ensure(): null | undefined;
        protected copy(to: string): void;
        protected drop(): void;
        protected read(): Uint8Array<ArrayBuffer>;
        protected write(buffer: Uint8Array<ArrayBuffer>): undefined;
        protected kids(): this[];
        resolve(path: string): this;
        relate(base?: $mol_file): string;
        readable(opts: {
            start?: number;
            end?: number;
        }): ReadableStream<Uint8Array<ArrayBuffer>>;
        writable(opts?: {
            start?: number;
        }): WritableStream<Uint8Array<ArrayBuffer>>;
    }
}

declare namespace $ {
    class $mol_state_local_node<Value> extends $mol_state_local<Value> {
        static dir(): $mol_file;
        static value<Value>(key: string, next?: Value | null): Value | null;
    }
}

declare namespace $ {
    /**
     * Switcher between light/dark themes (usually for `mol_theme_auto` plugin).
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_lights_demo
     */
    function $mol_lights(this: $, next?: boolean): boolean;
}

declare namespace $ {

	export class $mol_theme_auto extends $mol_plugin {
		dark( ): string
		theme( ): ReturnType< $mol_theme_auto['dark'] >
		light( ): string
		attr( ): ({ 
			'mol_theme': ReturnType< $mol_theme_auto['theme'] >,
		}) 
	}
	
}

//# sourceMappingURL=auto.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * The [plugin](../../plugin/readme.md) which defines theme based on [mol_lights](../../lights/readme.md).
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_lights_demo
     */
    class $mol_theme_auto extends $.$mol_theme_auto {
        theme(): string;
    }
}

declare namespace $ {
    /**
    * Key names code for hotkey
    * @see [mol_hotkey](../../hotkey/hotkey.view.ts)
    */
    enum $mol_keyboard_code {
        backspace = 8,
        tab = 9,
        enter = 13,
        shift = 16,
        ctrl = 17,
        alt = 18,
        pause = 19,
        capsLock = 20,
        escape = 27,
        space = 32,
        pageUp = 33,
        pageDown = 34,
        end = 35,
        home = 36,
        left = 37,
        up = 38,
        right = 39,
        down = 40,
        insert = 45,
        delete = 46,
        key0 = 48,
        key1 = 49,
        key2 = 50,
        key3 = 51,
        key4 = 52,
        key5 = 53,
        key6 = 54,
        key7 = 55,
        key8 = 56,
        key9 = 57,
        A = 65,
        B = 66,
        C = 67,
        D = 68,
        E = 69,
        F = 70,
        G = 71,
        H = 72,
        I = 73,
        J = 74,
        K = 75,
        L = 76,
        M = 77,
        N = 78,
        O = 79,
        P = 80,
        Q = 81,
        R = 82,
        S = 83,
        T = 84,
        U = 85,
        V = 86,
        W = 87,
        X = 88,
        Y = 89,
        Z = 90,
        metaLeft = 91,
        metaRight = 92,
        select = 93,
        numpad0 = 96,
        numpad1 = 97,
        numpad2 = 98,
        numpad3 = 99,
        numpad4 = 100,
        numpad5 = 101,
        numpad6 = 102,
        numpad7 = 103,
        numpad8 = 104,
        numpad9 = 105,
        multiply = 106,
        add = 107,
        subtract = 109,
        decimal = 110,
        divide = 111,
        F1 = 112,
        F2 = 113,
        F3 = 114,
        F4 = 115,
        F5 = 116,
        F6 = 117,
        F7 = 118,
        F8 = 119,
        F9 = 120,
        F10 = 121,
        F11 = 122,
        F12 = 123,
        numLock = 144,
        scrollLock = 145,
        semicolon = 186,
        equals = 187,
        comma = 188,
        dash = 189,
        period = 190,
        forwardSlash = 191,
        graveAccent = 192,
        bracketOpen = 219,
        slashBack = 220,
        slashBackLeft = 226,
        bracketClose = 221,
        quoteSingle = 222
    }
}

declare namespace $ {

	export class $mol_hotkey2 extends $mol_plugin {
		keydown( next?: any ): any
		event( ): ({ 
			keydown( next?: ReturnType< $mol_hotkey2['keydown'] > ): ReturnType< $mol_hotkey2['keydown'] >,
		})  & ReturnType< $mol_plugin['event'] >
		action( ): Record<string, any>
	}
	
}

//# sourceMappingURL=hotkey2.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Plugin which adds handlers for keyboard keys.
     * @see [mol_keyboard_code](../keyboard/code/code.ts)
     */
    class $mol_hotkey2 extends $.$mol_hotkey2 {
        keydown(event?: KeyboardEvent): void;
    }
}

declare namespace $ {

	export class $mol_hotkey extends $mol_hotkey2 {
		key( ): Record<string, any>
		mod_ctrl( ): boolean
		mod_alt( ): boolean
		mod_shift( ): boolean
	}
	
}

//# sourceMappingURL=hotkey.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Plugin which adds handlers for keyboard keys.
     * @deprecated Use $mol_hotkey2
     * @see [mol_keyboard_code](../keyboard/code/code.ts)
     */
    class $mol_hotkey extends $.$mol_hotkey {
        action(): {
            [k: string]: any;
        };
    }
}

declare namespace $ {
    interface $mol_locale_dict {
        [key: string]: string;
    }
    /**
     * Localisation in $mol framework
     * @see https://mol.hyoo.ru/#!section=docs/=s5aqnb_odub8l
     */
    class $mol_locale extends $mol_object {
        static lang_default(): string;
        static lang(next?: string): string;
        static langs_rtl(): string[];
        static direction(): "ltr" | "rtl";
        static source(lang: string): any;
        static texts(lang: string, next?: $mol_locale_dict): $mol_locale_dict;
        static text(key: string): string;
        static warn(key: string): null;
    }
}

declare namespace $ {

	type $mol_view__dom_name_mol_page_1 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_view['dom_name'] >
	>
	type $mol_view__sub_mol_page_2 = $mol_type_enforce<
		ReturnType< $mol_page['title_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_mol_page_3 = $mol_type_enforce<
		ReturnType< $mol_page['tools'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__minimal_height_mol_page_4 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__dom_name_mol_page_5 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_view['dom_name'] >
	>
	type $mol_view__sub_mol_page_6 = $mol_type_enforce<
		ReturnType< $mol_page['head'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type __mol_page_7 = $mol_type_enforce<
		Parameters< $mol_page['body_scroll_top'] >[0]
		,
		Parameters< ReturnType< $mol_page['Body'] >['scroll_top'] >[0]
	>
	type $mol_view__sub_mol_page_8 = $mol_type_enforce<
		ReturnType< $mol_page['body'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_scroll__sub_mol_page_9 = $mol_type_enforce<
		ReturnType< $mol_page['body_content'] >
		,
		ReturnType< $mol_scroll['sub'] >
	>
	type $mol_view__dom_name_mol_page_10 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_view['dom_name'] >
	>
	type $mol_view__sub_mol_page_11 = $mol_type_enforce<
		ReturnType< $mol_page['foot'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $mol_page extends $mol_view {
		tabindex( ): number
		Logo( ): any
		title_content( ): readonly(any)[]
		Title( ): $mol_view
		tools( ): readonly($mol_view_content)[]
		Tools( ): $mol_view
		head( ): readonly(any)[]
		Head( ): $mol_view
		body_scroll_top( next?: ReturnType< ReturnType< $mol_page['Body'] >['scroll_top'] > ): ReturnType< ReturnType< $mol_page['Body'] >['scroll_top'] >
		body( ): readonly($mol_view)[]
		Body_content( ): $mol_view
		body_content( ): readonly(any)[]
		Body( ): $mol_scroll
		foot( ): readonly($mol_view)[]
		Foot( ): $mol_view
		dom_name( ): string
		attr( ): ({ 
			'tabIndex': ReturnType< $mol_page['tabindex'] >,
		})  & ReturnType< $mol_view['attr'] >
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_ghost extends $mol_view {
		Sub( ): $mol_view
	}
	
}

//# sourceMappingURL=ghost.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Mixin view logic to DOM node of another component.
     */
    class $mol_ghost extends $.$mol_ghost {
        dom_node_external(next?: Element): Element;
        dom_node_actual(): Element;
        dom_tree(): Element;
        title(): string;
        minimal_width(): number;
        minimal_height(): number;
    }
}

declare namespace $ {

	export class $mol_follower extends $mol_ghost {
		transform( ): string
		Anchor( ): $mol_view
		align( ): readonly(number)[]
		offset( ): readonly(number)[]
		style( ): ({ 
			'transform': ReturnType< $mol_follower['transform'] >,
		})  & ReturnType< $mol_ghost['style'] >
	}
	
}

//# sourceMappingURL=follower.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Marker on top of another component with tracking of its position.
     */
    class $mol_follower extends $.$mol_follower {
        pos(): {
            left: number;
            top: number;
        } | null;
        locale(): typeof $mol_locale;
        transform(): string;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_pop_bubble__visible_mol_pop_1 = $mol_type_enforce<
		ReturnType< $mol_pop['anchor_visible'] >
		,
		ReturnType< $mol_pop_bubble['visible'] >
	>
	type $mol_pop_bubble__content_mol_pop_2 = $mol_type_enforce<
		ReturnType< $mol_pop['bubble_content'] >
		,
		ReturnType< $mol_pop_bubble['content'] >
	>
	type $mol_pop_bubble__height_max_mol_pop_3 = $mol_type_enforce<
		ReturnType< $mol_pop['height_max'] >
		,
		ReturnType< $mol_pop_bubble['height_max'] >
	>
	type $mol_follower__offset_mol_pop_4 = $mol_type_enforce<
		ReturnType< $mol_pop['bubble_offset'] >
		,
		ReturnType< $mol_follower['offset'] >
	>
	type $mol_follower__align_mol_pop_5 = $mol_type_enforce<
		ReturnType< $mol_pop['bubble_align'] >
		,
		ReturnType< $mol_follower['align'] >
	>
	type $mol_follower__Anchor_mol_pop_6 = $mol_type_enforce<
		ReturnType< $mol_pop['Anchor'] >
		,
		ReturnType< $mol_follower['Anchor'] >
	>
	type $mol_follower__Sub_mol_pop_7 = $mol_type_enforce<
		ReturnType< $mol_pop['Bubble'] >
		,
		ReturnType< $mol_follower['Sub'] >
	>
	export class $mol_pop extends $mol_view {
		align( ): string
		bubble( ): any
		Anchor( ): any
		bubble_offset( ): readonly(number)[]
		bubble_align( ): readonly(number)[]
		anchor_visible( ): boolean
		bubble_content( ): readonly($mol_view_content)[]
		height_max( ): number
		Bubble( ): $mol_pop_bubble
		Follower( ): $mol_follower
		showed( next?: boolean ): boolean
		align_vert( ): string
		align_hor( ): string
		direction( ): string
		align_enriched( ): ReturnType< $mol_pop['align'] >
		prefer( ): string
		auto( ): readonly(any)[]
		sub( ): readonly(any)[]
		sub_visible( ): readonly(any)[]
	}
	
	export class $mol_pop_bubble extends $mol_view {
		content( ): readonly($mol_view_content)[]
		height_max( ): number
		visible( ): boolean
		sub( ): ReturnType< $mol_pop_bubble['content'] >
		style( ): ({ 
			'maxHeight': ReturnType< $mol_pop_bubble['height_max'] >,
		})  & ReturnType< $mol_view['style'] >
		attr( ): ({ 
			'mol_pop_bubble_visible': ReturnType< $mol_pop_bubble['visible'] >,
			'tabindex': number,
			'popover': string,
		})  & ReturnType< $mol_view['attr'] >
	}
	
}

//# sourceMappingURL=pop.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * `Bubble` that can be shown anchored to `Anchor` element.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_pop_demo
     */
    class $mol_pop extends $.$mol_pop {
        showed(next?: boolean): boolean;
        anchor_visible(): boolean;
        sub_visible(): any[];
        height_max(): number;
        align(): string;
        align_vert(): "suspense" | "top" | "bottom";
        align_hor(): "suspense" | "left" | "right";
        direction(): "ltr" | "rtl";
        align_enriched(): string;
        bubble_offset(): number[];
        bubble_align(): number[];
        bubble(): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_nav extends $mol_plugin {
		event_key( next?: any ): any
		cycle( next?: boolean ): boolean
		mod_ctrl( ): boolean
		mod_shift( ): boolean
		mod_alt( ): boolean
		keys_x( next?: readonly(any)[] ): readonly(any)[]
		keys_y( next?: readonly(any)[] ): readonly(any)[]
		current_x( next?: any ): any
		current_y( next?: any ): any
		event_up( next?: any ): any
		event_down( next?: any ): any
		event_left( next?: any ): any
		event_right( next?: any ): any
		event( ): ({ 
			keydown( next?: ReturnType< $mol_nav['event_key'] > ): ReturnType< $mol_nav['event_key'] >,
		})  & ReturnType< $mol_plugin['event'] >
	}
	
}

//# sourceMappingURL=nav.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Plugin which can navigate in list of items
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_nav_demo
     */
    class $mol_nav extends $.$mol_nav {
        event_key(event?: KeyboardEvent): undefined;
        event_up(event?: KeyboardEvent): undefined;
        event_down(event?: KeyboardEvent): undefined;
        event_left(event?: KeyboardEvent): undefined;
        event_right(event?: KeyboardEvent): undefined;
        index_y(): number | null;
        index_x(): number | null;
    }
}

declare namespace $ {

	type $mol_hotkey__mod_ctrl_mol_string_1 = $mol_type_enforce<
		ReturnType< $mol_string['submit_with_ctrl'] >
		,
		ReturnType< $mol_hotkey['mod_ctrl'] >
	>
	type $mol_hotkey__key_mol_string_2 = $mol_type_enforce<
		({ 
			enter( next?: ReturnType< $mol_string['submit'] > ): ReturnType< $mol_string['submit'] >,
		}) 
		,
		ReturnType< $mol_hotkey['key'] >
	>
	export class $mol_string extends $mol_view {
		selection_watcher( ): any
		error_report( ): any
		disabled( ): boolean
		value( next?: string ): string
		value_changed( next?: ReturnType< $mol_string['value'] > ): ReturnType< $mol_string['value'] >
		hint( ): string
		hint_visible( ): ReturnType< $mol_string['hint'] >
		spellcheck( ): boolean
		autocomplete_native( ): string
		selection_end( ): number
		selection_start( ): number
		keyboard( ): string
		enter( ): string
		length_max( ): number
		type( next?: string ): string
		event_change( next?: any ): any
		submit_with_ctrl( ): boolean
		submit( next?: any ): any
		Submit( ): $mol_hotkey
		dom_name( ): string
		enabled( ): boolean
		minimal_height( ): number
		autocomplete( ): boolean
		selection( next?: readonly(number)[] ): readonly(number)[]
		auto( ): readonly(any)[]
		field( ): ({ 
			'disabled': ReturnType< $mol_string['disabled'] >,
			'value': ReturnType< $mol_string['value_changed'] >,
			'placeholder': ReturnType< $mol_string['hint_visible'] >,
			'spellcheck': ReturnType< $mol_string['spellcheck'] >,
			'autocomplete': ReturnType< $mol_string['autocomplete_native'] >,
			'selectionEnd': ReturnType< $mol_string['selection_end'] >,
			'selectionStart': ReturnType< $mol_string['selection_start'] >,
			'inputMode': ReturnType< $mol_string['keyboard'] >,
			'enterkeyhint': ReturnType< $mol_string['enter'] >,
		})  & ReturnType< $mol_view['field'] >
		attr( ): ({ 
			'maxlength': ReturnType< $mol_string['length_max'] >,
			'type': ReturnType< $mol_string['type'] >,
		})  & ReturnType< $mol_view['attr'] >
		event( ): ({ 
			input( next?: ReturnType< $mol_string['event_change'] > ): ReturnType< $mol_string['event_change'] >,
		})  & ReturnType< $mol_view['event'] >
		plugins( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=string.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * An input field for entering single line text.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_string_demo
     */
    class $mol_string extends $.$mol_string {
        event_change(next?: Event): void;
        value_changed(next?: string): string;
        error_report(): void;
        hint_visible(): string;
        disabled(): boolean;
        autocomplete_native(): "on" | "off";
        selection_watcher(): $mol_dom_listener;
        selection_change(event: Event): void;
        selection_start(): number;
        selection_end(): number;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_svg extends $mol_view {
		dom_name( ): string
		dom_name_space( ): string
		font_size( ): number
		font_family( ): string
		style_size( ): Record<string, any>
	}
	
}

//# sourceMappingURL=svg.view.tree.d.ts.map
declare namespace $.$$ {
    /** Base SVG component to display SVG images or icons. */
    class $mol_svg extends $.$mol_svg {
        computed_style(): Record<string, any>;
        font_size(): number;
        font_family(): any;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_svg_root extends $mol_svg {
		view_box( ): string
		aspect( ): string
		dom_name( ): string
		attr( ): ({ 
			'viewBox': ReturnType< $mol_svg_root['view_box'] >,
			'preserveAspectRatio': ReturnType< $mol_svg_root['aspect'] >,
		})  & ReturnType< $mol_svg['attr'] >
	}
	
}

//# sourceMappingURL=root.view.tree.d.ts.map
declare namespace $ {

	export class $mol_svg_path extends $mol_svg {
		geometry( ): string
		dom_name( ): string
		attr( ): ({ 
			'd': ReturnType< $mol_svg_path['geometry'] >,
		})  & ReturnType< $mol_svg['attr'] >
	}
	
}

//# sourceMappingURL=path.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	type $mol_svg_path__geometry_mol_icon_1 = $mol_type_enforce<
		ReturnType< $mol_icon['path'] >
		,
		ReturnType< $mol_svg_path['geometry'] >
	>
	export class $mol_icon extends $mol_svg_root {
		path( ): string
		Path( ): $mol_svg_path
		view_box( ): string
		minimal_width( ): number
		minimal_height( ): number
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=icon.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_close extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=close.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_speck extends $mol_view {
		value( ): any
		theme( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=speck.view.tree.d.ts.map
declare namespace $ {

	type $mol_speck__value_mol_button_1 = $mol_type_enforce<
		ReturnType< $mol_button['error'] >
		,
		ReturnType< $mol_speck['value'] >
	>
	export class $mol_button extends $mol_view {
		event_activate( next?: any ): any
		activate( next?: ReturnType< $mol_button['event_activate'] > ): ReturnType< $mol_button['event_activate'] >
		clicks( next?: any ): any
		event_key_press( next?: any ): any
		key_press( next?: ReturnType< $mol_button['event_key_press'] > ): ReturnType< $mol_button['event_key_press'] >
		disabled( ): boolean
		tab_index( ): number
		hint( ): string
		hint_safe( ): ReturnType< $mol_button['hint'] >
		error( ): string
		enabled( ): boolean
		click( next?: any ): any
		event_click( next?: any ): any
		status( next?: readonly(any)[] ): readonly(any)[]
		event( ): ({ 
			click( next?: ReturnType< $mol_button['activate'] > ): ReturnType< $mol_button['activate'] >,
			dblclick( next?: ReturnType< $mol_button['clicks'] > ): ReturnType< $mol_button['clicks'] >,
			keydown( next?: ReturnType< $mol_button['key_press'] > ): ReturnType< $mol_button['key_press'] >,
		})  & ReturnType< $mol_view['event'] >
		attr( ): ({ 
			'disabled': ReturnType< $mol_button['disabled'] >,
			'role': string,
			'tabindex': ReturnType< $mol_button['tab_index'] >,
			'title': ReturnType< $mol_button['hint_safe'] >,
		})  & ReturnType< $mol_view['attr'] >
		sub( ): readonly($mol_view_content)[]
		Speck( ): $mol_speck
	}
	
}

//# sourceMappingURL=button.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Simple button.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_button_demo
     */
    class $mol_button extends $.$mol_button {
        disabled(): boolean;
        event_activate(next: Event): void;
        event_key_press(event: KeyboardEvent): any;
        tab_index(): number;
        error(): string;
        hint_safe(): string;
        sub_visible(): ($mol_view_content | $mol_speck)[];
    }
}

declare namespace $ {
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_button_typed extends $mol_button {
		minimal_height( ): number
		minimal_width( ): number
	}
	
}

//# sourceMappingURL=typed.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_button_minor extends $mol_button_typed {
	}
	
}

//# sourceMappingURL=minor.view.tree.d.ts.map
declare namespace $ {
    function $mol_support_css_overflow_anchor(this: $): boolean;
}

declare namespace $ {

	type $mol_view__style_mol_list_1 = $mol_type_enforce<
		({ 
			'paddingTop': ReturnType< $mol_list['gap_before'] >,
		}) 
		,
		ReturnType< $mol_view['style'] >
	>
	type $mol_view__style_mol_list_2 = $mol_type_enforce<
		({ 
			'paddingTop': ReturnType< $mol_list['gap_after'] >,
		}) 
		,
		ReturnType< $mol_view['style'] >
	>
	export class $mol_list extends $mol_view {
		gap_before( ): number
		Gap_before( ): $mol_view
		Empty( ): $mol_view
		gap_after( ): number
		Gap_after( ): $mol_view
		rows( ): readonly($mol_view)[]
		render_visible_only( ): boolean
		render_over( ): number
		sub( ): ReturnType< $mol_list['rows'] >
		item_height_min( id: any): number
		item_width_min( id: any): number
		view_window_shift( next?: number ): number
		view_window( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=list.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * The list of rows with lazy/virtual rendering support based on `minimal_height` of rows.
     * `mol_list` should contain only components that inherits `mol_view`. You should not place raw strings or numbers in list.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_list_demo
     */
    class $mol_list extends $.$mol_list {
        sub(): readonly $mol_view[];
        render_visible_only(): boolean;
        _view_window_last: number[];
        view_window(next?: [number, number]): [number, number];
        item_height_min(index: number): number;
        row_width_min(index: number): number;
        gap_before(): number;
        gap_after(): number;
        sub_visible(): $mol_view[];
        minimal_height(): number;
        minimal_width(): number;
        force_render(path: Set<$mol_view>): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_paragraph extends $mol_view {
		line_height( ): number
		letter_width( ): number
		width_limit( ): number
		row_width( ): number
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=paragraph.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_paragraph extends $.$mol_paragraph {
        maximal_width(): number;
        width_limit(): number;
        minimal_width(): number;
        row_width(): number;
        minimal_height(): number;
    }
}

declare namespace $ {
}

declare namespace $ {
    /**
     * Return `unknown` when `A` and `B` are the same type. `never` otherwise.
     *
     * 	$mol_type_equals< unknown , any > & number // true
     * 	$mol_type_equals< never , never > & number // false
     */
    type $mol_type_equals<A, B> = (<X>() => X extends A ? 1 : 2) extends (<X>() => X extends B ? 1 : 2) ? true : false;
}

declare namespace $ {
    /**
     * Reqursive converts intersection of records to record of intersections
     *
     * 	// { a : { x : 1 , y : 2 } }
     * 	$mol_type_merge< { a : { x : 1 } }&{ a : { y : 2 } } >
     */
    type $mol_type_merge<Intersection> = Intersection extends (...a: any[]) => any ? Intersection : Intersection extends new (...a: any[]) => any ? Intersection : Intersection extends object ? $mol_type_merge_object<Intersection> extends Intersection ? true extends $mol_type_equals<{
        [Key in keyof Intersection]: Intersection[Key];
    }, Intersection> ? Intersection : {
        [Key in keyof Intersection]: $mol_type_merge<Intersection[Key]>;
    } : Intersection : Intersection;
    /**
     * Flat converts intersection of records to record of intersections
     *
     * 	// { a: 1, b: 2 }
     * 	$mol_type_merge< { a: 1 } & { b: 2 } >
     */
    type $mol_type_merge_object<Intersection> = {
        [Key in keyof Intersection]: Intersection[Key];
    };
}

declare namespace $ {
    /**
     * Converts union of types to intersection of same types
     *
     * 	$mol_type_intersect< number | string > // number & string
     */
    type $mol_type_intersect<Union> = (Union extends any ? (_: Union) => void : never) extends ((_: infer Intersection) => void) ? Intersection : never;
}

declare namespace $ {
    type $mol_unicode_category = [$mol_unicode_category_binary] | ['General_Category', $mol_char_category_general] | ['Script', $mol_unicode_category_script] | ['Script_Extensions', $mol_unicode_category_script];
    type $mol_unicode_category_binary = 'ASCII' | 'ASCII_Hex_Digit' | 'Alphabetic' | 'Any' | 'Assigned' | 'Bidi_Control' | 'Bidi_Mirrored' | 'Case_Ignorable' | 'Cased' | 'Changes_When_Casefolded' | 'Changes_When_Casemapped' | 'Changes_When_Lowercased' | 'Changes_When_NFKC_Casefolded' | 'Changes_When_Titlecased' | 'Changes_When_Uppercased' | 'Dash' | 'Default_Ignorable_Code_Point' | 'Deprecated' | 'Diacritic' | 'Emoji' | 'Emoji_Component' | 'Emoji_Modifier' | 'Emoji_Modifier_Base' | 'Emoji_Presentation' | 'Extended_Pictographic' | 'Extender' | 'Grapheme_Base' | 'Grapheme_Extend' | 'Hex_Digit' | 'IDS_Binary_Operator' | 'IDS_Trinary_Operator' | 'ID_Continue' | 'ID_Start' | 'Ideographic' | 'Join_Control' | 'Logical_Order_Exception' | 'Lowercase' | 'Math' | 'Noncharacter_Code_Point' | 'Pattern_Syntax' | 'Pattern_White_Space' | 'Quotation_Mark' | 'Radical' | 'Regional_Indicator' | 'Sentence_Terminal' | 'Soft_Dotted' | 'Terminal_Punctuation' | 'Unified_Ideograph' | 'Uppercase' | 'Variation_Selector' | 'White_Space' | 'XID_Continue' | 'XID_Start';
    type $mol_char_category_general = 'Cased_Letter' | 'Close_Punctuation' | 'Connector_Punctuation' | 'Control' | 'Currency_Symbol' | 'Dash_Punctuation' | 'Decimal_Number' | 'Enclosing_Mark' | 'Final_Punctuation' | 'Format' | 'Initial_Punctuation' | 'Letter' | 'Letter_Number' | 'Line_Separator' | 'Lowercase_Letter' | 'Mark' | 'Math_Symbol' | 'Modifier_Letter' | 'Modifier_Symbol' | 'Nonspacing_Mark' | 'Number' | 'Open_Punctuation' | 'Other' | 'Other_Letter' | 'Other_Number' | 'Other_Punctuation' | 'Other_Symbol' | 'Paragraph_Separator' | 'Private_Use' | 'Punctuation' | 'Separator' | 'Space_Separator' | 'Spacing_Mark' | 'Surrogate' | 'Symbol' | 'Titlecase_Letter' | 'Unassigned' | 'Uppercase_Letter';
    type $mol_unicode_category_script = 'Adlam' | 'Ahom' | 'Anatolian_Hieroglyphs' | 'Arabic' | 'Armenian' | 'Avestan' | 'Balinese' | 'Bamum' | 'Bassa_Vah' | 'Batak' | 'Bengali' | 'Bhaiksuki' | 'Bopomofo' | 'Brahmi' | 'Braille' | 'Buginese' | 'Buhid' | 'Canadian_Aboriginal' | 'Carian' | 'Caucasian_Albanian' | 'Chakma' | 'Cham' | 'Chorasmian' | 'Cherokee' | 'Common' | 'Coptic' | 'Cuneiform' | 'Cypriot' | 'Cyrillic' | 'Deseret' | 'Devanagari' | 'Dives_Akuru' | 'Dogra' | 'Duployan' | 'Egyptian_Hieroglyphs' | 'Elbasan' | 'Elymaic' | 'Ethiopic' | 'Georgian' | 'Glagolitic' | 'Gothic' | 'Grantha' | 'Greek' | 'Gujarati' | 'Gunjala_Gondi' | 'Gurmukhi' | 'Han' | 'Hangul' | 'Hanifi_Rohingya' | 'Hanunoo' | 'Hatran' | 'Hebrew' | 'Hiragana' | 'Imperial_Aramaic' | 'Inherited' | 'Inscriptional_Pahlavi' | 'Inscriptional_Parthian' | 'Javanese' | 'Kaithi' | 'Kannada' | 'Katakana' | 'Kayah_Li' | 'Kharoshthi' | 'Khitan_Small_Script' | 'Khmer' | 'Khojki' | 'Khudawadi' | 'Lao' | 'Latin' | 'Lepcha' | 'Limbu' | 'Linear_A' | 'Linear_B' | 'Lisu' | 'Lycian' | 'Lydian' | 'Mahajani' | 'Makasar' | 'Malayalam' | 'Mandaic' | 'Manichaean' | 'Marchen' | 'Medefaidrin' | 'Masaram_Gondi' | 'Meetei_Mayek' | 'Mende_Kikakui' | 'Meroitic_Cursive' | 'Meroitic_Hieroglyphs' | 'Miao' | 'Modi' | 'Mongolian' | 'Mro' | 'Multani' | 'Myanmar' | 'Nabataean' | 'Nandinagari' | 'New_Tai_Lue' | 'Newa' | 'Nko' | 'Nushu' | 'Nyiakeng_Puachue_Hmong' | 'Ogham' | 'Ol_Chiki' | 'Old_Hungarian' | 'Old_Italic' | 'Old_North_Arabian' | 'Old_Permic' | 'Old_Persian' | 'Old_Sogdian' | 'Old_South_Arabian' | 'Old_Turkic' | 'Oriya' | 'Osage' | 'Osmanya' | 'Pahawh_Hmong' | 'Palmyrene' | 'Pau_Cin_Hau' | 'Phags_Pa' | 'Phoenician' | 'Psalter_Pahlavi' | 'Rejang' | 'Runic' | 'Samaritan' | 'Saurashtra' | 'Sharada' | 'Shavian' | 'Siddham' | 'SignWriting' | 'Sinhala' | 'Sogdian' | 'Sora_Sompeng' | 'Soyombo' | 'Sundanese' | 'Syloti_Nagri' | 'Syriac' | 'Tagalog' | 'Tagbanwa' | 'Tai_Le' | 'Tai_Tham' | 'Tai_Viet' | 'Takri' | 'Tamil' | 'Tangut' | 'Telugu' | 'Thaana' | 'Thai' | 'Tibetan' | 'Tifinagh' | 'Tirhuta' | 'Ugaritic' | 'Vai' | 'Wancho' | 'Warang_Citi' | 'Yezidi' | 'Yi' | 'Zanabazar_Square';
}

interface String {
    match<RE extends RegExp>(regexp: RE): ReturnType<RE[typeof Symbol.match]>;
    matchAll<RE extends RegExp>(regexp: RE): ReturnType<RE[typeof Symbol.matchAll]>;
}
declare namespace $ {
    type Groups_to_params<T> = {
        [P in keyof T]?: T[P] | boolean | undefined;
    };
    export type $mol_regexp_source = number | string | RegExp | {
        [key in string]: $mol_regexp_source;
    } | readonly [$mol_regexp_source, ...$mol_regexp_source[]];
    export type $mol_regexp_groups<Source extends $mol_regexp_source> = Source extends number ? {} : Source extends string ? {} : Source extends $mol_regexp_source[] ? $mol_type_merge<$mol_type_intersect<{
        [key in Extract<keyof Source, number>]: $mol_regexp_groups<Source[key]>;
    }[Extract<keyof Source, number>]>> : Source extends RegExp ? Record<string, string> extends NonNullable<NonNullable<ReturnType<Source['exec']>>['groups']> ? {} : NonNullable<NonNullable<ReturnType<Source['exec']>>['groups']> : Source extends {
        readonly [key in string]: $mol_regexp_source;
    } ? $mol_type_merge<$mol_type_intersect<{
        [key in keyof Source]: $mol_type_merge<$mol_type_override<{
            readonly [k in Extract<keyof Source, string>]: string;
        }, {
            readonly [k in key]: Source[key] extends string ? Source[key] : string;
        }> & $mol_regexp_groups<Source[key]>>;
    }[keyof Source]>> : never;
    /** Type safe reguar expression builder */
    export class $mol_regexp<Groups extends Record<string, string>> extends RegExp {
        readonly groups: (Extract<keyof Groups, string>)[];
        /** Prefer to use $mol_regexp.from */
        constructor(source: string, flags?: string, groups?: (Extract<keyof Groups, string>)[]);
        [Symbol.matchAll](str: string): RegExpStringIterator<RegExpExecArray & $mol_type_override<RegExpExecArray, {
            groups?: {
                [key in keyof Groups]: string;
            };
        }>>;
        /** Parses input and returns found capture groups or null */
        [Symbol.match](str: string): null | RegExpMatchArray;
        /** Splits string by regexp edges */
        [Symbol.split](str: string): string[];
        test(str: string): boolean;
        exec(str: string): RegExpExecArray & $mol_type_override<RegExpExecArray, {
            groups?: {
                [key in keyof Groups]: string;
            };
        }> | null;
        generate(params: Groups_to_params<Groups>): string | null;
        get native(): RegExp;
        /** Makes regexp that greedy repeats this pattern with delimiter */
        static separated<Chunk extends $mol_regexp_source, Sep extends $mol_regexp_source>(chunk: Chunk, sep: Sep): $mol_regexp<[$mol_regexp<[[Chunk], Sep] extends infer T ? T extends [[Chunk], Sep] ? T extends $mol_regexp_source[] ? $mol_type_merge<$mol_type_intersect<{ [key in Extract<keyof T, number>]: $mol_regexp_groups<T[key]>; }[Extract<keyof T, number>]>> : T extends RegExp ? Record<string, string> extends NonNullable<NonNullable<ReturnType<T["exec"]>>["groups"]> ? {} : NonNullable<NonNullable<ReturnType<T["exec"]>>["groups"]> : T extends {
            readonly [x: string]: $mol_regexp_source;
        } ? $mol_type_merge<$mol_type_intersect<{ [key_1 in keyof T]: $mol_type_merge<Omit<{ readonly [k in Extract<keyof T, string>]: string; }, key_1> & { readonly [k_1 in key_1]: T[key_1] extends string ? T[key_1] : string; } & $mol_regexp_groups<T[key_1]>>; }[keyof T]>> : never : never : never>, Chunk] extends infer T_1 ? T_1 extends [$mol_regexp<[[Chunk], Sep] extends infer T_2 ? T_2 extends [[Chunk], Sep] ? T_2 extends $mol_regexp_source[] ? $mol_type_merge<$mol_type_intersect<{ [key_4 in Extract<keyof T_2, number>]: $mol_regexp_groups<T_2[key_4]>; }[Extract<keyof T_2, number>]>> : T_2 extends RegExp ? Record<string, string> extends NonNullable<NonNullable<ReturnType<T_2["exec"]>>["groups"]> ? {} : NonNullable<NonNullable<ReturnType<T_2["exec"]>>["groups"]> : T_2 extends {
            readonly [x: string]: $mol_regexp_source;
        } ? $mol_type_merge<$mol_type_intersect<{ [key_5 in keyof T_2]: $mol_type_merge<Omit<{ readonly [k in Extract<keyof T_2, string>]: string; }, key_5> & { readonly [k_1 in key_5]: T_2[key_5] extends string ? T_2[key_5] : string; } & $mol_regexp_groups<T_2[key_5]>>; }[keyof T_2]>> : never : never : never>, Chunk] ? T_1 extends $mol_regexp_source[] ? $mol_type_merge<$mol_type_intersect<{ [key_2 in Extract<keyof T_1, number>]: $mol_regexp_groups<T_1[key_2]>; }[Extract<keyof T_1, number>]>> : T_1 extends RegExp ? Record<string, string> extends NonNullable<NonNullable<ReturnType<T_1["exec"]>>["groups"]> ? {} : NonNullable<NonNullable<ReturnType<T_1["exec"]>>["groups"]> : T_1 extends {
            readonly [x: string]: $mol_regexp_source;
        } ? $mol_type_merge<$mol_type_intersect<{ [key_3 in keyof T_1]: $mol_type_merge<Omit<{ readonly [k in Extract<keyof T_1, string>]: string; }, key_3> & { readonly [k_1 in key_3]: T_1[key_3] extends string ? T_1[key_3] : string; } & $mol_regexp_groups<T_1[key_3]>>; }[keyof T_1]>> : never : never : never>;
        /** Makes regexp that non-greedy repeats this pattern from min to max count */
        static repeat<Source extends $mol_regexp_source>(source: Source, min?: number, max?: number): $mol_regexp<$mol_regexp_groups<Source>>;
        /** Makes regexp that greedy repeats this pattern from min to max count */
        static repeat_greedy<Source extends $mol_regexp_source>(source: Source, min?: number, max?: number): $mol_regexp<$mol_regexp_groups<Source>>;
        /** Makes regexp that match any of options */
        static vary<Sources extends readonly $mol_regexp_source[]>(sources: Sources, flags?: string): $mol_regexp<$mol_regexp_groups<Sources[number]>>;
        /** Makes regexp that allow absent of this pattern */
        static optional<Source extends $mol_regexp_source>(source: Source): $mol_regexp<$mol_regexp_groups<Source>>;
        /** Makes regexp that look ahead for pattern */
        static force_after(source: $mol_regexp_source): $mol_regexp<Record<string, string>>;
        /** Makes regexp that look ahead for pattern */
        static forbid_after(source: $mol_regexp_source): $mol_regexp<Record<string, string>>;
        /** Converts some js values to regexp */
        static from<Source extends $mol_regexp_source>(source: Source, { ignoreCase, multiline }?: Partial<Pick<RegExp, 'ignoreCase' | 'multiline'>>): $mol_regexp<$mol_regexp_groups<Source>>;
        /** Makes regexp which includes only unicode category */
        static unicode_only(...category: $mol_unicode_category): $mol_regexp<Record<string, string>>;
        /** Makes regexp which excludes unicode category */
        static unicode_except(...category: $mol_unicode_category): $mol_regexp<Record<string, string>>;
        static char_range(from: number, to: number): $mol_regexp<{}>;
        static char_only(...allowed: readonly [$mol_regexp_source, ...$mol_regexp_source[]]): $mol_regexp<{}>;
        static char_except(...forbidden: readonly [$mol_regexp_source, ...$mol_regexp_source[]]): $mol_regexp<{}>;
        static decimal_only: $mol_regexp<{}>;
        static decimal_except: $mol_regexp<{}>;
        static latin_only: $mol_regexp<{}>;
        static latin_except: $mol_regexp<{}>;
        static space_only: $mol_regexp<{}>;
        static space_except: $mol_regexp<{}>;
        static word_break_only: $mol_regexp<{}>;
        static word_break_except: $mol_regexp<{}>;
        static tab: $mol_regexp<{}>;
        static slash_back: $mol_regexp<{}>;
        static nul: $mol_regexp<{}>;
        static char_any: $mol_regexp<{}>;
        static begin: $mol_regexp<{}>;
        static end: $mol_regexp<{}>;
        static or: $mol_regexp<{}>;
        static line_end: $mol_regexp<{
            readonly win_end: string;
            readonly mac_end: string;
        }>;
    }
    export {};
}

declare namespace $ {

	type $mol_paragraph__sub_mol_dimmer_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_paragraph['sub'] >
	>
	type $mol_paragraph__sub_mol_dimmer_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_paragraph['sub'] >
	>
	export class $mol_dimmer extends $mol_paragraph {
		parts( ): readonly($mol_view_content)[]
		string( id: any): string
		haystack( ): string
		needle( ): string
		sub( ): ReturnType< $mol_dimmer['parts'] >
		Low( id: any): $mol_paragraph
		High( id: any): $mol_paragraph
	}
	
}

//# sourceMappingURL=dimmer.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Output text with dimmed mismatched substrings.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_dimmer_demo
     */
    class $mol_dimmer extends $.$mol_dimmer {
        parts(): any[];
        strings(): string[];
        string(index: number): string;
        view_find(check: (path: $mol_view, text?: string) => boolean, path?: $mol_view[]): Generator<$mol_view[]>;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_hotkey__key_mol_search_1 = $mol_type_enforce<
		({ 
			escape( next?: ReturnType< $mol_search['clear'] > ): ReturnType< $mol_search['clear'] >,
		}) 
		,
		ReturnType< $mol_hotkey['key'] >
	>
	type $mol_nav__keys_y_mol_search_2 = $mol_type_enforce<
		ReturnType< $mol_search['nav_components'] >
		,
		ReturnType< $mol_nav['keys_y'] >
	>
	type $mol_nav__current_y_mol_search_3 = $mol_type_enforce<
		ReturnType< $mol_search['nav_focused'] >
		,
		ReturnType< $mol_nav['current_y'] >
	>
	type $mol_string__value_mol_search_4 = $mol_type_enforce<
		ReturnType< $mol_search['query'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_string__hint_mol_search_5 = $mol_type_enforce<
		ReturnType< $mol_search['hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__submit_mol_search_6 = $mol_type_enforce<
		ReturnType< $mol_search['submit'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__enabled_mol_search_7 = $mol_type_enforce<
		ReturnType< $mol_search['enabled'] >
		,
		ReturnType< $mol_string['enabled'] >
	>
	type $mol_string__keyboard_mol_search_8 = $mol_type_enforce<
		ReturnType< $mol_search['keyboard'] >
		,
		ReturnType< $mol_string['keyboard'] >
	>
	type $mol_string__enter_mol_search_9 = $mol_type_enforce<
		ReturnType< $mol_search['enter'] >
		,
		ReturnType< $mol_string['enter'] >
	>
	type $mol_button_minor__hint_mol_search_10 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__enabled_mol_search_11 = $mol_type_enforce<
		ReturnType< $mol_search['enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__click_mol_search_12 = $mol_type_enforce<
		ReturnType< $mol_search['clear'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_search_13 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_list__rows_mol_search_14 = $mol_type_enforce<
		ReturnType< $mol_search['menu_items'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_scroll__sub_mol_search_15 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_scroll['sub'] >
	>
	type $mol_dimmer__haystack_mol_search_16 = $mol_type_enforce<
		ReturnType< $mol_search['suggest_label'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_dimmer__needle_mol_search_17 = $mol_type_enforce<
		ReturnType< $mol_search['query'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_search_plugins__18 = $mol_type_enforce<
		ReturnType< $mol_pop['plugins'] >[number]
		,
		$mol_plugin
	>
	type $mol_view__sub_mol_search_19 = $mol_type_enforce<
		ReturnType< $mol_search['anchor_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_minor__click_mol_search_20 = $mol_type_enforce<
		ReturnType< $mol_search['suggest_select'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_search_21 = $mol_type_enforce<
		ReturnType< $mol_search['suggest_content'] >
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	export class $mol_search extends $mol_pop {
		clear( next?: any ): any
		Hotkey( ): $mol_hotkey
		nav_components( ): readonly($mol_view)[]
		nav_focused( next?: any ): any
		Nav( ): $mol_nav
		suggests_showed( next?: boolean ): boolean
		query( next?: string ): string
		hint( ): string
		submit( next?: any ): any
		enabled( ): boolean
		keyboard( ): string
		enter( ): string
		bring( ): ReturnType< ReturnType< $mol_search['Query'] >['bring'] >
		Query( ): $mol_string
		Clear_icon( ): $mol_icon_close
		Clear( ): $mol_button_minor
		anchor_content( ): readonly(any)[]
		menu_items( ): readonly($mol_view)[]
		Menu( ): $mol_list
		Bubble_pane( ): $mol_scroll
		suggest_select( id: any, next?: any ): any
		suggest_label( id: any): string
		Suggest_label( id: any): $mol_dimmer
		suggest_content( id: any): readonly($mol_view_content)[]
		suggests( ): readonly(string)[]
		plugins( ): readonly($mol_plugin)[]
		showed( next?: ReturnType< $mol_search['suggests_showed'] > ): ReturnType< $mol_search['suggests_showed'] >
		align_hor( ): string
		Anchor( ): $mol_view
		bubble_content( ): readonly($mol_view_content)[]
		Suggest( id: any): $mol_button_minor
	}
	
}

//# sourceMappingURL=search.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Search input with suggest and clear button.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_search_demo
     */
    class $mol_search extends $.$mol_search {
        anchor_content(): ($.$mol_string | $mol_button_minor)[];
        suggests_showed(next?: boolean): boolean;
        suggest_selected(next?: string): void;
        nav_components(): ($.$mol_string | $mol_button_minor)[];
        nav_focused(component?: $mol_view): $mol_view | $.$mol_string | null;
        suggest_label(key: string): string;
        menu_items(): $mol_button_minor[];
        suggest_select(id: string, event?: MouseEvent): void;
        clear(event?: Event): void;
    }
}

declare namespace $ {
}

declare namespace $ {
    class $mol_dom_transfer extends $mol_object {
        readonly native: DataTransfer;
        static wrap(native: DataTransfer): $mol_dom_transfer;
        constructor(native: DataTransfer);
        get(type: string): string;
        files(): {
            [x: number]: File;
            readonly length: number;
            item: (index: number) => File | null;
            [Symbol.iterator]: () => ArrayIterator<File>;
        };
    }
}

declare namespace $ {
    class $mol_dom_event<EventType extends Event> extends $mol_object {
        readonly native: EventType;
        static wrap<EventType extends Event>(event: EventType): $mol_dom_event<EventType>;
        constructor(native: EventType);
        prevented(next?: boolean): boolean;
        transfer(): $mol_dom_transfer | null;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_view__sub_mol_check_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $mol_check extends $mol_button_minor {
		checked( next?: boolean ): boolean
		aria_checked( ): string
		aria_role( ): string
		Icon( ): any
		title( ): string
		Title( ): $mol_view
		label( ): readonly(any)[]
		attr( ): ({ 
			'mol_check_checked': ReturnType< $mol_check['checked'] >,
			'aria-checked': ReturnType< $mol_check['aria_checked'] >,
			'role': ReturnType< $mol_check['aria_role'] >,
		})  & ReturnType< $mol_button_minor['attr'] >
		sub( ): readonly($mol_view_content)[]
	}
	
}

//# sourceMappingURL=check.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Checkbox UI component. See Variants for more concrete implementations.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_box_demo
     */
    class $mol_check extends $.$mol_check {
        click(next?: Event): void;
        sub(): readonly $mol_view_content[];
        label(): readonly any[];
        aria_checked(): string;
    }
}

declare namespace $ {

	export class $mol_icon_chevron extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=chevron.view.tree.d.ts.map
declare namespace $ {

	export class $mol_check_expand extends $mol_check {
		level_style( ): string
		expanded( next?: boolean ): boolean
		expandable( ): boolean
		Icon( ): $mol_icon_chevron
		level( ): number
		style( ): ({ 
			'paddingLeft': ReturnType< $mol_check_expand['level_style'] >,
		})  & ReturnType< $mol_check['style'] >
		checked( next?: ReturnType< $mol_check_expand['expanded'] > ): ReturnType< $mol_check_expand['expanded'] >
		enabled( ): ReturnType< $mol_check_expand['expandable'] >
	}
	
}

//# sourceMappingURL=expand.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Expander for trees, lists, etc
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_expand_demo
     */
    class $mol_check_expand extends $.$mol_check_expand {
        level_style(): string;
        expandable(): boolean;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_check_expand__checked_mol_expander_1 = $mol_type_enforce<
		ReturnType< $mol_expander['expanded'] >
		,
		ReturnType< $mol_check_expand['checked'] >
	>
	type $mol_check_expand__expandable_mol_expander_2 = $mol_type_enforce<
		ReturnType< $mol_expander['expandable'] >
		,
		ReturnType< $mol_check_expand['expandable'] >
	>
	type $mol_check_expand__label_mol_expander_3 = $mol_type_enforce<
		ReturnType< $mol_expander['label'] >
		,
		ReturnType< $mol_check_expand['label'] >
	>
	type $mol_view__sub_mol_expander_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_list__rows_mol_expander_5 = $mol_type_enforce<
		ReturnType< $mol_expander['content'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	export class $mol_expander extends $mol_list {
		expanded( next?: boolean ): boolean
		expandable( ): boolean
		label( ): readonly(any)[]
		Trigger( ): $mol_check_expand
		Tools( ): any
		Label( ): $mol_view
		content( ): readonly(any)[]
		Content( ): $mol_list
		rows( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=expander.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Component which expands any content on title click.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_expander_demo
     */
    class $mol_expander extends $.$mol_expander {
        rows(): $mol_view[];
        expandable(): boolean;
    }
}

declare namespace $ {
}

declare namespace $ {
    function $mol_compare_text<Item>(item?: (item: Item) => string): (a: Item, b: Item) => number;
}

declare namespace $ {

	type $mol_tag_tree__ids_tags_mol_tag_tree_1 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['ids_tags'] >
		,
		ReturnType< $mol_tag_tree['ids_tags'] >
	>
	type $mol_tag_tree__path_mol_tag_tree_2 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['tag_path'] >
		,
		ReturnType< $mol_tag_tree['path'] >
	>
	type $mol_tag_tree__Item_mol_tag_tree_3 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['Item'] >
		,
		ReturnType< $mol_tag_tree['Item'] >
	>
	type $mol_tag_tree__item_title_mol_tag_tree_4 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['item_title'] >
		,
		ReturnType< $mol_tag_tree['item_title'] >
	>
	type $mol_tag_tree__tag_expanded_mol_tag_tree_5 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['tag_expanded'] >
		,
		ReturnType< $mol_tag_tree['tag_expanded'] >
	>
	type $mol_tag_tree__tag_name_mol_tag_tree_6 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['tag_name'] >
		,
		ReturnType< $mol_tag_tree['tag_name'] >
	>
	type $mol_tag_tree_sub__7 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['tag_list'] >[number]
		,
		$mol_view
	>
	type $mol_tag_tree_sub__8 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['item_list'] >[number]
		,
		$mol_view
	>
	type $mol_view__sub_mol_tag_tree_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_expander__expandable_mol_tag_tree_10 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_expander['expandable'] >
	>
	type $mol_expander__expanded_mol_tag_tree_11 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['tag_expanded'] >
		,
		ReturnType< $mol_expander['expanded'] >
	>
	type $mol_expander__title_mol_tag_tree_12 = $mol_type_enforce<
		ReturnType< $mol_tag_tree['tag_name'] >
		,
		ReturnType< $mol_expander['title'] >
	>
	type $mol_expander__content_mol_tag_tree_13 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_expander['content'] >
	>
	export class $mol_tag_tree extends $mol_list {
		tag_list( ): readonly($mol_view)[]
		item_list( ): readonly($mol_view)[]
		item_title( id: any): string
		tag_expanded( id: any, next?: boolean ): boolean
		tag_name( id: any): string
		tag_path( id: any): readonly(string)[]
		Tag_tree( id: any): $mol_tag_tree
		path( ): readonly(string)[]
		ids_tags( ): Record<string, any>
		ids( ): readonly(any)[]
		tags( ): readonly(string)[]
		levels_expanded( ): number
		sub( ): readonly($mol_view)[]
		Item( id: any): $mol_view
		Tag( id: any): $mol_expander
	}
	
}

//# sourceMappingURL=tree.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_tag_tree_demo
     */
    class $mol_tag_tree extends $.$mol_tag_tree {
        ids(): string[];
        item_list(): $mol_view[];
        tags(): string[];
        tag_list(): $.$mol_expander[];
        tag_path(id: string): string[];
        tag_expanded(id: readonly string[], next?: boolean): boolean;
        tag_expanded_default(id: readonly string[]): boolean;
        tag_name(id: string): string;
        item_title(id: readonly string[]): string;
    }
}

declare namespace $ {
}

declare namespace $ {
    function $mol_dom_safe_uri(uri: string): string;
    function $mol_dom_safe_attr(val: string): string;
    let $mol_dom_safe_rules: Record<string, Record<string, (val: string) => string>>;
    function $mol_dom_safe(this: $, nodes: ChildNode[]): ChildNode[];
}

declare namespace $ {

	export class $mol_link extends $mol_view {
		uri_toggle( ): string
		uri_unsafe( ): ReturnType< $mol_link['uri_toggle'] >
		hint( ): string
		hint_safe( ): ReturnType< $mol_link['hint'] >
		target( ): string
		file_name( ): string
		current( ): boolean
		relation( ): string
		event_click( next?: any ): any
		click( next?: ReturnType< $mol_link['event_click'] > ): ReturnType< $mol_link['event_click'] >
		uri( ): string
		dom_name( ): string
		uri_off( ): string
		uri_native( ): any
		external( ): boolean
		attr( ): ({ 
			'href': ReturnType< $mol_link['uri_unsafe'] >,
			'title': ReturnType< $mol_link['hint_safe'] >,
			'target': ReturnType< $mol_link['target'] >,
			'download': ReturnType< $mol_link['file_name'] >,
			'mol_link_current': ReturnType< $mol_link['current'] >,
			'rel': ReturnType< $mol_link['relation'] >,
		})  & ReturnType< $mol_view['attr'] >
		sub( ): readonly($mol_view_content)[]
		arg( ): Record<string, any>
		event( ): ({ 
			click( next?: ReturnType< $mol_link['click'] > ): ReturnType< $mol_link['click'] >,
		})  & ReturnType< $mol_view['event'] >
	}
	
}

//# sourceMappingURL=link.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Dynamic hyperlink. It can add, change or remove parameters. A link that leads to the current page has [mol_link_current] attribute set to true.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_link_demo
     */
    class $mol_link extends $.$mol_link {
        uri_toggle(): string;
        uri(): string;
        uri_off(): string;
        uri_native(): URL;
        current(): boolean;
        file_name(): string;
        minimal_height(): number;
        external(): boolean;
        target(): '_self' | '_blank' | '_top' | '_parent' | string;
        hint_safe(): string;
        uri_unsafe(): string;
    }
}

declare namespace $ {
}

declare namespace $ {
    class $mol_state_session<Value> extends $mol_object {
        static 'native()': Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
        static native(): Storage | {
            getItem(key: string): any;
            setItem(key: string, value: string): void;
            removeItem(key: string): void;
        };
        static value<Value>(key: string, next?: Value): Value;
        prefix(): string;
        value(key: string, next?: Value): Value;
    }
}

declare namespace $ {
    function $mol_match_text<Variant>(query: string, values: (variant: Variant) => readonly string[]): (variant: Variant) => boolean;
}

declare namespace $ {

	type $mol_search__query_mol_app_demo_menu_1 = $mol_type_enforce<
		ReturnType< $mol_app_demo_menu['filter'] >
		,
		ReturnType< $mol_search['query'] >
	>
	type $mol_tag_tree__Item_mol_app_demo_menu_2 = $mol_type_enforce<
		ReturnType< $mol_app_demo_menu['Option'] >
		,
		ReturnType< $mol_tag_tree['Item'] >
	>
	type $mol_tag_tree__ids_tags_mol_app_demo_menu_3 = $mol_type_enforce<
		ReturnType< $mol_app_demo_menu['ids_tags'] >
		,
		ReturnType< $mol_tag_tree['ids_tags'] >
	>
	type $mol_tag_tree__levels_expanded_mol_app_demo_menu_4 = $mol_type_enforce<
		ReturnType< $mol_app_demo_menu['levels_expanded'] >
		,
		ReturnType< $mol_tag_tree['levels_expanded'] >
	>
	type $mol_dimmer__haystack_mol_app_demo_menu_5 = $mol_type_enforce<
		ReturnType< $mol_app_demo_menu['option_title'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_dimmer__needle_mol_app_demo_menu_6 = $mol_type_enforce<
		ReturnType< $mol_app_demo_menu['filter'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_link__arg_mol_app_demo_menu_7 = $mol_type_enforce<
		ReturnType< $mol_app_demo_menu['option_arg'] >
		,
		ReturnType< $mol_link['arg'] >
	>
	type $mol_link__sub_mol_app_demo_menu_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_link['sub'] >
	>
	export class $mol_app_demo_menu extends $mol_page {
		filter( next?: string ): string
		Filter( ): $mol_search
		ids_tags( ): Record<string, any>
		levels_expanded_default( ): number
		levels_expanded( ): ReturnType< $mol_app_demo_menu['levels_expanded_default'] >
		Tree( ): $mol_tag_tree
		option_arg( id: any): Record<string, any>
		option_title( id: any): string
		Option_title( id: any): $mol_dimmer
		names( ): readonly(string)[]
		widget_tags( id: any): readonly(string)[]
		widget_aspects( id: any): readonly(string)[]
		widget_title( id: any): string
		search_start( next?: any ): any
		body( ): readonly(any)[]
		Option( id: any): $mol_link
	}
	
}

//# sourceMappingURL=menu.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_app_demo_menu extends $.$mol_app_demo_menu {
        filter(next?: string): string;
        option_arg(id: readonly string[]): {
            demo: string | undefined;
        };
        option_title(path_id: readonly string[]): string;
        search_start(event?: Event): void;
        /** Filter string not empty and ends with space */
        filter_last_word_completed(): boolean;
        /** Filter string uniq words */
        filter_words(): string[];
        ids_tags(): Record<string, string[]>;
        tags_filtered(): string[];
        filter_suggests(): string[];
        levels_expanded(): number;
        names_filtered(): string[];
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_icon_script extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=script.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_script_text extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=text.view.tree.d.ts.map
declare namespace $ {

	export class $mol_link_source extends $mol_link {
		Icon( ): $mol_icon_script_text
		hint( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=source.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_check_icon extends $mol_check {
	}
	
}

//# sourceMappingURL=icon.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_brightness_4 extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=4.view.tree.d.ts.map
declare namespace $ {

	export class $mol_lights_toggle extends $mol_check_icon {
		Lights_icon( ): $mol_icon_brightness_4
		lights( next?: boolean ): boolean
		Icon( ): ReturnType< $mol_lights_toggle['Lights_icon'] >
		hint( ): string
		checked( next?: ReturnType< $mol_lights_toggle['lights'] > ): ReturnType< $mol_lights_toggle['lights'] >
	}
	
}

//# sourceMappingURL=toggle.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Toggle for Switcher between light/dark themes (usually for `mol_theme_auto` plugin).
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_lights_demo
     */
    class $mol_lights_toggle extends $.$mol_lights_toggle {
        lights(next?: boolean): boolean;
    }
}

declare namespace $ {

	export class $mol_icon_information extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=information.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_information_outline extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=outline.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_forum extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=forum.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_forum_outline extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=outline.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_open_in_new extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=new.view.tree.d.ts.map
declare namespace $ {
    function $mol_wait_timeout_async(this: $, timeout: number): Promise<void>;
    function $mol_wait_timeout(this: $, timeout: number): void;
}

declare namespace $ {

	type $mol_link__uri_mol_embed_native_1 = $mol_type_enforce<
		ReturnType< $mol_embed_native['uri'] >
		,
		ReturnType< $mol_link['uri'] >
	>
	type $mol_link__sub_mol_embed_native_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_link['sub'] >
	>
	export class $mol_embed_native extends $mol_scroll {
		uri( next?: string ): string
		title( ): string
		Fallback( ): $mol_link
		uri_change( next?: any ): any
		dom_name( ): string
		window( ): any
		attr( ): ({ 
			'src': ReturnType< $mol_embed_native['uri'] >,
		})  & ReturnType< $mol_scroll['attr'] >
		sub( ): readonly(any)[]
		message( ): ({ 
			hashchange( next?: ReturnType< $mol_embed_native['uri_change'] > ): ReturnType< $mol_embed_native['uri_change'] >,
		}) 
	}
	
}

//# sourceMappingURL=native.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_embed_native extends $.$mol_embed_native {
        window(): Window;
        load(frame: HTMLIFrameElement): Promise<Window>;
        uri_resource(): string;
        message_listener(): $mol_dom_listener;
        sub_visible(): readonly $mol_view_content[];
        message_receive(event?: MessageEvent<[string, string]>): void;
        uri_change(event: MessageEvent<[string, string]>): void;
        auto(): (Window | $mol_dom_listener)[];
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_frame extends $mol_embed_native {
		allow( ): string
		html( ): any
		attr( ): ({ 
			'tabindex': ReturnType< $mol_frame['tabindex'] >,
			'allow': ReturnType< $mol_frame['allow'] >,
			'src': ReturnType< $mol_frame['uri'] >,
			'srcdoc': ReturnType< $mol_frame['html'] >,
		}) 
		fullscreen( ): boolean
		accelerometer( ): boolean
		autoplay( ): boolean
		encription( ): boolean
		gyroscope( ): boolean
		pip( ): boolean
		clipboard_read( ): boolean
		clipboard_write( ): boolean
	}
	
}

//# sourceMappingURL=frame.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_frame_demo
     */
    class $mol_frame extends $.$mol_frame {
        window(): any;
        allow(): string;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_link__uri_mol_chat_1 = $mol_type_enforce<
		ReturnType< $mol_chat['standalone'] >
		,
		ReturnType< $mol_link['uri'] >
	>
	type $mol_link__sub_mol_chat_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_link['sub'] >
	>
	type $mol_link__arg_mol_chat_3 = $mol_type_enforce<
		({ 
			'mol_chat': any,
		}) 
		,
		ReturnType< $mol_link['arg'] >
	>
	type $mol_link__sub_mol_chat_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_link['sub'] >
	>
	type $mol_frame__uri_mol_chat_5 = $mol_type_enforce<
		ReturnType< $mol_chat['embed'] >
		,
		ReturnType< $mol_frame['uri'] >
	>
	type $mol_page__title_mol_chat_6 = $mol_type_enforce<
		ReturnType< $mol_chat['title'] >
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__tools_mol_chat_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__Body_mol_chat_8 = $mol_type_enforce<
		ReturnType< $mol_chat['Embed'] >
		,
		ReturnType< $mol_page['Body'] >
	>
	export class $mol_chat extends $mol_link {
		Icon( ): $mol_icon_forum_outline
		title( ): string
		standalone( ): string
		Standalone_icon( ): $mol_icon_open_in_new
		Esternal( ): $mol_link
		Close_icon( ): $mol_icon_close
		Close( ): $mol_link
		embed( ): string
		Embed( ): $mol_frame
		Page( ): $mol_page
		seed( ): string
		opened( ): boolean
		arg( ): ({ 
			'mol_chat': string,
		}) 
		hint( ): ReturnType< $mol_chat['title'] >
		sub( ): readonly(any)[]
		pages( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=chat.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Button to open embedded chat.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_chat_demo
     */
    class $mol_chat extends $.$mol_chat {
        opened(): boolean;
        pages(): $mol_page[];
        standalone(): string;
        embed(): string;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_icon_settings extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=settings.view.tree.d.ts.map
declare namespace $ {

	type $mol_check_icon__checked_mol_app_demo_detail_1 = $mol_type_enforce<
		ReturnType< $mol_app_demo_detail['readme'] >
		,
		ReturnType< $mol_check_icon['checked'] >
	>
	type $mol_check_icon__hint_mol_app_demo_detail_2 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_check_icon['hint'] >
	>
	type $mol_check_icon__Icon_mol_app_demo_detail_3 = $mol_type_enforce<
		ReturnType< $mol_app_demo_detail['readme_icon'] >
		,
		ReturnType< $mol_check_icon['Icon'] >
	>
	type $mol_chat__seed_mol_app_demo_detail_4 = $mol_type_enforce<
		ReturnType< $mol_app_demo_detail['chat_seed'] >
		,
		ReturnType< $mol_chat['seed'] >
	>
	type $mol_speck__value_mol_app_demo_detail_5 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_speck['value'] >
	>
	type $mol_link__hint_mol_app_demo_detail_6 = $mol_type_enforce<
		ReturnType< $mol_app_demo_detail['edit_hint'] >
		,
		ReturnType< $mol_link['hint'] >
	>
	type $mol_link__sub_mol_app_demo_detail_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_link['sub'] >
	>
	type $mol_link__uri_mol_app_demo_detail_8 = $mol_type_enforce<
		ReturnType< $mol_app_demo_detail['edit_uri'] >
		,
		ReturnType< $mol_link['uri'] >
	>
	type $mol_link__hint_mol_app_demo_detail_9 = $mol_type_enforce<
		ReturnType< $mol_app_demo_detail['close_hint'] >
		,
		ReturnType< $mol_link['hint'] >
	>
	type $mol_link__sub_mol_app_demo_detail_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_link['sub'] >
	>
	type $mol_link__arg_mol_app_demo_detail_11 = $mol_type_enforce<
		ReturnType< $mol_app_demo_detail['close_arg'] >
		,
		ReturnType< $mol_link['arg'] >
	>
	export class $mol_app_demo_detail extends $mol_page {
		readme( next?: boolean ): boolean
		readme_icon( ): $mol_icon_information_outline
		Readme( ): $mol_check_icon
		chat_pages( ): ReturnType< ReturnType< $mol_app_demo_detail['Chat'] >['pages'] >
		chat_seed( ): string
		Chat( ): $mol_chat
		edit_hint( ): string
		Edit_speck( ): $mol_speck
		Edit_icon( ): $mol_icon_settings
		edit_uri( ): string
		Edit( ): $mol_link
		close_hint( ): string
		Close_icon( ): $mol_icon_close
		close_arg( ): ({ 
			'demo': any,
		}) 
		Close( ): $mol_link
		Demo( ): $mol_view
		description( ): string
		tools( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=detail.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_example extends $mol_view {
		tags( ): readonly(string)[]
		aspects( ): readonly(string)[]
	}
	
}

//# sourceMappingURL=example.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_example_small extends $mol_example {
	}
	
}

//# sourceMappingURL=small.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_example_large extends $mol_example {
	}
	
}

//# sourceMappingURL=large.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_stack extends $mol_view {
	}
	
}

//# sourceMappingURL=stack.view.tree.d.ts.map
declare namespace $ {

	export class $mol_text_code_token extends $mol_dimmer {
		type( ): string
		attr( ): ({ 
			'mol_text_code_token_type': ReturnType< $mol_text_code_token['type'] >,
		})  & ReturnType< $mol_dimmer['attr'] >
	}
	
	export class $mol_text_code_token_link extends $mol_text_code_token {
		uri( ): string
		dom_name( ): string
		type( ): string
		attr( ): ({ 
			'href': ReturnType< $mol_text_code_token_link['uri'] >,
			'target': string,
		})  & ReturnType< $mol_text_code_token['attr'] >
	}
	
}

//# sourceMappingURL=token.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {
    /** Creates lexer by dictionary of lexems. Lexem that started first wins. Then lexem that declared earlier wins. Use regexp capture to take parts of token. */
    class $mol_syntax2<Lexems extends {
        [name: string]: RegExp;
    } = {}> {
        lexems: Lexems;
        constructor(lexems: Lexems);
        rules: Array<{
            regExp: RegExp;
            name: string;
            size: number;
        }>;
        regexp: RegExp;
        tokenize(text: string, handle: (name: string, found: string, chunks: string[], offset: number) => void): void;
        parse(text: string, handlers: {
            [key in keyof Lexems | '']: (found: string, chunks: string[], offset: number) => void;
        }): void;
    }
}

declare namespace $ {
    var $mol_syntax2_md_flow: $mol_syntax2<{
        quote: RegExp;
        spoiler: RegExp;
        header: RegExp;
        list: RegExp;
        code: RegExp;
        'code-indent': RegExp;
        table: RegExp;
        grid: RegExp;
        cut: RegExp;
        block: RegExp;
    }>;
    var $mol_syntax2_md_line: $mol_syntax2<{
        strong: RegExp;
        emphasis: RegExp;
        code: RegExp;
        insert: RegExp;
        delete: RegExp;
        embed: RegExp;
        link: RegExp;
        'image-link': RegExp;
        'text-link': RegExp;
        'text-link-http': RegExp;
    }>;
    const $mol_syntax2_md_code: $mol_syntax2<{
        'code-indent': RegExp;
        'code-docs': RegExp;
        'code-comment-block': RegExp;
        'code-link': RegExp;
        'code-comment-inline': RegExp;
        'code-string': RegExp;
        'code-number': RegExp;
        'code-call': RegExp;
        'code-sexpr': RegExp;
        'code-field': RegExp;
        'code-keyword': RegExp;
        'code-global': RegExp;
        'code-word': RegExp;
        'code-decorator': RegExp;
        'code-tag': RegExp;
        'code-punctuation': RegExp;
    }>;
}

declare namespace $ {

	type $mol_view__sub_mol_text_code_line_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_text_code_token__type_mol_text_code_line_2 = $mol_type_enforce<
		ReturnType< $mol_text_code_line['token_type'] >
		,
		ReturnType< $mol_text_code_token['type'] >
	>
	type $mol_text_code_token__haystack_mol_text_code_line_3 = $mol_type_enforce<
		ReturnType< $mol_text_code_line['token_text'] >
		,
		ReturnType< $mol_text_code_token['haystack'] >
	>
	type $mol_text_code_token__needle_mol_text_code_line_4 = $mol_type_enforce<
		ReturnType< $mol_text_code_line['highlight'] >
		,
		ReturnType< $mol_text_code_token['needle'] >
	>
	type $mol_text_code_token_link__haystack_mol_text_code_line_5 = $mol_type_enforce<
		ReturnType< $mol_text_code_line['token_text'] >
		,
		ReturnType< $mol_text_code_token_link['haystack'] >
	>
	type $mol_text_code_token_link__needle_mol_text_code_line_6 = $mol_type_enforce<
		ReturnType< $mol_text_code_line['highlight'] >
		,
		ReturnType< $mol_text_code_token_link['needle'] >
	>
	type $mol_text_code_token_link__uri_mol_text_code_line_7 = $mol_type_enforce<
		ReturnType< $mol_text_code_line['token_uri'] >
		,
		ReturnType< $mol_text_code_token_link['uri'] >
	>
	export class $mol_text_code_line extends $mol_paragraph {
		numb( ): number
		token_type( id: any): string
		token_text( id: any): string
		highlight( ): string
		token_uri( id: any): string
		text( ): string
		minimal_height( ): number
		numb_showed( ): boolean
		syntax( ): any
		uri_resolve( id: any): string
		Numb( ): $mol_view
		Token( id: any): $mol_text_code_token
		Token_link( id: any): $mol_text_code_token_link
		find_pos( id: any): any
	}
	
}

//# sourceMappingURL=line.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_text_code_line extends $.$mol_text_code_line {
        maximal_width(): number;
        syntax(): $mol_syntax2<{
            'code-indent': RegExp;
            'code-docs': RegExp;
            'code-comment-block': RegExp;
            'code-link': RegExp;
            'code-comment-inline': RegExp;
            'code-string': RegExp;
            'code-number': RegExp;
            'code-call': RegExp;
            'code-sexpr': RegExp;
            'code-field': RegExp;
            'code-keyword': RegExp;
            'code-global': RegExp;
            'code-word': RegExp;
            'code-decorator': RegExp;
            'code-tag': RegExp;
            'code-punctuation': RegExp;
        }>;
        tokens(path: number[]): Readonly<{
            name: string;
            found: string;
            chunks: string[];
        }[]>;
        sub(): (string | $mol_view)[];
        row_content(path: number[]): string[] | $mol_text_code_token[];
        Token(path: number[]): $mol_text_code_token;
        token_type(path: number[]): string;
        token_content(path: number[]): (string | $mol_text_code_token)[];
        token_text(path: number[]): string;
        token_uri(path: number[]): string;
        view_find(check: (path: $mol_view, text?: string) => boolean, path?: $mol_view[]): Generator<$mol_view[]>;
        find_pos(offset: number): {
            token: $mol_text_code_token;
            offset: number;
        } | null;
        find_token_pos([offset, ...path]: number[]): {
            token: $mol_text_code_token;
            offset: number;
        } | null;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
    type $mol_blob = Blob;
    let $mol_blob: {
        prototype: Blob;
        new (blobParts?: readonly BlobPart[], options?: BlobPropertyBag): Blob;
    };
}

declare namespace $ {

	export class $mol_icon_clipboard extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=clipboard.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_clipboard_outline extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=outline.view.tree.d.ts.map
declare namespace $ {
    function $mol_html_encode(text: string): string;
}

declare namespace $ {

	type $mol_blob__mol_button_copy_1 = $mol_type_enforce<
		[ readonly(BlobPart)[], ({ 
			'type': string,
		})  ]
		,
		ConstructorParameters< typeof $mol_blob >
	>
	type $mol_blob__mol_button_copy_2 = $mol_type_enforce<
		[ readonly(BlobPart)[], ({ 
			'type': string,
		})  ]
		,
		ConstructorParameters< typeof $mol_blob >
	>
	export class $mol_button_copy extends $mol_button_minor {
		text( ): ReturnType< $mol_button_copy['title'] >
		text_blob( next?: $mol_blob ): $mol_blob
		html( ): string
		html_blob( next?: $mol_blob ): $mol_blob
		Icon( ): $mol_icon_clipboard_outline
		title( ): string
		blobs( ): readonly($mol_blob)[]
		data( ): Record<string, any>
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=copy.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Button copy text() value to clipboard
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_button_demo
     */
    class $mol_button_copy extends $.$mol_button_copy {
        data(): {
            [k: string]: Blob;
        };
        html(): string;
        attachments(): ClipboardItem[];
        click(event?: Event): void;
    }
}

declare namespace $ {

	type $mol_text_code_line__numb_showed_mol_text_code_1 = $mol_type_enforce<
		ReturnType< $mol_text_code['sidebar_showed'] >
		,
		ReturnType< $mol_text_code_line['numb_showed'] >
	>
	type $mol_text_code_line__numb_mol_text_code_2 = $mol_type_enforce<
		ReturnType< $mol_text_code['row_numb'] >
		,
		ReturnType< $mol_text_code_line['numb'] >
	>
	type $mol_text_code_line__theme_mol_text_code_3 = $mol_type_enforce<
		ReturnType< $mol_text_code['row_theme'] >
		,
		ReturnType< $mol_text_code_line['theme'] >
	>
	type $mol_text_code_line__text_mol_text_code_4 = $mol_type_enforce<
		ReturnType< $mol_text_code['row_text'] >
		,
		ReturnType< $mol_text_code_line['text'] >
	>
	type $mol_text_code_line__syntax_mol_text_code_5 = $mol_type_enforce<
		ReturnType< $mol_text_code['syntax'] >
		,
		ReturnType< $mol_text_code_line['syntax'] >
	>
	type $mol_text_code_line__uri_resolve_mol_text_code_6 = $mol_type_enforce<
		ReturnType< $mol_text_code['uri_resolve'] >
		,
		ReturnType< $mol_text_code_line['uri_resolve'] >
	>
	type $mol_text_code_line__highlight_mol_text_code_7 = $mol_type_enforce<
		ReturnType< $mol_text_code['highlight'] >
		,
		ReturnType< $mol_text_code_line['highlight'] >
	>
	type $mol_list__render_visible_only_mol_text_code_8 = $mol_type_enforce<
		ReturnType< $mol_text_code['render_visible_only'] >
		,
		ReturnType< $mol_list['render_visible_only'] >
	>
	type $mol_list__rows_mol_text_code_9 = $mol_type_enforce<
		ReturnType< $mol_text_code['rows'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_button_copy__hint_mol_text_code_10 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_button_copy['hint'] >
	>
	type $mol_button_copy__text_mol_text_code_11 = $mol_type_enforce<
		ReturnType< $mol_text_code['text_export'] >
		,
		ReturnType< $mol_button_copy['text'] >
	>
	export class $mol_text_code extends $mol_stack {
		sidebar_showed( ): boolean
		render_visible_only( ): boolean
		row_numb( id: any): number
		row_theme( id: any): string
		row_text( id: any): string
		syntax( ): any
		uri_resolve( id: any): string
		highlight( ): string
		Row( id: any): $mol_text_code_line
		rows( ): readonly(any)[]
		Rows( ): $mol_list
		text_export( ): string
		Copy( ): $mol_button_copy
		attr( ): ({ 
			'mol_text_code_sidebar_showed': ReturnType< $mol_text_code['sidebar_showed'] >,
		})  & ReturnType< $mol_stack['attr'] >
		text( ): string
		text_lines( ): readonly(string)[]
		find_pos( id: any): any
		uri_base( ): string
		row_themes( ): readonly(string)[]
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=code.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Code visualizer.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_text_code_demo
     */
    class $mol_text_code extends $.$mol_text_code {
        render_visible_only(): boolean;
        text_lines(): readonly string[];
        rows(): $.$mol_text_code_line[];
        row_text(index: number): string;
        row_numb(index: number): number;
        find_pos(offset: number): any;
        sub(): ($.$mol_list | $.$mol_button_copy)[];
        syntax(): $mol_syntax2<{
            'code-indent': RegExp;
            'code-docs': RegExp;
            'code-comment-block': RegExp;
            'code-link': RegExp;
            'code-comment-inline': RegExp;
            'code-string': RegExp;
            'code-number': RegExp;
            'code-call': RegExp;
            'code-sexpr': RegExp;
            'code-field': RegExp;
            'code-keyword': RegExp;
            'code-global': RegExp;
            'code-word': RegExp;
            'code-decorator': RegExp;
            'code-tag': RegExp;
            'code-punctuation': RegExp;
        }>;
        uri_base(): string;
        uri_resolve(uri: string): string;
        text_export(): string;
        row_theme(row: number): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_float extends $mol_view {
		style( ): ({ 
			'minHeight': string,
		})  & ReturnType< $mol_view['style'] >
	}
	
}

//# sourceMappingURL=float.view.tree.d.ts.map
declare namespace $ {

	type $mol_grid_table__sub_mol_grid_1 = $mol_type_enforce<
		ReturnType< $mol_grid['rows'] >
		,
		ReturnType< $mol_grid_table['sub'] >
	>
	type $mol_dimmer__needle_mol_grid_2 = $mol_type_enforce<
		ReturnType< $mol_grid['needle'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_mol_grid_3 = $mol_type_enforce<
		ReturnType< $mol_grid['cell_value'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_grid_row__cells_mol_grid_4 = $mol_type_enforce<
		ReturnType< $mol_grid['head_cells'] >
		,
		ReturnType< $mol_grid_row['cells'] >
	>
	type $mol_grid_row__minimal_height_mol_grid_5 = $mol_type_enforce<
		ReturnType< $mol_grid['row_height'] >
		,
		ReturnType< $mol_grid_row['minimal_height'] >
	>
	type $mol_grid_row__minimal_width_mol_grid_6 = $mol_type_enforce<
		ReturnType< $mol_grid['minimal_width'] >
		,
		ReturnType< $mol_grid_row['minimal_width'] >
	>
	type $mol_grid_row__cells_mol_grid_7 = $mol_type_enforce<
		ReturnType< $mol_grid['cells'] >
		,
		ReturnType< $mol_grid_row['cells'] >
	>
	type $mol_grid_cell__sub_mol_grid_8 = $mol_type_enforce<
		ReturnType< $mol_grid['cell_content_text'] >
		,
		ReturnType< $mol_grid_cell['sub'] >
	>
	type $mol_grid_number__sub_mol_grid_9 = $mol_type_enforce<
		ReturnType< $mol_grid['cell_content_number'] >
		,
		ReturnType< $mol_grid_number['sub'] >
	>
	type $mol_float__dom_name_mol_grid_10 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_float['dom_name'] >
	>
	type $mol_float__sub_mol_grid_11 = $mol_type_enforce<
		ReturnType< $mol_grid['col_head_content'] >
		,
		ReturnType< $mol_float['sub'] >
	>
	type $mol_check_expand__level_mol_grid_12 = $mol_type_enforce<
		ReturnType< $mol_grid['cell_level'] >
		,
		ReturnType< $mol_check_expand['level'] >
	>
	type $mol_check_expand__label_mol_grid_13 = $mol_type_enforce<
		ReturnType< $mol_grid['cell_content'] >
		,
		ReturnType< $mol_check_expand['label'] >
	>
	type $mol_check_expand__expanded_mol_grid_14 = $mol_type_enforce<
		ReturnType< $mol_grid['cell_expanded'] >
		,
		ReturnType< $mol_check_expand['expanded'] >
	>
	export class $mol_grid extends $mol_view {
		rows( ): readonly($mol_view)[]
		Table( ): $mol_grid_table
		head_cells( ): readonly($mol_view)[]
		cells( id: any): readonly($mol_view)[]
		cell_content( id: any): readonly($mol_view_content)[]
		cell_content_text( id: any): ReturnType< $mol_grid['cell_content'] >
		cell_content_number( id: any): ReturnType< $mol_grid['cell_content'] >
		col_head_content( id: any): readonly($mol_view_content)[]
		cell_level( id: any): number
		cell_expanded( id: any, next?: boolean ): boolean
		needle( ): string
		cell_value( id: any): string
		Cell_dimmer( id: any): $mol_dimmer
		row_height( ): number
		row_ids( ): readonly(string[])[]
		row_id( id: any): any
		col_ids( ): readonly(any)[]
		records( ): Record<string, any>
		record( id: any): any
		hierarchy( ): any
		hierarchy_col( ): string
		minimal_width( ): number
		sub( ): readonly(any)[]
		Head( ): $mol_grid_row
		Row( id: any): $mol_grid_row
		Cell( id: any): $mol_view
		cell( id: any): any
		Cell_text( id: any): $mol_grid_cell
		Cell_number( id: any): $mol_grid_number
		Col_head( id: any): $mol_float
		Cell_branch( id: any): $mol_check_expand
		Cell_content( id: any): readonly(any)[]
	}
	
	export class $mol_grid_table extends $mol_list {
	}
	
	export class $mol_grid_row extends $mol_view {
		cells( ): readonly($mol_view)[]
		sub( ): ReturnType< $mol_grid_row['cells'] >
	}
	
	export class $mol_grid_cell extends $mol_view {
		minimal_height( ): number
	}
	
	export class $mol_grid_number extends $mol_grid_cell {
	}
	
}

//# sourceMappingURL=grid.view.tree.d.ts.map
declare namespace $.$$ {
    interface $mol_grid_node {
        id: string;
        parent: $mol_grid_node;
        sub: $mol_grid_node[];
    }
    class $mol_grid extends $.$mol_grid {
        head_cells(): readonly $mol_view[];
        col_head_content(colId: string): readonly string[];
        rows(): readonly $mol_view[];
        cells(row_id: string[]): readonly $mol_view[];
        col_type(col_id: string): "text" | "number" | "branch";
        Cell(id: {
            row: string[];
            col: string;
        }): $mol_view;
        cell_content(id: {
            row: string[];
            col: string;
        }): any[];
        cell_content_text(id: {
            row: string[];
            col: string;
        }): any[];
        records(): any;
        record(id: string): any;
        record_ids(): string[];
        row_id(index: number): string;
        col_ids(): readonly string[];
        hierarchy(): {
            [id: string]: $mol_grid_node;
        };
        row_sub_ids(row: string[]): string[][];
        row_root_id(): string[];
        cell_level(id: {
            row: string[];
        }): number;
        row_ids(): readonly string[][];
        row_expanded(row_id: string[], next?: boolean): boolean | null;
        row_expanded_default(row_id: string[]): boolean;
        cell_expanded(id: {
            row: string[];
        }, next?: boolean): boolean;
        sub(): readonly any[];
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_image extends $mol_view {
		uri( ): string
		title( ): string
		loading( ): string
		decoding( ): string
		cors( ): any
		natural_width( ): number
		natural_height( ): number
		load( next?: any ): any
		dom_name( ): string
		attr( ): Record<string, any> & ReturnType< $mol_view['attr'] >
		event( ): Record<string, any>
		minimal_width( ): number
		minimal_height( ): number
	}
	
}

//# sourceMappingURL=image.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_image extends $.$mol_image {
        natural_width(next?: null): number;
        natural_height(next?: null): number;
        load(): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_image__uri_mol_link_iconed_1 = $mol_type_enforce<
		ReturnType< $mol_link_iconed['icon'] >
		,
		ReturnType< $mol_image['uri'] >
	>
	type $mol_image__title_mol_link_iconed_2 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_image['title'] >
	>
	export class $mol_link_iconed extends $mol_link {
		icon( ): string
		Icon( ): $mol_image
		title( ): ReturnType< $mol_link_iconed['uri'] >
		sub( ): readonly(any)[]
		content( ): readonly(any)[]
		host( ): string
	}
	
}

//# sourceMappingURL=iconed.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_link_iconed extends $.$mol_link_iconed {
        icon(): string;
        host(): string;
        title(): string;
        sub(): readonly any[];
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_icon_youtube extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=youtube.view.tree.d.ts.map
declare namespace $ {

	type $mol_image__title_mol_embed_service_1 = $mol_type_enforce<
		ReturnType< $mol_embed_service['title'] >
		,
		ReturnType< $mol_image['title'] >
	>
	type $mol_image__uri_mol_embed_service_2 = $mol_type_enforce<
		ReturnType< $mol_embed_service['video_preview'] >
		,
		ReturnType< $mol_image['uri'] >
	>
	type $mol_frame__title_mol_embed_service_3 = $mol_type_enforce<
		ReturnType< $mol_embed_service['title'] >
		,
		ReturnType< $mol_frame['title'] >
	>
	type $mol_frame__uri_mol_embed_service_4 = $mol_type_enforce<
		ReturnType< $mol_embed_service['video_embed'] >
		,
		ReturnType< $mol_frame['uri'] >
	>
	export class $mol_embed_service extends $mol_check {
		active( next?: boolean ): boolean
		title( ): string
		video_preview( ): string
		Image( ): $mol_image
		Hint( ): $mol_icon_youtube
		video_embed( ): string
		Frame( ): $mol_frame
		uri( ): string
		video_id( ): string
		checked( next?: ReturnType< $mol_embed_service['active'] > ): ReturnType< $mol_embed_service['active'] >
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=service.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_embed_service extends $.$mol_embed_service {
        sub(): $.$mol_frame[] | ($.$mol_image | $mol_icon_youtube)[];
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_embed_youtube extends $mol_embed_service {
	}
	
}

//# sourceMappingURL=youtube.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_embed_youtube extends $.$mol_embed_youtube {
        video_embed(): string;
        video_id(): string;
        video_preview(): string;
    }
}

declare namespace $ {

	export class $mol_embed_rutube extends $mol_embed_service {
	}
	
}

//# sourceMappingURL=rutube.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_embed_rutube extends $.$mol_embed_rutube {
        video_embed(): string;
        video_id(): string;
        video_preview(): string;
    }
}

declare namespace $ {

	export class $mol_embed_vklive extends $mol_embed_service {
	}
	
}

//# sourceMappingURL=vklive.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_embed_vklive extends $.$mol_embed_vklive {
        video_embed(): string;
        channel_id(): string;
        video_id(): string;
        video_preview(): string;
    }
}

declare namespace $ {

	type $mol_image__title_mol_embed_any_1 = $mol_type_enforce<
		ReturnType< $mol_embed_any['title'] >
		,
		ReturnType< $mol_image['title'] >
	>
	type $mol_image__uri_mol_embed_any_2 = $mol_type_enforce<
		ReturnType< $mol_embed_any['uri'] >
		,
		ReturnType< $mol_image['uri'] >
	>
	type $mol_embed_native__title_mol_embed_any_3 = $mol_type_enforce<
		ReturnType< $mol_embed_any['title'] >
		,
		ReturnType< $mol_embed_native['title'] >
	>
	type $mol_embed_native__uri_mol_embed_any_4 = $mol_type_enforce<
		ReturnType< $mol_embed_any['uri'] >
		,
		ReturnType< $mol_embed_native['uri'] >
	>
	type $mol_embed_youtube__title_mol_embed_any_5 = $mol_type_enforce<
		ReturnType< $mol_embed_any['title'] >
		,
		ReturnType< $mol_embed_youtube['title'] >
	>
	type $mol_embed_youtube__uri_mol_embed_any_6 = $mol_type_enforce<
		ReturnType< $mol_embed_any['uri'] >
		,
		ReturnType< $mol_embed_youtube['uri'] >
	>
	type $mol_embed_rutube__title_mol_embed_any_7 = $mol_type_enforce<
		ReturnType< $mol_embed_any['title'] >
		,
		ReturnType< $mol_embed_rutube['title'] >
	>
	type $mol_embed_rutube__uri_mol_embed_any_8 = $mol_type_enforce<
		ReturnType< $mol_embed_any['uri'] >
		,
		ReturnType< $mol_embed_rutube['uri'] >
	>
	type $mol_embed_vklive__title_mol_embed_any_9 = $mol_type_enforce<
		ReturnType< $mol_embed_any['title'] >
		,
		ReturnType< $mol_embed_vklive['title'] >
	>
	type $mol_embed_vklive__uri_mol_embed_any_10 = $mol_type_enforce<
		ReturnType< $mol_embed_any['uri'] >
		,
		ReturnType< $mol_embed_vklive['uri'] >
	>
	export class $mol_embed_any extends $mol_view {
		title( ): string
		uri( ): string
		Image( ): $mol_image
		Object( ): $mol_embed_native
		Youtube( ): $mol_embed_youtube
		Rutube( ): $mol_embed_rutube
		Vklive( ): $mol_embed_vklive
	}
	
}

//# sourceMappingURL=any.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_embed_any extends $.$mol_embed_any {
        type(): "object" | "image" | "youtube" | "rutube" | "vklive";
        sub(): $.$mol_image[] | $.$mol_embed_youtube[] | $.$mol_embed_native[];
    }
}

declare namespace $ {

	type $mol_text__text_mol_text_1 = $mol_type_enforce<
		ReturnType< $mol_text['spoiler_label'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_text__highlight_mol_text_2 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_text['highlight'] >
	>
	type $mol_text__uri_resolve_mol_text_3 = $mol_type_enforce<
		ReturnType< $mol_text['uri_resolve'] >
		,
		ReturnType< $mol_text['uri_resolve'] >
	>
	type $mol_text__code_sidebar_showed_mol_text_4 = $mol_type_enforce<
		ReturnType< $mol_text['code_sidebar_showed'] >
		,
		ReturnType< $mol_text['code_sidebar_showed'] >
	>
	type $mol_text__text_mol_text_5 = $mol_type_enforce<
		ReturnType< $mol_text['spoiler_content'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_text__highlight_mol_text_6 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_text['highlight'] >
	>
	type $mol_text__uri_resolve_mol_text_7 = $mol_type_enforce<
		ReturnType< $mol_text['uri_resolve'] >
		,
		ReturnType< $mol_text['uri_resolve'] >
	>
	type $mol_text__code_sidebar_showed_mol_text_8 = $mol_type_enforce<
		ReturnType< $mol_text['code_sidebar_showed'] >
		,
		ReturnType< $mol_text['code_sidebar_showed'] >
	>
	type $mol_paragraph__sub_mol_text_9 = $mol_type_enforce<
		ReturnType< $mol_text['block_content'] >
		,
		ReturnType< $mol_paragraph['sub'] >
	>
	type $mol_text__text_mol_text_10 = $mol_type_enforce<
		ReturnType< $mol_text['quote_text'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_text__auto_scroll_mol_text_11 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_text['auto_scroll'] >
	>
	type $mol_text__highlight_mol_text_12 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_text['highlight'] >
	>
	type $mol_text__uri_resolve_mol_text_13 = $mol_type_enforce<
		ReturnType< $mol_text['uri_resolve'] >
		,
		ReturnType< $mol_text['uri_resolve'] >
	>
	type $mol_text__code_sidebar_showed_mol_text_14 = $mol_type_enforce<
		ReturnType< $mol_text['code_sidebar_showed'] >
		,
		ReturnType< $mol_text['code_sidebar_showed'] >
	>
	type $mol_text_list__type_mol_text_15 = $mol_type_enforce<
		ReturnType< $mol_text['list_type'] >
		,
		ReturnType< $mol_text_list['type'] >
	>
	type $mol_text_list__text_mol_text_16 = $mol_type_enforce<
		ReturnType< $mol_text['list_text'] >
		,
		ReturnType< $mol_text_list['text'] >
	>
	type $mol_text_list__highlight_mol_text_17 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_text_list['highlight'] >
	>
	type $mol_text_list__uri_resolve_mol_text_18 = $mol_type_enforce<
		ReturnType< $mol_text['uri_resolve'] >
		,
		ReturnType< $mol_text_list['uri_resolve'] >
	>
	type $mol_text_list__code_sidebar_showed_mol_text_19 = $mol_type_enforce<
		ReturnType< $mol_text['code_sidebar_showed'] >
		,
		ReturnType< $mol_text_list['code_sidebar_showed'] >
	>
	type $mol_text_header__minimal_height_mol_text_20 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_text_header['minimal_height'] >
	>
	type $mol_text_header__level_mol_text_21 = $mol_type_enforce<
		ReturnType< $mol_text['header_level'] >
		,
		ReturnType< $mol_text_header['level'] >
	>
	type $mol_text_header__content_mol_text_22 = $mol_type_enforce<
		ReturnType< $mol_text['block_content'] >
		,
		ReturnType< $mol_text_header['content'] >
	>
	type $mol_text_header__arg_mol_text_23 = $mol_type_enforce<
		ReturnType< $mol_text['header_arg'] >
		,
		ReturnType< $mol_text_header['arg'] >
	>
	type $mol_text_code__text_mol_text_24 = $mol_type_enforce<
		ReturnType< $mol_text['pre_text'] >
		,
		ReturnType< $mol_text_code['text'] >
	>
	type $mol_text_code__row_themes_mol_text_25 = $mol_type_enforce<
		ReturnType< $mol_text['pre_themes'] >
		,
		ReturnType< $mol_text_code['row_themes'] >
	>
	type $mol_text_code__highlight_mol_text_26 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_text_code['highlight'] >
	>
	type $mol_text_code__uri_resolve_mol_text_27 = $mol_type_enforce<
		ReturnType< $mol_text['uri_resolve'] >
		,
		ReturnType< $mol_text_code['uri_resolve'] >
	>
	type $mol_text_code__sidebar_showed_mol_text_28 = $mol_type_enforce<
		ReturnType< $mol_text['code_sidebar_showed'] >
		,
		ReturnType< $mol_text_code['sidebar_showed'] >
	>
	type $mol_view__dom_name_mol_text_29 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_view['dom_name'] >
	>
	type $mol_grid__head_cells_mol_text_30 = $mol_type_enforce<
		ReturnType< $mol_text['table_head_cells'] >
		,
		ReturnType< $mol_grid['head_cells'] >
	>
	type $mol_grid__rows_mol_text_31 = $mol_type_enforce<
		ReturnType< $mol_text['table_rows'] >
		,
		ReturnType< $mol_grid['rows'] >
	>
	type $mol_grid_row__cells_mol_text_32 = $mol_type_enforce<
		ReturnType< $mol_text['table_cells'] >
		,
		ReturnType< $mol_grid_row['cells'] >
	>
	type $mol_text__auto_scroll_mol_text_33 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_text['auto_scroll'] >
	>
	type $mol_text__text_mol_text_34 = $mol_type_enforce<
		ReturnType< $mol_text['table_cell_text'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_text__highlight_mol_text_35 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_text['highlight'] >
	>
	type $mol_text__uri_resolve_mol_text_36 = $mol_type_enforce<
		ReturnType< $mol_text['uri_resolve'] >
		,
		ReturnType< $mol_text['uri_resolve'] >
	>
	type $mol_text__code_sidebar_showed_mol_text_37 = $mol_type_enforce<
		ReturnType< $mol_text['code_sidebar_showed'] >
		,
		ReturnType< $mol_text['code_sidebar_showed'] >
	>
	type $mol_grid__rows_mol_text_38 = $mol_type_enforce<
		ReturnType< $mol_text['grid_rows'] >
		,
		ReturnType< $mol_grid['rows'] >
	>
	type $mol_grid_row__cells_mol_text_39 = $mol_type_enforce<
		ReturnType< $mol_text['grid_cells'] >
		,
		ReturnType< $mol_grid_row['cells'] >
	>
	type $mol_text__auto_scroll_mol_text_40 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_text['auto_scroll'] >
	>
	type $mol_text__text_mol_text_41 = $mol_type_enforce<
		ReturnType< $mol_text['grid_cell_text'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_text__highlight_mol_text_42 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_text['highlight'] >
	>
	type $mol_text__uri_resolve_mol_text_43 = $mol_type_enforce<
		ReturnType< $mol_text['uri_resolve'] >
		,
		ReturnType< $mol_text['uri_resolve'] >
	>
	type $mol_text__code_sidebar_showed_mol_text_44 = $mol_type_enforce<
		ReturnType< $mol_text['code_sidebar_showed'] >
		,
		ReturnType< $mol_text['code_sidebar_showed'] >
	>
	type $mol_dimmer__dom_name_mol_text_45 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_dimmer['dom_name'] >
	>
	type $mol_dimmer__needle_mol_text_46 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_mol_text_47 = $mol_type_enforce<
		ReturnType< $mol_text['line_text'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_text_span__dom_name_mol_text_48 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_text_span['dom_name'] >
	>
	type $mol_text_span__type_mol_text_49 = $mol_type_enforce<
		ReturnType< $mol_text['line_type'] >
		,
		ReturnType< $mol_text_span['type'] >
	>
	type $mol_text_span__sub_mol_text_50 = $mol_type_enforce<
		ReturnType< $mol_text['line_content'] >
		,
		ReturnType< $mol_text_span['sub'] >
	>
	type $mol_text_code_line__numb_showed_mol_text_51 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_text_code_line['numb_showed'] >
	>
	type $mol_text_code_line__highlight_mol_text_52 = $mol_type_enforce<
		ReturnType< $mol_text['highlight'] >
		,
		ReturnType< $mol_text_code_line['highlight'] >
	>
	type $mol_text_code_line__text_mol_text_53 = $mol_type_enforce<
		ReturnType< $mol_text['line_text'] >
		,
		ReturnType< $mol_text_code_line['text'] >
	>
	type $mol_text_code_line__uri_resolve_mol_text_54 = $mol_type_enforce<
		ReturnType< $mol_text['uri_resolve'] >
		,
		ReturnType< $mol_text_code_line['uri_resolve'] >
	>
	type $mol_text_code_line__syntax_mol_text_55 = $mol_type_enforce<
		ReturnType< $mol_text['code_syntax'] >
		,
		ReturnType< $mol_text_code_line['syntax'] >
	>
	type $mol_link_iconed__uri_mol_text_56 = $mol_type_enforce<
		ReturnType< $mol_text['link_uri'] >
		,
		ReturnType< $mol_link_iconed['uri'] >
	>
	type $mol_link_iconed__content_mol_text_57 = $mol_type_enforce<
		ReturnType< $mol_text['line_content'] >
		,
		ReturnType< $mol_link_iconed['content'] >
	>
	type $mol_link_iconed__uri_mol_text_58 = $mol_type_enforce<
		ReturnType< $mol_text['link_uri'] >
		,
		ReturnType< $mol_link_iconed['uri'] >
	>
	type $mol_link_iconed__content_mol_text_59 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_link_iconed['content'] >
	>
	type $mol_embed_any__uri_mol_text_60 = $mol_type_enforce<
		ReturnType< $mol_text['link_uri'] >
		,
		ReturnType< $mol_embed_any['uri'] >
	>
	type $mol_embed_any__title_mol_text_61 = $mol_type_enforce<
		ReturnType< $mol_text['line_text'] >
		,
		ReturnType< $mol_embed_any['title'] >
	>
	type $mol_expander__label_mol_text_62 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_expander['label'] >
	>
	type $mol_expander__content_mol_text_63 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_expander['content'] >
	>
	export class $mol_text extends $mol_list {
		auto_scroll( ): any
		block_content( id: any): readonly(any)[]
		quote_text( id: any): string
		highlight( ): string
		uri_resolve( id: any): string
		code_sidebar_showed( ): boolean
		list_type( id: any): string
		list_text( id: any): string
		header_level( id: any): number
		header_arg( id: any): Record<string, any>
		pre_text( id: any): string
		pre_themes( id: any): readonly(string)[]
		table_head_cells( id: any): readonly(any)[]
		table_rows( id: any): readonly(any)[]
		table_cells( id: any): readonly(any)[]
		table_cell_text( id: any): string
		grid_rows( id: any): readonly(any)[]
		grid_cells( id: any): readonly(any)[]
		grid_cell_text( id: any): string
		line_text( id: any): string
		line_type( id: any): string
		line_content( id: any): readonly(any)[]
		code_syntax( ): any
		link_uri( id: any): string
		link_host( id: any): string
		spoiler_label( id: any): string
		Spoiler_label( id: any): $mol_text
		spoiler_content( id: any): string
		Spoiler_content( id: any): $mol_text
		uri_base( ): string
		text( ): string
		param( ): string
		flow_tokens( ): readonly(any)[]
		block_text( id: any): string
		auto( ): readonly(any)[]
		Paragraph( id: any): $mol_paragraph
		Quote( id: any): $mol_text
		List( id: any): $mol_text_list
		item_index( id: any): number
		Header( id: any): $mol_text_header
		Pre( id: any): $mol_text_code
		Cut( id: any): $mol_view
		Table( id: any): $mol_grid
		Table_row( id: any): $mol_grid_row
		Table_cell( id: any): $mol_text
		Grid( id: any): $mol_grid
		Grid_row( id: any): $mol_grid_row
		Grid_cell( id: any): $mol_text
		String( id: any): $mol_dimmer
		Span( id: any): $mol_text_span
		Code_line( id: any): $mol_text_code_line
		Link( id: any): $mol_link_iconed
		Link_http( id: any): $mol_link_iconed
		Embed( id: any): $mol_embed_any
		Spoiler( id: any): $mol_expander
	}
	
	type $mol_link__arg_mol_text_header_1 = $mol_type_enforce<
		ReturnType< $mol_text_header['arg'] >
		,
		ReturnType< $mol_link['arg'] >
	>
	type $mol_link__hint_mol_text_header_2 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_link['hint'] >
	>
	type $mol_link__sub_mol_text_header_3 = $mol_type_enforce<
		ReturnType< $mol_text_header['content'] >
		,
		ReturnType< $mol_link['sub'] >
	>
	export class $mol_text_header extends $mol_paragraph {
		arg( ): Record<string, any>
		content( ): readonly(any)[]
		Link( ): $mol_link
		level( ): number
		sub( ): readonly(any)[]
	}
	
	export class $mol_text_span extends $mol_paragraph {
		type( ): string
		dom_name( ): string
		attr( ): ({ 
			'mol_text_type': ReturnType< $mol_text_span['type'] >,
		})  & ReturnType< $mol_paragraph['attr'] >
	}
	
}

//# sourceMappingURL=text.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Markdown visualizer.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_text_demo
     */
    class $mol_text extends $.$mol_text {
        flow_tokens(): Readonly<{
            name: string;
            found: string;
            chunks: string[];
        }[]>;
        block_type(index: number): string;
        rows(): ($mol_view | $.$mol_paragraph | $.$mol_text_code | $.$mol_grid)[];
        param(): string;
        header_level(index: number): number;
        header_arg(index: number): {
            [x: string]: string;
        };
        list_type(index: number): string;
        item_index(index: number): number;
        pre_text(index: number): string;
        pre_themes(index: number): string[];
        quote_text(index: number): string;
        list_text(index: number): string;
        cell_content(indexBlock: number): string[][];
        table_rows(blockId: number): $mol_grid_row[];
        table_head_cells(blockId: number): $.$mol_text[];
        table_cells(id: {
            block: number;
            row: number;
        }): $.$mol_text[];
        table_cell_text(id: {
            block: number;
            row: number;
            cell: number;
        }): string;
        grid_content(indexBlock: number): string[][];
        grid_rows(blockId: number): $mol_grid_row[];
        grid_cells(id: {
            block: number;
            row: number;
        }): $.$mol_text[];
        grid_cell_text(id: {
            block: number;
            row: number;
            cell: number;
        }): string;
        uri_base(): string;
        uri_base_abs(): URL;
        uri_resolve(uri: string): string;
        code_syntax(): $mol_syntax2<{
            'code-indent': RegExp;
            'code-docs': RegExp;
            'code-comment-block': RegExp;
            'code-link': RegExp;
            'code-comment-inline': RegExp;
            'code-string': RegExp;
            'code-number': RegExp;
            'code-call': RegExp;
            'code-sexpr': RegExp;
            'code-field': RegExp;
            'code-keyword': RegExp;
            'code-global': RegExp;
            'code-word': RegExp;
            'code-decorator': RegExp;
            'code-tag': RegExp;
            'code-punctuation': RegExp;
        }>;
        block_text(index: number): string;
        block_content(index: number): ($.$mol_dimmer | $.$mol_text_code_line | $.$mol_link_iconed | $.$mol_embed_any | $mol_text_span)[];
        line_tokens(path: readonly number[]): Readonly<{
            name: string;
            found: string;
            chunks: string[];
        }[]>;
        line_token(path: readonly number[]): {
            name: string;
            found: string;
            chunks: string[];
        };
        line_type(path: readonly number[]): string;
        line_text(path: readonly number[]): string;
        line_content(path: readonly number[]): ($.$mol_dimmer | $.$mol_text_code_line | $.$mol_link_iconed | $.$mol_embed_any | $mol_text_span)[];
        link_uri(path: readonly number[]): string;
        link_host(path: readonly number[]): string;
        auto_scroll(): void;
        spoiler_rows(index: number): string[];
        spoiler_label(index: number): string;
        spoiler_content(index: number): string;
    }
    class $mol_text_header extends $.$mol_text_header {
        dom_name(): string;
    }
}

declare namespace $ {
}

declare namespace $ {
}

declare namespace $ {

	type $mol_text_list_item__index_mol_text_list_1 = $mol_type_enforce<
		ReturnType< $mol_text_list['item_index'] >
		,
		ReturnType< $mol_text_list_item['index'] >
	>
	type $mol_text_list_item__sub_mol_text_list_2 = $mol_type_enforce<
		ReturnType< $mol_text_list['block_content'] >
		,
		ReturnType< $mol_text_list_item['sub'] >
	>
	export class $mol_text_list extends $mol_text {
		type( ): string
		auto_scroll( ): any
		attr( ): ({ 
			'mol_text_list_type': ReturnType< $mol_text_list['type'] >,
		})  & ReturnType< $mol_text['attr'] >
		Paragraph( id: any): $mol_text_list_item
	}
	
	export class $mol_text_list_item extends $mol_paragraph {
		index( ): number
		attr( ): ({ 
			'mol_text_list_item_index': ReturnType< $mol_text_list_item['index'] >,
		})  & ReturnType< $mol_paragraph['attr'] >
	}
	
}

//# sourceMappingURL=list.view.tree.d.ts.map
declare namespace $ {
    enum $mol_rest_code {
        'Continue' = 100,
        'Switching protocols' = 101,
        'Processing' = 102,
        'OK' = 200,
        'Created' = 201,
        'Accepted' = 202,
        'Non-Authoritative Information' = 203,
        'No Content' = 204,
        'Reset Content' = 205,
        'Partial Content' = 206,
        'Multi Status' = 207,
        'Already Reported' = 208,
        'IM Used' = 226,
        'Multiple Choices' = 300,
        'Moved Permanently' = 301,
        'Found' = 302,
        'See Other' = 303,
        'Not Modified' = 304,
        'Use Proxy' = 305,
        'Temporary Redirect' = 307,
        'Bad Request' = 400,
        'Unauthorized' = 401,
        'Payment Required' = 402,
        'Forbidden' = 403,
        'Not Found' = 404,
        'Method Not Allowed' = 405,
        'Not Acceptable' = 406,
        'Proxy Authentication Required' = 407,
        'Request Timeout' = 408,
        'Conflict' = 409,
        'Gone' = 410,
        'Length Required' = 411,
        'Precondition Failed' = 412,
        'Request Entity Too Large' = 413,
        'Request URI Too Long' = 414,
        'Unsupported Media Type' = 415,
        'Requested Range Not Satisfiable' = 416,
        'Expectation Failed' = 417,
        'Teapot' = 418,
        'Unprocessable Entity' = 422,
        'Locked' = 423,
        'Failed Dependency' = 424,
        'Upgrade Required' = 426,
        'Precondition Required' = 428,
        'Too Many Requests' = 429,
        'Request Header Fields Too Large' = 431,
        'Unavailable For Legal Reasons' = 451,
        'Internal Server Error' = 500,
        'Not Implemented' = 501,
        'Bad Gateway' = 502,
        'Service Unavailable' = 503,
        'Gateway Timeout' = 504,
        'HTTP Version Not Supported' = 505,
        'Insufficient Storage' = 507,
        'Loop Detected' = 508,
        'Not Extended' = 510,
        'Network Authentication Required' = 511,
        'Network Read Timeout Error' = 598,
        'Network Connect Timeout Error' = 599
    }
}

declare namespace $ {
    function $mol_error_fence<Data>(task: () => Data, fallback: (parent: Error) => Error | Data | PromiseLike<Data>, loading?: (parent: PromiseLike<Data>) => Error | Data | PromiseLike<Data>): Data;
}

declare namespace $ {
    function $mol_error_enriched<V>(cause: {}, cb: () => V): V;
}

declare namespace $ {
    function $mol_dom_parse(text: string, type?: DOMParserSupportedType): Document;
}

declare namespace $ {
    class $mol_fetch_response extends $mol_object {
        readonly native: Response;
        readonly request: $mol_fetch_request;
        status(): "success" | "unknown" | "inform" | "redirect" | "wrong" | "failed";
        code(): number;
        ok(): boolean;
        message(): string;
        headers(): Headers;
        mime(): string | null;
        stream(): ReadableStream<Uint8Array<ArrayBuffer>> | null;
        text(): string;
        json(): unknown;
        blob(): Blob;
        buffer(): ArrayBuffer;
        xml(): Document;
        xhtml(): Document;
        html(): Document;
    }
    class $mol_fetch_request extends $mol_object {
        readonly native: Request;
        response_async(): Promise<Response> & {
            destructor: () => void;
        };
        response(): $mol_fetch_response;
        success(): $mol_fetch_response;
    }
    class $mol_fetch extends $mol_object {
        static request(input: RequestInfo, init?: RequestInit): $mol_fetch_request;
        static response(input: RequestInfo, init?: RequestInit): $mol_fetch_response;
        static success(input: RequestInfo, init?: RequestInit): $mol_fetch_response;
        static stream(input: RequestInfo, init?: RequestInit): ReadableStream<Uint8Array<ArrayBuffer>> | null;
        static text(input: RequestInfo, init?: RequestInit): string;
        static json(input: RequestInfo, init?: RequestInit): unknown;
        static blob(input: RequestInfo, init?: RequestInit): Blob;
        static buffer(input: RequestInfo, init?: RequestInit): ArrayBuffer;
        static xml(input: RequestInfo, init?: RequestInit): Document;
        static xhtml(input: RequestInfo, init?: RequestInit): Document;
        static html(input: RequestInfo, init?: RequestInit): Document;
    }
}

declare namespace $ {

	type $mol_link_source__uri_mol_app_demo_readme_1 = $mol_type_enforce<
		ReturnType< $mol_app_demo_readme['source_link'] >
		,
		ReturnType< $mol_link_source['uri'] >
	>
	type $mol_link_source__hint_mol_app_demo_readme_2 = $mol_type_enforce<
		ReturnType< $mol_app_demo_readme['source_hint'] >
		,
		ReturnType< $mol_link_source['hint'] >
	>
	type $mol_button_minor__hint_mol_app_demo_readme_3 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__sub_mol_app_demo_readme_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_mol_app_demo_readme_5 = $mol_type_enforce<
		ReturnType< $mol_app_demo_readme['close'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_text__text_mol_app_demo_readme_6 = $mol_type_enforce<
		ReturnType< $mol_app_demo_readme['readme'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_text__uri_base_mol_app_demo_readme_7 = $mol_type_enforce<
		ReturnType< $mol_app_demo_readme['uri_base'] >
		,
		ReturnType< $mol_text['uri_base'] >
	>
	type $mol_view__sub_mol_app_demo_readme_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $mol_app_demo_readme extends $mol_page {
		source_link( ): string
		source_hint( ): string
		Source_link( ): $mol_link_source
		Close_icon( ): $mol_icon_close
		close( next?: any ): any
		Close( ): $mol_button_minor
		readme( ): string
		uri_base( next?: string ): string
		Not_found_caption( ): string
		readme_link_template( ): string
		source_link_template( ): string
		repo( ): string
		module( ): readonly(string)[]
		title( ): string
		opened( next?: boolean ): boolean
		tools( ): readonly(any)[]
		Readme( ): $mol_text
		Not_found( ): $mol_view
	}
	
}

//# sourceMappingURL=readme.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_app_demo_readme_not_found_error extends Error {
        module: readonly string[];
        constructor(module: readonly string[]);
    }
    class $mol_app_demo_readme extends $.$mol_app_demo_readme {
        close(): void;
        link(template: string, repo: string, module: readonly string[]): string;
        uri_base(next?: string): string;
        source_link(): string;
        readme(): string;
        body(): $mol_view[];
    }
}

declare namespace $ {

	export class $mol_status extends $mol_view {
		message( ): string
		status( ): ReturnType< $mol_status['title'] >
		minimal_height( ): number
		minimal_width( ): number
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=status.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_status extends $.$mol_status {
        message(): any;
    }
}

declare namespace $ {
}

declare namespace $ {
    function $mol_func_is_class<Func extends Function>(func: Func): func is Func & (new (...args: any[]) => any);
}

declare namespace $ {

	type $mol_link_source__uri_mol_app_demo_main_1 = $mol_type_enforce<
		ReturnType< $mol_app_demo_main['project_uri'] >
		,
		ReturnType< $mol_link_source['uri'] >
	>
	type $mol_text__text_mol_app_demo_main_2 = $mol_type_enforce<
		ReturnType< $mol_app_demo_main['description'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_text__uri_base_mol_app_demo_main_3 = $mol_type_enforce<
		ReturnType< $mol_app_demo_main['project_uri'] >
		,
		ReturnType< $mol_text['uri_base'] >
	>
	export class $mol_app_demo_main extends $mol_page {
		Lights( ): $mol_lights_toggle
		project_uri( ): string
		Project( ): $mol_link_source
		description( ): string
		Description( ): $mol_text
		minimal_width( ): number
		title( ): string
		tools( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=main.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_app_demo_main extends $.$mol_app_demo_main {
        description(): string;
    }
}

declare namespace $ {

	type $mol_hotkey__key_mol_app_demo_1 = $mol_type_enforce<
		({ 
			F( next?: ReturnType< $mol_app_demo['search_start'] > ): ReturnType< $mol_app_demo['search_start'] >,
		}) 
		,
		ReturnType< $mol_hotkey['key'] >
	>
	type $mol_hotkey__mod_ctrl_mol_app_demo_2 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_hotkey['mod_ctrl'] >
	>
	type __mol_app_demo_3 = $mol_type_enforce<
		Parameters< $mol_app_demo['search_start'] >[0]
		,
		Parameters< ReturnType< $mol_app_demo['Menu'] >['search_start'] >[0]
	>
	type $mol_link_source__uri_mol_app_demo_4 = $mol_type_enforce<
		ReturnType< $mol_app_demo['sources_uri'] >
		,
		ReturnType< $mol_link_source['uri'] >
	>
	type __mol_app_demo_5 = $mol_type_enforce<
		Parameters< $mol_app_demo['chat_pages'] >[0]
		,
		Parameters< $mol_app_demo['Detail'] >[0]
	>
	type $mol_app_demo_menu__title_mol_app_demo_6 = $mol_type_enforce<
		ReturnType< $mol_app_demo['menu_title'] >
		,
		ReturnType< $mol_app_demo_menu['title'] >
	>
	type $mol_app_demo_menu__names_mol_app_demo_7 = $mol_type_enforce<
		ReturnType< $mol_app_demo['names'] >
		,
		ReturnType< $mol_app_demo_menu['names'] >
	>
	type $mol_app_demo_menu__widget_tags_mol_app_demo_8 = $mol_type_enforce<
		ReturnType< $mol_app_demo['widget_tags'] >
		,
		ReturnType< $mol_app_demo_menu['widget_tags'] >
	>
	type $mol_app_demo_menu__widget_aspects_mol_app_demo_9 = $mol_type_enforce<
		ReturnType< $mol_app_demo['widget_aspects'] >
		,
		ReturnType< $mol_app_demo_menu['widget_aspects'] >
	>
	type $mol_app_demo_menu__widget_title_mol_app_demo_10 = $mol_type_enforce<
		ReturnType< $mol_app_demo['widget_title'] >
		,
		ReturnType< $mol_app_demo_menu['widget_title'] >
	>
	type $mol_app_demo_menu__tools_mol_app_demo_11 = $mol_type_enforce<
		ReturnType< $mol_app_demo['tools'] >
		,
		ReturnType< $mol_app_demo_menu['tools'] >
	>
	type $mol_app_demo_detail__chat_seed_mol_app_demo_12 = $mol_type_enforce<
		ReturnType< $mol_app_demo['chat_seed'] >
		,
		ReturnType< $mol_app_demo_detail['chat_seed'] >
	>
	type $mol_app_demo_detail__title_mol_app_demo_13 = $mol_type_enforce<
		ReturnType< $mol_app_demo['detail_title'] >
		,
		ReturnType< $mol_app_demo_detail['title'] >
	>
	type $mol_app_demo_detail__description_mol_app_demo_14 = $mol_type_enforce<
		ReturnType< $mol_app_demo['detail_description'] >
		,
		ReturnType< $mol_app_demo_detail['description'] >
	>
	type $mol_app_demo_detail__edit_uri_mol_app_demo_15 = $mol_type_enforce<
		ReturnType< $mol_app_demo['edit_uri'] >
		,
		ReturnType< $mol_app_demo_detail['edit_uri'] >
	>
	type $mol_app_demo_detail__readme_mol_app_demo_16 = $mol_type_enforce<
		ReturnType< $mol_app_demo['readme_page'] >
		,
		ReturnType< $mol_app_demo_detail['readme'] >
	>
	type $mol_app_demo_detail__Demo_mol_app_demo_17 = $mol_type_enforce<
		ReturnType< $mol_app_demo['Demo'] >
		,
		ReturnType< $mol_app_demo_detail['Demo'] >
	>
	type $mol_app_demo_readme__repo_mol_app_demo_18 = $mol_type_enforce<
		ReturnType< $mol_app_demo['repo'] >
		,
		ReturnType< $mol_app_demo_readme['repo'] >
	>
	type $mol_app_demo_readme__opened_mol_app_demo_19 = $mol_type_enforce<
		ReturnType< $mol_app_demo['readme_page'] >
		,
		ReturnType< $mol_app_demo_readme['opened'] >
	>
	type $mol_app_demo_readme__module_mol_app_demo_20 = $mol_type_enforce<
		ReturnType< $mol_app_demo['module'] >
		,
		ReturnType< $mol_app_demo_readme['module'] >
	>
	type $mol_status__sub_mol_app_demo_21 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_status['sub'] >
	>
	export class $mol_app_demo extends $mol_book2 {
		detail_title( ): string
		Theme( ): $mol_theme_auto
		Search_start( ): $mol_hotkey
		menu_title( ): string
		names( ): readonly(string)[]
		widget_tags( id: any): readonly(string)[]
		widget_aspects( id: any): readonly(string)[]
		widget_title( id: any): string
		search_start( next?: ReturnType< ReturnType< $mol_app_demo['Menu'] >['search_start'] > ): ReturnType< ReturnType< $mol_app_demo['Menu'] >['search_start'] >
		sources_uri( ): string
		Sources( ): $mol_link_source
		Lights( ): $mol_lights_toggle
		tools( ): readonly(any)[]
		chat_seed( id: any): string
		chat_pages( id: any): ReturnType< ReturnType< $mol_app_demo['Detail'] >['chat_pages'] >
		detail_description( ): string
		edit_uri( ): string
		readme_page( next?: boolean ): boolean
		Demo( ): $mol_view
		repo( ): string
		module( ): readonly(string)[]
		detail_empty_prefix( ): string
		selected( ): string
		detail_empty_postfix( ): string
		editor_title( ): ReturnType< $mol_app_demo['detail_title'] >
		meta_bundle_base( ): string
		repo_dict( ): Record<string, any>
		plugins( ): readonly(any)[]
		demo_block_list( ): readonly(any)[]
		Menu( ): $mol_app_demo_menu
		Detail( id: any): $mol_app_demo_detail
		Readme_page( ): $mol_app_demo_readme
		Detail_empty_message( ): $mol_status
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_app_demo extends $.$mol_app_demo {
        component_name(name: string): string;
        detail_title(): string;
        detail_description(): string;
        names(): string[];
        widget_tags(name: string): string[];
        widget_title(name: string): string;
        widget_aspects(name: string): readonly string[];
        selected(): string;
        readme_page(next?: boolean): boolean;
        selected_class_name(): string;
        Widget(name: string): $mol_example;
        names_demo(): string[];
        pages(): $mol_view[];
        Demo(): $mol_example;
        logo_uri(): string;
        meta_bundle_base(): string;
        repo_dict(): Record<string, string>;
        name_parse(name: string): {
            repo: string;
            module: string[];
        };
        repo(): string;
        module(): string[];
        chat_link(): string;
        edit_uri(): string;
    }
}

declare namespace $ {
}

declare namespace $ {
    type $yuf_chess_castles = 'k' | 'q' | 'K' | 'Q';
    type $yuf_chess_promotion = 'r' | 'n' | 'b' | 'q';
    type $yuf_chess_score = 1 | 2 | 3 | 4 | 5;
}

declare namespace $ {
    type $yuf_chess_position = `${'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g'}${'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8'}`;
    const $yuf_chess_position_x: string[];
    const $yuf_chess_position_y: string[];
    function $yuf_chess_position_pack(id: $yuf_chess_position): readonly [number, number];
    function $yuf_chess_position_color(id: $yuf_chess_position): "b" | "w";
}

declare namespace $ {

	export class $mol_icon_chess_bishop extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=bishop.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_chess_king extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=king.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_chess_knight extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=knight.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_chess_pawn extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=pawn.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_chess_queen extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=queen.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_chess_rook extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=rook.view.tree.d.ts.map
declare namespace $ {
    type $yuf_chess_piece_white = 'r' | 'n' | 'q' | 'k' | 'b' | 'p';
    type $yuf_chess_piece_black = 'R' | 'N' | 'Q' | 'K' | 'B' | 'P';
    type $yuf_chess_piece_type = $yuf_chess_piece_white | $yuf_chess_piece_black;
    type $yuf_chess_piece_id = `${$yuf_chess_piece_type}${number}`;
    function $yuf_chess_piece_color(v: string | null): "b" | "w";
}

declare namespace $ {

	export class $yuf_chess_piece extends $mol_icon {
		color( ): string
		Bishop( ): $mol_icon_chess_bishop
		King( ): $mol_icon_chess_king
		Knight( ): $mol_icon_chess_knight
		Pawn( ): $mol_icon_chess_pawn
		Queen( ): $mol_icon_chess_queen
		Rook( ): $mol_icon_chess_rook
		attr( ): ({ 
			'yuf_chess_piece_color': ReturnType< $yuf_chess_piece['color'] >,
		})  & ReturnType< $mol_icon['attr'] >
		type( ): string
		icons( ): Record<string, $mol_icon>
	}
	
}

//# sourceMappingURL=piece.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_chess_piece extends $.$yuf_chess_piece {
        color(): "b" | "w";
        path(): string;
    }
}

declare namespace $ {
}

declare namespace $ {
    const $yuf_chess_fen_default = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
    function $yuf_chess_fen_parts(fen: string): {
        positions: (`r${number}` | `n${number}` | `b${number}` | `q${number}` | `k${number}` | `p${number}` | `R${number}` | `N${number}` | `Q${number}` | `K${number}` | `B${number}` | `P${number}` | null)[][];
        side: "b" | "w";
        castles: null | readonly $yuf_chess_castles[];
        enpass: null | $yuf_chess_position;
        halfmove_count: number | null;
        move_count: number | null;
    };
}

declare namespace $ {
    type $yuf_chess_move = {
        from: $yuf_chess_position;
        to: $yuf_chess_position;
        promotion?: $yuf_chess_promotion | null;
        score?: $yuf_chess_score | null;
    };
}

declare namespace $ {
    /**
     * Применяет ход по правилам шахмат к переданному состоянию доски.
     */
    function $yuf_chess_position_update(positions: ($yuf_chess_piece_id | null)[][], move: $yuf_chess_move): (`r${number}` | `n${number}` | `b${number}` | `q${number}` | `k${number}` | `p${number}` | `R${number}` | `N${number}` | `Q${number}` | `K${number}` | `B${number}` | `P${number}` | null)[][];
}

declare namespace $ {
    class $yuf_chess_model extends $mol_object {
        checkers(): readonly $yuf_chess_position[];
        moves_str(next?: string | null): string;
        fen_initial(): string;
        fen_initial_normalized(): string;
        moves_str_separator(): string;
        moves(next?: readonly $yuf_chess_move[]): readonly $yuf_chess_move[];
        user_score(): $yuf_chess_score | null | undefined;
        score(move: $yuf_chess_move): $yuf_chess_score | null;
        enemy_active(): boolean;
        best(): $yuf_chess_move | null;
        started_at(reset?: null): number;
        reset(): void;
        protected move_enrich(move: $yuf_chess_move): {
            promotion: $yuf_chess_promotion | null;
            score: $yuf_chess_score;
            color: "b" | "w";
            from: $yuf_chess_position;
            to: $yuf_chess_position;
        } | null;
        /**
         * Кто-то из вне предлагает ход. Состояние шахмат меняется сразу.
         * Пока предложение существует, другие ходы добавляться не могут.
         * Также бот не может походить в ответ.
         *
         * В этот момент может проигрываться реакция на ход.
         * После проигрывания, нужно передать сюда null.
         */
        move_suggest(move?: $yuf_chess_move | null): {
            promotion: $yuf_chess_promotion | null;
            score: $yuf_chess_score;
            color: "b" | "w";
            from: $yuf_chess_position;
            to: $yuf_chess_position;
        } | null;
        move_push(move: $yuf_chess_move): void;
        /**
         * Актуальное состояние доски
         */
        positions(): (`r${number}` | `n${number}` | `b${number}` | `q${number}` | `k${number}` | `p${number}` | `R${number}` | `N${number}` | `Q${number}` | `K${number}` | `B${number}` | `P${number}` | null)[][];
        undo(): void;
        level(next?: string): string;
        levels(): string[];
        tops(): readonly $yuf_chess_move[];
        protected fen_initial_parts(): {
            positions: (`r${number}` | `n${number}` | `b${number}` | `q${number}` | `k${number}` | `p${number}` | `R${number}` | `N${number}` | `Q${number}` | `K${number}` | `B${number}` | `P${number}` | null)[][];
            side: "b" | "w";
            castles: null | readonly $yuf_chess_castles[];
            enpass: null | $yuf_chess_position;
            halfmove_count: number | null;
            move_count: number | null;
        };
        /**
         * Какой цвет активен на каком ходу
         */
        protected move_color(move_count?: number): "b" | "w";
        /**
         * Какой цвет сейчас активен
         */
        active_color(): "b" | "w";
        enemy_color(): "b" | "w";
        your_color(): "b" | "w";
        piece_type(id: $yuf_chess_position): null | $yuf_chess_piece_type;
        piece_color(id: $yuf_chess_position): "b" | "w" | null;
        piece_id(id: $yuf_chess_position): $yuf_chess_piece_id | null;
        legal(pos: $yuf_chess_position): Record<$yuf_chess_position, readonly $yuf_chess_promotion[] | null> | null;
        check_position(): null | $yuf_chess_position;
        /**
         * null - игра не окончена
         * Остальные значения: конец игры - мат, ничья или пат.
         */
        status(): null | "checkmate" | "draw" | "stalemate";
        /**
         * Выбранная фигура для осуществления хода
         */
        selected(next?: $yuf_chess_position | null): "a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8" | null;
        /**
         * Подсвечивает варианты ходов для выбранной фигуры
         */
        hilited(target: $yuf_chess_position): boolean;
        /**
         * Первый клик - выбирает фигуру
         * Второй клик - ходит фигурой, если это возможно
         */
        select(next: $yuf_chess_position): "a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8" | null | undefined;
        bot_move_player(): null;
        replic_player(): null;
        auto(): void;
    }
}

declare namespace $ {
    class $yuf_chess_model_stockfish extends $yuf_chess_model {
        url(): string;
        protected worker(): Worker & {
            destructor: () => void;
        };
        protected data(next?: readonly string[]): readonly string[];
        protected promise: null | $mol_promise<readonly string[]>;
        protected send_raw(cmd: string): Promise<readonly string[]>;
        protected messages: string[];
        protected on_message(raw: string): void;
        deadline(): number;
        send_safe(cmd: string): Promise<readonly string[]>;
        protected send(cmd: string): readonly string[];
        started_at(reset?: null): number;
        protected position(): string;
        protected depth(): number;
        tops(): $yuf_chess_move[];
        protected legal_all(): Record<"a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8", Record<"a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8", $yuf_chess_promotion[] | null> | null>;
        check_position(): "a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8" | null;
        legal(pos: $yuf_chess_position): Record<"a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8", $yuf_chess_promotion[] | null> | null;
        status(): "checkmate" | "draw" | null;
        protected debug_info(): {
            fen: string;
            checkers: readonly $yuf_chess_position[];
        };
        checkers(): readonly ("a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8")[];
    }
}

declare namespace $ {

	export class $mol_icon_undo extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=undo.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_restart extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=restart.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_lightbulb extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=lightbulb.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_lightbulb_question extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=question.view.tree.d.ts.map
declare namespace $ {

	type $mol_check__minimal_width_mol_pick_1 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_check['minimal_width'] >
	>
	type $mol_check__minimal_height_mol_pick_2 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_check['minimal_height'] >
	>
	type $mol_check__enabled_mol_pick_3 = $mol_type_enforce<
		ReturnType< $mol_pick['trigger_enabled'] >
		,
		ReturnType< $mol_check['enabled'] >
	>
	type $mol_check__checked_mol_pick_4 = $mol_type_enforce<
		ReturnType< $mol_pick['showed'] >
		,
		ReturnType< $mol_check['checked'] >
	>
	type $mol_check__clicks_mol_pick_5 = $mol_type_enforce<
		ReturnType< $mol_pick['clicks'] >
		,
		ReturnType< $mol_check['clicks'] >
	>
	type $mol_check__sub_mol_pick_6 = $mol_type_enforce<
		ReturnType< $mol_pick['trigger_content'] >
		,
		ReturnType< $mol_check['sub'] >
	>
	type $mol_check__hint_mol_pick_7 = $mol_type_enforce<
		ReturnType< $mol_pick['hint'] >
		,
		ReturnType< $mol_check['hint'] >
	>
	export class $mol_pick extends $mol_pop {
		keydown( next?: any ): any
		trigger_enabled( ): boolean
		clicks( next?: any ): any
		trigger_content( ): readonly($mol_view_content)[]
		hint( ): string
		Trigger( ): $mol_check
		event( ): ({ 
			keydown( next?: ReturnType< $mol_pick['keydown'] > ): ReturnType< $mol_pick['keydown'] >,
		})  & ReturnType< $mol_pop['event'] >
		Anchor( ): ReturnType< $mol_pick['Trigger'] >
	}
	
}

//# sourceMappingURL=pick.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Pop-up display and hide by mouse click, also hide by unfocus.
     * Based on [mol_pop](https://mol.hyoo.ru/#!section=demos/demo=mol_pop_demo) component.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_pick_demo
     */
    class $mol_pick extends $.$mol_pick {
        keydown(event: KeyboardEvent): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_icon_dots_vertical extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=vertical.view.tree.d.ts.map
declare namespace $ {

	type $mol_dimmer__haystack_mol_select_1 = $mol_type_enforce<
		ReturnType< $mol_select['option_label'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_dimmer__needle_mol_select_2 = $mol_type_enforce<
		ReturnType< $mol_select['filter_pattern'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_nav__keys_y_mol_select_3 = $mol_type_enforce<
		ReturnType< $mol_select['nav_components'] >
		,
		ReturnType< $mol_nav['keys_y'] >
	>
	type $mol_nav__current_y_mol_select_4 = $mol_type_enforce<
		ReturnType< $mol_select['option_focused'] >
		,
		ReturnType< $mol_nav['current_y'] >
	>
	type $mol_nav__cycle_mol_select_5 = $mol_type_enforce<
		ReturnType< $mol_select['nav_cycle'] >
		,
		ReturnType< $mol_nav['cycle'] >
	>
	type $mol_list__rows_mol_select_6 = $mol_type_enforce<
		ReturnType< $mol_select['menu_content'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_scroll__sub_mol_select_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_scroll['sub'] >
	>
	type $mol_button_minor__enabled_mol_select_8 = $mol_type_enforce<
		ReturnType< $mol_select['enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__event_click_mol_select_9 = $mol_type_enforce<
		ReturnType< $mol_select['event_select'] >
		,
		ReturnType< $mol_button_minor['event_click'] >
	>
	type $mol_button_minor__hint_mol_select_10 = $mol_type_enforce<
		ReturnType< $mol_select['option_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__sub_mol_select_11 = $mol_type_enforce<
		ReturnType< $mol_select['option_content'] >
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_view__sub_mol_select_12 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_search__query_mol_select_13 = $mol_type_enforce<
		ReturnType< $mol_select['filter_pattern'] >
		,
		ReturnType< $mol_search['query'] >
	>
	type $mol_search__hint_mol_select_14 = $mol_type_enforce<
		ReturnType< $mol_select['filter_hint'] >
		,
		ReturnType< $mol_search['hint'] >
	>
	type $mol_search__submit_mol_select_15 = $mol_type_enforce<
		ReturnType< $mol_select['submit'] >
		,
		ReturnType< $mol_search['submit'] >
	>
	type $mol_search__enabled_mol_select_16 = $mol_type_enforce<
		ReturnType< $mol_select['enabled'] >
		,
		ReturnType< $mol_search['enabled'] >
	>
	export class $mol_select extends $mol_pick {
		enabled( ): boolean
		event_select( id: any, next?: any ): any
		option_hint( id: any): any
		option_label( id: any): string
		filter_pattern( next?: string ): string
		Option_label( id: any): $mol_dimmer
		option_content( id: any): readonly(any)[]
		no_options_message( ): string
		nav_components( ): readonly($mol_view)[]
		option_focused( next?: any ): any
		nav_cycle( next?: boolean ): boolean
		Nav( ): $mol_nav
		menu_content( ): readonly($mol_view)[]
		Menu( ): $mol_list
		Bubble_pane( ): $mol_scroll
		filter_hint( ): string
		submit( next?: any ): any
		dictionary( next?: Record<string, any> ): Record<string, any>
		options( ): readonly(string)[]
		value( next?: string ): string
		option_label_default( ): string
		Option_row( id: any): $mol_button_minor
		No_options( ): $mol_view
		plugins( ): readonly(any)[]
		hint( ): string
		bubble_content( ): readonly(any)[]
		Filter( ): $mol_search
		Trigger_icon( ): $mol_icon_dots_vertical
		trigger_enabled( ): ReturnType< $mol_select['enabled'] >
	}
	
}

//# sourceMappingURL=select.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Allow user to select value from various options and displays current value.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_select_demo_colors
     */
    class $mol_select extends $.$mol_select {
        filter_pattern(next?: string): string;
        open(): void;
        options(): readonly string[];
        options_filtered(): readonly string[];
        option_label(id: string): any;
        option_hint(id: string): string;
        option_rows(): $mol_button_minor[];
        option_focused(component?: $mol_view): $mol_view | $.$mol_search | null;
        event_select(id: string, event?: MouseEvent): void;
        nav_components(): ($.$mol_search | $mol_button_minor)[];
        trigger_content(): readonly $mol_view_content[];
        menu_content(): $mol_view[];
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $yuf_chess_cell extends $mol_button {
		id( ): string
		color( ): string
		hilited( ): boolean
		Sub( ): any
		minimal_width( ): number
		minimal_height( ): number
		attr( ): ({ 
			'yuf_chess_cell_id': ReturnType< $yuf_chess_cell['id'] >,
			'yuf_chess_cell_color': ReturnType< $yuf_chess_cell['color'] >,
			'yuf_chess_cell_hilite': ReturnType< $yuf_chess_cell['hilited'] >,
		})  & ReturnType< $mol_button['attr'] >
		sub( ): readonly($mol_view)[]
	}
	
}

//# sourceMappingURL=cell.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_chess_cell extends $.$yuf_chess_cell {
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_transit extends $mol_ghost {
		animation_name_style( ): string
		reset( next?: any ): any
		style( ): ({ 
			'animationName': ReturnType< $mol_transit['animation_name_style'] >,
		}) 
		event( ): ({ 
			animationend( next?: ReturnType< $mol_transit['reset'] > ): ReturnType< $mol_transit['reset'] >,
		}) 
	}
	
}

//# sourceMappingURL=transit.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_transit extends $.$mol_transit {
        view_rect_prev(reset?: null): {
            width: number;
            height: number;
            left: number;
            right: number;
            top: number;
            bottom: number;
        } | null;
        reset(next?: Event): void;
        animation_name(): string;
        animation_name_style(): string;
        animation_stylesheet(next?: null): HTMLStyleElement | null;
        auto(): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_chess_board_1 = $mol_type_enforce<
		Parameters< $yuf_chess_board['level'] >[0]
		,
		Parameters< ReturnType< $yuf_chess_board['model'] >['level'] >[0]
	>
	type $yuf_chess_board_label__pending_yuf_chess_board_2 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['pending'] >
		,
		ReturnType< $yuf_chess_board_label['pending'] >
	>
	type $yuf_chess_board_label__title_yuf_chess_board_3 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['active_title'] >
		,
		ReturnType< $yuf_chess_board_label['title'] >
	>
	type $yuf_chess_board_label__content_yuf_chess_board_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_chess_board_label['content'] >
	>
	type $mol_view__sub_yuf_chess_board_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_minor__hint_yuf_chess_board_6 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['undo_title'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__sub_yuf_chess_board_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_chess_board_8 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['undo_event'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__enabled_yuf_chess_board_9 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['undo_enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__hint_yuf_chess_board_10 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['reset_title'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__enabled_yuf_chess_board_11 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['reset_enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__sub_yuf_chess_board_12 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_chess_board_13 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['reset'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__hint_yuf_chess_board_14 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['help_title'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__enabled_yuf_chess_board_15 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['help_enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__sub_yuf_chess_board_16 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_chess_board_17 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['help'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_select__Filter_yuf_chess_board_18 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_select['Filter'] >
	>
	type $mol_select__value_yuf_chess_board_19 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['level'] >
		,
		ReturnType< $mol_select['value'] >
	>
	type $mol_select__enabled_yuf_chess_board_20 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['help_enabled'] >
		,
		ReturnType< $mol_select['enabled'] >
	>
	type $mol_select__dictionary_yuf_chess_board_21 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['levels'] >
		,
		ReturnType< $mol_select['dictionary'] >
	>
	type $mol_select__hint_yuf_chess_board_22 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['level_title'] >
		,
		ReturnType< $mol_select['hint'] >
	>
	type $yuf_chess_board_toolbar_content__23 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['toolbar_bottom'] >[number]
		,
		$mol_view_content
	>
	type $mol_view__minimal_height_yuf_chess_board_24 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__sub_yuf_chess_board_25 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['toolbar_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_chess_board_26 = $mol_type_enforce<
		readonly($mol_view_content)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_chess_board_27 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['left'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_chess_cell__id_yuf_chess_board_28 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['cell_id'] >
		,
		ReturnType< $yuf_chess_cell['id'] >
	>
	type $yuf_chess_cell__hint_yuf_chess_board_29 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['cell_hint'] >
		,
		ReturnType< $yuf_chess_cell['hint'] >
	>
	type $yuf_chess_cell__color_yuf_chess_board_30 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['cell_color'] >
		,
		ReturnType< $yuf_chess_cell['color'] >
	>
	type $yuf_chess_cell__hilited_yuf_chess_board_31 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['hilited'] >
		,
		ReturnType< $yuf_chess_cell['hilited'] >
	>
	type $yuf_chess_cell__enabled_yuf_chess_board_32 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['move_enabled'] >
		,
		ReturnType< $yuf_chess_cell['enabled'] >
	>
	type $yuf_chess_cell__click_yuf_chess_board_33 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['click'] >
		,
		ReturnType< $yuf_chess_cell['click'] >
	>
	type $yuf_chess_cell__Sub_yuf_chess_board_34 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['Cell_piece'] >
		,
		ReturnType< $yuf_chess_cell['Sub'] >
	>
	type $mol_view__sub_yuf_chess_board_35 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['right'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_chess_board_36 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_chess_board_37 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['bottom'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_chess_board_fields_content__38 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['cells'] >[number]
		,
		$mol_view
	>
	type $mol_view__attr_yuf_chess_board_39 = $mol_type_enforce<
		({ 
			'yuf_chess_board_gameover': ReturnType< $yuf_chess_board['gameover'] >,
			'yuf_chess_board_ruler': ReturnType< $yuf_chess_board['ruler_enabled'] >,
		}) 
		,
		ReturnType< $mol_view['attr'] >
	>
	type $mol_view__sub_yuf_chess_board_40 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['fields_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_chess_model__moves_str_yuf_chess_board_41 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['moves_str'] >
		,
		ReturnType< $yuf_chess_model['moves_str'] >
	>
	type $yuf_chess_board_piece__type_yuf_chess_board_42 = $mol_type_enforce<
		ReturnType< $yuf_chess_board['piece_type'] >
		,
		ReturnType< $yuf_chess_board_piece['type'] >
	>
	export class $yuf_chess_board extends $mol_view {
		level_easy( ): string
		level_medium( ): string
		level_hard( ): string
		level_hardest( ): string
		level_nightmare( ): string
		level( next?: ReturnType< ReturnType< $yuf_chess_board['model'] >['level'] > ): ReturnType< ReturnType< $yuf_chess_board['model'] >['level'] >
		moves_str( next?: string ): string
		pending( ): boolean
		move_title( ): string
		active_title( ): ReturnType< $yuf_chess_board['move_title'] >
		active_value( ): ReturnType< $yuf_chess_board['active_value_white'] >
		Active_field( ): $yuf_chess_board_label
		score_value( next?: string ): string
		Score_field( ): $mol_view
		undo_title( ): string
		undo_icon( ): $mol_icon_undo
		undo_event( next?: any ): any
		undo_enabled( ): boolean
		Undo( ): $mol_button_minor
		reset_title( ): string
		reset_enabled( ): boolean
		Reset_icon( ): $mol_icon_restart
		reset( next?: any ): any
		Reset( ): $mol_button_minor
		help_title( ): string
		help_enabled( ): boolean
		Help_icon( ): $mol_icon_lightbulb_question
		help( next?: any ): any
		Help( ): $mol_button_minor
		level_title( ): string
		Level( ): $mol_select
		toolbar_bottom( ): readonly($mol_view_content)[]
		toolbar_content( ): readonly($mol_view_content)[]
		Toolbar( ): $mol_view
		gameover( ): string
		ruler_enabled( ): boolean
		y_name( id: any): string
		Y_rule( id: any): $mol_view
		left( ): readonly($mol_view)[]
		Left( ): $mol_view
		cell_id( id: any): string
		cell_hint( id: any): string
		cell_color( id: any): string
		hilited( id: any): boolean
		move_enabled( id: any): boolean
		click( id: any, next?: any ): any
		Cell_piece( id: any): any
		Cell( id: any): $yuf_chess_cell
		cells( ): readonly(any)[]
		right( ): readonly($mol_view)[]
		Right( ): $mol_view
		x_name( id: any): string
		X_rule( id: any): $mol_view
		bottom( ): readonly($mol_view)[]
		Bottom( ): $mol_view
		fields_content( ): readonly($mol_view)[]
		Fields( ): $mol_view
		rows( ): readonly(any)[]
		piece_type( id: any): string
		active_value_black( ): string
		active_value_white( ): string
		win_title( ): string
		draw_title( ): string
		levels( ): Record<string, string>
		model( ): $yuf_chess_model
		sub( ): ReturnType< $yuf_chess_board['rows'] >
		Piece( id: any): $yuf_chess_board_piece
	}
	
	type $yuf_chess_piece__type_yuf_chess_board_piece_1 = $mol_type_enforce<
		ReturnType< $yuf_chess_board_piece['type'] >
		,
		ReturnType< $yuf_chess_piece['type'] >
	>
	export class $yuf_chess_board_piece extends $mol_transit {
		type( ): string
		Icon( ): $yuf_chess_piece
		Sub( ): ReturnType< $yuf_chess_board_piece['Icon'] >
	}
	
	type $mol_view__minimal_height_yuf_chess_board_label_1 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__sub_yuf_chess_board_label_2 = $mol_type_enforce<
		ReturnType< $yuf_chess_board_label['label'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__minimal_height_yuf_chess_board_label_3 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__sub_yuf_chess_board_label_4 = $mol_type_enforce<
		ReturnType< $yuf_chess_board_label['content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_chess_board_label extends $mol_view {
		pending( ): boolean
		title( ): string
		label( ): readonly($mol_view_content)[]
		Label( ): $mol_view
		content( ): readonly(any)[]
		Content( ): $mol_view
		rows( ): readonly($mol_view)[]
		attr( ): ({ 
			'yuf_chess_board_label_pending': ReturnType< $yuf_chess_board_label['pending'] >,
		})  & ReturnType< $mol_view['attr'] >
		sub( ): ReturnType< $yuf_chess_board_label['rows'] >
	}
	
}

//# sourceMappingURL=board.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_chess_board extends $.$yuf_chess_board {
        active_value(): string;
        fields_content(): readonly $mol_view[];
        active_title(): string;
        reset(): void;
        protected user_score(): $yuf_chess_score | null | undefined;
        score_value(): string;
        toolbar_content(): $mol_view_content[];
        help(e: Event): void;
        undo_enabled(): boolean;
        help_enabled(): boolean;
        reset_enabled(): boolean;
        gameover(): string;
        cell_color(id: $yuf_chess_position): "b" | "w";
        cell_hint(id: $yuf_chess_position): "" | $yuf_chess_piece_type;
        cell_id(id: $yuf_chess_position): "a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8";
        ids(): ("a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8")[];
        cells(): $.$yuf_chess_cell[];
        Cell_piece(position: $yuf_chess_position): $yuf_chess_board_piece | null;
        undo_event(e?: Event): void;
        piece_type(piece: $yuf_chess_piece_id): string;
        hilited(target: $yuf_chess_position): boolean;
        pending(): boolean;
        click(current: $yuf_chess_position, e?: Event): "a1" | "a2" | "a3" | "a4" | "a5" | "a6" | "a7" | "a8" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | "g7" | "g8" | "b1" | "b2" | "b3" | "b4" | "b5" | "b6" | "b7" | "b8" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "c8" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8" | "e1" | "e2" | "e3" | "e4" | "e5" | "e6" | "e7" | "e8" | "f1" | "f2" | "f3" | "f4" | "f5" | "f6" | "f7" | "f8" | null | undefined;
        bottom(): $mol_view[];
        x_name(id: string): string;
        left(): $mol_view[];
        right(): $mol_view[];
        y_name(id: string): string;
    }
}

declare namespace $ {
}

declare namespace $ {
}

declare namespace $ {

	type $yuf_chess_model_stockfish__moves_str_yuf_chess_demo_1 = $mol_type_enforce<
		ReturnType< $yuf_chess_demo['moves_str'] >
		,
		ReturnType< $yuf_chess_model_stockfish['moves_str'] >
	>
	type $yuf_chess_board__model_yuf_chess_demo_2 = $mol_type_enforce<
		ReturnType< $yuf_chess_demo['chess_model'] >
		,
		ReturnType< $yuf_chess_board['model'] >
	>
	export class $yuf_chess_demo extends $mol_example_small {
		moves_str( next?: string ): string
		chess_model( ): $yuf_chess_model_stockfish
		Chess_board( ): $yuf_chess_board
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_chess_demo extends $.$yuf_chess_demo {
        moves_str(next?: string | null): string;
        auto(): void;
    }
}

declare namespace $ {

	export class $mol_icon_keyboard extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=keyboard.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_keyboard_check extends $mol_check_icon {
		tabindex( ): number
		attr( ): ({ 
			'tabindex': ReturnType< $yuf_keyboard_check['tabindex'] >,
		})  & ReturnType< $mol_check_icon['attr'] >
		Icon( ): $mol_icon_keyboard
		Input( ): $mol_view
		Target( next?: any ): any
	}
	
}

//# sourceMappingURL=check.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_keyboard_check extends $.$yuf_keyboard_check {
        checked(next?: boolean): boolean;
    }
}

declare namespace $ {

	export class $yuf_keyboard_cell extends $mol_view {
		width_mul( ): any
		start( next?: any ): any
		end( next?: any ): any
		abort( next?: any ): any
		symbol( ): string
		title( ): ReturnType< $yuf_keyboard_cell['symbol'] >
		input( next?: any ): any
		upcase( ): boolean
		style( ): ({ 
			'--yuf_keyboard_cell_width_mul': ReturnType< $yuf_keyboard_cell['width_mul'] >,
		})  & ReturnType< $mol_view['style'] >
		event( ): ({ 
			pointerdown( next?: ReturnType< $yuf_keyboard_cell['start'] > ): ReturnType< $yuf_keyboard_cell['start'] >,
			pointerup( next?: ReturnType< $yuf_keyboard_cell['end'] > ): ReturnType< $yuf_keyboard_cell['end'] >,
			pointercancel( next?: ReturnType< $yuf_keyboard_cell['abort'] > ): ReturnType< $yuf_keyboard_cell['abort'] >,
		})  & ReturnType< $mol_view['event'] >
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=cell.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_keyboard_cell extends $.$yuf_keyboard_cell {
        title(): string;
        protected down_target: null | EventTarget;
        start(next?: PointerEvent): void;
        end(next?: Event): void;
        abort(next?: Event): void;
    }
}

declare namespace $ {

	type $yuf_keyboard_cell__symbol_yuf_keyboard_row_1 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_row['cell_symbol'] >
		,
		ReturnType< $yuf_keyboard_cell['symbol'] >
	>
	type $yuf_keyboard_cell__input_yuf_keyboard_row_2 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_row['cell_input'] >
		,
		ReturnType< $yuf_keyboard_cell['input'] >
	>
	type $yuf_keyboard_cell__upcase_yuf_keyboard_row_3 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_row['upcase'] >
		,
		ReturnType< $yuf_keyboard_cell['upcase'] >
	>
	type $yuf_keyboard_cell__width_mul_yuf_keyboard_row_4 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_row['width_mul'] >
		,
		ReturnType< $yuf_keyboard_cell['width_mul'] >
	>
	export class $yuf_keyboard_row extends $mol_view {
		cell_symbol( id: any): string
		cell_input( id: any, next?: any ): any
		upcase( ): boolean
		width_mul( id: any): any
		Cell( id: any): $yuf_keyboard_cell
		cells( ): readonly(any)[]
		layout( ): readonly(string)[]
		input( next?: any ): any
		max_buttons( ): number
		lang_next( ): string
		sub( ): ReturnType< $yuf_keyboard_row['cells'] >
	}
	
}

//# sourceMappingURL=row.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_keyboard_row extends $.$yuf_keyboard_row {
        cells(): $.$yuf_keyboard_cell[];
        cell_symbol(col_index: number): string;
        cell_input(col_index: number, next?: InputEvent): void;
        width_mul(col_index: number): any;
    }
}

declare namespace $ {

	export class $yuf_keyboard_layout_en extends $mol_view {
		lang_key( ): string
		before_space( ): readonly(string)[]
		controls( ): readonly(any)[]
		alpha3_end( ): readonly(any)[]
		special_4_end( ): readonly(any)[]
		variants( ): Record<string, string[][]>
		digits( ): readonly(any)[]
		alpha_1( ): readonly(any)[]
		alpha_2( ): readonly(any)[]
		alpha_3( ): readonly(any)[]
		special_1( ): readonly(any)[]
		special_2( ): readonly(any)[]
		special_3( ): readonly(any)[]
		special_4( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=en.view.tree.d.ts.map
declare namespace $ {
    const $yuf_keyboard_avail: Record<string, $yuf_keyboard_layout_en>;
}

declare namespace $ {

	type $yuf_keyboard_card_langs_available_default__1 = $mol_type_enforce<
		`en`
		,
		string
	>
	type $yuf_keyboard_row__max_buttons_yuf_keyboard_card_2 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_card['max_buttons'] >
		,
		ReturnType< $yuf_keyboard_row['max_buttons'] >
	>
	type $yuf_keyboard_row__layout_yuf_keyboard_card_3 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_card['row_layout'] >
		,
		ReturnType< $yuf_keyboard_row['layout'] >
	>
	type $yuf_keyboard_row__input_yuf_keyboard_card_4 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_card['row_input'] >
		,
		ReturnType< $yuf_keyboard_row['input'] >
	>
	type $yuf_keyboard_row__upcase_yuf_keyboard_card_5 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_card['upcase'] >
		,
		ReturnType< $yuf_keyboard_row['upcase'] >
	>
	type $yuf_keyboard_row__lang_next_yuf_keyboard_card_6 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_card['lang_next'] >
		,
		ReturnType< $yuf_keyboard_row['lang_next'] >
	>
	export class $yuf_keyboard_card extends $mol_view {
		langs_available_default( ): readonly(string)[]
		max_buttons( ): number
		row_layout( id: any): readonly(string)[]
		row_input( id: any, next?: any ): any
		upcase( next?: boolean ): boolean
		lang_next( ): string
		Row( id: any): $yuf_keyboard_row
		rows( ): readonly(any)[]
		layout( next?: string ): string
		langs_available( ): ReturnType< $yuf_keyboard_card['langs_available_default'] >
		variant( next?: string ): string
		area( ): $mol_view
		layouts( ): Record<string, $yuf_keyboard_layout_en>
		sub( ): ReturnType< $yuf_keyboard_card['rows'] >
	}
	
}

//# sourceMappingURL=card.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_keyboard_card extends $.$yuf_keyboard_card {
        row_input(row_index: number, next?: InputEvent): void;
        max_buttons(): number;
        langs_available(next?: readonly string[]): readonly string[];
        lang(): string;
        lang_detected(): string;
        langs_available_inited(): readonly string[];
        layouts(): Record<string, $yuf_keyboard_layout_en>;
        layout_ids(): string[];
        layout_variants(): Record<string, string[][]>;
        layout_switch(): void;
        lang_next(): string;
        variant_next(): string;
        variant_switch(): void;
        layout_rows(): string[][];
        row_layout(row_index: number): string[];
        rows(): $.$yuf_keyboard_row[];
        reset(): void;
        input(next?: InputEvent): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_keyboard_check__checked_yuf_keyboard_field_1 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_field['keyboard_enabled'] >
		,
		ReturnType< $yuf_keyboard_check['checked'] >
	>
	type $mol_view__sub_yuf_keyboard_field_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type __yuf_keyboard_field_3 = $mol_type_enforce<
		Parameters< $yuf_keyboard_field['input_focused'] >[0]
		,
		Parameters< ReturnType< $yuf_keyboard_field['Input'] >['focused'] >[0]
	>
	type $yuf_keyboard_card__area_yuf_keyboard_field_4 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_field['Input'] >
		,
		ReturnType< $yuf_keyboard_card['area'] >
	>
	export class $yuf_keyboard_field extends $mol_view {
		Control( ): $mol_view
		keyboard_enabled( next?: boolean ): boolean
		Trigger( ): $yuf_keyboard_check
		trigger_content( ): readonly(any)[]
		First( ): $mol_view
		input_focused( next?: ReturnType< ReturnType< $yuf_keyboard_field['Input'] >['focused'] > ): ReturnType< ReturnType< $yuf_keyboard_field['Input'] >['focused'] >
		Input( ): $mol_view
		Keyboard( ): $yuf_keyboard_card
		keyboard_content( ): readonly(any)[]
		trigger_enabled( ): boolean
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=field.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_keyboard_field extends $.$yuf_keyboard_field {
        static keyboard_enabled(next?: boolean): boolean;
        static target(next?: $mol_view | null): $mol_view | null;
        keyboard_enabled(next?: boolean): boolean;
        target(next?: $mol_view | null): $mol_view | null;
        auto(): void;
        trigger_content(): readonly any[];
        keyboard_content(): readonly any[];
        Control(): $mol_view;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
}

declare namespace $ {

	type $mol_view__minimal_height_mol_labeler_1 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__sub_mol_labeler_2 = $mol_type_enforce<
		ReturnType< $mol_labeler['label'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__minimal_height_mol_labeler_3 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__sub_mol_labeler_4 = $mol_type_enforce<
		ReturnType< $mol_labeler['content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $mol_labeler extends $mol_list {
		label( ): readonly($mol_view_content)[]
		Label( ): $mol_view
		content( ): readonly(any)[]
		Content( ): $mol_view
		rows( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=labeler.view.tree.d.ts.map
declare namespace $ {

	type $mol_view__sub_mol_form_field_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $mol_form_field extends $mol_labeler {
		state( ): string | null
		name( ): string
		bid( ): string
		Bid( ): $mol_view
		control( ): any
		attr( ): ({ 
			'mol_form_field_state': ReturnType< $mol_form_field['state'] >,
		})  & ReturnType< $mol_labeler['attr'] >
		bids( ): readonly(string)[]
		label( ): readonly(any)[]
		content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=field.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_form_demo
     */
    class $mol_form_field extends $.$mol_form_field {
        state(): string | null;
        label(): readonly any[];
        bid(): string;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_icon_eye extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=eye.view.tree.d.ts.map
declare namespace $ {

	type $mol_string__type_mol_password_1 = $mol_type_enforce<
		ReturnType< $mol_password['type'] >
		,
		ReturnType< $mol_string['type'] >
	>
	type $mol_string__hint_mol_password_2 = $mol_type_enforce<
		ReturnType< $mol_password['hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__value_mol_password_3 = $mol_type_enforce<
		ReturnType< $mol_password['value'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_string__submit_mol_password_4 = $mol_type_enforce<
		ReturnType< $mol_password['submit'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__enabled_mol_password_5 = $mol_type_enforce<
		ReturnType< $mol_password['enabled'] >
		,
		ReturnType< $mol_string['enabled'] >
	>
	type $mol_check_icon__checked_mol_password_6 = $mol_type_enforce<
		ReturnType< $mol_password['checked'] >
		,
		ReturnType< $mol_check_icon['checked'] >
	>
	type $mol_check_icon__Icon_mol_password_7 = $mol_type_enforce<
		ReturnType< $mol_password['Show_icon'] >
		,
		ReturnType< $mol_check_icon['Icon'] >
	>
	export class $mol_password extends $mol_view {
		hint( ): string
		value( next?: string ): string
		submit( next?: any ): any
		enabled( ): boolean
		Pass( ): $mol_string
		checked( next?: boolean ): boolean
		Show_icon( ): $mol_icon_eye
		Show( ): $mol_check_icon
		content( ): readonly(any)[]
		type( next?: string ): string
		sub( ): ReturnType< $mol_password['content'] >
	}
	
}

//# sourceMappingURL=password.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Password input field
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_password_demo
     */
    class $mol_password extends $.$mol_password {
        checked(next?: boolean): boolean;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_button_major extends $mol_button_minor {
		theme( ): string
	}
	
}

//# sourceMappingURL=major.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_row extends $mol_view {
	}
	
}

//# sourceMappingURL=row.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	type $mol_list__sub_mol_form_1 = $mol_type_enforce<
		ReturnType< $mol_form['body'] >
		,
		ReturnType< $mol_list['sub'] >
	>
	type __mol_form_2 = $mol_type_enforce<
		Parameters< $mol_form['submit_activate'] >[0]
		,
		Parameters< ReturnType< $mol_form['Submit'] >['activate'] >[0]
	>
	type $mol_button_major__title_mol_form_3 = $mol_type_enforce<
		ReturnType< $mol_form['submit_title'] >
		,
		ReturnType< $mol_button_major['title'] >
	>
	type $mol_button_major__hint_mol_form_4 = $mol_type_enforce<
		ReturnType< $mol_form['submit_hint'] >
		,
		ReturnType< $mol_button_major['hint'] >
	>
	type $mol_button_major__click_mol_form_5 = $mol_type_enforce<
		ReturnType< $mol_form['submit'] >
		,
		ReturnType< $mol_button_major['click'] >
	>
	type $mol_status__message_mol_form_6 = $mol_type_enforce<
		ReturnType< $mol_form['result'] >
		,
		ReturnType< $mol_status['message'] >
	>
	type $mol_row__sub_mol_form_7 = $mol_type_enforce<
		ReturnType< $mol_form['foot'] >
		,
		ReturnType< $mol_row['sub'] >
	>
	export class $mol_form extends $mol_list {
		keydown( next?: any ): any
		form_invalid( ): string
		form_fields( ): readonly($mol_form_field)[]
		body( ): ReturnType< $mol_form['form_fields'] >
		Body( ): $mol_list
		submit_title( ): string
		submit_hint( ): string
		submit_activate( next?: ReturnType< ReturnType< $mol_form['Submit'] >['activate'] > ): ReturnType< ReturnType< $mol_form['Submit'] >['activate'] >
		submit( next?: any ): any
		Submit( ): $mol_button_major
		result( next?: any ): any
		Result( ): $mol_status
		buttons( ): readonly($mol_view)[]
		foot( ): ReturnType< $mol_form['buttons'] >
		Foot( ): $mol_row
		submit_allowed( ): boolean
		submit_blocked( ): boolean
		event( ): ({ 
			keydown( next?: ReturnType< $mol_form['keydown'] > ): ReturnType< $mol_form['keydown'] >,
		})  & ReturnType< $mol_list['event'] >
		save( next?: any ): any
		message_done( ): string
		errors( ): Record<string, string>
		rows( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Form, that contains form fields and action buttons.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_form_demo
     */
    class $mol_form extends $.$mol_form {
        form_fields(): readonly $mol_form_field[];
        submit_allowed(): boolean;
        submit_blocked(): boolean;
        keydown(next: KeyboardEvent): void;
        result(next?: string | Error): string;
        buttons(): ($.$mol_status | $mol_button_major)[];
        submit(next?: Event): boolean;
    }
}

declare namespace $ {

	type $mol_string__value_yuf_keyboard_demo_1 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_demo['username'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $yuf_keyboard_field__trigger_enabled_yuf_keyboard_demo_2 = $mol_type_enforce<
		boolean
		,
		ReturnType< $yuf_keyboard_field['trigger_enabled'] >
	>
	type $yuf_keyboard_field__Input_yuf_keyboard_demo_3 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_demo['Username'] >
		,
		ReturnType< $yuf_keyboard_field['Input'] >
	>
	type $mol_form_field__name_yuf_keyboard_demo_4 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_keyboard_demo_5 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_demo['Username_keyboard'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_password__value_yuf_keyboard_demo_6 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_demo['password'] >
		,
		ReturnType< $mol_password['value'] >
	>
	type $yuf_keyboard_field__Input_yuf_keyboard_demo_7 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_demo['Password_input'] >
		,
		ReturnType< $yuf_keyboard_field['Input'] >
	>
	type $yuf_keyboard_field__Control_yuf_keyboard_demo_8 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_demo['Password'] >
		,
		ReturnType< $yuf_keyboard_field['Control'] >
	>
	type $mol_form_field__name_yuf_keyboard_demo_9 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_keyboard_demo_10 = $mol_type_enforce<
		ReturnType< $yuf_keyboard_demo['Password_keyboard'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_form__body_yuf_keyboard_demo_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form['body'] >
	>
	export class $yuf_keyboard_demo extends $mol_example_small {
		username( next?: string ): string
		Username( ): $mol_string
		Username_keyboard( ): $yuf_keyboard_field
		Username_label( ): $mol_form_field
		Password_input( ): ReturnType< ReturnType< $yuf_keyboard_demo['Password'] >['Pass'] >
		password( next?: string ): string
		Password( ): $mol_password
		Password_keyboard( ): $yuf_keyboard_field
		Password_label( ): $mol_form_field
		Form( ): $mol_form
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_keyboard_demo extends $.$yuf_keyboard_demo {
    }
}

declare namespace $ {

	export class $mol_icon_attachment extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=attachment.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_upload extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=upload.view.tree.d.ts.map
declare namespace $ {

	type $mol_button_open_native__files_mol_button_open_1 = $mol_type_enforce<
		ReturnType< $mol_button_open['files_handled'] >
		,
		ReturnType< $mol_button_open_native['files'] >
	>
	type $mol_button_open_native__accept_mol_button_open_2 = $mol_type_enforce<
		ReturnType< $mol_button_open['accept'] >
		,
		ReturnType< $mol_button_open_native['accept'] >
	>
	type $mol_button_open_native__multiple_mol_button_open_3 = $mol_type_enforce<
		ReturnType< $mol_button_open['multiple'] >
		,
		ReturnType< $mol_button_open_native['multiple'] >
	>
	export class $mol_button_open extends $mol_button_minor {
		Icon( ): $mol_icon_upload
		files( next?: readonly(File)[] ): readonly(File)[]
		files_handled( next?: ReturnType< $mol_button_open['files'] > ): ReturnType< $mol_button_open['files'] >
		accept( ): string
		multiple( ): boolean
		Native( ): $mol_button_open_native
		sub( ): readonly(any)[]
	}
	
	export class $mol_button_open_native extends $mol_view {
		accept( ): string
		multiple( ): boolean
		picked( next?: any ): any
		dom_name( ): string
		files( next?: readonly(File)[] ): readonly(File)[]
		attr( ): ({ 
			'type': string,
			'accept': ReturnType< $mol_button_open_native['accept'] >,
			'multiple': ReturnType< $mol_button_open_native['multiple'] >,
		}) 
		event( ): ({ 
			change( next?: ReturnType< $mol_button_open_native['picked'] > ): ReturnType< $mol_button_open_native['picked'] >,
		}) 
	}
	
}

//# sourceMappingURL=open.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_button_open extends $.$mol_button_open {
        files_handled(next?: readonly File[]): readonly File[];
    }
    /**
     * File open button
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_button_demo
     */
    class $mol_button_open_native extends $.$mol_button_open_native {
        dom_node(): HTMLInputElement;
        picked(): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_icon_camera extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=camera.view.tree.d.ts.map
declare namespace $ {
    class $yuf_camera_recorder extends $mol_object {
        stream(): MediaStream;
        format(): keyof ReturnType<typeof $yuf_camera_recorder.codecs>;
        static codecs(): {
            video: {
                containers: string[];
                codecs: string[];
            };
            audio: {
                containers: string[];
                codecs: string[];
            };
        };
        static best_codec(format: keyof ReturnType<typeof this.codecs>): string | undefined;
        mime_type(): string;
        bits_per_second(): null | number;
        audio_bits_per_second(): null | number;
        video_bits_per_second(): null | number;
        native(): MediaRecorder;
        status(next?: null | 'recording' | 'paused' | 'inactive'): RecordingState;
        error_packed(next?: null | readonly [Error | null]): readonly [Error | null] | null;
        error(reset?: null | Error): Error | null;
        chunks_rate(): number;
        chunks(next?: Blob | null): Blob[];
        protected flush_promise: undefined | null | $mol_promise<void> | Error;
        protected flush_end(status?: null | Error): void;
        flush(): Blob[];
        flush_timeout(): number;
        destructor(): void;
    }
}

declare namespace $ {

	export class $mol_icon_stop extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=stop.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_pause extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=pause.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_record extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=record.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_record_rec extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=rec.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_camera_recorder_icon extends $mol_icon {
		Inactive( ): $mol_icon_stop
		Paused( ): $mol_icon_pause
		Recording( ): $mol_icon_record_rec
		status( ): string
		status_icon( ): Record<string, $mol_icon>
	}
	
}

//# sourceMappingURL=icon.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_camera_recorder_icon extends $.$yuf_camera_recorder_icon {
        path(): string;
    }
}

declare namespace $ {

	type __yuf_camera_recorder_button_1 = $mol_type_enforce<
		Parameters< $yuf_camera_recorder_button['error_packed'] >[0]
		,
		Parameters< ReturnType< $yuf_camera_recorder_button['recorder'] >['error_packed'] >[0]
	>
	type __yuf_camera_recorder_button_2 = $mol_type_enforce<
		Parameters< $yuf_camera_recorder_button['recording_status'] >[0]
		,
		Parameters< ReturnType< $yuf_camera_recorder_button['recorder'] >['status'] >[0]
	>
	type $yuf_camera_recorder_icon__status_yuf_camera_recorder_button_3 = $mol_type_enforce<
		ReturnType< $yuf_camera_recorder_button['recorder_status_next'] >
		,
		ReturnType< $yuf_camera_recorder_icon['status'] >
	>
	export class $yuf_camera_recorder_button extends $mol_button_minor {
		error_packed( next?: ReturnType< ReturnType< $yuf_camera_recorder_button['recorder'] >['error_packed'] > ): ReturnType< ReturnType< $yuf_camera_recorder_button['recorder'] >['error_packed'] >
		recording_status( next?: ReturnType< ReturnType< $yuf_camera_recorder_button['recorder'] >['status'] > ): ReturnType< ReturnType< $yuf_camera_recorder_button['recorder'] >['status'] >
		recorder_status_next( ): string
		Icon( ): $yuf_camera_recorder_icon
		recorder( ): $yuf_camera_recorder
		status_message( ): Record<string, string>
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=button.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_camera_recorder_button extends $.$yuf_camera_recorder_button {
        hint(): string;
        status(next?: readonly any[] | null): readonly any[];
        recorder_status_next(): "recording" | "paused";
        recorder_status_next_grab(): "recording" | "paused";
        click(e?: Event): void;
    }
}

declare namespace $ {
    function $yuf_canvas_normalize(this: $, src: Exclude<ImageBitmapSource, ImageData> | string): CanvasImageSource;
}

declare namespace $ {
    function $yuf_media_size(image: CanvasImageSource): readonly [x: number, y: number];
}

declare namespace $ {
    type Context<Id extends OffscreenRenderingContextId> = Id extends '2d' ? OffscreenCanvasRenderingContext2D : Id extends 'bitmaprenderer' ? ImageBitmapRenderingContext : Id extends 'webgl' ? WebGLRenderingContext : Id extends 'webgl2' ? WebGL2RenderingContext : never;
    export type $yuf_canvas_host_source = Exclude<ImageBitmapSource, ImageData> | string;
    export class $yuf_canvas_host extends $mol_object {
        readonly native: OffscreenCanvas;
        static from_source(src?: $yuf_canvas_host_source | readonly [number, number], prev?: $yuf_canvas_host | null): $yuf_canvas_host;
        context<Id extends OffscreenRenderingContextId>(type: Id): Context<Id>;
        size(next?: readonly [number, number]): readonly [number, number];
        get d2(): OffscreenCanvasRenderingContext2D;
        get bitmaprenderer(): ImageBitmapRenderingContext;
        get webgl(): WebGLRenderingContext;
        get webgl2(): WebGL2RenderingContext;
        get webgpu(): never;
        blob(opts?: ImageEncodeOptions): Blob;
        clone(): $yuf_canvas_host;
    }
    export {};
}

declare namespace $ {
    class $yuf_sequence<Result, Params extends unknown[]> extends $mol_object {
        protected cancel: null | (() => void);
        protected render_task: null | Promise<any>;
        protected dead: boolean;
        task(...args: Params): Result;
        task_async(...args: Parameters<typeof this.task>): Promise<Result | null>;
        result(...args: Parameters<typeof this.task>): Awaited<Result> | null;
        destructor(): void;
    }
}

declare namespace $ {
    type Transform_names<T> = {
        [K in keyof T]: T[K] extends (ctx: $yuf_canvas_host, param: infer Param) => any ? Param extends {} ? K : never : never;
    }[keyof T];
    export type $yuf_canvas_pipe_transform<Src> = {
        [Key in Transform_names<Src>]?: Key extends keyof Src ? Src[Key] extends (ctx: $yuf_canvas_host, param: infer Param) => any ? Param : never : never;
    };
    export type $yuf_canvas_pipe_transforms<Src> = readonly $yuf_canvas_pipe_transform<Src>[];
    export class $yuf_canvas_pipe extends $mol_object {
        crop(canvas: $yuf_canvas_host, { lt: [left_top_x, left_top_y], rb: [right_bottom_x, right_bottom_y] }: {
            lt: readonly [number, number];
            rb: readonly [number, number];
        }): void;
        resize(canvas: $yuf_canvas_host, { max: [max_x, max_y] }: {
            max: readonly [number, number];
        }): void;
        image_type(): string;
        quality(): number;
        protected _seq: null | $yuf_sequence<Blob, Parameters<typeof this.task>>;
        protected seq(): $yuf_sequence<Blob, [src: $yuf_canvas_host_source, transforms?: $yuf_canvas_pipe_transforms<$yuf_canvas_pipe> | undefined]>;
        protected _canvas: null | $yuf_canvas_host;
        protected transform(src: $yuf_canvas_host_source, transforms?: $yuf_canvas_pipe_transforms<$yuf_canvas_pipe>): $yuf_canvas_host;
        protected task(src: $yuf_canvas_host_source, transforms?: $yuf_canvas_pipe_transforms<$yuf_canvas_pipe>): Blob;
        blob(...opts: Parameters<typeof this.task>): Blob;
    }
    export {};
}

declare namespace $ {

	export class $mol_video_player extends $mol_view {
		uri( ): string
		controls( ): boolean
		autoplay( ): boolean
		inline( ): boolean
		loop( ): boolean
		muted( ): boolean
		poster( ): string
		stream( ): any
		revolume( next?: any ): any
		retime( next?: any ): any
		redurate( next?: any ): any
		playing_event( next?: any ): any
		play_event( next?: any ): any
		pause_event( next?: any ): any
		dom_name( ): string
		playing( next?: boolean ): boolean
		play( ): any
		pause( ): any
		volume( next?: number ): number
		time( next?: number ): number
		duration( ): number
		attr( ): ({ 
			'src': ReturnType< $mol_video_player['uri'] >,
			'controls': ReturnType< $mol_video_player['controls'] >,
			'autoplay': ReturnType< $mol_video_player['autoplay'] >,
			'playsinline': ReturnType< $mol_video_player['inline'] >,
			'loop': ReturnType< $mol_video_player['loop'] >,
			'muted': ReturnType< $mol_video_player['muted'] >,
			'poster': ReturnType< $mol_video_player['poster'] >,
		}) 
		field( ): ({ 
			'srcObject': ReturnType< $mol_video_player['stream'] >,
		}) 
		event( ): ({ 
			volumechange( next?: ReturnType< $mol_video_player['revolume'] > ): ReturnType< $mol_video_player['revolume'] >,
			timeupdate( next?: ReturnType< $mol_video_player['retime'] > ): ReturnType< $mol_video_player['retime'] >,
			durationchange( next?: ReturnType< $mol_video_player['redurate'] > ): ReturnType< $mol_video_player['redurate'] >,
			playing( next?: ReturnType< $mol_video_player['playing_event'] > ): ReturnType< $mol_video_player['playing_event'] >,
			play( next?: ReturnType< $mol_video_player['play_event'] > ): ReturnType< $mol_video_player['play_event'] >,
			pause( next?: ReturnType< $mol_video_player['pause_event'] > ): ReturnType< $mol_video_player['pause_event'] >,
		}) 
	}
	
}

//# sourceMappingURL=player.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Video player component
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_video_player_demo
     */
    class $mol_video_player extends $.$mol_video_player {
        dom_node(): HTMLVideoElement;
        volume(next?: number): number;
        time(next?: number): number;
        duration(): number;
        playing(next?: boolean): boolean;
        play(): void;
        pause(): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_video_camera extends $mol_video_player {
		transform( ): string
		facing( ): string
		aspect( ): number
		size( ): number
		width( ): ReturnType< $mol_video_camera['size'] >
		height( ): ReturnType< $mol_video_camera['size'] >
		brightness( ): number
		sharpness( ): number
		contrast( ): number
		saturation( ): number
		temperature( ): number
		torch( ): boolean
		controls( ): boolean
		style( ): ({ 
			'transform': ReturnType< $mol_video_camera['transform'] >,
		}) 
		video_constraints( ): ({ 
			'facingMode': ReturnType< $mol_video_camera['facing'] >,
			'aspectRatio': ReturnType< $mol_video_camera['aspect'] >,
			'width': ({ 
				'ideal': ReturnType< $mol_video_camera['width'] >,
			}) ,
			'height': ({ 
				'ideal': ReturnType< $mol_video_camera['height'] >,
			}) ,
		}) 
		video_settings( ): ({ 
			'brightness': ReturnType< $mol_video_camera['brightness'] >,
			'sharpness': ReturnType< $mol_video_camera['sharpness'] >,
			'contrast': ReturnType< $mol_video_camera['contrast'] >,
			'saturation': ReturnType< $mol_video_camera['saturation'] >,
			'advanced': readonly(any)[],
		}) 
	}
	
}

//# sourceMappingURL=camera.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_video_camera extends $.$mol_video_camera {
        stream_raw(): MediaStream & {
            destructor: () => void;
        };
        stream(): MediaStream & {
            destructor: () => void;
        };
        dom_node_actual(): HTMLVideoElement;
        transform(): string;
    }
}

declare namespace $ {
    class $mol_time_base {
        static patterns: Record<string, (arg: any) => string>;
        static formatter(pattern: string): (arg: any, lang?: string) => string;
        toString(pattern: string, lang?: string): string;
    }
}

declare namespace $ {
    type $mol_time_duration_config = number | string | readonly [number, number, number, number, number, number] | {
        year?: number;
        month?: number;
        day?: number;
        hour?: number;
        minute?: number;
        second?: number;
    };
    /**
     * Small, simple, powerful, and fast TypeScript/JavaScript library for proper date/time/duration/interval arithmetic.
     *
     * Immutable iso8601 time duration representation.
     * @see http://localhost:9080/mol/app/docs/-/test.html#!demo=mol_time_demo
     */
    class $mol_time_duration extends $mol_time_base {
        constructor(config?: $mol_time_duration_config);
        readonly year: number;
        readonly month: number;
        readonly day: number;
        readonly hour: number;
        readonly minute: number;
        readonly second: number;
        get normal(): $mol_time_duration;
        summ(config: $mol_time_duration_config): $mol_time_duration;
        mult(numb: number): $mol_time_duration;
        count(config: $mol_time_duration_config): number;
        valueOf(): number;
        toJSON(): string;
        toString(pattern?: string): string;
        toArray(): readonly [number, number, number, number, number, number];
        [Symbol.toPrimitive](mode: 'default' | 'number' | 'string'): string | number;
        static patterns: {
            '#Y': (duration: $mol_time_duration) => string;
            '#M': (duration: $mol_time_duration) => string;
            '#D': (duration: $mol_time_duration) => string;
            '#h': (duration: $mol_time_duration) => string;
            '#m': (duration: $mol_time_duration) => string;
            '#s': (duration: $mol_time_duration) => string;
            hh: (moment: $mol_time_moment) => string;
            h: (moment: $mol_time_moment) => string;
            ':mm': (moment: $mol_time_moment) => string;
            mm: (moment: $mol_time_moment) => string;
            m: (moment: $mol_time_moment) => string;
            ':ss': (moment: $mol_time_moment) => string;
            ss: (moment: $mol_time_moment) => string;
            s: (moment: $mol_time_moment) => string;
            '.sss': (moment: $mol_time_moment) => string;
            sss: (moment: $mol_time_moment) => string;
        };
    }
}

declare namespace $ {
    enum $mol_time_moment_weekdays {
        monday = 0,
        tuesday = 1,
        wednesday = 2,
        thursday = 3,
        friday = 4,
        saturday = 5,
        sunday = 6
    }
    type $mol_time_moment_config = number | Date | string | readonly (number | undefined)[] | {
        year?: number;
        month?: number;
        day?: number;
        hour?: number;
        minute?: number;
        second?: number;
        offset?: $mol_time_duration_config;
    };
    /**
     * Small, simple, powerful, and fast TypeScript/JavaScript library for proper date/time/duration/interval arithmetic.
     *
     * Immutable iso8601 time moment representation.
     * @see http://localhost:9080/mol/app/docs/-/test.html#!demo=mol_time_demo
     */
    class $mol_time_moment extends $mol_time_base {
        constructor(config?: $mol_time_moment_config);
        readonly year: number | undefined;
        readonly month: number | undefined;
        readonly day: number | undefined;
        readonly hour: number | undefined;
        readonly minute: number | undefined;
        readonly second: number | undefined;
        readonly offset: $mol_time_duration | undefined;
        get weekday(): number;
        _native: Date | undefined;
        get native(): Date;
        _normal: $mol_time_moment | undefined;
        get normal(): $mol_time_moment;
        merge(config: $mol_time_moment_config): $mol_time_moment;
        shift(config: $mol_time_duration_config): $mol_time_moment;
        mask(config: $mol_time_moment_config): $mol_time_moment;
        toOffset(config?: $mol_time_duration_config): $mol_time_moment;
        valueOf(): number;
        toJSON(): string;
        toString(pattern?: string, lang?: string): string;
        toArray(): readonly [number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined];
        [Symbol.toPrimitive](mode: 'default' | 'number' | 'string'): string | number;
        [$mol_dev_format_head](): any[];
        protected static formatters: Record<string, Record<string, Intl.DateTimeFormat>>;
        static intl(lang: string | undefined, pattern: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat;
        static patterns: {
            YYYY: (moment: $mol_time_moment) => string;
            AD: (moment: $mol_time_moment) => string;
            YY: (moment: $mol_time_moment) => string;
            Month: (moment: $mol_time_moment, lang?: string) => string;
            'DD Month': (moment: $mol_time_moment, lang?: string) => string;
            'D Month': (moment: $mol_time_moment, lang?: string) => string;
            Mon: (moment: $mol_time_moment, lang?: string) => string;
            'DD Mon': (moment: $mol_time_moment, lang?: string) => string;
            'D Mon': (moment: $mol_time_moment, lang?: string) => string;
            '-MM': (moment: $mol_time_moment) => string;
            MM: (moment: $mol_time_moment) => string;
            M: (moment: $mol_time_moment) => string;
            WeekDay: (moment: $mol_time_moment, lang?: string) => string;
            WD: (moment: $mol_time_moment, lang?: string) => string;
            '-DD': (moment: $mol_time_moment) => string;
            DD: (moment: $mol_time_moment) => string;
            D: (moment: $mol_time_moment) => string;
            Thh: (moment: $mol_time_moment) => string;
            hh: (moment: $mol_time_moment) => string;
            h: (moment: $mol_time_moment) => string;
            ':mm': (moment: $mol_time_moment) => string;
            mm: (moment: $mol_time_moment) => string;
            m: (moment: $mol_time_moment) => string;
            ':ss': (moment: $mol_time_moment) => string;
            ss: (moment: $mol_time_moment) => string;
            s: (moment: $mol_time_moment) => string;
            '.sss': (moment: $mol_time_moment) => string;
            sss: (moment: $mol_time_moment) => string;
            Z: (moment: $mol_time_moment) => string;
        };
    }
}

declare namespace $ {

	type $yuf_camera_pane_video__facing_yuf_camera_pane_1 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['facing'] >
		,
		ReturnType< $yuf_camera_pane_video['facing'] >
	>
	type $yuf_camera_pane_video__width_yuf_camera_pane_2 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['desirable_width'] >
		,
		ReturnType< $yuf_camera_pane_video['width'] >
	>
	type $yuf_camera_pane_video__height_yuf_camera_pane_3 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['desirable_height'] >
		,
		ReturnType< $yuf_camera_pane_video['height'] >
	>
	type $yuf_camera_pane_video__click_yuf_camera_pane_4 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['camera_click'] >
		,
		ReturnType< $yuf_camera_pane_video['click'] >
	>
	type $mol_view__sub_yuf_camera_pane_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_camera_recorder_button__recorder_yuf_camera_pane_6 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['recorder'] >
		,
		ReturnType< $yuf_camera_recorder_button['recorder'] >
	>
	type $mol_button_minor__hint_yuf_camera_pane_7 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['close_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__sub_yuf_camera_pane_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_camera_pane_9 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['close_click'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $yuf_camera_pane_controls__10 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['controls_main'] >[number]
		,
		$mol_view_content
	>
	type $yuf_camera_pane_controls__11 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['video_controls'] >[number]
		,
		$mol_view_content
	>
	type $yuf_camera_pane_controls__12 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['controls_close'] >[number]
		,
		$mol_view_content
	>
	type $mol_view__sub_yuf_camera_pane_13 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['controls'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_camera_recorder__stream_yuf_camera_pane_14 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['stream'] >
		,
		ReturnType< $yuf_camera_recorder['stream'] >
	>
	type $yuf_canvas_pipe__image_type_yuf_camera_pane_15 = $mol_type_enforce<
		ReturnType< $yuf_camera_pane['image_type'] >
		,
		ReturnType< $yuf_canvas_pipe['image_type'] >
	>
	export class $yuf_camera_pane extends $mol_view {
		recorder_status( ): ReturnType< ReturnType< $yuf_camera_pane['recorder'] >['status'] >
		recorder_error( ): ReturnType< ReturnType< $yuf_camera_pane['recorder'] >['error'] >
		image_type( ): string
		camera_node( ): ReturnType< ReturnType< $yuf_camera_pane['Camera'] >['dom_safe'] >
		stream( ): ReturnType< ReturnType< $yuf_camera_pane['Camera'] >['stream'] >
		facing( ): string
		desirable_width( ): number
		desirable_height( ): number
		camera_click( next?: any ): any
		Camera( ): $yuf_camera_pane_video
		status_text( ): string
		Status( ): $mol_view
		controls_main( ): readonly($mol_view_content)[]
		Video_status_button( ): $yuf_camera_recorder_button
		video_controls( ): readonly($mol_view_content)[]
		close_hint( ): string
		Close_icon( ): $mol_icon_close
		close_click( next?: any ): any
		Close( ): $mol_button_minor
		controls_close( ): readonly($mol_view_content)[]
		controls( ): readonly($mol_view_content)[]
		Controls( ): $mol_view
		video_enabled( next?: boolean ): boolean
		video_acceptable( ): boolean
		file_name_template( ): string
		recorder( ): $yuf_camera_recorder
		canvas( ): $yuf_canvas_pipe
		canvas_file( ): File | null
		files( next?: readonly(File)[] ): readonly(File)[]
		status( next?: readonly(any)[] ): readonly(any)[]
		saving_text( ): string
		sub( ): readonly(any)[]
	}
	
	export class $yuf_camera_pane_video extends $mol_video_camera {
		click( next?: any ): any
		dom_safe( ): HTMLVideoElement
		event( ): ({ 
			click( next?: ReturnType< $yuf_camera_pane_video['click'] > ): ReturnType< $yuf_camera_pane_video['click'] >,
		})  & ReturnType< $mol_video_camera['event'] >
	}
	
}

//# sourceMappingURL=pane.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_camera_pane extends $.$yuf_camera_pane {
        canvas_file(): File | null;
        video_controls(): readonly $mol_view_content[];
        visible(next?: boolean): boolean;
        auto(): any;
        camera_click(event?: Event): null;
        status_text(): string;
    }
    class $yuf_camera_pane_video extends $.$yuf_camera_pane_video {
        dom_safe(): HTMLVideoElement;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_camera_pane__files_yuf_camera_pick_1 = $mol_type_enforce<
		ReturnType< $yuf_camera_pick['cam_files'] >
		,
		ReturnType< $yuf_camera_pane['files'] >
	>
	type $yuf_camera_pane__close_click_yuf_camera_pick_2 = $mol_type_enforce<
		ReturnType< $yuf_camera_pick['close_click'] >
		,
		ReturnType< $yuf_camera_pane['close_click'] >
	>
	export class $yuf_camera_pick extends $mol_pick {
		Trigger_icon( ): $mol_icon_camera
		files( next?: readonly(File)[] ): readonly(File)[]
		cam_files( next?: ReturnType< $yuf_camera_pick['files'] > ): ReturnType< $yuf_camera_pick['files'] >
		close_click( next?: any ): any
		Camera( ): $yuf_camera_pane
		trigger_content( ): readonly(any)[]
		bubble_content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=pick.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_camera_pick extends $.$yuf_camera_pick {
        close_click(event?: Event): void;
        cam_files(next?: readonly File[]): readonly File[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_camera_off extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=off.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_close_circle extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=circle.view.tree.d.ts.map
declare namespace $ {
    class $yuf_url_object extends $mol_object {
        readonly blob: Blob;
        readonly url: string;
        constructor(blob: Blob, url?: string);
        static from_blob(blob: Blob): $yuf_url_object;
        toString(): string;
        destructor(): void;
    }
}

declare namespace $ {

	type $yuf_attach_item__click_yuf_attach_1 = $mol_type_enforce<
		ReturnType< $yuf_attach['item_drop'] >
		,
		ReturnType< $yuf_attach_item['click'] >
	>
	type $yuf_attach_item__file_yuf_attach_2 = $mol_type_enforce<
		ReturnType< $yuf_attach['file'] >
		,
		ReturnType< $yuf_attach_item['file'] >
	>
	type $yuf_attach_item__uploading_yuf_attach_3 = $mol_type_enforce<
		ReturnType< $yuf_attach['uploading'] >
		,
		ReturnType< $yuf_attach_item['uploading'] >
	>
	type $mol_view__sub_yuf_attach_4 = $mol_type_enforce<
		ReturnType< $yuf_attach['items_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_open__hint_yuf_attach_5 = $mol_type_enforce<
		ReturnType< $yuf_attach['attach_hint'] >
		,
		ReturnType< $mol_button_open['hint'] >
	>
	type $mol_button_open__files_yuf_attach_6 = $mol_type_enforce<
		ReturnType< $yuf_attach['attach_new'] >
		,
		ReturnType< $mol_button_open['files'] >
	>
	type $mol_button_open__multiple_yuf_attach_7 = $mol_type_enforce<
		ReturnType< $yuf_attach['multiple'] >
		,
		ReturnType< $mol_button_open['multiple'] >
	>
	type $mol_button_open__accept_yuf_attach_8 = $mol_type_enforce<
		ReturnType< $yuf_attach['accept'] >
		,
		ReturnType< $mol_button_open['accept'] >
	>
	type $mol_button_open__enabled_yuf_attach_9 = $mol_type_enforce<
		ReturnType< $yuf_attach['enabled'] >
		,
		ReturnType< $mol_button_open['enabled'] >
	>
	type $mol_button_open__Icon_yuf_attach_10 = $mol_type_enforce<
		ReturnType< $yuf_attach['Add_icon'] >
		,
		ReturnType< $mol_button_open['Icon'] >
	>
	type $yuf_camera_pick__files_yuf_attach_11 = $mol_type_enforce<
		ReturnType< $yuf_attach['attach_new'] >
		,
		ReturnType< $yuf_camera_pick['files'] >
	>
	type $yuf_camera_pick__align_yuf_attach_12 = $mol_type_enforce<
		ReturnType< $yuf_attach['camera_pick_align'] >
		,
		ReturnType< $yuf_camera_pick['align'] >
	>
	export class $yuf_attach extends $mol_view {
		item_drop( id: any, next?: any ): any
		file( id: any): File
		uploading( id: any): boolean
		Item( id: any): $yuf_attach_item
		items_content( ): readonly($mol_view)[]
		Content( ): $mol_view
		attach_hint( ): string
		attach_new( next?: any ): any
		multiple( ): boolean
		accept( ): string
		enabled( ): boolean
		Add_icon( ): $mol_icon_attachment
		Add( ): $mol_button_open
		camera_pick_align( ): string
		Camera_pick( ): $yuf_camera_pick
		camera_content_inner( ): readonly($mol_view_content)[]
		camera_content( ): ReturnType< $yuf_attach['camera_content_inner'] >
		files( next?: Record<string, File|null> ): Record<string, File|null>
		removing( id: any, next?: boolean ): boolean
		ids( ): readonly(string)[]
		serial_uploads( ): boolean
		sub( ): readonly(any)[]
	}
	
	type $mol_image__title_yuf_attach_item_1 = $mol_type_enforce<
		ReturnType< $yuf_attach_item['image_title'] >
		,
		ReturnType< $mol_image['title'] >
	>
	type $mol_image__uri_yuf_attach_item_2 = $mol_type_enforce<
		ReturnType< $yuf_attach_item['item_uri'] >
		,
		ReturnType< $mol_image['uri'] >
	>
	type $yuf_attach_unknown__Icon_yuf_attach_item_3 = $mol_type_enforce<
		ReturnType< $yuf_attach_item['Unknown_icon'] >
		,
		ReturnType< $yuf_attach_unknown['Icon'] >
	>
	type $yuf_attach_unknown__file_name_yuf_attach_item_4 = $mol_type_enforce<
		ReturnType< $yuf_attach_item['file_name'] >
		,
		ReturnType< $yuf_attach_unknown['file_name'] >
	>
	export class $yuf_attach_item extends $mol_button_minor {
		uploading_status( ): string
		image_title( ): string
		item_uri( ): string
		Image( ): $mol_image
		item_content( ): readonly($mol_view)[]
		Unknown_icon( ): $mol_icon_camera_off
		file_name( ): string
		Unknown( ): $yuf_attach_unknown
		unknown_content( ): readonly($mol_view)[]
		Remove_icon( ): $mol_icon_close_circle
		attr( ): ({ 
			'yuf_attach_item_status': ReturnType< $yuf_attach_item['uploading_status'] >,
		})  & ReturnType< $mol_button_minor['attr'] >
		file( ): File
		image_regexp( ): string
		is_image( ): boolean
		uploading( ): boolean
		sub( ): readonly(any)[]
	}
	
	type $mol_view__sub_yuf_attach_unknown_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_attach_unknown extends $mol_view {
		Icon( ): $mol_view
		file_name( ): string
		ext( ): ReturnType< $yuf_attach_unknown['file_name'] >
		Text( ): $mol_view
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=attach.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $.$$ {
    class $yuf_attach extends $.$yuf_attach {
        enabled(): boolean;
        attach_new(files: readonly File[]): void;
        file(id: string): File;
        ids(): string[];
        uploading(id: string): boolean;
        items_content(): $.$yuf_attach_item[];
        item_drop(id: string, event?: Event | null): void;
    }
    class $yuf_attach_item extends $.$yuf_attach_item {
        is_image(): boolean;
        item_uri(): string;
        file_name(): string;
        item_content(): $.$mol_image[];
        unknown_content(): $.$yuf_attach_unknown[];
        uploading_status(): "" | "upload" | "error";
        status(next?: [Error | PromiseLike<unknown>]): unknown[];
    }
    class $yuf_attach_unknown extends $.$yuf_attach_unknown {
        ext(): string;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_view__event_yuf_blend_1 = $mol_type_enforce<
		({ 
			click( next?: ReturnType< $yuf_blend['click'] > ): ReturnType< $yuf_blend['click'] >,
		}) 
		,
		ReturnType< $mol_view['event'] >
	>
	type $mol_view__sub_yuf_blend_2 = $mol_type_enforce<
		ReturnType< $yuf_blend['content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_blend extends $mol_view {
		direction( ): string
		click( next?: any ): any
		Back( ): $mol_view
		content( ): readonly($mol_view_content)[]
		Content( ): $mol_view
		attr( ): ({ 
			'yuf_blend_direction': ReturnType< $yuf_blend['direction'] >,
		})  & ReturnType< $mol_view['attr'] >
		sub( ): readonly($mol_view)[]
	}
	
}

//# sourceMappingURL=blend.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {
    type $yuf_portal_popup = {
        showed(next?: boolean): boolean;
        Bubble(): $mol_view;
    };
}

declare namespace $ {

	export class $yuf_portal extends $yuf_blend {
		display( ): any
		bubbles( ): readonly($mol_view)[]
		showed( next?: boolean ): boolean
		style( ): ({ 
			'display': ReturnType< $yuf_portal['display'] >,
		})  & ReturnType< $yuf_blend['style'] >
		content( ): ReturnType< $yuf_portal['bubbles'] >
		popup_add( next?: $yuf_portal_popup ): $yuf_portal_popup
		popup_remove( next?: $yuf_portal_popup ): $yuf_portal_popup
		popups( next?: readonly($yuf_portal_popup)[] ): readonly($yuf_portal_popup)[]
	}
	
}

//# sourceMappingURL=portal.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_portal extends $.$yuf_portal {
        static current: null | $yuf_portal;
        destructor(): void;
        showed(next?: boolean): boolean;
        display(): "none" | null;
        click(e?: Event): void;
        popup_add(next: $yuf_portal_popup): $yuf_portal_popup;
        popup_remove(next: $yuf_portal_popup): $yuf_portal_popup;
        bubbles(): $mol_view[];
    }
}

declare namespace $ {

	type __yuf_attach_demo_1 = $mol_type_enforce<
		Parameters< $yuf_attach_demo['item_drop'] >[0]
		,
		Parameters< ReturnType< $yuf_attach_demo['Filled'] >['item_drop'] >[0]
	>
	type __yuf_attach_demo_2 = $mol_type_enforce<
		Parameters< $yuf_attach_demo['file'] >[0]
		,
		Parameters< ReturnType< $yuf_attach_demo['Filled'] >['file'] >[0]
	>
	type $yuf_attach__multiple_yuf_attach_demo_3 = $mol_type_enforce<
		boolean
		,
		ReturnType< $yuf_attach['multiple'] >
	>
	type $yuf_attach__uploading_yuf_attach_demo_4 = $mol_type_enforce<
		ReturnType< $yuf_attach_demo['uploading'] >
		,
		ReturnType< $yuf_attach['uploading'] >
	>
	type $mol_view__sub_yuf_attach_demo_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_list__rows_yuf_attach_demo_6 = $mol_type_enforce<
		ReturnType< $yuf_attach_demo['uploads'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_list__rows_yuf_attach_demo_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_list['rows'] >
	>
	export class $yuf_attach_demo extends $mol_example_small {
		Portal( ): $yuf_portal
		item_drop( id: any): ReturnType< ReturnType< $yuf_attach_demo['Filled'] >['item_drop'] >
		file( id: any): ReturnType< ReturnType< $yuf_attach_demo['Filled'] >['file'] >
		uploading( id: any): boolean
		Filled( ): $yuf_attach
		upload_name( id: any): string
		Uploaded( id: any): $mol_view
		uploads( ): readonly(any)[]
		Uploads( ): $mol_list
		List( ): $mol_list
		title( ): string
		ids( next?: readonly(string)[] ): readonly(string)[]
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_attach_demo extends $.$yuf_attach_demo {
        uploading(id: string): boolean;
        uploads(): $mol_view[];
        upload_name(id: string): string;
    }
}

declare namespace $ {

	type $mol_search__query_mol_book2_catalog_1 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_filter'] >
		,
		ReturnType< $mol_search['query'] >
	>
	type $mol_dimmer__needle_mol_book2_catalog_2 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_filter'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_mol_book2_catalog_3 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['spread_title'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_link__arg_mol_book2_catalog_4 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_link_arg'] >
		,
		ReturnType< $mol_link['arg'] >
	>
	type $mol_link__sub_mol_book2_catalog_5 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_link_content'] >
		,
		ReturnType< $mol_link['sub'] >
	>
	type $mol_view__sub_mol_book2_catalog_6 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_item_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_list__Empty_mol_book2_catalog_7 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['Menu_links_empty'] >
		,
		ReturnType< $mol_list['Empty'] >
	>
	type $mol_list__rows_mol_book2_catalog_8 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_links'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_page__title_mol_book2_catalog_9 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_title'] >
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__Logo_mol_book2_catalog_10 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['Menu_logo'] >
		,
		ReturnType< $mol_page['Logo'] >
	>
	type $mol_page__tools_mol_book2_catalog_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__head_mol_book2_catalog_12 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_head'] >
		,
		ReturnType< $mol_page['head'] >
	>
	type $mol_page__body_mol_book2_catalog_13 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_body'] >
		,
		ReturnType< $mol_page['body'] >
	>
	type $mol_page__foot_mol_book2_catalog_14 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_foot'] >
		,
		ReturnType< $mol_page['foot'] >
	>
	type $mol_link__arg_mol_book2_catalog_15 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['spread_close_arg'] >
		,
		ReturnType< $mol_link['arg'] >
	>
	type $mol_link__hint_mol_book2_catalog_16 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_link['hint'] >
	>
	type $mol_link__sub_mol_book2_catalog_17 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_link['sub'] >
	>
	export class $mol_book2_catalog extends $mol_book2 {
		Menu_title( ): ReturnType< ReturnType< $mol_book2_catalog['Menu'] >['Title'] >
		menu_title( ): string
		Menu_tools( ): ReturnType< ReturnType< $mol_book2_catalog['Menu'] >['Tools'] >
		Menu_logo( ): any
		menu_head( ): readonly($mol_view_content)[]
		menu_filter( next?: string ): string
		Menu_filter( ): $mol_search
		Menu_links_empty( ): $mol_view
		arg( id: any): Record<string, any>
		menu_link_arg( id: any): ReturnType< $mol_book2_catalog['arg'] >
		spread_title( id: any): string
		Menu_link_title( id: any): $mol_dimmer
		menu_link_content( id: any): readonly($mol_view_content)[]
		Menu_link( id: any): $mol_link
		menu_item_content( id: any): readonly($mol_view)[]
		Menu_item( id: any): $mol_view
		menu_links( ): readonly($mol_view)[]
		Menu_links( ): $mol_list
		menu_body( ): readonly($mol_view)[]
		menu_foot( ): readonly($mol_view)[]
		Menu( ): $mol_page
		spread_close_arg( ): Record<string, any>
		Spread_close_icon( ): $mol_icon_close
		param( ): string
		spread( next?: string ): string
		spreads( ): Record<string, any>
		Spread( id: any): $mol_view
		Spread_default( ): any
		spread_ids( ): readonly(string)[]
		menu_filter_enabled( ): boolean
		spread_ids_filtered( ): readonly(string)[]
		spread_current( ): any
		menu_tools( ): readonly(any)[]
		addon_tools( ): readonly(any)[]
		pages( ): readonly(any)[]
		Spread_close( ): $mol_link
	}
	
}

//# sourceMappingURL=catalog.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Variant of [mol_book2](../book2.view.ts) which draws menu in side bar on opens one of taken spreads.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_book2_catalog_demo
     */
    class $mol_book2_catalog extends $.$mol_book2_catalog {
        spread_current(): any;
        pages(): any[];
        auto(): never[];
        spread_ids(): readonly string[];
        menu_body(): ($.$mol_list | $.$mol_search)[];
        menu_filter_enabled(): boolean;
        menu_links(): $mol_view[];
        spread_ids_filtered(): string[];
        Spread(id: string): $mol_view;
        Spread_default(): any;
        spread(next?: string): string;
        arg(spread: string): {
            [x: string]: string | null;
        };
        spread_close_arg(): {
            [x: string]: null;
        };
        spread_title(spread: string): string;
        spread_current_book(): $mol_book2 | null;
        placeholders(): readonly $mol_view[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_link extends $mol_link {
		link_arg( ): Record<string, any>
		Icon( ): any
		content( ): readonly($mol_view_content)[]
		param_name( ): string
		param_value( ): string
		default( ): boolean
		unselectable( ): boolean
		arg( ): ReturnType< $yuf_link['link_arg'] >
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=link.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_link extends $.$yuf_link {
        link_arg(): {
            [x: string]: string;
        };
        protected dict(is_nulled?: boolean): Record<string, string | null>;
        default_selected(): boolean;
        current(): boolean;
        click(e?: Event): any;
        uri(): string;
        uri_off(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_link_close extends $yuf_link {
		param_value( ): any
		hint( ): string
		title( ): string
		Icon( ): $mol_icon_close
	}
	
}

//# sourceMappingURL=close.view.tree.d.ts.map
declare namespace $ {

	type $yuf_link_close__link_arg_yuf_catalog_1 = $mol_type_enforce<
		ReturnType< $yuf_catalog['spread_close_arg'] >
		,
		ReturnType< $yuf_link_close['link_arg'] >
	>
	type $yuf_link__arg_yuf_catalog_2 = $mol_type_enforce<
		ReturnType< $yuf_catalog['arg'] >
		,
		ReturnType< $yuf_link['arg'] >
	>
	type $yuf_link__unselectable_yuf_catalog_3 = $mol_type_enforce<
		boolean
		,
		ReturnType< $yuf_link['unselectable'] >
	>
	type $yuf_link__default_yuf_catalog_4 = $mol_type_enforce<
		ReturnType< $yuf_catalog['menu_link_default'] >
		,
		ReturnType< $yuf_link['default'] >
	>
	type $yuf_link__content_yuf_catalog_5 = $mol_type_enforce<
		ReturnType< $yuf_catalog['menu_link_content'] >
		,
		ReturnType< $yuf_link['content'] >
	>
	type $yuf_link__hint_yuf_catalog_6 = $mol_type_enforce<
		ReturnType< $yuf_catalog['menu_link_hint'] >
		,
		ReturnType< $yuf_link['hint'] >
	>
	export class $yuf_catalog extends $mol_book2_catalog {
		param_base( ): string
		Spread_close( ): $yuf_link_close
		menu_link_default( id: any): boolean
		menu_link_hint( id: any): any
		spread_default( ): string
		param_prefix( ): string
		param_suffix( ): string
		param( ): ReturnType< $yuf_catalog['param_base'] >
		spread_close_content( ): readonly($mol_view)[]
		Menu_link( id: any): $yuf_link
	}
	
}

//# sourceMappingURL=catalog.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_catalog extends $.$yuf_catalog {
        param_base(): string;
        menu_link_default(id: string): boolean;
        spread(next?: string): string;
        spread_close_content(): readonly $mol_view[];
    }
}

declare namespace $ {
    function $mol_array_lottery<Value>(list: readonly Value[]): Value;
}

declare namespace $ {
    class $mol_unit extends $mol_object {
        'valueOf()': number;
        constructor(value?: number);
        prefix(): string;
        postfix(): string;
        [Symbol.toPrimitive](hint: 'number' | 'string' | 'default'): string | number;
        valueOf(): number;
        delimiter(): string;
        value_view(): string;
        toString(): string;
        static summ(a: $mol_unit, b: $mol_unit): any;
        mult(m: number): this;
    }
}

declare namespace $ {
    class $mol_unit_money extends $mol_unit {
    }
    class $mol_unit_money_usd extends $mol_unit_money {
        prefix(): string;
    }
    class $mol_unit_money_rub extends $mol_unit_money {
        postfix(): string;
    }
}

declare namespace $ {
    function $mol_stub_strings(prefix?: string, count?: number, length?: number): any[];
    function $mol_stub_code(length?: number): string;
    function $mol_stub_price(max?: number): $mol_unit_money_usd;
    function $mol_stub_product_name(): string;
    function $mol_stub_company_name_big(): string;
    function $mol_stub_company_name_small(): string;
    function $mol_stub_company_name(): string;
    function $mol_stub_person_name(): string;
    function $mol_stub_person_avatar(size?: number): string;
    function $mol_stub_city(): string;
    function $mol_stub_time(maxShift?: number): $mol_time_moment;
    function $mol_stub_message(max_length: number): string;
}

declare namespace $ {
    class $yuf_catalog_demo_user_model extends $mol_object {
        id(): string;
        name(): string;
        age(): number;
    }
}

declare namespace $ {
    class $yuf_catalog_demo_user_store extends $mol_object {
        ids_all(): string[];
        ids(): string[];
        age_from(next?: number): number;
        by_id(id: string): $yuf_catalog_demo_user_model;
        friend_user_id(): string;
    }
}

declare namespace $ {

	export class $mol_icon_filter extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=filter.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_face extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=face.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_face_agent extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=agent.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	type $mol_filler_filler_lines__1 = $mol_type_enforce<
		`Lorem ipsum dolor sit amet, consectetur adipiscing elit. `
		,
		string
	>
	type $mol_filler_filler_lines__2 = $mol_type_enforce<
		`Donec a diam lectus. `
		,
		string
	>
	type $mol_filler_filler_lines__3 = $mol_type_enforce<
		`Sed sit amet ipsum mauris. `
		,
		string
	>
	type $mol_filler_filler_lines__4 = $mol_type_enforce<
		`Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. `
		,
		string
	>
	type $mol_filler_filler_lines__5 = $mol_type_enforce<
		`Donec et mollis dolor. `
		,
		string
	>
	type $mol_filler_filler_lines__6 = $mol_type_enforce<
		`Praesent et diam eget libero egestas mattis sit amet vitae augue. `
		,
		string
	>
	type $mol_filler_filler_lines__7 = $mol_type_enforce<
		`Nam tincidunt congue enim, ut porta lorem lacinia consectetur. `
		,
		string
	>
	type $mol_filler_filler_lines__8 = $mol_type_enforce<
		`Donec ut libero sed arcu vehicula ultricies a non tortor. `
		,
		string
	>
	type $mol_filler_filler_lines__9 = $mol_type_enforce<
		`Lorem ipsum dolor sit amet, consectetur adipiscing elit. `
		,
		string
	>
	type $mol_filler_filler_lines__10 = $mol_type_enforce<
		`Aenean ut gravida lorem. `
		,
		string
	>
	type $mol_filler_filler_lines__11 = $mol_type_enforce<
		`Ut turpis felis, pulvinar a semper sed, adipiscing id dolor. `
		,
		string
	>
	type $mol_filler_filler_lines__12 = $mol_type_enforce<
		`Pellentesque auctor nisi id magna consequat sagittis. `
		,
		string
	>
	type $mol_filler_filler_lines__13 = $mol_type_enforce<
		`Curabitur dapibus enim sit amet elit pharetra tincidunt feugiat nisl imperdiet. `
		,
		string
	>
	type $mol_filler_filler_lines__14 = $mol_type_enforce<
		`Ut convallis libero in urna ultrices accumsan. `
		,
		string
	>
	type $mol_filler_filler_lines__15 = $mol_type_enforce<
		`Donec sed odio eros. `
		,
		string
	>
	type $mol_filler_filler_lines__16 = $mol_type_enforce<
		`Donec viverra mi quis quam pulvinar at malesuada arcu rhoncus. `
		,
		string
	>
	type $mol_filler_filler_lines__17 = $mol_type_enforce<
		`Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. `
		,
		string
	>
	type $mol_filler_filler_lines__18 = $mol_type_enforce<
		`In rutrum accumsan ultricies. `
		,
		string
	>
	type $mol_filler_filler_lines__19 = $mol_type_enforce<
		`Mauris vitae nisi at sem facilisis semper ac in est. `
		,
		string
	>
	type $mol_filler_filler_lines__20 = $mol_type_enforce<
		`Vivamus fermentum semper porta. `
		,
		string
	>
	type $mol_filler_filler_lines__21 = $mol_type_enforce<
		`Nunc diam velit, adipiscing ut tristique vitae, sagittis vel odio. `
		,
		string
	>
	type $mol_filler_filler_lines__22 = $mol_type_enforce<
		`Maecenas convallis ullamcorper ultricies. `
		,
		string
	>
	type $mol_filler_filler_lines__23 = $mol_type_enforce<
		`Curabitur ornare, ligula semper consectetur sagittis, nisi diam iaculis velit, id fringilla sem nunc vel mi. `
		,
		string
	>
	type $mol_filler_filler_lines__24 = $mol_type_enforce<
		`Nam dictum, odio nec pretium volutpat, arcu ante placerat erat, non tristique elit urna et turpis. `
		,
		string
	>
	type $mol_filler_filler_lines__25 = $mol_type_enforce<
		`Quisque mi metus, ornare sit amet fermentum et, tincidunt et orci. `
		,
		string
	>
	type $mol_filler_filler_lines__26 = $mol_type_enforce<
		`Fusce eget orci a orci congue vestibulum. `
		,
		string
	>
	type $mol_filler_filler_lines__27 = $mol_type_enforce<
		`Ut dolor diam, elementum et vestibulum eu, porttitor vel elit. `
		,
		string
	>
	type $mol_filler_filler_lines__28 = $mol_type_enforce<
		`Curabitur venenatis pulvinar tellus gravida ornare. `
		,
		string
	>
	type $mol_filler_filler_lines__29 = $mol_type_enforce<
		`Sed et erat faucibus nunc euismod ultricies ut id justo. `
		,
		string
	>
	type $mol_filler_filler_lines__30 = $mol_type_enforce<
		`Nullam cursus suscipit nisi, et ultrices justo sodales nec. `
		,
		string
	>
	type $mol_filler_filler_lines__31 = $mol_type_enforce<
		`Fusce venenatis facilisis lectus ac semper. `
		,
		string
	>
	type $mol_filler_filler_lines__32 = $mol_type_enforce<
		`Aliquam at massa ipsum. `
		,
		string
	>
	type $mol_filler_filler_lines__33 = $mol_type_enforce<
		`Quisque bibendum purus convallis nulla ultrices ultricies. `
		,
		string
	>
	type $mol_filler_filler_lines__34 = $mol_type_enforce<
		`Nullam aliquam, mi eu aliquam tincidunt, purus velit laoreet tortor, viverra pretium nisi quam vitae mi. `
		,
		string
	>
	type $mol_filler_filler_lines__35 = $mol_type_enforce<
		`Fusce vel volutpat elit. `
		,
		string
	>
	type $mol_filler_filler_lines__36 = $mol_type_enforce<
		`Nam sagittis nisi dui. `
		,
		string
	>
	type $mol_filler_filler_lines__37 = $mol_type_enforce<
		`Suspendisse lectus leo, consectetur in tempor sit amet, placerat quis neque. `
		,
		string
	>
	type $mol_filler_filler_lines__38 = $mol_type_enforce<
		`Etiam luctus porttitor lorem, sed suscipit est rutrum non. `
		,
		string
	>
	type $mol_filler_filler_lines__39 = $mol_type_enforce<
		`Curabitur lobortis nisl a enim congue semper. `
		,
		string
	>
	type $mol_filler_filler_lines__40 = $mol_type_enforce<
		`Aenean commodo ultrices imperdiet. `
		,
		string
	>
	type $mol_filler_filler_lines__41 = $mol_type_enforce<
		`Vestibulum ut justo vel sapien venenatis tincidunt. `
		,
		string
	>
	type $mol_filler_filler_lines__42 = $mol_type_enforce<
		`Phasellus eget dolor sit amet ipsum dapibus condimentum vitae quis lectus. `
		,
		string
	>
	type $mol_filler_filler_lines__43 = $mol_type_enforce<
		`Aliquam ut massa in turpis dapibus convallis. `
		,
		string
	>
	type $mol_filler_filler_lines__44 = $mol_type_enforce<
		`Praesent elit lacus, vestibulum at malesuada et, ornare et est. `
		,
		string
	>
	type $mol_filler_filler_lines__45 = $mol_type_enforce<
		`Ut augue nunc, sodales ut euismod non, adipiscing vitae orci. `
		,
		string
	>
	type $mol_filler_filler_lines__46 = $mol_type_enforce<
		`Mauris ut placerat justo. `
		,
		string
	>
	type $mol_filler_filler_lines__47 = $mol_type_enforce<
		`Mauris in ultricies enim. `
		,
		string
	>
	type $mol_filler_filler_lines__48 = $mol_type_enforce<
		`Quisque nec est eleifend nulla ultrices egestas quis ut quam. `
		,
		string
	>
	type $mol_filler_filler_lines__49 = $mol_type_enforce<
		`Donec sollicitudin lectus a mauris pulvinar id aliquam urna cursus. `
		,
		string
	>
	type $mol_filler_filler_lines__50 = $mol_type_enforce<
		`Cras quis ligula sem, vel elementum mi. `
		,
		string
	>
	type $mol_filler_filler_lines__51 = $mol_type_enforce<
		`Phasellus non ullamcorper urna. `
		,
		string
	>
	type $mol_filler_filler_lines__52 = $mol_type_enforce<
		`Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. `
		,
		string
	>
	type $mol_filler_filler_lines__53 = $mol_type_enforce<
		`In euismod ultrices facilisis. `
		,
		string
	>
	type $mol_filler_filler_lines__54 = $mol_type_enforce<
		`Vestibulum porta sapien adipiscing augue congue id pretium lectus molestie. `
		,
		string
	>
	type $mol_filler_filler_lines__55 = $mol_type_enforce<
		`Proin quis dictum nisl. `
		,
		string
	>
	type $mol_filler_filler_lines__56 = $mol_type_enforce<
		`Morbi id quam sapien, sed vestibulum sem. `
		,
		string
	>
	type $mol_filler_filler_lines__57 = $mol_type_enforce<
		`Duis elementum rutrum mauris sed convallis. `
		,
		string
	>
	type $mol_filler_filler_lines__58 = $mol_type_enforce<
		`Proin vestibulum magna mi. `
		,
		string
	>
	type $mol_filler_filler_lines__59 = $mol_type_enforce<
		`Aenean tristique hendrerit magna, ac facilisis nulla hendrerit ut. `
		,
		string
	>
	type $mol_filler_filler_lines__60 = $mol_type_enforce<
		`Sed non tortor sodales quam auctor elementum. `
		,
		string
	>
	type $mol_filler_filler_lines__61 = $mol_type_enforce<
		`Donec hendrerit nunc eget elit pharetra pulvinar. `
		,
		string
	>
	type $mol_filler_filler_lines__62 = $mol_type_enforce<
		`Suspendisse id tempus tortor. `
		,
		string
	>
	type $mol_filler_filler_lines__63 = $mol_type_enforce<
		`Aenean luctus, elit commodo laoreet commodo, justo nisi consequat massa, sed vulputate quam urna quis eros. `
		,
		string
	>
	type $mol_filler_filler_lines__64 = $mol_type_enforce<
		`Donec vel. `
		,
		string
	>
	type $mol_filler_filler_lines__65 = $mol_type_enforce<
		`Lorem ipsum dolor sit amet, consectetur adipiscing elit. `
		,
		string
	>
	type $mol_filler_filler_lines__66 = $mol_type_enforce<
		`Donec a diam lectus. `
		,
		string
	>
	type $mol_filler_filler_lines__67 = $mol_type_enforce<
		`Sed sit amet ipsum mauris. `
		,
		string
	>
	type $mol_filler_filler_lines__68 = $mol_type_enforce<
		`Maecenas congue ligula ac quam viverra nec consectetur ante hendrerit. `
		,
		string
	>
	type $mol_filler_filler_lines__69 = $mol_type_enforce<
		`Donec et mollis dolor. `
		,
		string
	>
	type $mol_filler_filler_lines__70 = $mol_type_enforce<
		`Praesent et diam eget libero egestas mattis sit amet vitae augue. `
		,
		string
	>
	type $mol_filler_filler_lines__71 = $mol_type_enforce<
		`Nam tincidunt congue enim, ut porta lorem lacinia consectetur. `
		,
		string
	>
	type $mol_filler_filler_lines__72 = $mol_type_enforce<
		`Donec ut libero sed arcu vehicula ultricies a non tortor. `
		,
		string
	>
	type $mol_filler_filler_lines__73 = $mol_type_enforce<
		`Lorem ipsum dolor sit amet, consectetur adipiscing elit. `
		,
		string
	>
	type $mol_filler_filler_lines__74 = $mol_type_enforce<
		`Aenean ut gravida lorem. `
		,
		string
	>
	type $mol_filler_filler_lines__75 = $mol_type_enforce<
		`Ut turpis felis, pulvinar a semper sed, adipiscing id dolor. `
		,
		string
	>
	type $mol_filler_filler_lines__76 = $mol_type_enforce<
		`Pellentesque auctor nisi id magna consequat sagittis. `
		,
		string
	>
	type $mol_filler_filler_lines__77 = $mol_type_enforce<
		`Curabitur dapibus enim sit amet elit pharetra tincidunt feugiat nisl imperdiet. `
		,
		string
	>
	type $mol_filler_filler_lines__78 = $mol_type_enforce<
		`Ut convallis libero in urna ultrices accumsan. `
		,
		string
	>
	type $mol_filler_filler_lines__79 = $mol_type_enforce<
		`Donec sed odio eros. `
		,
		string
	>
	type $mol_filler_filler_lines__80 = $mol_type_enforce<
		`Donec viverra mi quis quam pulvinar at malesuada arcu rhoncus. `
		,
		string
	>
	type $mol_filler_filler_lines__81 = $mol_type_enforce<
		`Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. `
		,
		string
	>
	type $mol_filler_filler_lines__82 = $mol_type_enforce<
		`In rutrum accumsan ultricies. `
		,
		string
	>
	type $mol_filler_filler_lines__83 = $mol_type_enforce<
		`Mauris vitae nisi at sem facilisis semper ac in est. `
		,
		string
	>
	type $mol_filler_filler_lines__84 = $mol_type_enforce<
		`Vivamus fermentum semper porta. `
		,
		string
	>
	type $mol_filler_filler_lines__85 = $mol_type_enforce<
		`Nunc diam velit, adipiscing ut tristique vitae, sagittis vel odio. `
		,
		string
	>
	type $mol_filler_filler_lines__86 = $mol_type_enforce<
		`Maecenas convallis ullamcorper ultricies. `
		,
		string
	>
	type $mol_filler_filler_lines__87 = $mol_type_enforce<
		`Curabitur ornare, ligula semper consectetur sagittis, nisi diam iaculis velit, id fringilla sem nunc vel mi. `
		,
		string
	>
	type $mol_filler_filler_lines__88 = $mol_type_enforce<
		`Nam dictum, odio nec pretium volutpat, arcu ante placerat erat, non tristique elit urna et turpis. `
		,
		string
	>
	type $mol_filler_filler_lines__89 = $mol_type_enforce<
		`Quisque mi metus, ornare sit amet fermentum et, tincidunt et orci. `
		,
		string
	>
	type $mol_filler_filler_lines__90 = $mol_type_enforce<
		`Fusce eget orci a orci congue vestibulum. `
		,
		string
	>
	type $mol_filler_filler_lines__91 = $mol_type_enforce<
		`Ut dolor diam, elementum et vestibulum eu, porttitor vel elit. `
		,
		string
	>
	type $mol_filler_filler_lines__92 = $mol_type_enforce<
		`Curabitur venenatis pulvinar tellus gravida ornare. `
		,
		string
	>
	type $mol_filler_filler_lines__93 = $mol_type_enforce<
		`Sed et erat faucibus nunc euismod ultricies ut id justo. `
		,
		string
	>
	type $mol_filler_filler_lines__94 = $mol_type_enforce<
		`Nullam cursus suscipit nisi, et ultrices justo sodales nec. `
		,
		string
	>
	type $mol_filler_filler_lines__95 = $mol_type_enforce<
		`Fusce venenatis facilisis lectus ac semper. `
		,
		string
	>
	type $mol_filler_filler_lines__96 = $mol_type_enforce<
		`Aliquam at massa ipsum. `
		,
		string
	>
	type $mol_filler_filler_lines__97 = $mol_type_enforce<
		`Quisque bibendum purus convallis nulla ultrices ultricies. `
		,
		string
	>
	type $mol_filler_filler_lines__98 = $mol_type_enforce<
		`Nullam aliquam, mi eu aliquam tincidunt, purus velit laoreet tortor, viverra pretium nisi quam vitae mi. `
		,
		string
	>
	type $mol_filler_filler_lines__99 = $mol_type_enforce<
		`Fusce vel volutpat elit. `
		,
		string
	>
	type $mol_filler_filler_lines__100 = $mol_type_enforce<
		`Nam sagittis nisi dui. `
		,
		string
	>
	type $mol_filler_filler_lines__101 = $mol_type_enforce<
		`Suspendisse lectus leo, consectetur in tempor sit amet, placerat quis neque. `
		,
		string
	>
	type $mol_filler_filler_lines__102 = $mol_type_enforce<
		`Etiam luctus porttitor lorem, sed suscipit est rutrum non. `
		,
		string
	>
	type $mol_filler_filler_lines__103 = $mol_type_enforce<
		`Curabitur lobortis nisl a enim congue semper. `
		,
		string
	>
	type $mol_filler_filler_lines__104 = $mol_type_enforce<
		`Aenean commodo ultrices imperdiet. `
		,
		string
	>
	type $mol_filler_filler_lines__105 = $mol_type_enforce<
		`Vestibulum ut justo vel sapien venenatis tincidunt. `
		,
		string
	>
	type $mol_filler_filler_lines__106 = $mol_type_enforce<
		`Phasellus eget dolor sit amet ipsum dapibus condimentum vitae quis lectus. `
		,
		string
	>
	type $mol_filler_filler_lines__107 = $mol_type_enforce<
		`Aliquam ut massa in turpis dapibus convallis. `
		,
		string
	>
	type $mol_filler_filler_lines__108 = $mol_type_enforce<
		`Praesent elit lacus, vestibulum at malesuada et, ornare et est. `
		,
		string
	>
	type $mol_filler_filler_lines__109 = $mol_type_enforce<
		`Ut augue nunc, sodales ut euismod non, adipiscing vitae orci. `
		,
		string
	>
	type $mol_filler_filler_lines__110 = $mol_type_enforce<
		`Mauris ut placerat justo. `
		,
		string
	>
	type $mol_filler_filler_lines__111 = $mol_type_enforce<
		`Mauris in ultricies enim. `
		,
		string
	>
	type $mol_filler_filler_lines__112 = $mol_type_enforce<
		`Quisque nec est eleifend nulla ultrices egestas quis ut quam. `
		,
		string
	>
	type $mol_filler_filler_lines__113 = $mol_type_enforce<
		`Donec sollicitudin lectus a mauris pulvinar id aliquam urna cursus. `
		,
		string
	>
	type $mol_filler_filler_lines__114 = $mol_type_enforce<
		`Cras quis ligula sem, vel elementum mi. `
		,
		string
	>
	type $mol_filler_filler_lines__115 = $mol_type_enforce<
		`Phasellus non ullamcorper urna. `
		,
		string
	>
	type $mol_filler_filler_lines__116 = $mol_type_enforce<
		`Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. `
		,
		string
	>
	type $mol_filler_filler_lines__117 = $mol_type_enforce<
		`In euismod ultrices facilisis. `
		,
		string
	>
	type $mol_filler_filler_lines__118 = $mol_type_enforce<
		`Vestibulum porta sapien adipiscing augue congue id pretium lectus molestie. `
		,
		string
	>
	type $mol_filler_filler_lines__119 = $mol_type_enforce<
		`Proin quis dictum nisl. `
		,
		string
	>
	type $mol_filler_filler_lines__120 = $mol_type_enforce<
		`Morbi id quam sapien, sed vestibulum sem. `
		,
		string
	>
	type $mol_filler_filler_lines__121 = $mol_type_enforce<
		`Duis elementum rutrum mauris sed convallis. `
		,
		string
	>
	type $mol_filler_filler_lines__122 = $mol_type_enforce<
		`Proin vestibulum magna mi. `
		,
		string
	>
	type $mol_filler_filler_lines__123 = $mol_type_enforce<
		`Aenean tristique hendrerit magna, ac facilisis nulla hendrerit ut. `
		,
		string
	>
	type $mol_filler_filler_lines__124 = $mol_type_enforce<
		`Sed non tortor sodales quam auctor elementum. `
		,
		string
	>
	type $mol_filler_filler_lines__125 = $mol_type_enforce<
		`Donec hendrerit nunc eget elit pharetra pulvinar. `
		,
		string
	>
	type $mol_filler_filler_lines__126 = $mol_type_enforce<
		`Suspendisse id tempus tortor. `
		,
		string
	>
	type $mol_filler_filler_lines__127 = $mol_type_enforce<
		`Aenean luctus, elit commodo laoreet commodo, justo nisi consequat massa, sed vulputate quam urna quis eros. `
		,
		string
	>
	type $mol_filler_filler_lines__128 = $mol_type_enforce<
		`Donec vel. `
		,
		string
	>
	export class $mol_filler extends $mol_paragraph {
		filler_lines( ): readonly(string)[]
		min_symbols( ): number
		sub( ): ReturnType< $mol_filler['filler_lines'] >
	}
	
}

//# sourceMappingURL=filler.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Prints large bulk of text.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_filler_demo
     */
    class $mol_filler extends $.$mol_filler {
        filler_lines(): string[];
    }
}

declare namespace $ {

	export class $mol_icon_menu extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=menu.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_menu_down extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=down.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_menu_down_outline extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=outline.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_menu_up extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=up.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_menu_up_outline extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=outline.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	type $mol_hotkey__key_mol_number_1 = $mol_type_enforce<
		({ 
			down( next?: ReturnType< $mol_number['event_dec'] > ): ReturnType< $mol_number['event_dec'] >,
			up( next?: ReturnType< $mol_number['event_inc'] > ): ReturnType< $mol_number['event_inc'] >,
			pageDown( next?: ReturnType< $mol_number['event_dec_boost'] > ): ReturnType< $mol_number['event_dec_boost'] >,
			pageUp( next?: ReturnType< $mol_number['event_inc_boost'] > ): ReturnType< $mol_number['event_inc_boost'] >,
		}) 
		,
		ReturnType< $mol_hotkey['key'] >
	>
	type $mol_string__type_mol_number_2 = $mol_type_enforce<
		ReturnType< $mol_number['type'] >
		,
		ReturnType< $mol_string['type'] >
	>
	type $mol_string__keyboard_mol_number_3 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_string['keyboard'] >
	>
	type $mol_string__value_mol_number_4 = $mol_type_enforce<
		ReturnType< $mol_number['value_string'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_string__hint_mol_number_5 = $mol_type_enforce<
		ReturnType< $mol_number['hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__enabled_mol_number_6 = $mol_type_enforce<
		ReturnType< $mol_number['string_enabled'] >
		,
		ReturnType< $mol_string['enabled'] >
	>
	type $mol_string__submit_mol_number_7 = $mol_type_enforce<
		ReturnType< $mol_number['submit'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__selection_mol_number_8 = $mol_type_enforce<
		ReturnType< $mol_number['selection'] >
		,
		ReturnType< $mol_string['selection'] >
	>
	type $mol_button_minor__event_click_mol_number_9 = $mol_type_enforce<
		ReturnType< $mol_number['event_dec'] >
		,
		ReturnType< $mol_button_minor['event_click'] >
	>
	type $mol_button_minor__enabled_mol_number_10 = $mol_type_enforce<
		ReturnType< $mol_number['dec_enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__sub_mol_number_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__event_click_mol_number_12 = $mol_type_enforce<
		ReturnType< $mol_number['event_inc'] >
		,
		ReturnType< $mol_button_minor['event_click'] >
	>
	type $mol_button_minor__enabled_mol_number_13 = $mol_type_enforce<
		ReturnType< $mol_number['inc_enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__sub_mol_number_14 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	export class $mol_number extends $mol_view {
		precision( ): number
		event_dec( next?: any ): any
		event_inc( next?: any ): any
		event_dec_boost( next?: any ): any
		event_inc_boost( next?: any ): any
		Hotkey( ): $mol_hotkey
		type( ): string
		value_string( next?: string ): string
		hint( ): string
		string_enabled( ): ReturnType< $mol_number['enabled'] >
		submit( next?: any ): any
		selection( next?: readonly(number)[] ): readonly(number)[]
		String( ): $mol_string
		dec_enabled( ): ReturnType< $mol_number['enabled'] >
		dec_icon( ): $mol_icon_menu_down_outline
		Dec( ): $mol_button_minor
		inc_enabled( ): ReturnType< $mol_number['enabled'] >
		inc_icon( ): $mol_icon_menu_up_outline
		Inc( ): $mol_button_minor
		precision_view( ): ReturnType< $mol_number['precision'] >
		precision_change( ): ReturnType< $mol_number['precision'] >
		boost( ): number
		value_min( ): number
		value_max( ): number
		value( next?: number ): number
		enabled( ): boolean
		plugins( ): readonly(any)[]
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=number.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Component for entering, incrementing and decrementing numeric values.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_number_demo
     */
    class $mol_number extends $.$mol_number {
        sub(): ($.$mol_string | $mol_button_minor)[];
        value_limited(val?: number): number;
        event_dec(next?: Event): void;
        precision_change(): number;
        event_inc(next?: Event): void;
        event_dec_boost(next?: Event): void;
        event_inc_boost(next?: Event): void;
        round(val: number): string;
        value_string(next?: string): string;
        dec_enabled(): boolean;
        inc_enabled(): boolean;
    }
}

declare namespace $ {

	type $yuf_catalog_demo_catalog__param_prefix_yuf_catalog_demo_1 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo['param'] >
		,
		ReturnType< $yuf_catalog_demo_catalog['param_prefix'] >
	>
	export class $yuf_catalog_demo extends $mol_example_large {
		Calatog( ): $yuf_catalog_demo_catalog
		title( ): string
		param( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
	type $yuf_catalog_demo_user_catalog__param_prefix_yuf_catalog_demo_catalog_1 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_catalog['param'] >
		,
		ReturnType< $yuf_catalog_demo_user_catalog['param_prefix'] >
	>
	type $yuf_catalog_demo_user_catalog__addon_tools_yuf_catalog_demo_catalog_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_catalog_demo_user_catalog['addon_tools'] >
	>
	type $yuf_catalog_demo_foods__param_prefix_yuf_catalog_demo_catalog_3 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_catalog['param'] >
		,
		ReturnType< $yuf_catalog_demo_foods['param_prefix'] >
	>
	type $yuf_catalog_demo_foods__addon_tools_yuf_catalog_demo_catalog_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_catalog_demo_foods['addon_tools'] >
	>
	export class $yuf_catalog_demo_catalog extends $yuf_catalog {
		Users( ): $yuf_catalog_demo_user_catalog
		Foods( ): $yuf_catalog_demo_foods
		param_suffix( ): string
		menu_title( ): string
		spreads( ): ({ 
			'users': ReturnType< $yuf_catalog_demo_catalog['Users'] >,
			'foods': ReturnType< $yuf_catalog_demo_catalog['Foods'] >,
		}) 
	}
	
	type $mol_page__title_yuf_catalog_demo_foods_1 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__tools_yuf_catalog_demo_foods_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__body_yuf_catalog_demo_foods_3 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['body'] >
	>
	type $mol_page__title_yuf_catalog_demo_foods_4 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__tools_yuf_catalog_demo_foods_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__body_yuf_catalog_demo_foods_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['body'] >
	>
	type $mol_page__title_yuf_catalog_demo_foods_7 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__tools_yuf_catalog_demo_foods_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__body_yuf_catalog_demo_foods_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['body'] >
	>
	export class $yuf_catalog_demo_foods extends $yuf_catalog {
		Pizza( ): $mol_page
		Hot_dogs( ): $mol_page
		Fries( ): $mol_page
		param_suffix( ): string
		menu_title( ): string
		spread_default( ): string
		Empty( ): $mol_status
		spreads( ): ({ 
			'pizza': ReturnType< $yuf_catalog_demo_foods['Pizza'] >,
			'hot_dogs': ReturnType< $yuf_catalog_demo_foods['Hot_dogs'] >,
			'fries': ReturnType< $yuf_catalog_demo_foods['Fries'] >,
		}) 
	}
	
	type __yuf_catalog_demo_user_catalog_1 = $mol_type_enforce<
		Parameters< $yuf_catalog_demo_user_catalog['by_id'] >[0]
		,
		Parameters< ReturnType< $yuf_catalog_demo_user_catalog['store'] >['by_id'] >[0]
	>
	type $yuf_link__sub_yuf_catalog_demo_user_catalog_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_link['sub'] >
	>
	type $yuf_link__param_name_yuf_catalog_demo_user_catalog_3 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['filter_param_name'] >
		,
		ReturnType< $yuf_link['param_name'] >
	>
	type $yuf_link__sub_yuf_catalog_demo_user_catalog_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_link['sub'] >
	>
	type $yuf_link__param_name_yuf_catalog_demo_user_catalog_5 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['age_param_name'] >
		,
		ReturnType< $yuf_link['param_name'] >
	>
	type $yuf_catalog_demo_user_filter__close_param_name_yuf_catalog_demo_user_catalog_6 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['filter_param_name'] >
		,
		ReturnType< $yuf_catalog_demo_user_filter['close_param_name'] >
	>
	type $yuf_catalog_demo_user_filter__age_from_yuf_catalog_demo_user_catalog_7 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['age_from'] >
		,
		ReturnType< $yuf_catalog_demo_user_filter['age_from'] >
	>
	type $yuf_catalog_demo_user_filter__title_yuf_catalog_demo_user_catalog_8 = $mol_type_enforce<
		string
		,
		ReturnType< $yuf_catalog_demo_user_filter['title'] >
	>
	type $yuf_catalog_demo_user_store__age_from_yuf_catalog_demo_user_catalog_9 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['age_from'] >
		,
		ReturnType< $yuf_catalog_demo_user_store['age_from'] >
	>
	type $yuf_catalog_demo_user_store__friend_user_id_yuf_catalog_demo_user_catalog_10 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['friend_user_id'] >
		,
		ReturnType< $yuf_catalog_demo_user_store['friend_user_id'] >
	>
	type $yuf_catalog_demo_user_link__arg_yuf_catalog_demo_user_catalog_11 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['arg'] >
		,
		ReturnType< $yuf_catalog_demo_user_link['arg'] >
	>
	type $yuf_catalog_demo_user_link__age_enabled_yuf_catalog_demo_user_catalog_12 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['age_enabled'] >
		,
		ReturnType< $yuf_catalog_demo_user_link['age_enabled'] >
	>
	type $yuf_catalog_demo_user_link__model_yuf_catalog_demo_user_catalog_13 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['by_id'] >
		,
		ReturnType< $yuf_catalog_demo_user_link['model'] >
	>
	type $yuf_catalog_demo_user_link__default_yuf_catalog_demo_user_catalog_14 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['menu_link_default'] >
		,
		ReturnType< $yuf_catalog_demo_user_link['default'] >
	>
	type $yuf_catalog_demo_user_info__model_yuf_catalog_demo_user_catalog_15 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['by_id'] >
		,
		ReturnType< $yuf_catalog_demo_user_info['model'] >
	>
	type $yuf_catalog_demo_user_info__param_base_yuf_catalog_demo_user_catalog_16 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_catalog['param'] >
		,
		ReturnType< $yuf_catalog_demo_user_info['param_base'] >
	>
	type $yuf_catalog_demo_user_info__addon_tools_yuf_catalog_demo_user_catalog_17 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_catalog_demo_user_info['addon_tools'] >
	>
	export class $yuf_catalog_demo_user_catalog extends $yuf_catalog {
		by_id( id: any): ReturnType< ReturnType< $yuf_catalog_demo_user_catalog['store'] >['by_id'] >
		spread_ids( ): ReturnType< ReturnType< $yuf_catalog_demo_user_catalog['store'] >['ids'] >
		age_from( next?: number ): number
		friend_user_id( ): string
		Filter_enable_icon( ): $mol_icon_filter
		filter_param_name( ): string
		Filter_enable( ): $yuf_link
		Age_enable_icon( ): $mol_icon_face_agent
		age_param_name( ): string
		Age_enable( ): $yuf_link
		Filter_page( ): $yuf_catalog_demo_user_filter
		age_enabled( ): boolean
		param_suffix( ): string
		param( ): string
		menu_title( ): string
		Content( ): $mol_filler
		Empty( ): $mol_status
		store( ): $yuf_catalog_demo_user_store
		menu_filter_enabled( ): boolean
		menu_tools( ): readonly(any)[]
		filter_content( ): readonly(any)[]
		Menu_link( id: any): $yuf_catalog_demo_user_link
		Spread( id: any): $yuf_catalog_demo_user_info
	}
	
	type $yuf_link__sub_yuf_catalog_demo_user_info_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_link['sub'] >
	>
	type $yuf_link__param_name_yuf_catalog_demo_user_info_2 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_info['age_param_name'] >
		,
		ReturnType< $yuf_link['param_name'] >
	>
	type $mol_labeler__title_yuf_catalog_demo_user_info_3 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_catalog_demo_user_info_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_labeler__title_yuf_catalog_demo_user_info_5 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_catalog_demo_user_info_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $yuf_link__sub_yuf_catalog_demo_user_info_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_link['sub'] >
	>
	type $yuf_link__param_name_yuf_catalog_demo_user_info_8 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_info['friends_param_name'] >
		,
		ReturnType< $yuf_link['param_name'] >
	>
	type $mol_page__title_yuf_catalog_demo_user_info_9 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_info['menu_title'] >
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__tools_yuf_catalog_demo_user_info_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__body_yuf_catalog_demo_user_info_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['body'] >
	>
	type $yuf_link_close__param_name_yuf_catalog_demo_user_info_12 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_info['friends_param_name'] >
		,
		ReturnType< $yuf_link_close['param_name'] >
	>
	type $yuf_catalog_demo_user_catalog__param_prefix_yuf_catalog_demo_user_info_13 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_info['param_base'] >
		,
		ReturnType< $yuf_catalog_demo_user_catalog['param_prefix'] >
	>
	type $yuf_catalog_demo_user_catalog__friend_user_id_yuf_catalog_demo_user_info_14 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_info['id'] >
		,
		ReturnType< $yuf_catalog_demo_user_catalog['friend_user_id'] >
	>
	type $yuf_catalog_demo_user_catalog__menu_title_yuf_catalog_demo_user_info_15 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_info['friends_title'] >
		,
		ReturnType< $yuf_catalog_demo_user_catalog['menu_title'] >
	>
	type $yuf_catalog_demo_user_catalog__addon_tools_yuf_catalog_demo_user_info_16 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_catalog_demo_user_catalog['addon_tools'] >
	>
	export class $yuf_catalog_demo_user_info extends $mol_book2 {
		name( ): ReturnType< ReturnType< $yuf_catalog_demo_user_info['model'] >['name'] >
		age( ): ReturnType< ReturnType< $yuf_catalog_demo_user_info['model'] >['age'] >
		id( ): ReturnType< ReturnType< $yuf_catalog_demo_user_info['model'] >['id'] >
		menu_title( ): string
		Age_enable_icon( ): $mol_icon_face_agent
		age_param_name( ): string
		Age_enable( ): $yuf_link
		addon_tools( ): readonly(any)[]
		Name( ): $mol_labeler
		Age( ): $mol_labeler
		age_content( ): readonly(any)[]
		friends_name( ): string
		Friends_enable( ): $yuf_link
		Info( ): $mol_page
		friends_param_name( ): ReturnType< ReturnType< $yuf_catalog_demo_user_info['Friends'] >['param_base'] >
		friends_title( ): string
		Friends_close( ): $yuf_link_close
		Friends( ): $yuf_catalog_demo_user_catalog
		friends_content( ): readonly(any)[]
		param_base( ): string
		model( ): $yuf_catalog_demo_user_model
		pages( ): readonly(any)[]
	}
	
	type $yuf_link_close__param_name_yuf_catalog_demo_user_filter_1 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_filter['close_param_name'] >
		,
		ReturnType< $yuf_link_close['param_name'] >
	>
	type $mol_number__value_yuf_catalog_demo_user_filter_2 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_filter['age_from'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_form_field__name_yuf_catalog_demo_user_filter_3 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_catalog_demo_user_filter_4 = $mol_type_enforce<
		ReturnType< $yuf_catalog_demo_user_filter['Age'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_form__body_yuf_catalog_demo_user_filter_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form['body'] >
	>
	type $mol_form__buttons_yuf_catalog_demo_user_filter_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form['buttons'] >
	>
	export class $yuf_catalog_demo_user_filter extends $mol_page {
		close_param_name( ): string
		Filter_close( ): $yuf_link_close
		age_from( next?: number ): number
		Age( ): $mol_number
		Age_field( ): $mol_form_field
		Form( ): $mol_form
		theme( ): string
		tools( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
	type $mol_labeler__title_yuf_catalog_demo_user_link_1 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_catalog_demo_user_link_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_labeler__title_yuf_catalog_demo_user_link_3 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_catalog_demo_user_link_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	export class $yuf_catalog_demo_user_link extends $yuf_link {
		name( ): ReturnType< ReturnType< $yuf_catalog_demo_user_link['model'] >['name'] >
		age( ): ReturnType< ReturnType< $yuf_catalog_demo_user_link['model'] >['age'] >
		Name( ): $mol_labeler
		Age( ): $mol_labeler
		age_content( ): readonly(any)[]
		model( ): $yuf_catalog_demo_user_model
		age_enabled( ): boolean
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_catalog_demo_user_catalog extends $.$yuf_catalog_demo_user_catalog {
        filter_param_name(): string;
        age_param_name(): string;
        param(): string;
        age_from(next?: number): number;
        filter_enabled(): boolean;
        pages(): any[];
        age_enabled(): boolean;
    }
    class $yuf_catalog_demo_user_info extends $.$yuf_catalog_demo_user_info {
        age_param_name(): string;
        age_enabled(): boolean;
        age_content(): readonly any[];
        menu_title(): string;
        friends_content(): readonly any[];
        friends_title(): string;
    }
    class $yuf_catalog_demo_user_link extends $.$yuf_catalog_demo_user_link {
        age_content(): readonly any[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_carousel_image__uri_yuf_carousel_1 = $mol_type_enforce<
		ReturnType< $yuf_carousel['url'] >
		,
		ReturnType< $yuf_carousel_image['uri'] >
	>
	type $yuf_carousel_image__error_yuf_carousel_2 = $mol_type_enforce<
		ReturnType< $yuf_carousel['url_error'] >
		,
		ReturnType< $yuf_carousel_image['error'] >
	>
	export class $yuf_carousel extends $mol_view {
		Empty( id: any): $mol_icon_camera_off
		url( id: any): string
		url_error( id: any, next?: any ): any
		Image( id: any): $yuf_carousel_image
		images( ): readonly($mol_view)[]
		event_move( next?: any ): any
		event_scroll( next?: any ): any
		index( next?: number ): number
		scroll_x( next?: number ): number
		auto_scroll( ): boolean
		minimal_height( ): number
		ids( ): readonly(string)[]
		empty( id: any): readonly($mol_view)[]
		sub( ): ReturnType< $yuf_carousel['images'] >
		event( ): ({ 
			mousemove( next?: ReturnType< $yuf_carousel['event_move'] > ): ReturnType< $yuf_carousel['event_move'] >,
			scroll( next?: ReturnType< $yuf_carousel['event_scroll'] > ): ReturnType< $yuf_carousel['event_scroll'] >,
		})  & ReturnType< $mol_view['event'] >
	}
	
	export class $yuf_carousel_image extends $mol_image {
		error( next?: any ): any
		minimal_height( ): number
		event( ): ({ 
			error( next?: ReturnType< $yuf_carousel_image['error'] > ): ReturnType< $yuf_carousel_image['error'] >,
		})  & ReturnType< $mol_image['event'] >
	}
	
}

//# sourceMappingURL=carousel.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_carousel extends $.$yuf_carousel {
        event_move(e?: MouseEvent): null | undefined;
        protected mouse_x: number;
        protected count(): number;
        mouse_index(): null | undefined;
        scroll_x(next?: number | null, cache?: 'cache'): number;
        event_scroll(next?: Event): void;
        index(next?: number): number;
        images(): readonly $mol_view[];
        protected url_safe(id: string): string;
        url(path: string): string;
        auto(): any;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_page_previous extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=previous.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_page_next extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=next.view.tree.d.ts.map
declare namespace $ {

	type $yuf_carousel_demo_card__ids_yuf_carousel_demo_1 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo['urls'] >
		,
		ReturnType< $yuf_carousel_demo_card['ids'] >
	>
	type $yuf_carousel_demo_card__title_yuf_carousel_demo_2 = $mol_type_enforce<
		string
		,
		ReturnType< $yuf_carousel_demo_card['title'] >
	>
	type $yuf_carousel_demo_card2_urls__3 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo['urls'] >[number]
		,
		string
	>
	type $yuf_carousel_demo_card2_urls__4 = $mol_type_enforce<
		``
		,
		string
	>
	type __yuf_carousel_demo_5 = $mol_type_enforce<
		Parameters< $yuf_carousel_demo['index2'] >[0]
		,
		Parameters< ReturnType< $yuf_carousel_demo['Card2'] >['index'] >[0]
	>
	type $yuf_carousel_demo_card__ids_yuf_carousel_demo_6 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo['card2_urls'] >
		,
		ReturnType< $yuf_carousel_demo_card['ids'] >
	>
	type $yuf_carousel_demo_card__title_yuf_carousel_demo_7 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo['card2_title'] >
		,
		ReturnType< $yuf_carousel_demo_card['title'] >
	>
	type $yuf_carousel_demo_card__title_yuf_carousel_demo_8 = $mol_type_enforce<
		string
		,
		ReturnType< $yuf_carousel_demo_card['title'] >
	>
	type $yuf_carousel_demo_card4_ids__9 = $mol_type_enforce<
		`0`
		,
		string
	>
	type $yuf_carousel_demo_card4_ids__10 = $mol_type_enforce<
		`100500`
		,
		string
	>
	type $yuf_carousel_demo_card4_ids__11 = $mol_type_enforce<
		`1`
		,
		string
	>
	type $yuf_carousel_demo_card4_ids__12 = $mol_type_enforce<
		`3`
		,
		string
	>
	type $yuf_carousel_demo_card__ids_yuf_carousel_demo_13 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo['card4_ids'] >
		,
		ReturnType< $yuf_carousel_demo_card['ids'] >
	>
	type $yuf_carousel_demo_card__image_url_yuf_carousel_demo_14 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo['image_url'] >
		,
		ReturnType< $yuf_carousel_demo_card['image_url'] >
	>
	type $yuf_carousel_demo_card__title_yuf_carousel_demo_15 = $mol_type_enforce<
		string
		,
		ReturnType< $yuf_carousel_demo_card['title'] >
	>
	type $yuf_carousel_demo_urls__16 = $mol_type_enforce<
		`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='red'/%3E%3C/svg%3E`
		,
		string
	>
	type $yuf_carousel_demo_urls__17 = $mol_type_enforce<
		`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Ccircle cx='5' cy='5' r='5' fill='blue'/%3E%3C/svg%3E`
		,
		string
	>
	export class $yuf_carousel_demo extends $mol_example_small {
		Card1( ): $yuf_carousel_demo_card
		card2_urls( ): readonly(string)[]
		card2_title( ): string
		index2( next?: ReturnType< ReturnType< $yuf_carousel_demo['Card2'] >['index'] > ): ReturnType< ReturnType< $yuf_carousel_demo['Card2'] >['index'] >
		Card2( ): $yuf_carousel_demo_card
		Card3( ): $yuf_carousel_demo_card
		card4_ids( ): readonly(string)[]
		image_url( id: any): string
		Card4( ): $yuf_carousel_demo_card
		title( ): string
		urls( ): readonly(string)[]
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
	type __yuf_carousel_demo_card_1 = $mol_type_enforce<
		Parameters< $yuf_carousel_demo_card['index'] >[0]
		,
		Parameters< ReturnType< $yuf_carousel_demo_card['Carousel'] >['index'] >[0]
	>
	type $yuf_carousel__ids_yuf_carousel_demo_card_2 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo_card['ids'] >
		,
		ReturnType< $yuf_carousel['ids'] >
	>
	type $yuf_carousel__url_yuf_carousel_demo_card_3 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo_card['image_url'] >
		,
		ReturnType< $yuf_carousel['url'] >
	>
	type $mol_view__sub_yuf_carousel_demo_card_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_minor__sub_yuf_carousel_demo_card_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_carousel_demo_card_6 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo_card['nav'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_yuf_carousel_demo_card_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_carousel_demo_card_8 = $mol_type_enforce<
		ReturnType< $yuf_carousel_demo_card['nav'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_view__sub_yuf_carousel_demo_card_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_carousel_demo_card_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_carousel_demo_card extends $mol_view {
		ids( ): readonly(string)[]
		index( next?: ReturnType< ReturnType< $yuf_carousel_demo_card['Carousel'] >['index'] > ): ReturnType< ReturnType< $yuf_carousel_demo_card['Carousel'] >['index'] >
		image_url( id: any): string
		Carousel( ): $yuf_carousel
		Text( ): $mol_view
		Prev_icon( ): $mol_icon_page_previous
		nav( id: any, next?: any ): any
		Prev( ): $mol_button_minor
		Next_icon( ): $mol_icon_page_next
		Next( ): $mol_button_minor
		Buttons( ): $mol_view
		Body( ): $mol_view
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_carousel_demo extends $.$yuf_carousel_demo {
        image_url(id: string): string;
        card2_title(): string;
    }
    class $yuf_carousel_demo_card extends $.$yuf_carousel_demo_card {
        nav(id: 'prev' | 'next', e?: Event): void;
        image_url(id: string): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_eye_off extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=off.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_check_icon2 extends $mol_check_icon {
		icon_disabled( ): boolean
		hint_checked( ): string
		hint_unchecked( ): string
		Icon_checked( ): $mol_icon_eye
		Icon_unchecked( ): $mol_icon_eye_off
	}
	
}

//# sourceMappingURL=check.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_check_icon2 extends $.$yuf_check_icon2 {
        hint(): string;
        Icon(): $mol_icon_eye | $mol_icon_eye_off | null;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_password_check__checked_yuf_password_1 = $mol_type_enforce<
		ReturnType< $yuf_password['checked'] >
		,
		ReturnType< $yuf_password_check['checked'] >
	>
	export class $yuf_password extends $mol_password {
		Show( ): $yuf_password_check
	}
	
	export class $yuf_password_check extends $yuf_check_icon2 {
		tab_index( ): number
		attr( ): ({ 
			'tabIndex': ReturnType< $yuf_password_check['tab_index'] >,
		})  & ReturnType< $yuf_check_icon2['attr'] >
		Icon_checked( ): $mol_icon_eye
		Icon_unchecked( ): $mol_icon_eye_off
	}
	
}

//# sourceMappingURL=password.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_form_bid extends $mol_view {
		regexp_str_message( id: any): string
		url_msg( ): string
		required_msg( ): string
		pattern_not_match_msg( ): string
		min_msg( ): string
		max_msg( ): string
		rows_max_msg( ): string
		json_invalid_msg( ): string
		ip4_msg( ): string
		ip4_mask_msg( ): string
		latin_digits_msg( ): string
		value( id: any): any
		value_empty( id: any): boolean
		value_date( id: any): $mol_time_moment|string
		params_min_date( ): Record<string, $mol_time_moment|string>
		params_max_date( ): Record<string, $mol_time_moment|string>
		params_min( ): Record<string, number>
		params_max( ): Record<string, number>
		params_max_rows( ): Record<string, number>
		params_limits( ): Record<string, readonly(readonly(number)[])[]>
		params_pattern( ): Record<string, string>
		field_name( id: any): string
		field_name_msg( ): string
		pattern_val( id: any): string
		rows_max_val( id: any): number | null
		min_val( id: any): number | null
		max_val( id: any): number | null
		min_date_val( id: any): $mol_time_moment|null
		max_date_val( id: any): $mol_time_moment|null
		pattern_val_readable( id: any): string
		regexp_str( id: any): ReturnType< $yuf_form_bid['regexp_str_message'] >
		url( id: any): ReturnType< $yuf_form_bid['url_msg'] >
		required( id: any): ReturnType< $yuf_form_bid['required_msg'] >
		pattern( id: any): ReturnType< $yuf_form_bid['pattern_not_match_msg'] >
		str_min_msg( ): string
		str_max_msg( ): string
		date_min_msg( ): string
		date_max_msg( ): string
		min( id: any): ReturnType< $yuf_form_bid['min_msg'] >
		max( id: any): ReturnType< $yuf_form_bid['max_msg'] >
		list_min_msg( ): string
		list_max_msg( ): string
		rows_max( id: any): ReturnType< $yuf_form_bid['rows_max_msg'] >
		json_invalid( id: any): ReturnType< $yuf_form_bid['json_invalid_msg'] >
		ip4( id: any): ReturnType< $yuf_form_bid['ip4_msg'] >
		ip4_mask( id: any): ReturnType< $yuf_form_bid['ip4_msg'] >
		ip4_mask_required( id: any): ReturnType< $yuf_form_bid['ip4_mask_msg'] >
		latin_digits( id: any): ReturnType< $yuf_form_bid['latin_digits_msg'] >
		latin_digits_alpha( id: any): ReturnType< $yuf_form_bid['latin_digits_msg'] >
		value_in_range( id: any, next?: string ): string
		value_in_range_msg( ): string
		value_limits( id: any): readonly(readonly(number)[])[]
	}
	
}

//# sourceMappingURL=bid.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_form_bid extends $.$yuf_form_bid {
        value_str(field: string): string;
        value_bool(field: string): boolean;
        value_number(field: string): number;
        list_string(field: string): readonly string[];
        dictionary_bool(field: string): any;
        format(key: string, template: string): string;
        url(key: string): string;
        value_date(field: string): string | $mol_time_moment;
        protected min_msg_formatted(field: string): string;
        protected max_msg_formatted(field: string): string;
        value_empty(field: string): boolean;
        min(field: string): string;
        max(field: string): string;
        required(field: string): string;
        min_val(field: string): number;
        max_val(field: string): number;
        rows_max_val(field: string): number;
        pattern_val(field: string): string;
        pattern_val_readable(field: string): string;
        min_date_val(field: string): $mol_time_moment;
        max_date_val(field: string): $mol_time_moment;
        pattern(field: string): string;
        regexp_str(field: string): string;
        rows_max(field: string): string;
        json_invalid(field: string): string;
        ip4(field: string, flag?: 'mask-allowed' | 'mask-required'): string;
        ip4_mask(field: string): string;
        ip4_mask_required(field: string): string;
        latin_digits(field: string): string;
        latin_digits_alpha(field: string): string;
        value_limits(field: string): readonly (readonly number[])[];
        value_in_range(field: string): string;
    }
}

declare namespace $ {

	type __yuf_login_form_1 = $mol_type_enforce<
		Parameters< $yuf_login_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_login_form['Bid'] >['required'] >[0]
	>
	type __yuf_login_form_2 = $mol_type_enforce<
		Parameters< $yuf_login_form['min'] >[0]
		,
		Parameters< ReturnType< $yuf_login_form['Bid'] >['min'] >[0]
	>
	type __yuf_login_form_3 = $mol_type_enforce<
		Parameters< $yuf_login_form['max'] >[0]
		,
		Parameters< ReturnType< $yuf_login_form['Bid'] >['max'] >[0]
	>
	type $mol_string__value_yuf_login_form_4 = $mol_type_enforce<
		ReturnType< $yuf_login_form['login'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_string__submit_yuf_login_form_5 = $mol_type_enforce<
		ReturnType< $yuf_login_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_form_field__bids_yuf_login_form_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_login_form_7 = $mol_type_enforce<
		ReturnType< $yuf_login_form['login_label'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_login_form_8 = $mol_type_enforce<
		ReturnType< $yuf_login_form['Login'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_password__value_yuf_login_form_9 = $mol_type_enforce<
		ReturnType< $yuf_login_form['password'] >
		,
		ReturnType< $yuf_password['value'] >
	>
	type $yuf_password__submit_yuf_login_form_10 = $mol_type_enforce<
		ReturnType< $yuf_login_form['submit_activate_fork'] >
		,
		ReturnType< $yuf_password['submit'] >
	>
	type $mol_form_field__bids_yuf_login_form_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_login_form_12 = $mol_type_enforce<
		ReturnType< $yuf_login_form['password_label'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_login_form_13 = $mol_type_enforce<
		ReturnType< $yuf_login_form['Password'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_form_bid__value_yuf_login_form_14 = $mol_type_enforce<
		ReturnType< $yuf_login_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_login_form extends $mol_form {
		value_str( id: any, next?: string ): string
		required( id: any): ReturnType< ReturnType< $yuf_login_form['Bid'] >['required'] >
		min( id: any): ReturnType< ReturnType< $yuf_login_form['Bid'] >['min'] >
		max( id: any): ReturnType< ReturnType< $yuf_login_form['Bid'] >['max'] >
		login_label( ): string
		login( next?: string ): string
		submit_activate_fork( next?: ReturnType< $yuf_login_form['submit_activate'] > ): ReturnType< $yuf_login_form['submit_activate'] >
		Login( ): $mol_string
		Login_field( ): $mol_form_field
		password_label( ): string
		password( next?: string ): string
		Password( ): $yuf_password
		Password_field( ): $mol_form_field
		form_fields_end( ): readonly($mol_view)[]
		login_error( ): string
		unknown_error( ): string
		enter( next?: any ): any
		Bid( ): $yuf_form_bid
		form_fields( ): readonly(any)[]
		submit_title( ): string
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_login_form extends $.$yuf_login_form {
        value_str(field: 'login' | 'password'): string;
        protected login_focus(): void;
        auto(): any;
        save(next?: Event): void;
        submit_activate_fork(e: Event): any;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_login_form__enter_yuf_login_form_demo_1 = $mol_type_enforce<
		ReturnType< $yuf_login_form_demo['enter'] >
		,
		ReturnType< $yuf_login_form['enter'] >
	>
	export class $yuf_login_form_demo extends $mol_example_small {
		enter( next?: any ): any
		login( ): ReturnType< ReturnType< $yuf_login_form_demo['Login_form'] >['login'] >
		password( ): ReturnType< ReturnType< $yuf_login_form_demo['Login_form'] >['password'] >
		Login_form( ): $yuf_login_form
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_login_form_demo extends $.$yuf_login_form_demo {
        enter(e?: Event): void;
    }
}

declare namespace $ {

	export class $mol_icon_trash_can extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=can.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_trash_can_outline extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=outline.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_calendar extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=calendar.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_calendar_today extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=today.view.tree.d.ts.map
declare namespace $ {

	export class $mol_format extends $mol_string {
		mask( id: any): string
		allow( ): string
		hint( ): ReturnType< $mol_format['mask'] >
		keyboard( ): string
	}
	
}

//# sourceMappingURL=format.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Formatted string input/output
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_format_demo
     */
    class $mol_format extends $.$mol_format {
        selection([from, to]?: [number, number]): number[];
        value_changed(next?: string): string;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_icon_chevron_double_left extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=left.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_chevron_left extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=left.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_chevron_right extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=right.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_chevron_double_right extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=right.view.tree.d.ts.map
declare namespace $ {

	export class $mol_hor extends $mol_view {
	}
	
}

//# sourceMappingURL=hor.view.tree.d.ts.map
declare namespace $.$$ {
    /** Horizontal list of blocks. */
    class $mol_hor extends $.$mol_hor {
        minimal_width(): number;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_view__minimal_height_mol_calendar_1 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__sub_mol_calendar_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_mol_calendar_3 = $mol_type_enforce<
		ReturnType< $mol_calendar['head'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_hor__sub_mol_calendar_4 = $mol_type_enforce<
		ReturnType< $mol_calendar['weekdays'] >
		,
		ReturnType< $mol_hor['sub'] >
	>
	type $mol_calendar_day__holiday_mol_calendar_5 = $mol_type_enforce<
		ReturnType< $mol_calendar['weekend'] >
		,
		ReturnType< $mol_calendar_day['holiday'] >
	>
	type $mol_calendar_day__sub_mol_calendar_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_calendar_day['sub'] >
	>
	type $mol_hor__sub_mol_calendar_7 = $mol_type_enforce<
		ReturnType< $mol_calendar['week_days'] >
		,
		ReturnType< $mol_hor['sub'] >
	>
	type $mol_calendar_day__ghost_mol_calendar_8 = $mol_type_enforce<
		ReturnType< $mol_calendar['day_ghost'] >
		,
		ReturnType< $mol_calendar_day['ghost'] >
	>
	type $mol_calendar_day__holiday_mol_calendar_9 = $mol_type_enforce<
		ReturnType< $mol_calendar['day_holiday'] >
		,
		ReturnType< $mol_calendar_day['holiday'] >
	>
	type $mol_calendar_day__selected_mol_calendar_10 = $mol_type_enforce<
		ReturnType< $mol_calendar['day_selected'] >
		,
		ReturnType< $mol_calendar_day['selected'] >
	>
	type $mol_calendar_day__today_mol_calendar_11 = $mol_type_enforce<
		ReturnType< $mol_calendar['day_today'] >
		,
		ReturnType< $mol_calendar_day['today'] >
	>
	type $mol_calendar_day__theme_mol_calendar_12 = $mol_type_enforce<
		ReturnType< $mol_calendar['day_theme'] >
		,
		ReturnType< $mol_calendar_day['theme'] >
	>
	type $mol_calendar_day__sub_mol_calendar_13 = $mol_type_enforce<
		ReturnType< $mol_calendar['day_content'] >
		,
		ReturnType< $mol_calendar_day['sub'] >
	>
	export class $mol_calendar extends $mol_list {
		title( ): string
		Title( ): $mol_view
		head( ): readonly(any)[]
		Head( ): $mol_view
		weekdays( ): readonly($mol_view)[]
		Weekdays( ): $mol_hor
		weekend( id: any): boolean
		weekday( id: any): string
		week_days( id: any): readonly($mol_view)[]
		day_ghost( id: any): boolean
		day_holiday( id: any): boolean
		day_selected( id: any): boolean
		day_today( id: any): boolean
		day_theme( id: any): any
		day_text( id: any): string
		day_content( id: any): readonly(any)[]
		sub( ): readonly(any)[]
		weeks( ): readonly($mol_view)[]
		weeks_count( ): number
		Weekday( id: any): $mol_calendar_day
		Week( id: any): $mol_hor
		Day( id: any): $mol_calendar_day
		month_string( ): string
		month_moment( ): $mol_time_moment
	}
	
	export class $mol_calendar_day extends $mol_view {
		holiday( ): boolean
		ghost( ): boolean
		selected( ): boolean
		today( ): boolean
		theme( ): any
		minimal_height( ): number
		minimal_width( ): number
		attr( ): ({ 
			'mol_calendar_holiday': ReturnType< $mol_calendar_day['holiday'] >,
			'mol_calendar_ghost': ReturnType< $mol_calendar_day['ghost'] >,
			'mol_calendar_selected': ReturnType< $mol_calendar_day['selected'] >,
			'mol_calendar_today': ReturnType< $mol_calendar_day['today'] >,
			'mol_theme': ReturnType< $mol_calendar_day['theme'] >,
		}) 
	}
	
}

//# sourceMappingURL=calendar.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Draws all days of month as table.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_calendar_demo_holiday
     */
    class $mol_calendar extends $.$mol_calendar {
        month_moment(): $mol_time_moment;
        lang(): string;
        title(): string;
        day_first(): $mol_time_moment;
        day_last(): $mol_time_moment;
        day_draw_from(): $mol_time_moment;
        weekdays(): $mol_view[];
        weekday(index: number): string;
        weekend(index: number): boolean;
        sub(): any[];
        weeks(): $mol_view[];
        week_days(index: number): $mol_view[];
        day_text(day: string): string;
        day_holiday(day: string): boolean;
        today(): $mol_time_moment;
        day_today(day: string): boolean;
        day_ghost(day: string): boolean;
        day_theme(day: string): any;
    }
}

declare namespace $ {
}

declare namespace $ {

	type $mol_button_minor__hint_mol_date_1 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__enabled_mol_date_2 = $mol_type_enforce<
		ReturnType< $mol_date['enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__click_mol_date_3 = $mol_type_enforce<
		ReturnType< $mol_date['today_click'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_date_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type __mol_date_5 = $mol_type_enforce<
		Parameters< $mol_date['value_changed'] >[0]
		,
		Parameters< ReturnType< $mol_date['Input'] >['value_changed'] >[0]
	>
	type $mol_format__value_mol_date_6 = $mol_type_enforce<
		ReturnType< $mol_date['value'] >
		,
		ReturnType< $mol_format['value'] >
	>
	type $mol_format__mask_mol_date_7 = $mol_type_enforce<
		ReturnType< $mol_date['input_mask'] >
		,
		ReturnType< $mol_format['mask'] >
	>
	type $mol_format__enabled_mol_date_8 = $mol_type_enforce<
		ReturnType< $mol_date['enabled'] >
		,
		ReturnType< $mol_format['enabled'] >
	>
	type $mol_button_minor__hint_mol_date_9 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__enabled_mol_date_10 = $mol_type_enforce<
		ReturnType< $mol_date['enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__click_mol_date_11 = $mol_type_enforce<
		ReturnType< $mol_date['clear'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_date_12 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_view__sub_mol_date_13 = $mol_type_enforce<
		ReturnType< $mol_date['input_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_minor__hint_mol_date_14 = $mol_type_enforce<
		ReturnType< $mol_date['year_prev_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_mol_date_15 = $mol_type_enforce<
		ReturnType< $mol_date['year_prev'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_date_16 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__hint_mol_date_17 = $mol_type_enforce<
		ReturnType< $mol_date['prev_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_mol_date_18 = $mol_type_enforce<
		ReturnType< $mol_date['prev'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_date_19 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__hint_mol_date_20 = $mol_type_enforce<
		ReturnType< $mol_date['next_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_mol_date_21 = $mol_type_enforce<
		ReturnType< $mol_date['next'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_date_22 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__hint_mol_date_23 = $mol_type_enforce<
		ReturnType< $mol_date['year_next_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_mol_date_24 = $mol_type_enforce<
		ReturnType< $mol_date['year_next'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_date_25 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_view__sub_mol_date_26 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_date_calendar__enabled_mol_date_27 = $mol_type_enforce<
		ReturnType< $mol_date['enabled'] >
		,
		ReturnType< $mol_date_calendar['enabled'] >
	>
	type $mol_date_calendar__month_moment_mol_date_28 = $mol_type_enforce<
		ReturnType< $mol_date['month_moment'] >
		,
		ReturnType< $mol_date_calendar['month_moment'] >
	>
	type $mol_date_calendar__day_selected_mol_date_29 = $mol_type_enforce<
		ReturnType< $mol_date['day_selected'] >
		,
		ReturnType< $mol_date_calendar['day_selected'] >
	>
	type $mol_date_calendar__day_click_mol_date_30 = $mol_type_enforce<
		ReturnType< $mol_date['day_click'] >
		,
		ReturnType< $mol_date_calendar['day_click'] >
	>
	type $mol_date_calendar__head_mol_date_31 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_date_calendar['head'] >
	>
	type $mol_speck__value_mol_date_32 = $mol_type_enforce<
		ReturnType< $mol_date['error'] >
		,
		ReturnType< $mol_speck['value'] >
	>
	export class $mol_date extends $mol_pick {
		error( ): string
		enabled( ): boolean
		today_click( next?: any ): any
		Today_icon( ): $mol_icon_calendar_today
		Today( ): $mol_button_minor
		value( next?: string ): string
		value_changed( next?: ReturnType< ReturnType< $mol_date['Input'] >['value_changed'] > ): ReturnType< ReturnType< $mol_date['Input'] >['value_changed'] >
		input_mask( id: any): string
		Input( ): $mol_format
		clear( next?: any ): any
		Clear_icon( ): $mol_icon_trash_can_outline
		Clear( ): $mol_button_minor
		input_content( ): readonly(any)[]
		Input_row( ): $mol_view
		month_moment( ): ReturnType< $mol_date['value_moment'] >
		day_selected( id: any): boolean
		day_click( id: any, next?: any ): any
		Calendar_title( ): ReturnType< ReturnType< $mol_date['Calendar'] >['Title'] >
		year_prev_hint( ): string
		year_prev( next?: any ): any
		Year_prev_icon( ): $mol_icon_chevron_double_left
		Year_prev( ): $mol_button_minor
		month_prev_hint( ): string
		prev_hint( ): ReturnType< $mol_date['month_prev_hint'] >
		month_prev( next?: any ): any
		prev( next?: ReturnType< $mol_date['month_prev'] > ): ReturnType< $mol_date['month_prev'] >
		Month_prev_icon( ): $mol_icon_chevron_left
		Prev_icon( ): ReturnType< $mol_date['Month_prev_icon'] >
		Month_prev( ): $mol_button_minor
		Prev( ): ReturnType< $mol_date['Month_prev'] >
		month_next_hint( ): string
		next_hint( ): ReturnType< $mol_date['month_next_hint'] >
		month_next( next?: any ): any
		next( next?: ReturnType< $mol_date['month_next'] > ): ReturnType< $mol_date['month_next'] >
		Month_next_icon( ): $mol_icon_chevron_right
		Next_icon( ): ReturnType< $mol_date['Month_next_icon'] >
		Month_next( ): $mol_button_minor
		Next( ): ReturnType< $mol_date['Month_next'] >
		year_next_hint( ): string
		year_next( next?: any ): any
		Year_next_icon( ): $mol_icon_chevron_double_right
		Year_next( ): $mol_button_minor
		Calendar_tools( ): $mol_view
		Calendar( ): $mol_date_calendar
		Icon( ): $mol_icon_calendar
		Error( ): $mol_speck
		bubble_content( ): readonly(any)[]
		value_number( next?: number ): number
		value_moment( next?: $mol_time_moment ): $mol_time_moment
	}
	
	type $mol_button_minor__title_mol_date_calendar_1 = $mol_type_enforce<
		ReturnType< $mol_date_calendar['day_text'] >
		,
		ReturnType< $mol_button_minor['title'] >
	>
	type $mol_button_minor__event_click_mol_date_calendar_2 = $mol_type_enforce<
		ReturnType< $mol_date_calendar['day_click'] >
		,
		ReturnType< $mol_button_minor['event_click'] >
	>
	type $mol_button_minor__minimal_height_mol_date_calendar_3 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_button_minor['minimal_height'] >
	>
	type $mol_button_minor__enabled_mol_date_calendar_4 = $mol_type_enforce<
		ReturnType< $mol_date_calendar['enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	export class $mol_date_calendar extends $mol_calendar {
		day_click( id: any, next?: any ): any
		enabled( ): boolean
		Day_button( id: any): $mol_button_minor
		day_content( id: any): readonly(any)[]
	}
	
}

//# sourceMappingURL=date.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Date presenter and picker.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_date_demo
     */
    class $mol_date extends $.$mol_date {
        trigger_content(): ($mol_speck | $mol_icon_calendar)[] | (string | $mol_icon_calendar)[];
        input_mask(val: string): "____-__-__ __:__" | "____-__-__ ";
        input_content(): ($mol_button_minor | $.$mol_format)[];
        error(): string;
        value(val?: string): string;
        value_moment(next?: $mol_time_moment): $mol_time_moment;
        value_number(next?: number): number;
        value_moment_today(): $mol_time_moment;
        clear(): void;
        month_moment(next?: $mol_time_moment): $mol_time_moment;
        protected value_moment_safe(): $mol_time_moment | null;
        day_selected(day: string): boolean;
        day_click(day: string): void;
        month_prev(): void;
        month_next(): void;
        year_prev(): void;
        year_next(): void;
        today_click(): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	type __yuf_date_range_1 = $mol_type_enforce<
		Parameters< $yuf_date_range['from_input_mask'] >[0]
		,
		Parameters< ReturnType< $yuf_date_range['From'] >['input_mask'] >[0]
	>
	type __yuf_date_range_2 = $mol_type_enforce<
		Parameters< $yuf_date_range['from_clear'] >[0]
		,
		Parameters< ReturnType< $yuf_date_range['From'] >['clear'] >[0]
	>
	type $yuf_date_range_date__enabled_yuf_date_range_3 = $mol_type_enforce<
		ReturnType< $yuf_date_range['enabled'] >
		,
		ReturnType< $yuf_date_range_date['enabled'] >
	>
	type $yuf_date_range_date__align_yuf_date_range_4 = $mol_type_enforce<
		ReturnType< $yuf_date_range['from_align'] >
		,
		ReturnType< $yuf_date_range_date['align'] >
	>
	type $yuf_date_range_date__time_enabled_yuf_date_range_5 = $mol_type_enforce<
		ReturnType< $yuf_date_range['time_enabled'] >
		,
		ReturnType< $yuf_date_range_date['time_enabled'] >
	>
	type $yuf_date_range_date__moment_yuf_date_range_6 = $mol_type_enforce<
		ReturnType< $yuf_date_range['from'] >
		,
		ReturnType< $yuf_date_range_date['moment'] >
	>
	type $mol_view__sub_yuf_date_range_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type __yuf_date_range_8 = $mol_type_enforce<
		Parameters< $yuf_date_range['to_clear'] >[0]
		,
		Parameters< ReturnType< $yuf_date_range['To'] >['clear'] >[0]
	>
	type $yuf_date_range_date__enabled_yuf_date_range_9 = $mol_type_enforce<
		ReturnType< $yuf_date_range['enabled'] >
		,
		ReturnType< $yuf_date_range_date['enabled'] >
	>
	type $yuf_date_range_date__end_yuf_date_range_10 = $mol_type_enforce<
		boolean
		,
		ReturnType< $yuf_date_range_date['end'] >
	>
	type $yuf_date_range_date__time_enabled_yuf_date_range_11 = $mol_type_enforce<
		ReturnType< $yuf_date_range['time_enabled'] >
		,
		ReturnType< $yuf_date_range_date['time_enabled'] >
	>
	type $yuf_date_range_date__input_mask_yuf_date_range_12 = $mol_type_enforce<
		ReturnType< $yuf_date_range['to_input_mask'] >
		,
		ReturnType< $yuf_date_range_date['input_mask'] >
	>
	type $yuf_date_range_date__align_yuf_date_range_13 = $mol_type_enforce<
		ReturnType< $yuf_date_range['to_align'] >
		,
		ReturnType< $yuf_date_range_date['align'] >
	>
	type $yuf_date_range_date__moment_yuf_date_range_14 = $mol_type_enforce<
		ReturnType< $yuf_date_range['to'] >
		,
		ReturnType< $yuf_date_range_date['moment'] >
	>
	type $mol_button_minor__click_yuf_date_range_15 = $mol_type_enforce<
		ReturnType< $yuf_date_range['clear_all_click'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__enabled_yuf_date_range_16 = $mol_type_enforce<
		ReturnType< $yuf_date_range['clear_all_enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__hint_yuf_date_range_17 = $mol_type_enforce<
		ReturnType< $yuf_date_range['clear_all_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__sub_yuf_date_range_18 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	export class $yuf_date_range extends $mol_view {
		enabled( ): boolean
		from_input_mask( id: any): ReturnType< ReturnType< $yuf_date_range['From'] >['input_mask'] >
		from_align( ): string
		time_enabled( ): boolean
		from( next?: $mol_time_moment | null ): $mol_time_moment | null
		from_clear( next?: ReturnType< ReturnType< $yuf_date_range['From'] >['clear'] > ): ReturnType< ReturnType< $yuf_date_range['From'] >['clear'] >
		From( ): $yuf_date_range_date
		separator( ): string
		Separator( ): $mol_view
		to_input_mask( id: any): ReturnType< $yuf_date_range['from_input_mask'] >
		to_align( ): string
		to( next?: $mol_time_moment | null ): $mol_time_moment | null
		to_clear( next?: ReturnType< ReturnType< $yuf_date_range['To'] >['clear'] > ): ReturnType< ReturnType< $yuf_date_range['To'] >['clear'] >
		To( ): $yuf_date_range_date
		clear_all_click( next?: any ): any
		clear_all_enabled( ): boolean
		clear_all_hint( ): string
		Clear_all_icon( ): $mol_icon_trash_can_outline
		Clear_all( ): $mol_button_minor
		clear_all_content( ): readonly($mol_view)[]
		sub( ): readonly(any)[]
	}
	
	export class $yuf_date_range_date extends $mol_date {
		moment( next?: $mol_time_moment | null ): $mol_time_moment | null
		end( ): boolean
		time_enabled( ): boolean
		trigger_enabled( ): ReturnType< $yuf_date_range_date['enabled'] >
	}
	
}

//# sourceMappingURL=range.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_date_range extends $.$yuf_date_range {
        clear_all_click(e?: Event): void;
        clear_all_content(): readonly $mol_view[];
        clear_all_enabled(): boolean;
    }
    class $yuf_date_range_date extends $.$yuf_date_range_date {
        value_moment(next?: $mol_time_moment | null): $mol_time_moment;
        value(val?: string): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_date_range_demo extends $mol_example_small {
		Current( ): $yuf_date_range
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $ {

	type $mol_view__minimal_height_yuf_bug_log_prepend_1 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__sub_yuf_bug_log_prepend_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_list__rows_yuf_bug_log_prepend_3 = $mol_type_enforce<
		ReturnType< $yuf_bug_log_prepend['rows'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	export class $yuf_bug_log_prepend extends $mol_example_small {
		log_row( id: any): string
		Log( id: any): $mol_view
		rows( ): readonly($mol_view)[]
		List( ): $mol_list
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=prepend.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_bug_log_prepend extends $.$yuf_bug_log_prepend {
        logs(next?: readonly string[]): readonly string[];
        make_rows(count?: number): string[];
        log_add(): null;
        indices(): number[];
        rows(): $mol_view[];
        log_row(index: number): string;
        auto(): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_tick extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=tick.view.tree.d.ts.map
declare namespace $ {
}

declare namespace $ {

	export class $mol_check_box extends $mol_check {
		Icon( ): $mol_icon_tick
	}
	
}

//# sourceMappingURL=box.view.tree.d.ts.map
declare namespace $ {

	type $mol_view__sub_yuf_bug_list_equal_table_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_list__rows_yuf_bug_list_equal_table_2 = $mol_type_enforce<
		ReturnType< $yuf_bug_list_equal_table['rows'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	export class $yuf_bug_list_equal_table extends $mol_view {
		Head( ): $mol_view
		rows( ): readonly($mol_view)[]
		Rows( ): $mol_list
		sub( ): readonly($mol_view)[]
	}
	
}

//# sourceMappingURL=table.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_bug_list_equal_table_row extends $mol_view {
		minimal_height( ): number
		minimal_width( ): number
	}
	
}

//# sourceMappingURL=row.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	type $mol_check_box__title_yuf_bug_list_equal_1 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_check_box['title'] >
	>
	type $mol_check_box__checked_yuf_bug_list_equal_2 = $mol_type_enforce<
		ReturnType< $yuf_bug_list_equal['reversed'] >
		,
		ReturnType< $mol_check_box['checked'] >
	>
	type $yuf_bug_list_equal_table_row__sub_yuf_bug_list_equal_3 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_bug_list_equal_table_row['sub'] >
	>
	type $yuf_bug_list_equal_table__rows_yuf_bug_list_equal_4 = $mol_type_enforce<
		ReturnType< $yuf_bug_list_equal['rows'] >
		,
		ReturnType< $yuf_bug_list_equal_table['rows'] >
	>
	export class $yuf_bug_list_equal extends $mol_example_small {
		reversed( next?: boolean ): boolean
		Reverse( ): $mol_check_box
		log_row( id: any): string
		Item( id: any): $yuf_bug_list_equal_table_row
		rows( ): readonly($mol_view)[]
		Table( ): $yuf_bug_list_equal_table
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=equal.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_bug_list_equal extends $.$yuf_bug_list_equal {
        logs(): string[];
        logs_sorted(): string[];
        make_rows(count?: number): string[];
        indices(): number[];
        rows(): $yuf_bug_list_equal_table_row[];
        log_row(index: number): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_drop extends $mol_ghost {
		enter( next?: any ): any
		move( next?: any ): any
		leave( next?: any ): any
		drop( next?: any ): any
		status( next?: string ): string
		enabled( next?: boolean ): boolean
		event( ): ({ 
			dragenter( next?: ReturnType< $mol_drop['enter'] > ): ReturnType< $mol_drop['enter'] >,
			dragover( next?: ReturnType< $mol_drop['move'] > ): ReturnType< $mol_drop['move'] >,
			dragleave( next?: ReturnType< $mol_drop['leave'] > ): ReturnType< $mol_drop['leave'] >,
			drop( next?: ReturnType< $mol_drop['drop'] > ): ReturnType< $mol_drop['drop'] >,
		})  & ReturnType< $mol_ghost['event'] >
		attr( ): ({ 
			'mol_drop_status': ReturnType< $mol_drop['status'] >,
		})  & ReturnType< $mol_ghost['attr'] >
		adopt( next?: Record<string, any> ): Record<string, any>
		receive( next?: any ): any
		allow( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=drop.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_drop extends $.$mol_drop {
        status(next?: "ready" | "drag"): "ready" | "drag";
        protected _target: EventTarget | null;
        enter(event: DragEvent): void;
        move(event: DragEvent): void;
        decide_action(event: DragEvent): any;
        leave(event: DragEvent): void;
        receive(transfer: unknown): unknown;
        drop(event: DragEvent): void;
    }
}

declare namespace $ {

	export class $mol_drag extends $mol_ghost {
		start( next?: any ): any
		drag_start( next?: ReturnType< $mol_drag['start'] > ): ReturnType< $mol_drag['start'] >
		move( next?: any ): any
		drag_move( next?: ReturnType< $mol_drag['move'] > ): ReturnType< $mol_drag['move'] >
		end( next?: any ): any
		drag_end( next?: ReturnType< $mol_drag['end'] > ): ReturnType< $mol_drag['end'] >
		draggable( ): boolean
		status( next?: string ): string
		plain( ): ReturnType< $mol_drag['title'] >
		html( ): string
		uris( ): string
		event( ): ({ 
			dragstart( next?: ReturnType< $mol_drag['drag_start'] > ): ReturnType< $mol_drag['drag_start'] >,
			drag( next?: ReturnType< $mol_drag['drag_move'] > ): ReturnType< $mol_drag['drag_move'] >,
			dragend( next?: ReturnType< $mol_drag['drag_end'] > ): ReturnType< $mol_drag['drag_end'] >,
		})  & ReturnType< $mol_ghost['event'] >
		attr( ): ({ 
			'draggable': ReturnType< $mol_drag['draggable'] >,
			'mol_drag_status': ReturnType< $mol_drag['status'] >,
		})  & ReturnType< $mol_ghost['attr'] >
		transfer( ): Record<string, string>
		allow_copy( ): boolean
		allow_link( ): boolean
		allow_move( ): boolean
		image( ): ReturnType< $mol_drag['dom_node'] >
	}
	
}

//# sourceMappingURL=drag.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_drag_demo
     */
    class $mol_drag extends $.$mol_drag {
        status(next?: "ready" | "drag"): "ready" | "drag";
        drag_start(event: DragEvent): void;
        drag_end(event: DragEvent): void;
    }
}

declare namespace $ {

	type $mol_button_major__sub_yuf_bug_list_push_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_major['sub'] >
	>
	type $mol_button_major__click_yuf_bug_list_push_2 = $mol_type_enforce<
		ReturnType< $yuf_bug_list_push['move'] >
		,
		ReturnType< $mol_button_major['click'] >
	>
	type $mol_view__title_yuf_bug_list_push_3 = $mol_type_enforce<
		ReturnType< $yuf_bug_list_push['log_row'] >
		,
		ReturnType< $mol_view['title'] >
	>
	type $mol_view__sub_yuf_bug_list_push_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_drop__Sub_yuf_bug_list_push_5 = $mol_type_enforce<
		ReturnType< $yuf_bug_list_push['Item'] >
		,
		ReturnType< $mol_drop['Sub'] >
	>
	type $mol_drag__Sub_yuf_bug_list_push_6 = $mol_type_enforce<
		ReturnType< $yuf_bug_list_push['Drop'] >
		,
		ReturnType< $mol_drag['Sub'] >
	>
	type $mol_list__rows_yuf_bug_list_push_7 = $mol_type_enforce<
		ReturnType< $yuf_bug_list_push['rows'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_view__sub_yuf_bug_list_push_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_bug_list_push extends $mol_example_small {
		move( next?: any ): any
		Move( ): $mol_button_major
		log_row( id: any): string
		Item( id: any): $mol_view
		Drop( id: any): $mol_drop
		Log( id: any): $mol_drag
		rows( ): readonly($mol_view)[]
		List( ): $mol_list
		status( ): any
		Status( ): $mol_view
		title( ): string
		items_max( ): number
		ids_actual( ): readonly(string)[]
		ids_next( next?: readonly(string)[] ): readonly(string)[]
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=push.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_bug_list_push extends $.$yuf_bug_list_push {
        ids_actual(next?: readonly string[]): readonly string[];
        rows(): $.$mol_drag[];
        log_row(id: string): string;
        move(e?: Event | null): void;
        status(): null;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_bar extends $mol_view {
	}
	
}

//# sourceMappingURL=bar.view.tree.d.ts.map
declare namespace $ {

	type $mol_button_minor__hint_mol_paginator_1 = $mol_type_enforce<
		ReturnType< $mol_paginator['backward_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_mol_paginator_2 = $mol_type_enforce<
		ReturnType< $mol_paginator['backward'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_paginator_3 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_view__sub_mol_paginator_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_minor__hint_mol_paginator_5 = $mol_type_enforce<
		ReturnType< $mol_paginator['forward_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_mol_paginator_6 = $mol_type_enforce<
		ReturnType< $mol_paginator['forward'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_mol_paginator_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	export class $mol_paginator extends $mol_bar {
		backward_hint( ): string
		backward( next?: any ): any
		Backward_icon( ): $mol_icon_chevron_left
		Backward( ): $mol_button_minor
		value( next?: number ): number
		Value( ): $mol_view
		forward_hint( ): string
		forward( next?: any ): any
		Forward_icon( ): $mol_icon_chevron_right
		Forward( ): $mol_button_minor
		step( ): number
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=paginator.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Paginator UI component
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_paginator_demo
     */
    class $mol_paginator extends $.$mol_paginator {
        backward(event: Event): void;
        forward(event: Event): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	type __mol_search_jumper_1 = $mol_type_enforce<
		Parameters< $mol_search_jumper['forward'] >[0]
		,
		Parameters< ReturnType< $mol_search_jumper['Index'] >['forward'] >[0]
	>
	type __mol_search_jumper_2 = $mol_type_enforce<
		Parameters< $mol_search_jumper['backward'] >[0]
		,
		Parameters< ReturnType< $mol_search_jumper['Index'] >['backward'] >[0]
	>
	type $mol_hotkey__mod_shift_mol_search_jumper_3 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_hotkey['mod_shift'] >
	>
	type $mol_hotkey__key_mol_search_jumper_4 = $mol_type_enforce<
		({ 
			enter( next?: ReturnType< $mol_search_jumper['backward'] > ): ReturnType< $mol_search_jumper['backward'] >,
		}) 
		,
		ReturnType< $mol_hotkey['key'] >
	>
	type $mol_hotkey__key_mol_search_jumper_5 = $mol_type_enforce<
		({ 
			enter( next?: ReturnType< $mol_search_jumper['forward'] > ): ReturnType< $mol_search_jumper['forward'] >,
			escape( next?: ReturnType< $mol_search_jumper['escape'] > ): ReturnType< $mol_search_jumper['escape'] >,
		}) 
		,
		ReturnType< $mol_hotkey['key'] >
	>
	type $mol_paginator__value_mol_search_jumper_6 = $mol_type_enforce<
		ReturnType< $mol_search_jumper['index'] >
		,
		ReturnType< $mol_paginator['value'] >
	>
	export class $mol_search_jumper extends $mol_search {
		index( next?: number ): number
		forward( next?: ReturnType< ReturnType< $mol_search_jumper['Index'] >['forward'] > ): ReturnType< ReturnType< $mol_search_jumper['Index'] >['forward'] >
		backward( next?: ReturnType< ReturnType< $mol_search_jumper['Index'] >['backward'] > ): ReturnType< ReturnType< $mol_search_jumper['Index'] >['backward'] >
		Backward( ): $mol_hotkey
		escape( next?: any ): any
		Forward( ): $mol_hotkey
		Root( ): $mol_view
		Index( ): $mol_paginator
		plugins( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=jumper.view.tree.d.ts.map
declare namespace $.$$ {
    class $mol_search_jumper extends $.$mol_search_jumper {
        results(): $mol_view[][];
        index(next?: number): number;
        anchor_content(): ($.$mol_string | $mol_button_minor | $.$mol_paginator)[];
    }
}

declare namespace $ {

	type $mol_search_jumper__query_yuf_bug_search_1 = $mol_type_enforce<
		ReturnType< $yuf_bug_search['query'] >
		,
		ReturnType< $mol_search_jumper['query'] >
	>
	type $mol_search_jumper__hint_yuf_bug_search_2 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_search_jumper['hint'] >
	>
	type $mol_search_jumper__Root_yuf_bug_search_3 = $mol_type_enforce<
		ReturnType< $yuf_bug_search['Text'] >
		,
		ReturnType< $mol_search_jumper['Root'] >
	>
	type $mol_number__value_yuf_bug_search_4 = $mol_type_enforce<
		ReturnType< $yuf_bug_search['max_rows'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_row__sub_yuf_bug_search_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_row['sub'] >
	>
	type $mol_text__code_sidebar_showed_yuf_bug_search_6 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_text['code_sidebar_showed'] >
	>
	type $mol_text__highlight_yuf_bug_search_7 = $mol_type_enforce<
		ReturnType< $yuf_bug_search['query'] >
		,
		ReturnType< $mol_text['highlight'] >
	>
	type $mol_text__text_yuf_bug_search_8 = $mol_type_enforce<
		ReturnType< $yuf_bug_search['text'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_scroll__sub_yuf_bug_search_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_scroll['sub'] >
	>
	type $mol_view__sub_yuf_bug_search_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_bug_search extends $mol_example_small {
		query( next?: string ): string
		Jumper( ): $mol_search_jumper
		max_rows( next?: number ): number
		Max_rows( ): $mol_number
		Controls( ): $mol_row
		text( ): string
		Text( ): $mol_text
		Scroll( ): $mol_scroll
		Body( ): $mol_view
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=search.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_bug_search extends $.$yuf_bug_search {
        text(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_bug_catalog_flash extends $mol_example_small {
		Main( ): $yuf_bug_catalog_flash_catalog
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
	type $mol_button_major__sub_yuf_bug_catalog_flash_catalog_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_major['sub'] >
	>
	type $mol_button_major__click_yuf_bug_catalog_flash_catalog_2 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['last_event'] >
		,
		ReturnType< $mol_button_major['click'] >
	>
	type $mol_button_minor__sub_yuf_bug_catalog_flash_catalog_3 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_bug_catalog_flash_catalog_4 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['last_event2'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_hotkey__key_yuf_bug_catalog_flash_catalog_5 = $mol_type_enforce<
		({ 
			up( next?: ReturnType< $yuf_bug_catalog_flash_catalog['select_key'] > ): ReturnType< $yuf_bug_catalog_flash_catalog['select_key'] >,
			down( next?: ReturnType< $yuf_bug_catalog_flash_catalog['select_key'] > ): ReturnType< $yuf_bug_catalog_flash_catalog['select_key'] >,
			left( next?: ReturnType< $yuf_bug_catalog_flash_catalog['select_key'] > ): ReturnType< $yuf_bug_catalog_flash_catalog['select_key'] >,
			right( next?: ReturnType< $yuf_bug_catalog_flash_catalog['select_key'] > ): ReturnType< $yuf_bug_catalog_flash_catalog['select_key'] >,
		}) 
		,
		ReturnType< $mol_hotkey['key'] >
	>
	type $mol_list__item_height_min_yuf_bug_catalog_flash_catalog_6 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_list['item_height_min'] >
	>
	type $mol_list__Empty_yuf_bug_catalog_flash_catalog_7 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['Menu_links_empty'] >
		,
		ReturnType< $mol_list['Empty'] >
	>
	type $mol_list__rows_yuf_bug_catalog_flash_catalog_8 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['menu_links'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_page__title_yuf_bug_catalog_flash_catalog_9 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['menu_title'] >
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__Logo_yuf_bug_catalog_flash_catalog_10 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['Menu_logo'] >
		,
		ReturnType< $mol_page['Logo'] >
	>
	type $mol_page__tools_yuf_bug_catalog_flash_catalog_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__head_yuf_bug_catalog_flash_catalog_12 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['menu_head'] >
		,
		ReturnType< $mol_page['head'] >
	>
	type $mol_page__body_yuf_bug_catalog_flash_catalog_13 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['menu_body'] >
		,
		ReturnType< $mol_page['body'] >
	>
	type $mol_page__foot_yuf_bug_catalog_flash_catalog_14 = $mol_type_enforce<
		ReturnType< $yuf_bug_catalog_flash_catalog['menu_foot'] >
		,
		ReturnType< $mol_page['foot'] >
	>
	type $mol_page__plugins_yuf_bug_catalog_flash_catalog_15 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['plugins'] >
	>
	export class $yuf_bug_catalog_flash_catalog extends $mol_book2_catalog {
		last_event( next?: any ): any
		Shuffle( ): $mol_button_major
		last_event2( next?: any ): any
		Shuffle2( ): $mol_button_minor
		Menu_title( ): ReturnType< ReturnType< $yuf_bug_catalog_flash_catalog['Menu'] >['Title'] >
		Menu_tools( ): ReturnType< ReturnType< $yuf_bug_catalog_flash_catalog['Menu'] >['Tools'] >
		select_key( id: any, next?: any ): any
		Hotkey( ): $mol_hotkey
		title( ): string
		addon_tools( ): readonly(any)[]
		Menu_links( ): $mol_list
		Menu( ): $mol_page
	}
	
}

//# sourceMappingURL=flash.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_bug_catalog_flash_catalog extends $.$yuf_bug_catalog_flash_catalog {
        ids(): string[];
        ids_get(): string[];
        last_event2(e?: Event): any;
        body_scroll_top: (() => Promise<number>) & {};
        spread_ids(): string[];
        spread_title(id: string): string;
        select_key(key?: 'prev' | 'next'): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_lights_toggle extends $mol_check {
		Icon( ): $mol_icon_brightness_4
		hint( ): string
	}
	
}

//# sourceMappingURL=toggle.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_lights_toggle extends $.$yuf_lights_toggle {
        checked(next?: boolean): boolean;
    }
}

declare namespace $ {

	export class $mol_icon_content_duplicate extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=duplicate.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_content_save extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=save.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_content_save_all extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=all.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_download extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=download.view.tree.d.ts.map
/** @jsx $mol_jsx */
declare namespace $.$$ {
    /**
     * Button download file from uri() or a blob()
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_button_demo
     */
    class $mol_button_download extends $.$mol_button_download {
        uri(): string;
        click(): void;
    }
}

declare namespace $ {

	export class $mol_button_download extends $mol_button_minor {
		Icon( ): $mol_icon_download
		title( ): string
		blob( ): any
		uri( ): string
		file_name( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=download.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_button_close extends $mol_button_minor {
		Icon( ): $mol_icon_close
		hint( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=close.view.tree.d.ts.map
declare namespace $ {
    const $yuf_theme: Record<"accept" | "accent" | "back_soft" | "control_hover" | "decline", $mol_style_func<"var", unknown>>;
}

declare namespace $ {
}

declare namespace $ {

	export class $yuf_theme_plugin extends $mol_theme_auto {
		light( ): string
		dark( ): string
	}
	
}

//# sourceMappingURL=plugin.view.tree.d.ts.map
declare namespace $ {

	type $mol_textarea_edit__value_mol_textarea_1 = $mol_type_enforce<
		ReturnType< $mol_textarea['value'] >
		,
		ReturnType< $mol_textarea_edit['value'] >
	>
	type $mol_textarea_edit__hint_mol_textarea_2 = $mol_type_enforce<
		ReturnType< $mol_textarea['hint'] >
		,
		ReturnType< $mol_textarea_edit['hint'] >
	>
	type $mol_textarea_edit__enabled_mol_textarea_3 = $mol_type_enforce<
		ReturnType< $mol_textarea['enabled'] >
		,
		ReturnType< $mol_textarea_edit['enabled'] >
	>
	type $mol_textarea_edit__spellcheck_mol_textarea_4 = $mol_type_enforce<
		ReturnType< $mol_textarea['spellcheck'] >
		,
		ReturnType< $mol_textarea_edit['spellcheck'] >
	>
	type $mol_textarea_edit__length_max_mol_textarea_5 = $mol_type_enforce<
		ReturnType< $mol_textarea['length_max'] >
		,
		ReturnType< $mol_textarea_edit['length_max'] >
	>
	type $mol_textarea_edit__selection_mol_textarea_6 = $mol_type_enforce<
		ReturnType< $mol_textarea['selection'] >
		,
		ReturnType< $mol_textarea_edit['selection'] >
	>
	type $mol_textarea_edit__submit_mol_textarea_7 = $mol_type_enforce<
		ReturnType< $mol_textarea['submit'] >
		,
		ReturnType< $mol_textarea_edit['submit'] >
	>
	type $mol_textarea_edit__submit_with_ctrl_mol_textarea_8 = $mol_type_enforce<
		ReturnType< $mol_textarea['submit_with_ctrl'] >
		,
		ReturnType< $mol_textarea_edit['submit_with_ctrl'] >
	>
	type $mol_text_code__text_mol_textarea_9 = $mol_type_enforce<
		ReturnType< $mol_textarea['value'] >
		,
		ReturnType< $mol_text_code['text'] >
	>
	type $mol_text_code__render_visible_only_mol_textarea_10 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_text_code['render_visible_only'] >
	>
	type $mol_text_code__row_numb_mol_textarea_11 = $mol_type_enforce<
		ReturnType< $mol_textarea['row_numb'] >
		,
		ReturnType< $mol_text_code['row_numb'] >
	>
	type $mol_text_code__sidebar_showed_mol_textarea_12 = $mol_type_enforce<
		ReturnType< $mol_textarea['sidebar_showed'] >
		,
		ReturnType< $mol_text_code['sidebar_showed'] >
	>
	type $mol_text_code__highlight_mol_textarea_13 = $mol_type_enforce<
		ReturnType< $mol_textarea['highlight'] >
		,
		ReturnType< $mol_text_code['highlight'] >
	>
	type $mol_text_code__syntax_mol_textarea_14 = $mol_type_enforce<
		ReturnType< $mol_textarea['syntax'] >
		,
		ReturnType< $mol_text_code['syntax'] >
	>
	export class $mol_textarea extends $mol_stack {
		clickable( next?: boolean ): boolean
		sidebar_showed( ): boolean
		press( next?: any ): any
		hover( next?: any ): any
		value( next?: string ): string
		hint( ): string
		enabled( ): boolean
		spellcheck( ): boolean
		length_max( ): number
		selection( next?: readonly(number)[] ): readonly(number)[]
		bring( ): ReturnType< ReturnType< $mol_textarea['Edit'] >['bring'] >
		submit( next?: any ): any
		submit_with_ctrl( ): boolean
		Edit( ): $mol_textarea_edit
		row_numb( id: any): number
		highlight( ): string
		syntax( ): $mol_syntax2
		View( ): $mol_text_code
		attr( ): ({ 
			'mol_textarea_clickable': ReturnType< $mol_textarea['clickable'] >,
			'mol_textarea_sidebar_showed': ReturnType< $mol_textarea['sidebar_showed'] >,
		})  & ReturnType< $mol_stack['attr'] >
		event( ): ({ 
			keydown( next?: ReturnType< $mol_textarea['press'] > ): ReturnType< $mol_textarea['press'] >,
			pointermove( next?: ReturnType< $mol_textarea['hover'] > ): ReturnType< $mol_textarea['hover'] >,
		}) 
		sub( ): readonly(any)[]
		symbols_alt( ): Record<string, string>
		symbols_alt_ctrl( ): Record<string, string>
		symbols_alt_shift( ): Record<string, string>
	}
	
	export class $mol_textarea_edit extends $mol_string {
		dom_name( ): string
		enter( ): string
		field( ): ({ 
			'scrollTop': number,
		})  & ReturnType< $mol_string['field'] >
	}
	
}

//# sourceMappingURL=textarea.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * An input field for entering multiline text.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_textarea_demo
     */
    class $mol_textarea extends $.$mol_textarea {
        indent_inc(): void;
        indent_dec(): void;
        symbol_insert(event: KeyboardEvent): void;
        clickable(next?: boolean): boolean;
        hover(event: PointerEvent): void;
        press(event: KeyboardEvent): void;
        row_numb(index: number): number;
        syntax(): $mol_syntax2<{
            'code-indent': RegExp;
            'code-docs': RegExp;
            'code-comment-block': RegExp;
            'code-link': RegExp;
            'code-comment-inline': RegExp;
            'code-string': RegExp;
            'code-number': RegExp;
            'code-call': RegExp;
            'code-sexpr': RegExp;
            'code-field': RegExp;
            'code-keyword': RegExp;
            'code-global': RegExp;
            'code-word': RegExp;
            'code-decorator': RegExp;
            'code-tag': RegExp;
            'code-punctuation': RegExp;
        }>;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $yuf_textarea extends $mol_textarea {
	}
	
}

//# sourceMappingURL=textarea.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_textarea__hint_yuf_localizer_settings_form_1 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['app_url_hint'] >
		,
		ReturnType< $yuf_textarea['hint'] >
	>
	type $yuf_textarea__value_yuf_localizer_settings_form_2 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['projects_urls_str'] >
		,
		ReturnType< $yuf_textarea['value'] >
	>
	type $mol_form_field__name_yuf_localizer_settings_form_3 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['app_url_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_localizer_settings_form_4 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['App_url'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_string__hint_yuf_localizer_settings_form_5 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['langs_hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__value_yuf_localizer_settings_form_6 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['langs_available_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__name_yuf_localizer_settings_form_7 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['langs_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_localizer_settings_form_8 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['Langs'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_textarea__hint_yuf_localizer_settings_form_9 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['locales_data_hint'] >
		,
		ReturnType< $yuf_textarea['hint'] >
	>
	type $yuf_textarea__value_yuf_localizer_settings_form_10 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['locales_str'] >
		,
		ReturnType< $yuf_textarea['value'] >
	>
	type $mol_form_field__name_yuf_localizer_settings_form_11 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['locales_data_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_localizer_settings_form_12 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_form['Locales_data'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	export class $yuf_localizer_settings_form extends $mol_form {
		app_url_name( ): string
		app_url_hint( ): string
		projects_urls_str( next?: string ): string
		App_url( ): $yuf_textarea
		App_url_field( ): $mol_form_field
		langs_name( ): string
		langs_hint( ): string
		langs_available_str( next?: string ): string
		Langs( ): $mol_string
		Langs_field( ): $mol_form_field
		locales_data_name( ): string
		locales_data_hint( ): string
		locales_str( next?: string ): string
		Locales_data( ): $yuf_textarea
		Locales_data_field( ): $mol_form_field
		buttons( ): readonly(any)[]
		locales( next?: Record<string, any> ): Record<string, any>
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_localizer_settings_form extends $.$yuf_localizer_settings_form {
        locales_str(next?: string): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
    let $yuf_theme_gap: Record<"round_s" | "page_s" | "page_m" | "page_l" | "page_xl", $mol_style_func<"var", unknown>>;
}

declare namespace $ {
}

declare namespace $ {

	type $yuf_localizer_settings_form__projects_urls_str_yuf_localizer_settings_page_1 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_page['projects_urls_str'] >
		,
		ReturnType< $yuf_localizer_settings_form['projects_urls_str'] >
	>
	type $yuf_localizer_settings_form__langs_available_str_yuf_localizer_settings_page_2 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_page['langs_available_str'] >
		,
		ReturnType< $yuf_localizer_settings_form['langs_available_str'] >
	>
	type $yuf_localizer_settings_form__locales_yuf_localizer_settings_page_3 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_page['locales'] >
		,
		ReturnType< $yuf_localizer_settings_form['locales'] >
	>
	type $yuf_localizer_settings_page_tools__4 = $mol_type_enforce<
		ReturnType< $yuf_localizer_settings_page['addon_tools'] >[number]
		,
		$mol_view
	>
	export class $yuf_localizer_settings_page extends $mol_page {
		addon_tools( ): readonly($mol_view)[]
		projects_urls_str( next?: string ): string
		langs_available_str( next?: string ): string
		locales( next?: Record<string, any> ): Record<string, any>
		Form( ): $yuf_localizer_settings_form
		title( ): string
		tools( ): readonly($mol_view)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {
    function $yuf_dict_degrease<Val>(dict: Record<PropertyKey, Val | null | undefined>): Record<PropertyKey, Val>;
}

declare namespace $ {
    type $mol_data_value<Input = any, Output = any> = (val: Input) => Output;
}

declare namespace $ {
    function $mol_data_setup<Value extends $mol_data_value, Config = never>(value: Value, config: Config): Value & {
        config: Config;
        Value: ReturnType<Value>;
    };
}

declare namespace $ {
    class $mol_data_error extends $mol_error_mix {
    }
}

declare namespace $ {
    /**
     * Checks for dictionary which maps strings to given runtype and returns expected type.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_dict_demo
     */
    function $mol_data_dict<Sub extends $mol_data_value>(sub: Sub): ((val: Readonly<Record<string, ReturnType<Sub>>>) => Readonly<Record<string, ReturnType<Sub>>>) & {
        config: Sub;
        Value: Readonly<Record<string, ReturnType<Sub>>>;
    };
}

declare namespace $ {
    /**
     * Checks for string and returns string type.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_string_demo
     */
    let $mol_data_string: (val: string) => string;
}

declare namespace $ {
    type Constructor = new (...args: any) => any;
    export const factory_caches: WeakMap<typeof $, WeakMap<Constructor, Constructor>>;
    export let $mol_static: typeof $ & (<Value extends Constructor>(constructor: Value) => Value);
    export {};
}

declare namespace $ {
    class $yuf_localizer_key_model extends $mol_object {
        id(): string;
        text_actual(): null | string;
        text_main(): null | string;
        text_stored(next?: string | null): string;
        protected text_push_serial: ((next: string | null) => Promise<string>) & {};
        protected text_push(next: string | null): string;
        text(next?: string | null): string;
        is_changed(): boolean | "";
        is_new(): boolean;
        is_not_used(): boolean;
    }
}

declare namespace $ {
    type $yuf_localizer_file_model_filter_type = '' | 'is_new' | 'is_not_used' | 'empty' | 'changed';
    class $yuf_localizer_file_model extends $mol_object {
        url(): string;
        id(): string;
        main(): null | $yuf_localizer_file_model;
        data(next?: null | Record<string, string | null>): Record<string, string | null>;
        data_own(key: 'changed' | 'whole'): Record<string, string | null>;
        protected fetcher(): typeof $mol_fetch;
        actual(): Readonly<Record<string, string>>;
        data_cut_equal_actual(): null;
        data_cut_equal_actual_once(): null;
        keys(): string[];
        keys_filtered(params: {
            keys_filter?: $yuf_localizer_file_model_filter_type;
            mode?: null | 'dupes';
        }): string[];
        keys_changed(): string[];
        protected key_text(key: string, next?: string | null): string;
        item(id: string): $yuf_localizer_key_model;
    }
}

declare namespace $ {
    class $yuf_localizer_project_model extends $mol_object {
        url(): string;
        lang_template(): string;
        lang_main(): string;
        protected lang_url(lang: string): string;
        protected model_main(): $yuf_localizer_file_model;
        data(next?: Record<string, Record<string, string> | null> | null): Record<string, Record<string, string> | null>;
        protected lang_data(lang: string, next?: Record<string, string | null> | null): Record<string, string>;
        file(lang: string): $yuf_localizer_file_model;
    }
}

declare namespace $ {
    class $yuf_localizer_project_store extends $mol_object {
        static locales(next?: Record<string, Record<string, string>> | null): Record<string, Record<string, string>>;
        locales(next?: Record<string, Record<string, string>> | null): Record<string, Record<string, string>>;
        locales_patchable(next?: Record<string, Record<string, string> | null> | null): Record<string, Record<string, string>>;
        project(url: string): $yuf_localizer_project_model;
    }
}

declare namespace $ {

	export class $mol_icon_refresh extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=refresh.view.tree.d.ts.map
declare namespace $ {

	type __yuf_localizer_key_form_1 = $mol_type_enforce<
		Parameters< $yuf_localizer_key_form['text'] >[0]
		,
		Parameters< ReturnType< $yuf_localizer_key_form['model'] >['text'] >[0]
	>
	type $mol_button_minor__sub_yuf_localizer_key_form_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__hint_yuf_localizer_key_form_3 = $mol_type_enforce<
		ReturnType< $yuf_localizer_key_form['reset_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_yuf_localizer_key_form_4 = $mol_type_enforce<
		ReturnType< $yuf_localizer_key_form['reset'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_string__enabled_yuf_localizer_key_form_5 = $mol_type_enforce<
		ReturnType< $yuf_localizer_key_form['text_edit_enabled'] >
		,
		ReturnType< $mol_string['enabled'] >
	>
	type $mol_string__value_yuf_localizer_key_form_6 = $mol_type_enforce<
		ReturnType< $yuf_localizer_key_form['text'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $yuf_localizer_key_form_field__name_yuf_localizer_key_form_7 = $mol_type_enforce<
		ReturnType< $yuf_localizer_key_form['text_name'] >
		,
		ReturnType< $yuf_localizer_key_form_field['name'] >
	>
	type $yuf_localizer_key_form_field__reset_content_yuf_localizer_key_form_8 = $mol_type_enforce<
		ReturnType< $yuf_localizer_key_form['reset_content'] >
		,
		ReturnType< $yuf_localizer_key_form_field['reset_content'] >
	>
	type $yuf_localizer_key_form_field__control_yuf_localizer_key_form_9 = $mol_type_enforce<
		ReturnType< $yuf_localizer_key_form['Text'] >
		,
		ReturnType< $yuf_localizer_key_form_field['control'] >
	>
	export class $yuf_localizer_key_form extends $mol_form {
		title( ): ReturnType< ReturnType< $yuf_localizer_key_form['model'] >['id'] >
		text( next?: ReturnType< ReturnType< $yuf_localizer_key_form['model'] >['text'] > ): ReturnType< ReturnType< $yuf_localizer_key_form['model'] >['text'] >
		is_new( ): ReturnType< ReturnType< $yuf_localizer_key_form['model'] >['is_new'] >
		is_not_used( ): ReturnType< ReturnType< $yuf_localizer_key_form['model'] >['is_not_used'] >
		text_actual( ): ReturnType< ReturnType< $yuf_localizer_key_form['model'] >['text_actual'] >
		lang_code( ): string
		text_name( ): ReturnType< $yuf_localizer_key_form['lang_code'] >
		Reset_icon( ): $mol_icon_refresh
		reset_hint( ): string
		reset( next?: any ): any
		Reset( ): $mol_button_minor
		reset_content( ): readonly($mol_view)[]
		text_edit_enabled( ): boolean
		Text( ): $mol_string
		Text_field( ): $yuf_localizer_key_form_field
		is_new_text( ): string
		is_not_used_text( ): string
		model( ): $yuf_localizer_key_model
		autofocus( ): boolean
		rows( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
	export class $yuf_localizer_key_form_field extends $mol_form_field {
		reset_content( ): readonly($mol_view)[]
		label( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_localizer_key_form extends $.$yuf_localizer_key_form {
        text_name(): string;
        text_edit_enabled(): boolean;
        reset(): void;
        reset_hint(): string;
        reset_content(): readonly $mol_view[];
        focus_first(): $mol_after_frame | null;
        protected text_bring: (() => Promise<void>) & {};
        auto(): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_localizer_key_form__model_yuf_localizer_page_1 = $mol_type_enforce<
		ReturnType< $yuf_localizer_page['locale_by_lang_code'] >
		,
		ReturnType< $yuf_localizer_key_form['model'] >
	>
	type $yuf_localizer_key_form__autofocus_yuf_localizer_page_2 = $mol_type_enforce<
		ReturnType< $yuf_localizer_page['autofocus'] >
		,
		ReturnType< $yuf_localizer_key_form['autofocus'] >
	>
	type $yuf_localizer_key_form__lang_code_yuf_localizer_page_3 = $mol_type_enforce<
		ReturnType< $yuf_localizer_page['lang_code_id'] >
		,
		ReturnType< $yuf_localizer_key_form['lang_code'] >
	>
	type $yuf_localizer_page_tools__4 = $mol_type_enforce<
		ReturnType< $yuf_localizer_page['addon_tools'] >[number]
		,
		$mol_view_content
	>
	export class $yuf_localizer_page extends $mol_page {
		locale_key( ): string
		addon_tools( ): readonly($mol_view_content)[]
		locale_by_lang_code( id: any): $yuf_localizer_key_model
		autofocus( id: any): boolean
		lang_code_id( id: any): string
		Form( id: any): $yuf_localizer_key_form
		forms( ): readonly($mol_view)[]
		lang_code( ): string
		langs_available( ): readonly(string)[]
		project( ): $yuf_localizer_project_model | null
		title( ): ReturnType< $yuf_localizer_page['locale_key'] >
		tools( ): readonly($mol_view_content)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_localizer_page extends $.$yuf_localizer_page {
        langs(): string[];
        forms(): $.$yuf_localizer_key_form[];
        locale_by_lang_code(lang_code: string): $yuf_localizer_key_model;
        lang_code_id(lang_code: string): string;
        autofocus(lang_code: string): boolean;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_select__Trigger_icon_yuf_localizer_catalog_1 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_select['Trigger_icon'] >
	>
	type $mol_select__hint_yuf_localizer_catalog_2 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['selected_project_hint'] >
		,
		ReturnType< $mol_select['hint'] >
	>
	type $mol_select__options_yuf_localizer_catalog_3 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['projects_urls'] >
		,
		ReturnType< $mol_select['options'] >
	>
	type $mol_select__value_yuf_localizer_catalog_4 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['project_url'] >
		,
		ReturnType< $mol_select['value'] >
	>
	type $yuf_lights_toggle__hint_yuf_localizer_catalog_5 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['version'] >
		,
		ReturnType< $yuf_lights_toggle['hint'] >
	>
	type $mol_check_icon__Icon_yuf_localizer_catalog_6 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['Settings_icon'] >
		,
		ReturnType< $mol_check_icon['Icon'] >
	>
	type $mol_check_icon__hint_yuf_localizer_catalog_7 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['settings_check_hint'] >
		,
		ReturnType< $mol_check_icon['hint'] >
	>
	type $mol_check_icon__checked_yuf_localizer_catalog_8 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['settings_checked'] >
		,
		ReturnType< $mol_check_icon['checked'] >
	>
	type $mol_view__sub_yuf_localizer_catalog_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_select__hint_yuf_localizer_catalog_10 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['selected_lang_hint'] >
		,
		ReturnType< $mol_select['hint'] >
	>
	type $mol_select__dictionary_yuf_localizer_catalog_11 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['langs_available_dict'] >
		,
		ReturnType< $mol_select['dictionary'] >
	>
	type $mol_select__value_yuf_localizer_catalog_12 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['lang_code'] >
		,
		ReturnType< $mol_select['value'] >
	>
	type $mol_select__hint_yuf_localizer_catalog_13 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['key_filter_hint'] >
		,
		ReturnType< $mol_select['hint'] >
	>
	type $mol_select__Filter_yuf_localizer_catalog_14 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_select['Filter'] >
	>
	type $mol_select__dictionary_yuf_localizer_catalog_15 = $mol_type_enforce<
		({ 
			'': ReturnType< $yuf_localizer_catalog['all_msg'] >,
			'is_new': ReturnType< $yuf_localizer_catalog['is_new_msg'] >,
			'empty': ReturnType< $yuf_localizer_catalog['empty_msg'] >,
			'changed': ReturnType< $yuf_localizer_catalog['changed_msg'] >,
			'is_not_used': ReturnType< $yuf_localizer_catalog['is_not_used_msg'] >,
		}) 
		,
		ReturnType< $mol_select['dictionary'] >
	>
	type $mol_select__value_yuf_localizer_catalog_16 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['keys_filter'] >
		,
		ReturnType< $mol_select['value'] >
	>
	type $mol_check_icon__Icon_yuf_localizer_catalog_17 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['Dupes_icon'] >
		,
		ReturnType< $mol_check_icon['Icon'] >
	>
	type $mol_check_icon__hint_yuf_localizer_catalog_18 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['dupes_hint'] >
		,
		ReturnType< $mol_check_icon['hint'] >
	>
	type $mol_check_icon__checked_yuf_localizer_catalog_19 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['dupes_only'] >
		,
		ReturnType< $mol_check_icon['checked'] >
	>
	type $mol_button_download__blob_yuf_localizer_catalog_20 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_file_blob'] >
		,
		ReturnType< $mol_button_download['blob'] >
	>
	type $mol_button_download__enabled_yuf_localizer_catalog_21 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['diff_to_clipboard_enabled'] >
		,
		ReturnType< $mol_button_download['enabled'] >
	>
	type $mol_button_download__file_name_yuf_localizer_catalog_22 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_file_all_name'] >
		,
		ReturnType< $mol_button_download['file_name'] >
	>
	type $mol_button_download__title_yuf_localizer_catalog_23 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_file_all_hint'] >
		,
		ReturnType< $mol_button_download['title'] >
	>
	type $mol_button_copy__title_yuf_localizer_catalog_24 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_copypaste_all_hint'] >
		,
		ReturnType< $mol_button_copy['title'] >
	>
	type $mol_button_copy__enabled_yuf_localizer_catalog_25 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['diff_to_clipboard_enabled'] >
		,
		ReturnType< $mol_button_copy['enabled'] >
	>
	type $mol_button_copy__text_yuf_localizer_catalog_26 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_file_json'] >
		,
		ReturnType< $mol_button_copy['text'] >
	>
	type $mol_button_download__blob_yuf_localizer_catalog_27 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_file_blob'] >
		,
		ReturnType< $mol_button_download['blob'] >
	>
	type $mol_button_download__file_name_yuf_localizer_catalog_28 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_file_whole_name'] >
		,
		ReturnType< $mol_button_download['file_name'] >
	>
	type $mol_button_download__title_yuf_localizer_catalog_29 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_file_whole_hint'] >
		,
		ReturnType< $mol_button_download['title'] >
	>
	type $mol_button_copy__title_yuf_localizer_catalog_30 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_copypaste_hint'] >
		,
		ReturnType< $mol_button_copy['title'] >
	>
	type $mol_button_copy__text_yuf_localizer_catalog_31 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_file_json'] >
		,
		ReturnType< $mol_button_copy['text'] >
	>
	type $mol_list__rows_yuf_localizer_catalog_32 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_pick__hint_yuf_localizer_catalog_33 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['save_hint'] >
		,
		ReturnType< $mol_pick['hint'] >
	>
	type $mol_pick__trigger_content_yuf_localizer_catalog_34 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_pick['trigger_content'] >
	>
	type $mol_pick__bubble_content_yuf_localizer_catalog_35 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_pick['bubble_content'] >
	>
	type $mol_text__text_yuf_localizer_catalog_36 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['description'] >
		,
		ReturnType< $mol_text['text'] >
	>
	type $mol_page__title_yuf_localizer_catalog_37 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['description_title'] >
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__body_yuf_localizer_catalog_38 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['body'] >
	>
	type $yuf_button_close__click_yuf_localizer_catalog_39 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['settings_close'] >
		,
		ReturnType< $yuf_button_close['click'] >
	>
	type __yuf_localizer_catalog_40 = $mol_type_enforce<
		Parameters< $yuf_localizer_catalog['locales'] >[0]
		,
		Parameters< ReturnType< $yuf_localizer_catalog['projects'] >['locales'] >[0]
	>
	type $mol_hotkey__key_yuf_localizer_catalog_41 = $mol_type_enforce<
		({ 
			up( next?: ReturnType< $yuf_localizer_catalog['select_key'] > ): ReturnType< $yuf_localizer_catalog['select_key'] >,
			down( next?: ReturnType< $yuf_localizer_catalog['select_key'] > ): ReturnType< $yuf_localizer_catalog['select_key'] >,
			left( next?: ReturnType< $yuf_localizer_catalog['select_key'] > ): ReturnType< $yuf_localizer_catalog['select_key'] >,
			right( next?: ReturnType< $yuf_localizer_catalog['select_key'] > ): ReturnType< $yuf_localizer_catalog['select_key'] >,
		}) 
		,
		ReturnType< $mol_hotkey['key'] >
	>
	type $yuf_localizer_settings_page__addon_tools_yuf_localizer_catalog_42 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_localizer_settings_page['addon_tools'] >
	>
	type $yuf_localizer_settings_page__projects_urls_str_yuf_localizer_catalog_43 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['val_str'] >
		,
		ReturnType< $yuf_localizer_settings_page['projects_urls_str'] >
	>
	type $yuf_localizer_settings_page__langs_available_str_yuf_localizer_catalog_44 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['val_str'] >
		,
		ReturnType< $yuf_localizer_settings_page['langs_available_str'] >
	>
	type $yuf_localizer_settings_page__locales_yuf_localizer_catalog_45 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locales'] >
		,
		ReturnType< $yuf_localizer_settings_page['locales'] >
	>
	type $yuf_localizer_page__locale_key_yuf_localizer_catalog_46 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['locale_key'] >
		,
		ReturnType< $yuf_localizer_page['locale_key'] >
	>
	type $yuf_localizer_page__langs_available_yuf_localizer_catalog_47 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['langs_available'] >
		,
		ReturnType< $yuf_localizer_page['langs_available'] >
	>
	type $yuf_localizer_page__lang_code_yuf_localizer_catalog_48 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['lang_code'] >
		,
		ReturnType< $yuf_localizer_page['lang_code'] >
	>
	type $yuf_localizer_page__project_yuf_localizer_catalog_49 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['project'] >
		,
		ReturnType< $yuf_localizer_page['project'] >
	>
	type $yuf_localizer_page__addon_tools_yuf_localizer_catalog_50 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_localizer_page['addon_tools'] >
	>
	type $yuf_link__arg_yuf_localizer_catalog_51 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['arg'] >
		,
		ReturnType< $yuf_link['arg'] >
	>
	type $yuf_link__default_yuf_localizer_catalog_52 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['menu_link_default'] >
		,
		ReturnType< $yuf_link['default'] >
	>
	type $yuf_link__hint_yuf_localizer_catalog_53 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['menu_link_hint'] >
		,
		ReturnType< $yuf_link['hint'] >
	>
	type $yuf_link__content_yuf_localizer_catalog_54 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['menu_link_content'] >
		,
		ReturnType< $yuf_link['content'] >
	>
	type $mol_view__sub_yuf_localizer_catalog_55 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['empty_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_page__title_yuf_localizer_catalog_56 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['menu_title'] >
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__Logo_yuf_localizer_catalog_57 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['Menu_logo'] >
		,
		ReturnType< $mol_page['Logo'] >
	>
	type $mol_page__tools_yuf_localizer_catalog_58 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__head_yuf_localizer_catalog_59 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['menu_head'] >
		,
		ReturnType< $mol_page['head'] >
	>
	type $mol_page__body_yuf_localizer_catalog_60 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['menu_body'] >
		,
		ReturnType< $mol_page['body'] >
	>
	type $mol_page__foot_yuf_localizer_catalog_61 = $mol_type_enforce<
		ReturnType< $yuf_localizer_catalog['menu_foot'] >
		,
		ReturnType< $mol_page['foot'] >
	>
	type $mol_page__plugins_yuf_localizer_catalog_62 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['plugins'] >
	>
	export class $yuf_localizer_catalog extends $yuf_catalog {
		selected_project_hint( ): string
		projects_urls( ): readonly(string)[]
		project_url( next?: string ): string
		Selected_project( ): $mol_select
		version( ): string
		Lights( ): $yuf_lights_toggle
		Settings_icon( ): $mol_icon_settings
		settings_check_hint( ): string
		settings_checked( next?: boolean ): boolean
		Settings_check( ): $mol_check_icon
		Foot_tools( ): $mol_view
		selected_lang_hint( ): string
		langs_available_dict( ): Record<string, string>
		lang_code( next?: string ): string
		Selected_lang( ): $mol_select
		key_filter_hint( ): string
		all_msg( ): string
		is_new_msg( ): string
		empty_msg( ): string
		changed_msg( ): string
		is_not_used_msg( ): string
		keys_filter( next?: string ): string
		Keys_filter( ): $mol_select
		Dupes_icon( ): $mol_icon_content_duplicate
		dupes_hint( ): string
		dupes_only( next?: boolean ): boolean
		Dupes( ): $mol_check_icon
		save_hint( ): string
		Save_trigger_icon( ): $mol_icon_content_save_all
		diff_to_clipboard_enabled( ): boolean
		locale_file_all_name_tpl( ): string
		locale_file_all_name( ): ReturnType< $yuf_localizer_catalog['locale_file_all_name_tpl'] >
		locale_file_all_hint( ): string
		Locale_file_all_download( ): $mol_button_download
		locale_copypaste_all_hint( ): string
		Locale_copypaste_all( ): $mol_button_copy
		locale_file_blob( id: any): Blob | null
		locale_file_whole_name_tpl( ): string
		locale_file_whole_name( ): ReturnType< $yuf_localizer_catalog['locale_file_whole_name_tpl'] >
		locale_file_whole_hint( ): string
		Locale_file_whole_download( ): $mol_button_download
		locale_copypaste_hint( ): string
		locale_file_json( id: any): string
		Locale_copypaste( ): $mol_button_copy
		Save_content( ): $mol_list
		Save( ): $mol_pick
		Close( ): $mol_view | null
		description_title( ): string
		description( ): string
		Description_list( ): $mol_text
		Description_page( ): $mol_page
		settings_close( next?: any ): any
		Settings_close( ): $yuf_button_close
		val_str( id: any, next?: string ): string
		locales( next?: ReturnType< ReturnType< $yuf_localizer_catalog['projects'] >['locales'] > ): ReturnType< ReturnType< $yuf_localizer_catalog['projects'] >['locales'] >
		locale_key( id: any): string
		project( ): $yuf_localizer_project_model | null
		setup_needed( ): string
		not_found_keys( ): string
		empty_content( ): readonly($mol_view_content)[]
		Menu_title( ): ReturnType< ReturnType< $yuf_localizer_catalog['Menu'] >['Title'] >
		Menu_tools( ): ReturnType< ReturnType< $yuf_localizer_catalog['Menu'] >['Tools'] >
		select_key( id: any, next?: any ): any
		Hotkey( ): $mol_hotkey
		Theme( ): $yuf_theme_plugin
		menu_title( ): string
		param_prefix( ): string
		param_suffix( ): string
		menu_foot( ): readonly(any)[]
		langs_available( ): readonly(string)[]
		menu_tools( ): readonly($mol_view)[]
		placeholders( ): readonly(any)[]
		Settings( ): $yuf_localizer_settings_page
		projects( ): $yuf_localizer_project_store
		Spread( id: any): $yuf_localizer_page
		Menu_link( id: any): $yuf_link
		item_theme_not_used( ): string
		item_theme_new( ): string
		item_theme_changed( ): string
		Menu_links_empty( ): $mol_view
		Menu( ): $mol_page
	}
	
	export class $yuf_localizer_catalog_link extends $yuf_link {
		unselectable( ): boolean
	}
	
}

//# sourceMappingURL=catalog.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_localizer_catalog extends $.$yuf_localizer_catalog {
        val_str<Val extends string>(key: string, next?: Val | null): "" | Val;
        param(): string;
        lang_code(next?: string): string;
        project_url(next?: string | null): string;
        mode(next?: 'dupes' | null): "dupes" | null;
        dupes_only(next?: boolean): boolean;
        keys_filter(next?: $yuf_localizer_file_model_filter_type): $yuf_localizer_file_model_filter_type;
        projects_urls(): string[];
        lang_main(): string;
        langs_available_dict(): {
            [k: string]: string;
        };
        langs_available(): string[];
        project(): $yuf_localizer_project_model | null;
        lang(): $yuf_localizer_file_model | null | undefined;
        empty_content(): string[];
        settings_checked_default(): boolean;
        settings_checked(next?: boolean): boolean;
        pages(): readonly any[];
        locale_key(key: string): string;
        spread_ids(): string[];
        select_key(key?: 'prev' | 'next', e?: Event): null | undefined;
        auto(): any;
        subscroll(): $mol_after_frame;
        protected ensure_item: ((item: $mol_view) => Promise<void>) & {};
        settings_close(): boolean;
        diff_to_clipboard_enabled(): boolean;
        placeholders(): readonly any[];
        spread_title(key: string): string;
        project_name_normalized(str: string): string;
        locale_file_all_name(): string;
        locale_file_whole_name(): string;
        locale_file_json(key: 'all' | 'changed' | 'whole'): string;
        locale_file_blob(key: Parameters<typeof this.locale_file_json>[0]): Blob;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_localizer_demo extends $mol_example_large {
		Localizer( ): $yuf_localizer_catalog
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_localizer_demo extends $.$yuf_localizer_demo {
    }
}

declare namespace $ {
}

declare namespace $ {

	type $yuf_locale_switch_langs__1 = $mol_type_enforce<
		`en`
		,
		string
	>
	export class $yuf_locale_switch extends $mol_select {
		lang( next?: string ): string
		Filter( ): any
		langs( ): readonly(string)[]
		value( next?: ReturnType< $yuf_locale_switch['lang'] > ): ReturnType< $yuf_locale_switch['lang'] >
	}
	
}

//# sourceMappingURL=switch.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_locale_switch extends $.$yuf_locale_switch {
        lang(next?: string): string;
        dictionary(next?: Record<string, string>): Record<string, string>;
    }
}

declare namespace $ {

	type $mol_view__sub_yuf_catalog_app_1 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['foot_first_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_lights_toggle__hint_yuf_catalog_app_2 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['version'] >
		,
		ReturnType< $yuf_lights_toggle['hint'] >
	>
	type $yuf_catalog_app_foot_second_content__3 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['foot_second_post'] >[number]
		,
		$mol_view
	>
	type $mol_view__sub_yuf_catalog_app_4 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['foot_second_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_minor__sub_yuf_catalog_app_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_catalog_app_6 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['logout_click'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $yuf_catalog_app_menu_links_authorized__7 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['menu_links'] >[number]
		,
		$mol_view
	>
	type $mol_page__Logo_yuf_catalog_app_8 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['Menu_logo'] >
		,
		ReturnType< $mol_page['Logo'] >
	>
	type $mol_page__title_yuf_catalog_app_9 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['login_title'] >
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__body_yuf_catalog_app_10 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['login_body'] >
		,
		ReturnType< $mol_page['body'] >
	>
	type $mol_page__foot_yuf_catalog_app_11 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['menu_foot_public'] >
		,
		ReturnType< $mol_page['foot'] >
	>
	type $yuf_catalog_app_menu_foot__12 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['menu_foot_public'] >[number]
		,
		$mol_view
	>
	type $mol_list__Empty_yuf_catalog_app_13 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['Menu_links_empty'] >
		,
		ReturnType< $mol_list['Empty'] >
	>
	type $yuf_catalog_app_Menu_links__15 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['menu_links_no_authorized'] >[number]
		,
		$mol_view
	>
	type $yuf_catalog_app_Menu_links__16 = $mol_type_enforce<
		ReturnType< $yuf_catalog_app['menu_links_authorized'] >[number]
		,
		$mol_view
	>
	type $mol_list__rows_yuf_catalog_app_14 = $mol_type_enforce<
		readonly($mol_view)[]
		,
		ReturnType< $mol_list['rows'] >
	>
	export class $yuf_catalog_app extends $yuf_catalog {
		Placeholder_no_authorized( ): $mol_view
		login_title( ): string
		login_body( ): readonly($mol_view)[]
		foot_first_content( ): readonly($mol_view)[]
		Foot_first( ): $mol_view
		version( ): string
		Lights( ): $yuf_lights_toggle
		Locale_switch( ): $yuf_locale_switch
		foot_second_post( ): readonly($mol_view)[]
		foot_second_content( ): readonly($mol_view)[]
		Foot_second( ): $mol_view
		menu_foot_public( ): readonly($mol_view)[]
		menu_links_no_authorized( ): readonly($mol_view)[]
		log_out_title( ): string
		logout_click( next?: any ): any
		Log_out( ): $mol_button_minor
		menu_links_authorized( ): readonly($mol_view)[]
		Theme( ): $yuf_theme_plugin
		logged( next?: boolean ): boolean
		logout( next?: any ): any
		enter( next?: any ): any
		placeholders_page( ): readonly($mol_view)[]
		placeholders_no_authorized( ): readonly($mol_view)[]
		Login( ): $mol_page
		menu_foot( ): readonly($mol_view)[]
		Menu_links( ): $mol_list
		menu_filter_enabled( ): boolean
		plugins( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=app.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_catalog_app extends $.$yuf_catalog_app {
        pages(): readonly any[];
        menu_links_authorized(): readonly $mol_view[];
        menu_links_no_authorized(): readonly $mol_view[];
        logout_click(e?: Event): void;
        placeholders(): readonly $mol_view[];
        login_title(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
    class $yuf_ws_socket extends $mol_object {
        readonly id: string;
        protected _native: WebSocket | null;
        url_debug(): string | null;
        url(): string;
        protocols(): string[];
        native(): WebSocket;
        send(data: Parameters<WebSocket['send']>[0]): void;
        get readyState(): 0 | 1 | 2 | 3;
        onerror(error: Event): void;
        onclose(error: CloseEvent): void;
        onmessage(e: MessageEvent): void;
        onopen(): void;
        destructor(): void;
    }
}

declare namespace $ {
    const $yuf_ws_code: {
        readonly 1000: "Normal closure";
        readonly 1001: "Going away";
        readonly 1002: "Protocol error";
        readonly 1003: "Unsupported data";
        readonly 1005: "No status rcvd";
        readonly 1006: "Abnormal closure";
        readonly 1007: "Unsupported invalid frame payload data";
        readonly 1008: "Policy violation";
        readonly 1009: "Message too big";
        readonly 1010: "Mandatory extension";
        readonly 1011: "Internal error";
        readonly 1012: "Service restart";
        readonly 1013: "Try again later";
        readonly 1014: "Bad gateway";
        readonly 1015: "TLS handshake";
        readonly 3000: "Unauthorized";
        readonly 3003: "Forbidden";
        readonly 3008: "Timeout";
        readonly 4000: "Application error";
    };
    function $yuf_ws_code_text(code: number): "Normal closure" | "Going away" | "Protocol error" | "Unsupported data" | "No status rcvd" | "Abnormal closure" | "Unsupported invalid frame payload data" | "Policy violation" | "Message too big" | "Mandatory extension" | "Internal error" | "Service restart" | "Try again later" | "Bad gateway" | "TLS handshake" | "Unauthorized" | "Forbidden" | "Timeout" | "Application error";
}

declare namespace $ {
    class $yuf_ws_host extends $mol_object {
        watchdog_deadline(): number;
        restart_delay(): number;
        ping_interval(): number;
        url(): string;
        enabled(): boolean;
        id(): string | null;
        protocols(): string[];
        restarts(): void;
        protected ws(reset?: null): $yuf_ws_socket | null;
        restartable(event: Event & {
            code?: number;
        }): boolean;
        protected on_error(event: Event & {
            code?: number;
        }): void;
        protected on_close(event: CloseEvent): void;
        protected on_open(): void;
        protected on_message(event: MessageEvent): void;
        send(data: Parameters<WebSocket['send']>[0]): void;
        send_object(data: {}): void;
        is_ping(obj: {}): boolean;
        send_ping(): void;
        send_pong(): void;
        token_sended(): null | string;
        protected on_data(data: unknown): void;
        protected on_object(e: {}): void;
        protected debug_messages: {}[];
        protected message_last_at(reset?: null): number;
        protected message_add(message: {}): void;
        messages_grab(): {}[];
        protected opened(reset?: null): boolean;
        heatbeat_enabled(): boolean;
        protected heartbeat(): null;
        watchdog_enabled(): boolean;
        protected watchdog(reason?: null, timeout?: number): $mol_after_timeout | null;
        error_packed(error?: null | [Error]): [Error] | null;
        error(error?: null | Error): Error | null;
        ready(): boolean;
        error_message(): string;
    }
}

declare namespace $ {
    type Instances<Obj> = {
        [K in keyof Obj]: Obj[K] extends new (...args: any) => infer Instance ? Instance : Obj[K];
    };
    export let $mol_one: Instances<$> & (<Instance>(constructor: new (...args: any) => Instance) => Instance);
    export {};
}

declare namespace $ {
    class $yuf_session extends $mol_object {
        client_id(): string;
        token_key(): string;
        token(next?: string | null, op?: 'refresh'): string | null;
        token_grab(reset?: null): string | null;
        user_id(): null | string;
        logged(): boolean;
        logout(): void;
        roles(): readonly string[];
    }
}

declare namespace $ {
    class $yuf_promise<Result> extends $mol_promise<Result> {
        protected _value: undefined | Result | Error;
        protected _timer: null | $mol_after_timeout;
        readonly id: string;
        deadline(deadline?: number, error?: Error): void;
        resolved(): boolean;
        value(next?: Result | Error): Error | Result;
    }
}

declare namespace $ {
    class $yuf_ws_statefull_channel<Val = unknown> extends $mol_object {
        protected host: {
            ready(): boolean;
            send_object(message: {}): void;
            deadline_timeout(): number;
        };
        readonly signature: {};
        constructor(host: {
            ready(): boolean;
            send_object(message: {}): void;
            deadline_timeout(): number;
        }, signature: {});
        ready(): boolean;
        send_data(data?: Val | null, req_id?: string, op?: 'unsubscribe'): void;
        deadline_timeout(): number;
        protected response: null | $yuf_promise<Val | null>;
        protected subscribed: boolean;
        receive(message: {
            data?: unknown;
            req_id?: string | null;
        }): Error | Val | null | undefined;
        data(next?: Val | null, cache?: 'cache' | 'refresh'): Val | null;
        destructor(): void;
    }
}

declare namespace $ {
    type Value = string | number | boolean | null;
    export type $yuf_ws_statefull_message = {
        type: string;
        id?: string | number;
        query?: Record<string, Value | readonly Value[]> | null;
        device?: readonly string[] | null;
        data?: unknown;
        error?: string | null;
        message?: string | null;
        req_id?: string | null;
    };
    export class $yuf_ws_statefull extends $yuf_ws_host {
        session(): $yuf_session;
        is_ping(msg: {
            type?: string;
        }): boolean;
        send_pong(): void;
        send_ping(): void;
        send_auth(token: string): void;
        token_sended(): string | null;
        protected message_signature({ type, query, device, id }: Partial<$yuf_ws_statefull_message>): {
            type: string | undefined;
            id: string | number | undefined;
            query: Record<string, Value | readonly Value[]> | null | undefined;
            device: readonly string[] | null | undefined;
        };
        code_normalize(code: string | number): string;
        /**
         * @throws if error field in message object is not empty
         * @returns undefined - not recognized message, null - delete patch
         */
        protected message(obj: Partial<$yuf_ws_statefull_message>): Partial<$yuf_ws_statefull_message> | null;
        deadline_timeout(): number;
        protected channel<Val>(signature: {}): $yuf_ws_statefull_channel<Val>;
        data<Val>(signature: {}, data?: null | Val, refresh?: 'refresh'): Val | null;
        restart_count(next?: number | null): number;
        restarts_to_logout(): number;
        protected ws(reset?: null): $yuf_ws_socket | null;
        logout(): void;
        protected on_object(obj: {}): void;
        auth_need(error: Error): boolean;
    }
    export {};
}

declare namespace $ {

	export class $mol_icon_check extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=check.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_content_save_alert extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=alert.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_sync extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=sync.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_sync_alert extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=alert.view.tree.d.ts.map
declare namespace $ {

	type $mol_speck__event_yuf_status_1 = $mol_type_enforce<
		({ 
			click( next?: ReturnType< $yuf_status['reset_error'] > ): ReturnType< $yuf_status['reset_error'] >,
		}) 
		,
		ReturnType< $mol_speck['event'] >
	>
	type $mol_speck__value_yuf_status_2 = $mol_type_enforce<
		ReturnType< $yuf_status['error_message'] >
		,
		ReturnType< $mol_speck['value'] >
	>
	type $yuf_status_sub__3 = $mol_type_enforce<
		ReturnType< $yuf_status['error_content'] >[number]
		,
		$mol_view
	>
	type $yuf_status_sub__4 = $mol_type_enforce<
		ReturnType< $yuf_status['icon_content'] >[number]
		,
		$mol_view
	>
	export class $yuf_status extends $mol_view {
		mol_view_error( ): any
		status_formatted( ): ReturnType< $yuf_status['title'] >
		title_formatted( ): ReturnType< $yuf_status['status_formatted'] >
		reset_error( next?: any ): any
		error_message( ): string
		Error( ): $mol_speck
		error_content( ): readonly($mol_view)[]
		Icon_ok( ): $mol_icon_check
		Icon_loading( ): $mol_icon_content_save_alert
		Icon_error( ): $mol_icon_sync_alert
		icon_content( ): readonly($mol_view)[]
		attr( ): ({ 
			'mol_view_error': ReturnType< $yuf_status['mol_view_error'] >,
			'title': ReturnType< $yuf_status['title_formatted'] >,
		})  & ReturnType< $mol_view['attr'] >
		error( next?: any ): any
		title( ): string
		status( ): string
		status_message( ): Record<string, string>
		sub( ): readonly($mol_view)[]
	}
	
}

//# sourceMappingURL=status.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $.$$ {
    class $yuf_status extends $.$yuf_status {
        icon_content(): $mol_icon_check[];
        mol_view_error(): "Promise" | null;
        error_content(): readonly $mol_view[];
        reset_error(e?: Event): void;
        status_formatted(): string;
        title_formatted(): string;
        status(): "" | "error" | "loading";
        error_message(): string;
    }
}

declare namespace $ {

	export class $mol_icon_sync_off extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=off.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_ws_icon extends $mol_icon_sync {
		Error_icon( ): $mol_icon_sync_off
		Open_icon( ): $mol_icon_sync
		Connecting_icon( ): $mol_icon_sync_alert
		status( ): string
		status_icon( ): Record<string, $mol_icon>
	}
	
}

//# sourceMappingURL=icon.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_ws_icon extends $.$yuf_ws_icon {
        path(): string;
    }
}

declare namespace $ {

	type $yuf_ws_icon__status_yuf_ws_status_1 = $mol_type_enforce<
		ReturnType< $yuf_ws_status['status'] >
		,
		ReturnType< $yuf_ws_icon['status'] >
	>
	export class $yuf_ws_status extends $yuf_status {
		error( ): ReturnType< ReturnType< $yuf_ws_status['ws'] >['error'] >
		error_message( ): ReturnType< ReturnType< $yuf_ws_status['ws'] >['error_message'] >
		Icon_ws( ): $yuf_ws_icon
		ws( ): $yuf_ws_host
		title( ): string
		status_message( ): ({ 
			'error': string,
			'open': string,
			'connecting': string,
		}) 
		icon_content( ): readonly($mol_view)[]
	}
	
}

//# sourceMappingURL=status.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_ws_status extends $.$yuf_ws_status {
        status(): "error" | "open" | "connecting";
        reset_error(e?: Event): void;
    }
}

declare namespace $ {
    class timeout_promise extends $mol_promise<void> {
        task: $mol_after_timeout | undefined | null;
        succcess(): void;
        destructor(): void;
    }
    export function $yuf_wait_timeout_async(this: $, timeout: number): Promise<void>;
    export class $yuf_wait_timeout_wrap extends $mol_object {
        readonly timeout: number;
        constructor(timeout: number);
        destructor(): void;
        protected promise: timeout_promise | null;
        wait(): void;
        static timeout(timeout: number): $yuf_wait_timeout_wrap;
    }
    export function $yuf_wait_timeout(this: $, timeout: number): void;
    export {};
}

declare namespace $ {
    class $yuf_entity2<Data = unknown> extends $mol_object {
        protected factory(): typeof $yuf_entity2;
        protected static active: Record<string, $yuf_entity2>;
        static active_model(signature: {}): $yuf_entity2<unknown>;
        toString(): string;
        protected propagate(): void;
        destructor(): void;
        protected static draft_creator_ids(next?: Record<string, string | null> | null): Record<string, string | null>;
        static draft_id_create(): string;
        static draft_ids(creator_id: string, draft_ids?: readonly string[]): string[];
        static creator_id(draft_id: string, next?: null): string | null;
        static draft<Data>(id: string, next?: Data | null, flag?: 'mem-only'): NonNullable<Data> | null;
        is_draft(next?: null, flag?: 'storage'): boolean;
        draft_mem_only(): boolean;
        draft(next?: Partial<Data> | null, flag?: 'storage' | 'fill'): Partial<Data> | null;
        _id: string;
        id(): string;
        defaults(raw?: {}): Data;
        /**
         *
         * @returns undefined - response without body
         */
        mock(prev?: Data | null): Data | null | undefined;
        mock_periodically(): boolean;
        draft_value<Field extends keyof Data>(field: Field, next?: Data[Field] | null): Data[Field] | null;
        value<Field extends keyof Data>(field: Field, next?: Data[Field] | null): Data[Field];
        actual(next?: Partial<Data> | null, refresh?: 'refresh'): Partial<Data> | null;
        data(next?: Partial<Data> | null, cache?: 'cache'): Data | null;
        merge(actual: Partial<Data>, prev?: typeof actual | undefined | null): Partial<Data>;
        debounce_timeout(): number;
        /**
         * True if backend supports partial push
         */
        patch_enabled(): boolean;
        protected actual_push_task(): Partial<Data> | null;
        protected resubscribe(): void;
        actual_push_debounced(next: Partial<Data> | null): Partial<Data> | null;
        server_created_id(actual?: Partial<Data> | null): string | null;
        remove(): void;
    }
}

declare namespace $ {
    class $yuf_ws_entity<Data = unknown> extends $yuf_entity2<Data> {
        type(): string;
        query(): Record<string, string | null>;
        device(): readonly string[];
        signature(): Record<string, unknown>;
        ws(): $yuf_ws_statefull;
        actual(next?: Partial<ReturnType<this['defaults']>> | null, refresh?: 'refresh'): Partial<ReturnType<this["defaults"]>> | null;
        toString(): string;
    }
}

declare namespace $ {
    class $yuf_entity2_store<Item = string> extends $yuf_entity2<readonly Item[]> {
        defaults(raw?: []): readonly Item[];
        ids(next?: readonly string[], cache?: 'cache'): readonly string[];
        id_remove(id: string): void;
        id_add(id: string): void;
        store_id(): string;
        draft_ids(next?: readonly string[]): string[];
        draft_id(next?: string): string;
        by_id(id: string): $yuf_entity2<{}>;
    }
}

declare namespace $ {
    class $yuf_ws_entity_store<Item = string> extends $yuf_entity2_store<Item> {
        type(): string;
        query(): Record<string, string | null>;
        device(): string[];
        signature(): {
            type: string;
            id: string | undefined;
            query: Record<string, string | null> | undefined;
            device: string[] | undefined;
        };
        ws(): $yuf_ws_statefull;
        actual(next?: Partial<ReturnType<this['defaults']>> | null, refresh?: 'refresh'): Partial<ReturnType<this["defaults"]>> | null;
        toString(): string;
    }
}

declare namespace $ {
    /**
     * Fields that can be set to undefined makes optional
     *
     * 	type User = $mol_type_partial_undefined<{ name : string , age : number | undefined }> // { name : string , age? : number | undefined }
     */
    type $mol_type_partial_undefined<Val> = $mol_type_merge<$mol_type_override<Partial<Val>, Pick<Val, {
        [Field in keyof Val]: undefined extends Val[Field] ? never : Field;
    }[keyof Val]>>>;
}

declare namespace $ {
    /**
     * Checks for record of given fields with by its runtypes and returns expected type.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_record_demo
     */
    function $mol_data_record<Sub extends Record<string, $mol_data_value>>(sub: Sub): ((val: $mol_type_merge<$mol_type_override<Partial<{ [key in keyof Sub]: Parameters<Sub[key]>[0]; }>, Pick<{ [key in keyof Sub]: Parameters<Sub[key]>[0]; }, { [Field in keyof { [key in keyof Sub]: Parameters<Sub[key]>[0]; }]: undefined extends { [key in keyof Sub]: Parameters<Sub[key]>[0]; }[Field] ? never : Field; }[keyof Sub]>>>) => Readonly<$mol_type_merge<$mol_type_override<Partial<{ [key_1 in keyof Sub]: ReturnType<Sub[key_1]>; }>, Pick<{ [key_1 in keyof Sub]: ReturnType<Sub[key_1]>; }, { [Field_1 in keyof { [key_1 in keyof Sub]: ReturnType<Sub[key_1]>; }]: undefined extends { [key_1 in keyof Sub]: ReturnType<Sub[key_1]>; }[Field_1] ? never : Field_1; }[keyof Sub]>>>>) & {
        config: Sub;
        Value: Readonly<$mol_type_merge<$mol_type_override<Partial<{ [key in keyof Sub]: ReturnType<Sub[key]>; }>, Pick<{ [key in keyof Sub]: ReturnType<Sub[key]>; }, { [Field in keyof { [key in keyof Sub]: ReturnType<Sub[key]>; }]: undefined extends { [key in keyof Sub]: ReturnType<Sub[key]>; }[Field] ? never : Field; }[keyof Sub]>>>>;
    };
}

declare namespace $ {
    const $yuf_karaoke_model_data: ((val: {
        title: string;
        audio_url: string;
        lyrics: string;
    }) => Readonly<{
        title: string;
        audio_url: string;
        lyrics: string;
    }>) & {
        config: {
            title: (val: string) => string;
            audio_url: (val: string) => string;
            lyrics: (val: string) => string;
        };
        Value: Readonly<{
            title: string;
            audio_url: string;
            lyrics: string;
        }>;
    };
    class $yuf_karaoke_model extends $yuf_ws_entity<typeof $yuf_karaoke_model_data.Value> {
        type(): string;
        defaults(raw?: {}): Readonly<{
            title: string;
            audio_url: string;
            lyrics: string;
        }>;
        title(next?: string): string;
        audio_url(next?: string): string;
        lyrics(next?: string): string;
        protected lyrics_blob(): Blob;
        lyrics_url(): string;
    }
}

declare namespace $ {
    class $yuf_karaoke_store extends $yuf_ws_entity_store {
        type(): string;
        by_id(id: string): $yuf_karaoke_model;
    }
}

declare namespace $ {

	export class $mol_icon_edit extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=edit.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_restore extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=restore.view.tree.d.ts.map
declare namespace $ {
    type Primitive = string | number | boolean;
    export type $mol_form_draft_state_value = readonly Primitive[] | Primitive | Record<string, boolean>;
    export type $mol_form_draft_state = Record<string, $mol_form_draft_state_value | null> | null;
    export {};
}

declare namespace $ {
    /** Starts subtasks concurrently instead of serial. */
    function $mol_wire_race<Tasks extends ((...args: any) => any)[]>(...tasks: Tasks): {
        [index in keyof Tasks]: ReturnType<Tasks[index]>;
    };
}

declare namespace $ {

	type $mol_button_minor__hint_mol_form_draft_1 = $mol_type_enforce<
		ReturnType< $mol_form_draft['reset_title'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__sub_mol_form_draft_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_mol_form_draft_3 = $mol_type_enforce<
		ReturnType< $mol_form_draft['reset'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	export class $mol_form_draft extends $mol_form {
		reset_title( ): string
		Reset_icon( ): $mol_icon_restore
		Reset( ): $mol_button_minor
		model( ): $mol_object2
		model_pick( id: any, next?: any ): any
		changed( ): boolean
		state( next?: $mol_form_draft_state | null ): $mol_form_draft_state | null
		state_pick( id: any, next?: any ): any
		value( id: any, next?: any ): any
		value_str( id: any, next?: string ): string
		value_bool( id: any, next?: boolean ): boolean
		value_number( id: any, next?: number ): number
		dictionary_bool( id: any, next?: Record<string, any> ): Record<string, any>
		list_string( id: any, next?: readonly(string)[] ): readonly(string)[]
		value_changed( id: any): boolean
		reset( next?: any ): any
		done( next?: any ): any
		state_normalized( ): readonly(readonly[string,null|$mol_form_draft_state_value])[]
		model_push( ): any
		buttons( ): readonly($mol_view)[]
	}
	
}

//# sourceMappingURL=draft.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_form_draft_demo
     */
    class $mol_form_draft extends $.$mol_form_draft {
        list_string(field: string, next?: readonly string[] | null): string[];
        dictionary_bool(field: string, next?: Record<string, boolean> | null): Record<string, boolean>;
        value_str(field: string, next?: string | null): string;
        value_number(field: string, next?: number | null): number;
        value_bool(field: string, next?: boolean | null): boolean;
        model_pick(field: string, next?: $mol_form_draft_state_value | null): $mol_form_draft_state_value;
        state_pick(field: string, next?: $mol_form_draft_state_value | null): $mol_form_draft_state_value | null;
        value<T extends $mol_form_draft_state_value>(field: string, next?: T | null): T;
        value_changed(field: string): boolean;
        state(next?: $mol_form_draft_state): Record<string, $mol_form_draft_state_value | null>;
        changed(): boolean;
        reset(next?: unknown): void;
        result(next?: string | Error): string;
        buttons(): ($mol_button_minor | $.$mol_status)[];
        state_normalized(): (readonly [string, $mol_form_draft_state_value | null])[];
        model_push(): null;
        save(next?: Event): null;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
    const $yuf_karaoke_syntax_flow: $mol_syntax2<{
        'code-global': RegExp;
        'code-field': RegExp;
        'code-comment-block': RegExp;
        'code-comment-inline': RegExp;
        'code-tag': RegExp;
        'code-keyword': RegExp;
        'brace-open': RegExp;
        'brace-close': RegExp;
        'code-number': RegExp;
        'block-splitter': RegExp;
        'row-slitter': RegExp;
    }>;
    function $yuf_karaoke_syntax_parse(this: $, str: string): (string | number)[][][];
}

declare namespace $ {

	type $mol_string__value_yuf_karaoke_form_1 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__name_yuf_karaoke_form_2 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['title_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_karaoke_form_3 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['Title'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_string__value_yuf_karaoke_form_4 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__name_yuf_karaoke_form_5 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['audio_url_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_karaoke_form_6 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['Audio_url'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_textarea__syntax_yuf_karaoke_form_7 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['lyrics_syntax'] >
		,
		ReturnType< $yuf_textarea['syntax'] >
	>
	type $yuf_textarea__value_yuf_karaoke_form_8 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['value_str'] >
		,
		ReturnType< $yuf_textarea['value'] >
	>
	type $mol_form_field__name_yuf_karaoke_form_9 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['lyrics_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_karaoke_form_10 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_form['Lyrics'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	export class $yuf_karaoke_form extends $mol_form_draft {
		title_name( ): string
		Title( ): $mol_string
		Title_field( ): $mol_form_field
		title_field_content( ): readonly(any)[]
		audio_url_name( ): string
		Audio_url( ): $mol_string
		Audio_url_field( ): $mol_form_field
		lyrics_name( ): string
		lyrics_syntax( ): any
		Lyrics( ): $yuf_textarea
		Lyrics_field( ): $mol_form_field
		model( ): $yuf_karaoke_model
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_karaoke_form extends $.$yuf_karaoke_form {
        lyrics_syntax(): $mol_syntax2<{
            'code-global': RegExp;
            'code-field': RegExp;
            'code-comment-block': RegExp;
            'code-comment-inline': RegExp;
            'code-tag': RegExp;
            'code-keyword': RegExp;
            'brace-open': RegExp;
            'brace-close': RegExp;
            'code-number': RegExp;
            'block-splitter': RegExp;
            'row-slitter': RegExp;
        }>;
    }
}

declare namespace $ {

	type $yuf_karaoke_text_group__ids_yuf_karaoke_text_1 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_text['ids'] >
		,
		ReturnType< $yuf_karaoke_text_group['ids'] >
	>
	type $yuf_karaoke_text_group__hilited_length_yuf_karaoke_text_2 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_text['hilited_length'] >
		,
		ReturnType< $yuf_karaoke_text_group['hilited_length'] >
	>
	type $yuf_karaoke_text_group__row_text_yuf_karaoke_text_3 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_text['row_text'] >
		,
		ReturnType< $yuf_karaoke_text_group['row_text'] >
	>
	export class $yuf_karaoke_text extends $mol_view {
		ids( id: any): readonly(readonly[number,number])[]
		hilited_length( id: any): number
		row_text( id: any): string
		Group( id: any): $yuf_karaoke_text_group
		group_content( ): readonly($mol_view)[]
		uri( ): string
		time( ): number
		sub( ): readonly(any)[]
	}
	
	type $yuf_karaoke_text_row__hilited_length_yuf_karaoke_text_group_1 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_text_group['hilited_length'] >
		,
		ReturnType< $yuf_karaoke_text_row['hilited_length'] >
	>
	type $yuf_karaoke_text_row__text_yuf_karaoke_text_group_2 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_text_group['row_text'] >
		,
		ReturnType< $yuf_karaoke_text_row['text'] >
	>
	export class $yuf_karaoke_text_group extends $mol_view {
		hilited_length( id: any): number
		row_text( id: any): string
		Row( id: any): $yuf_karaoke_text_row
		row_content( ): readonly($mol_view)[]
		ids( ): readonly(readonly[number,number])[]
		sub( ): readonly(any)[]
	}
	
	type $mol_view__dom_name_yuf_karaoke_text_row_1 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_view['dom_name'] >
	>
	type $mol_view__sub_yuf_karaoke_text_row_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_karaoke_text_row extends $mol_view {
		hilited_prefix( ): string
		Hilited( ): $mol_view
		text( ): string
		content( ): readonly(any)[]
		hilited_length( ): number
		sub( ): ReturnType< $yuf_karaoke_text_row['content'] >
	}
	
}

//# sourceMappingURL=text.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_karaoke_text extends $.$yuf_karaoke_text {
        protected data_raw(): string;
        protected data(): (string | number)[][][];
        protected groups(): (string | number)[][][];
        group_content(): $.$yuf_karaoke_text_group[];
        ids(group_index: number): (readonly [number, number])[];
        row_text([group_index, row_index]: [number, number]): string;
        hilited_group_index_last(): number;
        scroll_task(): null;
        auto(): any;
        hilited_length([group_index, row_index]: [number, number]): number;
    }
    class $yuf_karaoke_text_group extends $.$yuf_karaoke_text_group {
        row_content(): $.$yuf_karaoke_text_row[];
    }
    class $yuf_karaoke_text_row extends $.$yuf_karaoke_text_row {
        content(): (string | $mol_view)[];
        hilited_prefix(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_play extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=play.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_video_play extends $yuf_check_icon2 {
		hint_checked( ): string
		hint_unchecked( ): string
		Icon_checked( ): $mol_icon_pause
		Icon_unchecked( ): $mol_icon_play
	}
	
}

//# sourceMappingURL=play.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_arrow_collapse extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=collapse.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_arrow_collapse_all extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=all.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_arrow_expand extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=expand.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_arrow_expand_all extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=all.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_video_full extends $yuf_check_icon2 {
		hint_checked( ): string
		hint_unchecked( ): string
		Icon_checked( ): $mol_icon_arrow_collapse_all
		Icon_unchecked( ): $mol_icon_arrow_expand_all
	}
	
}

//# sourceMappingURL=full.view.tree.d.ts.map
declare namespace $ {

	type $yuf_number_string__blur_event_yuf_number_1 = $mol_type_enforce<
		ReturnType< $yuf_number['blur_event'] >
		,
		ReturnType< $yuf_number_string['blur_event'] >
	>
	type $yuf_number_string__type_yuf_number_2 = $mol_type_enforce<
		ReturnType< $yuf_number['type'] >
		,
		ReturnType< $yuf_number_string['type'] >
	>
	type $yuf_number_string__value_yuf_number_3 = $mol_type_enforce<
		ReturnType< $yuf_number['value_string'] >
		,
		ReturnType< $yuf_number_string['value'] >
	>
	type $yuf_number_string__hint_yuf_number_4 = $mol_type_enforce<
		ReturnType< $yuf_number['hint'] >
		,
		ReturnType< $yuf_number_string['hint'] >
	>
	type $yuf_number_string__enabled_yuf_number_5 = $mol_type_enforce<
		ReturnType< $yuf_number['string_enabled'] >
		,
		ReturnType< $yuf_number_string['enabled'] >
	>
	type $yuf_number_string__submit_yuf_number_6 = $mol_type_enforce<
		ReturnType< $yuf_number['submit'] >
		,
		ReturnType< $yuf_number_string['submit'] >
	>
	export class $yuf_number extends $mol_number {
		blur_event( next?: any ): any
		String( ): $yuf_number_string
	}
	
	export class $yuf_number_string extends $mol_string {
		blur_event( next?: any ): any
		event( ): ({ 
			blur( next?: ReturnType< $yuf_number_string['blur_event'] > ): ReturnType< $yuf_number_string['blur_event'] >,
		})  & ReturnType< $mol_string['event'] >
	}
	
}

//# sourceMappingURL=number.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_number extends $.$yuf_number {
        blur_event(): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $yuf_number_slider_string extends $mol_string {
		step( ): number
		min( ): number
		max( ): number
		type( ): string
		keyboard( ): string
		attr( ): ({ 
			'title': ReturnType< $yuf_number_slider_string['hint'] >,
		})  & ReturnType< $mol_string['attr'] >
		field( ): ({ 
			'step': ReturnType< $yuf_number_slider_string['step'] >,
			'min': ReturnType< $yuf_number_slider_string['min'] >,
			'max': ReturnType< $yuf_number_slider_string['max'] >,
		})  & ReturnType< $mol_string['field'] >
	}
	
}

//# sourceMappingURL=string.view.tree.d.ts.map
declare namespace $ {

	type $yuf_number_slider_string__type_yuf_number_slider_1 = $mol_type_enforce<
		ReturnType< $yuf_number_slider['type'] >
		,
		ReturnType< $yuf_number_slider_string['type'] >
	>
	type $yuf_number_slider_string__value_yuf_number_slider_2 = $mol_type_enforce<
		ReturnType< $yuf_number_slider['value_string'] >
		,
		ReturnType< $yuf_number_slider_string['value'] >
	>
	type $yuf_number_slider_string__hint_yuf_number_slider_3 = $mol_type_enforce<
		ReturnType< $yuf_number_slider['hint'] >
		,
		ReturnType< $yuf_number_slider_string['hint'] >
	>
	type $yuf_number_slider_string__enabled_yuf_number_slider_4 = $mol_type_enforce<
		ReturnType< $yuf_number_slider['string_enabled'] >
		,
		ReturnType< $yuf_number_slider_string['enabled'] >
	>
	type $yuf_number_slider_string__submit_yuf_number_slider_5 = $mol_type_enforce<
		ReturnType< $yuf_number_slider['submit'] >
		,
		ReturnType< $yuf_number_slider_string['submit'] >
	>
	type $yuf_number_slider_string__min_yuf_number_slider_6 = $mol_type_enforce<
		ReturnType< $yuf_number_slider['value_min'] >
		,
		ReturnType< $yuf_number_slider_string['min'] >
	>
	type $yuf_number_slider_string__max_yuf_number_slider_7 = $mol_type_enforce<
		ReturnType< $yuf_number_slider['value_max'] >
		,
		ReturnType< $yuf_number_slider_string['max'] >
	>
	type $yuf_number_slider_string__step_yuf_number_slider_8 = $mol_type_enforce<
		ReturnType< $yuf_number_slider['step'] >
		,
		ReturnType< $yuf_number_slider_string['step'] >
	>
	export class $yuf_number_slider extends $mol_number {
		type( ): string
		step( ): number
		String( ): $yuf_number_slider_string
	}
	
}

//# sourceMappingURL=slider.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_number_slider extends $.$yuf_number_slider {
        step(): number;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
}

declare namespace $ {

	export class $yuf_video_slider extends $yuf_number_slider {
		precision( ): number
		value_max( ): number
		value_min( ): number
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=slider.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_video_estimate extends $mol_view {
		time_formatted( ): string
		time( ): number
		duration( ): number
		ms_enabled( ): boolean
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=estimate.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_video_estimate extends $.$yuf_video_estimate {
        time_formatted(): string;
    }
}

declare namespace $ {

	type $yuf_video_play__enabled_yuf_video_bar_1 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['enabled'] >
		,
		ReturnType< $yuf_video_play['enabled'] >
	>
	type $yuf_video_play__checked_yuf_video_bar_2 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['playing'] >
		,
		ReturnType< $yuf_video_play['checked'] >
	>
	type $yuf_video_full__enabled_yuf_video_bar_3 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['enabled'] >
		,
		ReturnType< $yuf_video_full['enabled'] >
	>
	type $yuf_video_full__checked_yuf_video_bar_4 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['fullscreen'] >
		,
		ReturnType< $yuf_video_full['checked'] >
	>
	type $mol_view__sub_yuf_video_bar_5 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['left_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_video_slider__enabled_yuf_video_bar_6 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['enabled'] >
		,
		ReturnType< $yuf_video_slider['enabled'] >
	>
	type $yuf_video_slider__value_yuf_video_bar_7 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['time'] >
		,
		ReturnType< $yuf_video_slider['value'] >
	>
	type $yuf_video_slider__value_max_yuf_video_bar_8 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['duration'] >
		,
		ReturnType< $yuf_video_slider['value_max'] >
	>
	type $mol_view__sub_yuf_video_bar_9 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['mid_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_video_estimate__time_yuf_video_bar_10 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['time'] >
		,
		ReturnType< $yuf_video_estimate['time'] >
	>
	type $yuf_video_estimate__duration_yuf_video_bar_11 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['duration'] >
		,
		ReturnType< $yuf_video_estimate['duration'] >
	>
	type $mol_view__sub_yuf_video_bar_12 = $mol_type_enforce<
		ReturnType< $yuf_video_bar['right_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_video_bar extends $mol_view {
		enabled( ): boolean
		playing( next?: boolean ): boolean
		Playing( ): $yuf_video_play
		fullscreen( next?: boolean ): boolean
		Fullscreen( ): $yuf_video_full
		left_content( ): readonly($mol_view)[]
		Left( ): $mol_view
		time( next?: number ): number
		duration( ): number
		Slider( ): $yuf_video_slider
		mid_content( ): readonly($mol_view)[]
		Mid( ): $mol_view
		Time( ): $yuf_video_estimate
		right_content( ): readonly($mol_view)[]
		Right( ): $mol_view
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=bar.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_karaoke_bar extends $yuf_video_bar {
		left_content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=bar.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_karaoke_bar extends $.$yuf_karaoke_bar {
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_karaoke_text__uri_yuf_karaoke_player_1 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_player['lyrics_url'] >
		,
		ReturnType< $yuf_karaoke_text['uri'] >
	>
	type $yuf_karaoke_text__time_yuf_karaoke_player_2 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_player['video_time'] >
		,
		ReturnType< $yuf_karaoke_text['time'] >
	>
	type __yuf_karaoke_player_3 = $mol_type_enforce<
		Parameters< $yuf_karaoke_player['video_time'] >[0]
		,
		Parameters< ReturnType< $yuf_karaoke_player['Player'] >['time'] >[0]
	>
	type __yuf_karaoke_player_4 = $mol_type_enforce<
		Parameters< $yuf_karaoke_player['playing'] >[0]
		,
		Parameters< ReturnType< $yuf_karaoke_player['Player'] >['playing'] >[0]
	>
	type $mol_video_player__uri_yuf_karaoke_player_5 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_player['uri'] >
		,
		ReturnType< $mol_video_player['uri'] >
	>
	type $mol_video_player__controls_yuf_karaoke_player_6 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_video_player['controls'] >
	>
	type $mol_video_player__autoplay_yuf_karaoke_player_7 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_video_player['autoplay'] >
	>
	type $mol_video_player__loop_yuf_karaoke_player_8 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_video_player['loop'] >
	>
	type $mol_video_player__uri_yuf_karaoke_player_9 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_player['uri'] >
		,
		ReturnType< $mol_video_player['uri'] >
	>
	type $yuf_karaoke_bar__playing_yuf_karaoke_player_10 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_player['playing'] >
		,
		ReturnType< $yuf_karaoke_bar['playing'] >
	>
	type $yuf_karaoke_bar__fullscreen_yuf_karaoke_player_11 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_player['fullscreen'] >
		,
		ReturnType< $yuf_karaoke_bar['fullscreen'] >
	>
	type $yuf_karaoke_bar__duration_yuf_karaoke_player_12 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_player['video_duration'] >
		,
		ReturnType< $yuf_karaoke_bar['duration'] >
	>
	type $yuf_karaoke_bar__time_yuf_karaoke_player_13 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_player['video_time'] >
		,
		ReturnType< $yuf_karaoke_bar['time'] >
	>
	export class $yuf_karaoke_player extends $mol_view {
		title( ): ReturnType< ReturnType< $yuf_karaoke_player['model'] >['title'] >
		uri( ): ReturnType< ReturnType< $yuf_karaoke_player['model'] >['audio_url'] >
		lyrics_url( ): ReturnType< ReturnType< $yuf_karaoke_player['model'] >['lyrics_url'] >
		Track( ): $yuf_karaoke_text
		video_time( next?: ReturnType< ReturnType< $yuf_karaoke_player['Player'] >['time'] > ): ReturnType< ReturnType< $yuf_karaoke_player['Player'] >['time'] >
		video_duration( ): ReturnType< ReturnType< $yuf_karaoke_player['Player'] >['duration'] >
		playing( next?: ReturnType< ReturnType< $yuf_karaoke_player['Player'] >['playing'] > ): ReturnType< ReturnType< $yuf_karaoke_player['Player'] >['playing'] >
		Player( ): $mol_video_player
		fullscreen( next?: boolean ): boolean
		Bar( ): $yuf_karaoke_bar
		bar_content( ): readonly($mol_view)[]
		model( ): $yuf_karaoke_model
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=player.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	type $mol_check_icon__Icon_yuf_karaoke_page_1 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_page['Edit_check_icon'] >
		,
		ReturnType< $mol_check_icon['Icon'] >
	>
	type $mol_check_icon__checked_yuf_karaoke_page_2 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_page['edit_enabled'] >
		,
		ReturnType< $mol_check_icon['checked'] >
	>
	type __yuf_karaoke_page_3 = $mol_type_enforce<
		Parameters< $yuf_karaoke_page['value_str'] >[0]
		,
		Parameters< ReturnType< $yuf_karaoke_page['Form'] >['value_str'] >[0]
	>
	type __yuf_karaoke_page_4 = $mol_type_enforce<
		Parameters< $yuf_karaoke_page['value_str'] >[1]
		,
		Parameters< ReturnType< $yuf_karaoke_page['Form'] >['value_str'] >[1]
	>
	type $yuf_karaoke_form__model_yuf_karaoke_page_5 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_page['model'] >
		,
		ReturnType< $yuf_karaoke_form['model'] >
	>
	type $yuf_karaoke_form__foot_yuf_karaoke_page_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_karaoke_form['foot'] >
	>
	type $yuf_karaoke_form__done_yuf_karaoke_page_7 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_page['done'] >
		,
		ReturnType< $yuf_karaoke_form['done'] >
	>
	type $yuf_karaoke_player__model_yuf_karaoke_page_8 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_page['model'] >
		,
		ReturnType< $yuf_karaoke_player['model'] >
	>
	type $yuf_karaoke_player__bar_content_yuf_karaoke_page_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_karaoke_player['bar_content'] >
	>
	export class $yuf_karaoke_page extends $mol_page {
		title( ): ReturnType< ReturnType< $yuf_karaoke_page['model'] >['title'] >
		audio_url( ): ReturnType< ReturnType< $yuf_karaoke_page['model'] >['audio_url'] >
		buttons_content( ): ReturnType< $yuf_karaoke_page['buttons'] >
		Edit_check_icon( ): $mol_icon_edit
		edit_enabled( next?: boolean ): boolean
		Edit_check( ): $mol_check_icon
		Close( ): any
		value_str( id: any, next?: ReturnType< ReturnType< $yuf_karaoke_page['Form'] >['value_str'] > ): ReturnType< ReturnType< $yuf_karaoke_page['Form'] >['value_str'] >
		done( next?: any ): any
		buttons( ): ReturnType< ReturnType< $yuf_karaoke_page['Form'] >['buttons'] >
		Form( ): $yuf_karaoke_form
		edit_form_content( ): readonly($mol_view)[]
		Player_bar( ): ReturnType< ReturnType< $yuf_karaoke_page['Player'] >['Bar'] >
		Player( ): $yuf_karaoke_player
		sing_content( ): readonly($mol_view)[]
		model( ): $yuf_karaoke_model
		tools( ): readonly(any)[]
		body( ): readonly(any)[]
		foot( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_karaoke_page extends $.$yuf_karaoke_page {
        buttons_content(): readonly $mol_view[];
        edit_form_content(): readonly $mol_view[];
        sing_content(): readonly $mol_view[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_dimmer__haystack_yuf_karaoke_link_1 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_link['title'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_dimmer__needle_yuf_karaoke_link_2 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_link['needle'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	export class $yuf_karaoke_link extends $yuf_link {
		title( ): ReturnType< ReturnType< $yuf_karaoke_link['model'] >['title'] >
		needle( ): string
		Title( ): $mol_dimmer
		model( ): $yuf_karaoke_model
		content( ): readonly($mol_view_content)[]
	}
	
}

//# sourceMappingURL=link.view.tree.d.ts.map
declare namespace $ {

	type __yuf_karaoke_catalog_1 = $mol_type_enforce<
		Parameters< $yuf_karaoke_catalog['by_id'] >[0]
		,
		Parameters< ReturnType< $yuf_karaoke_catalog['store'] >['by_id'] >[0]
	>
	type $yuf_karaoke_page__model_yuf_karaoke_catalog_2 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_catalog['by_id'] >
		,
		ReturnType< $yuf_karaoke_page['model'] >
	>
	type $yuf_karaoke_page__done_yuf_karaoke_catalog_3 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_catalog['done'] >
		,
		ReturnType< $yuf_karaoke_page['done'] >
	>
	type $yuf_karaoke_page__Close_yuf_karaoke_catalog_4 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_catalog['Spread_close'] >
		,
		ReturnType< $yuf_karaoke_page['Close'] >
	>
	type $yuf_karaoke_link__model_yuf_karaoke_catalog_5 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_catalog['by_id'] >
		,
		ReturnType< $yuf_karaoke_link['model'] >
	>
	type $yuf_karaoke_link__needle_yuf_karaoke_catalog_6 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_catalog['menu_filter'] >
		,
		ReturnType< $yuf_karaoke_link['needle'] >
	>
	type $yuf_karaoke_link__link_arg_yuf_karaoke_catalog_7 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_catalog['arg'] >
		,
		ReturnType< $yuf_karaoke_link['link_arg'] >
	>
	export class $yuf_karaoke_catalog extends $yuf_catalog {
		spread_ids( ): ReturnType< ReturnType< $yuf_karaoke_catalog['store'] >['ids'] >
		by_id( id: any): ReturnType< ReturnType< $yuf_karaoke_catalog['store'] >['by_id'] >
		done( id: any, next?: any ): any
		param_suffix( ): string
		menu_title( ): string
		store( ): $yuf_karaoke_store
		Spread( id: any): $yuf_karaoke_page
		Menu_link( id: any): $yuf_karaoke_link
	}
	
}

//# sourceMappingURL=catalog.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_karaoke_catalog extends $.$yuf_karaoke_catalog {
        done(id: string, e?: Event): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_ws_status__ws_yuf_karaoke_app_1 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_app['ws'] >
		,
		ReturnType< $yuf_ws_status['ws'] >
	>
	type $yuf_karaoke_catalog__store_yuf_karaoke_app_2 = $mol_type_enforce<
		ReturnType< $yuf_karaoke_app['store'] >
		,
		ReturnType< $yuf_karaoke_catalog['store'] >
	>
	export class $yuf_karaoke_app extends $yuf_catalog_app {
		ws( ): $yuf_ws_statefull
		Ws_status( ): $yuf_ws_status
		store( ): $yuf_karaoke_store
		Catalog( ): $yuf_karaoke_catalog
		logged( next?: boolean ): boolean
		menu_links_authorized( ): ReturnType< $yuf_karaoke_app['menu_links'] >
		foot_second_post( ): readonly(any)[]
		param( ): string
		spreads( ): ({ 
			'catalog': ReturnType< $yuf_karaoke_app['Catalog'] >,
		}) 
	}
	
}

//# sourceMappingURL=app.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {
    class $yuf_ws_socket_mock<Message = unknown> extends $yuf_ws_socket {
        open_timeout(): number;
        answer_timeout(): number;
        periodically_timeout(): number;
        close_on_every_tick(): number;
        native(): WebSocket;
        protected periodically_timer: null | $mol_after_timeout;
        protected periodically_schedule(): void;
        protected periodically_tick: number;
        protected periodically(): void;
        destructor(): void;
        answer(obj: Message, periodically?: boolean): null | Message;
        protected subs: Message[];
        message_equal(a: Message, b: Message): boolean;
        message_normalize(msg: Partial<Message>): Partial<Message>;
        send(raw: Parameters<WebSocket['send']>[0]): void;
        factory(): typeof $yuf_ws_socket_mock;
        receive(message: unknown): void;
    }
}

declare namespace $ {
    class $yuf_ws_statefull_socket_mock extends $yuf_ws_socket_mock<$yuf_ws_statefull_message> {
        message_sub(obj: $yuf_ws_statefull_message): $yuf_entity2<unknown>;
        answer(obj: $yuf_ws_statefull_message, periodically?: boolean): any;
        message_normalize({ type, query, device, id }: $yuf_ws_statefull_message): {
            type: string;
            id: string | number | undefined;
            query: Record<string, (string | number | boolean | null) | readonly (string | number | boolean | null)[]> | null | undefined;
            device: readonly string[] | null | undefined;
        };
    }
}

declare namespace $ {
    class $yuf_karaoke_store_mock extends $yuf_karaoke_store {
        mock(next?: readonly string[] | null): readonly string[];
    }
}

declare namespace $ {
    class $yuf_karaoke_model_mock extends $yuf_karaoke_model {
        mock(next?: typeof $yuf_karaoke_model_data.Value | null): Readonly<{
            title: string;
            audio_url: string;
            lyrics: string;
        }>;
    }
}

declare namespace $ {

	export class $yuf_karaoke_demo extends $mol_example_large {
		Karaoke( ): $yuf_karaoke_app
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_karaoke_demo extends $.$yuf_karaoke_demo {
        get $(): typeof $$;
    }
}

declare namespace $ {
    /** Lazy computed lists with native Array interface. $mol_range2_array is mutable but all derived ranges are immutable. */
    function $mol_range2<Item = number>(item?: Item[] | ((index: number) => Item), size?: () => number): Item[];
    class $mol_range2_array<Item> extends Array<Item> {
        concat(...tail: Item[][]): Item[];
        filter<Context>(check: (val: Item, index: number, list: Item[]) => boolean, context?: Context): Item[];
        forEach<Context>(proceed: (this: Context, val: Item, index: number, list: Item[]) => void, context?: Context): void;
        map<Item_out, Context>(proceed: (this: Context, val: Item, index: number, list: Item[]) => Item_out, context?: Context): Item_out[];
        reduce<Result>(merge: (result: Result, val: Item, index: number, list: Item[]) => Result, result?: Result): Result | undefined;
        toReversed(): Item[];
        slice(from?: number, to?: number): Item[];
        some<Context>(check: (this: Context, val: Item, index: number, list: Item[]) => boolean, context?: Context): boolean;
        every<Narrow extends Item, Context = null>(check: (value: Item, index: number, array: Item[]) => value is Narrow, context?: Context): this is Narrow[];
        reverse(): never;
        sort(): never;
        indexOf(needle: Item): number;
        [Symbol.toPrimitive](): string;
    }
}

declare namespace $ {

	type $mol_view__style_yuf_list_slicer_1 = $mol_type_enforce<
		({ 
			'flex-basis': ReturnType< $yuf_list_slicer['placeholder_width'] >,
		}) 
		,
		ReturnType< $mol_view['style'] >
	>
	type $yuf_list_slicer_row__sub_yuf_list_slicer_2 = $mol_type_enforce<
		ReturnType< $yuf_list_slicer['row_items'] >
		,
		ReturnType< $yuf_list_slicer_row['sub'] >
	>
	export class $yuf_list_slicer extends $mol_list {
		card_minimal_width( ): number
		card_minimal_height( ): number
		placeholder_width( id: any): string
		row_items( id: any): readonly($mol_view)[]
		items( ): readonly($mol_view)[]
		items_per_row( next?: number ): number
		item_width_min( id: any): ReturnType< $yuf_list_slicer['card_minimal_width'] >
		item_height_min( id: any): ReturnType< $yuf_list_slicer['card_minimal_height'] >
		Placeholder( id: any): $mol_view
		Row( id: any): $yuf_list_slicer_row
	}
	
	export class $yuf_list_slicer_row extends $mol_view {
	}
	
}

//# sourceMappingURL=slicer.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_list_slicer extends $.$yuf_list_slicer {
        rows(): $yuf_list_slicer_row[];
        rows_size(): number;
        row_items(row_index: number): $mol_view[];
        placeholder_width(empty_count: number): string;
        first_visible_card(): $mol_view | null;
        card_minimal_width(): number;
        card_minimal_height(): number;
        width(): number;
        items_per_row_sync(): null;
        auto(): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_view__sub_yuf_list_slicer_demo_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_number__value_yuf_list_slicer_demo_2 = $mol_type_enforce<
		ReturnType< $yuf_list_slicer_demo['items_count'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_number__value_min_yuf_list_slicer_demo_3 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_number['value_min'] >
	>
	type $mol_number__value_max_yuf_list_slicer_demo_4 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_number['value_max'] >
	>
	type $yuf_list_slicer_demo_item__title_yuf_list_slicer_demo_5 = $mol_type_enforce<
		ReturnType< $yuf_list_slicer_demo['item_title'] >
		,
		ReturnType< $yuf_list_slicer_demo_item['title'] >
	>
	type $yuf_list_slicer__items_yuf_list_slicer_demo_6 = $mol_type_enforce<
		ReturnType< $yuf_list_slicer_demo['list_items'] >
		,
		ReturnType< $yuf_list_slicer['items'] >
	>
	type $mol_page__tools_yuf_list_slicer_demo_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['tools'] >
	>
	type $mol_page__body_yuf_list_slicer_demo_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['body'] >
	>
	export class $yuf_list_slicer_demo extends $mol_example_large {
		count( ): string
		Items_text( ): $mol_view
		items_count( next?: number ): number
		Items_count( ): $mol_number
		item_title( id: any): string
		Item( id: any): $yuf_list_slicer_demo_item
		list_items( ): readonly(any)[]
		Items( ): $yuf_list_slicer
		Page( ): $mol_page
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
	type $mol_link__title_yuf_list_slicer_demo_item_1 = $mol_type_enforce<
		ReturnType< $yuf_list_slicer_demo_item['title'] >
		,
		ReturnType< $mol_link['title'] >
	>
	export class $yuf_list_slicer_demo_item extends $mol_view {
		Link( ): $mol_link
		minimal_width( ): number
		minimal_height( ): number
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_list_slicer_demo extends $.$yuf_list_slicer_demo {
        item_title(id: number): string;
        list_items(): $yuf_list_slicer_demo_item[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_ui_login_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_login_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_login_form['Bid'] >['required'] >[0]
	>
	type __yuf_sj_ui_login_form_2 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_login_form['min'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_login_form['Bid'] >['min'] >[0]
	>
	type __yuf_sj_ui_login_form_3 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_login_form['max'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_login_form['Bid'] >['max'] >[0]
	>
	type $mol_string__value_yuf_sj_ui_login_form_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['login'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_string__submit_yuf_sj_ui_login_form_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_login_form_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_sj_ui_login_form_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['login_label'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_sj_ui_login_form_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['Login'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_password__value_yuf_sj_ui_login_form_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['password'] >
		,
		ReturnType< $yuf_password['value'] >
	>
	type $yuf_password__submit_yuf_sj_ui_login_form_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['submit_activate_fork'] >
		,
		ReturnType< $yuf_password['submit'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_login_form_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_sj_ui_login_form_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['password_label'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_sj_ui_login_form_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['Password'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_form_bid__value_yuf_sj_ui_login_form_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_login_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_sj_ui_login_form extends $mol_form {
		login_error( ): string
		error_token_empty( ): string
		value_str( id: any, next?: string ): string
		required( id: any): ReturnType< ReturnType< $yuf_sj_ui_login_form['Bid'] >['required'] >
		min( id: any): ReturnType< ReturnType< $yuf_sj_ui_login_form['Bid'] >['min'] >
		max( id: any): ReturnType< ReturnType< $yuf_sj_ui_login_form['Bid'] >['max'] >
		login_label( ): string
		login( next?: string ): string
		submit_activate_fork( next?: ReturnType< $yuf_sj_ui_login_form['submit_activate'] > ): ReturnType< $yuf_sj_ui_login_form['submit_activate'] >
		Login( ): $mol_string
		Login_field( ): $mol_form_field
		password_label( ): string
		password( next?: string ): string
		Password( ): $yuf_password
		Password_field( ): $mol_form_field
		form_fields_end( ): readonly($mol_view)[]
		unknown_error( ): string
		enter( next?: any ): any
		errors( ): Record<string, string> & ReturnType< $mol_form['errors'] >
		Bid( ): $yuf_form_bid
		form_fields( ): readonly(any)[]
		submit_title( ): string
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_login_form extends $.$yuf_sj_ui_login_form {
        value_str(field: 'login' | 'password'): string;
        protected login_focus(): void;
        auto(): any;
        submit_activate_fork(e: Event): any;
        result(next?: string | Error): string;
        save(next?: Event): any;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_view__dom_name_yuf_sj_ui_dash_card_1 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_view['dom_name'] >
	>
	type $mol_view__sub_yuf_sj_ui_dash_card_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_link__arg_yuf_sj_ui_dash_card_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_dash_card['arg'] >
		,
		ReturnType< $yuf_link['arg'] >
	>
	type $yuf_link__sub_yuf_sj_ui_dash_card_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_link['sub'] >
	>
	type $mol_view__sub_yuf_sj_ui_dash_card_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_dash_card['content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_ui_dash_card extends $mol_view {
		arg( ): Record<string, any>
		title( ): string
		Title( ): $mol_view
		Link( ): $yuf_link
		content( ): readonly(any)[]
		Content( ): $mol_view
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=card.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {
    /**
     * Checks for number and returns number type.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_number_demo
     */
    let $mol_data_number: (val: number) => number;
}

declare namespace $ {
    /**
     * Checks for undefined or passing given runtype.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_optional_demo
     */
    function $mol_data_optional<Sub extends $mol_data_value, Fallback extends undefined | (() => ReturnType<Sub>)>(sub: Sub, fallback?: Fallback): ((val: Parameters<Sub>[0] | undefined) => ReturnType<Sub> | (Fallback extends undefined ? undefined : ReturnType<Extract<Fallback, () => any>>)) & {
        config: {
            sub: Sub;
            fallback: Fallback | undefined;
        };
        Value: ReturnType<Sub> | (Fallback extends undefined ? undefined : ReturnType<Extract<Fallback, () => any>>);
    };
}

declare namespace $ {
    /**
     * Checks for null or passing given runtype.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_nullable_demo
     */
    function $mol_data_nullable<Sub extends $mol_data_value>(sub: Sub): ((val: Parameters<Sub>[0] | null) => ReturnType<Sub> | null) & {
        config: Sub;
        Value: ReturnType<Sub> | null;
    };
}

declare namespace $ {
    /**
     * Checks for some of given runtype or throws error.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_variant_demo
     */
    function $mol_data_variant<Sub extends $mol_data_value[]>(...sub: Sub): ((val: Parameters<Sub[number]>[0]) => ReturnType<Sub[number]>) & {
        config: Sub;
        Value: ReturnType<Sub[number]>;
    };
}

declare namespace $ {
    /**
     * Checks for equality to given value and returns expected type.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_const_demo
     */
    function $mol_data_const<const Val>(ref: Val): ((val: Val) => Val) & {
        config: Val;
        Value: Val;
    };
}

declare namespace $ {
    /**
     * Checks for array of given runtype and returns expected type.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_array_demo
     */
    function $mol_data_array<Sub extends $mol_data_value>(sub: Sub): ((val: readonly Parameters<Sub>[0][]) => readonly ReturnType<Sub>[]) & {
        config: Sub;
        Value: readonly ReturnType<Sub>[];
    };
}

declare namespace $ {
    const $yuf_sj_ui_description_model_dto: ((val: {
        name?: string | undefined;
        description?: string | undefined;
    }) => Readonly<{
        name?: string | undefined;
        description?: string | undefined;
    }>) & {
        config: {
            name: ((val: string | undefined) => string | undefined) & {
                config: {
                    sub: (val: string) => string;
                    fallback: (() => string) | undefined;
                };
                Value: string | undefined;
            };
            description: ((val: string | undefined) => string | undefined) & {
                config: {
                    sub: (val: string) => string;
                    fallback: (() => string) | undefined;
                };
                Value: string | undefined;
            };
        };
        Value: Readonly<{
            name?: string | undefined;
            description?: string | undefined;
        }>;
    };
    class $yuf_sj_ui_description_model extends $yuf_ws_entity<typeof $yuf_sj_ui_description_model_dto.Value> {
        type(): string;
        device(): string[];
        defaults(raw?: {}): Readonly<{
            name?: string | undefined;
            description?: string | undefined;
        }>;
        name(next?: string): string | undefined;
        description(next?: string): string | undefined;
    }
}

declare namespace $ {
    const $yuf_sj_ui_device_type: ((val: "JAMMER" | "SDR" | "JAMMER_MODULE") => "JAMMER" | "SDR" | "JAMMER_MODULE") & {
        config: [((val: "SDR") => "SDR") & {
            config: "SDR";
            Value: "SDR";
        }, ((val: "JAMMER") => "JAMMER") & {
            config: "JAMMER";
            Value: "JAMMER";
        }, ((val: "JAMMER_MODULE") => "JAMMER_MODULE") & {
            config: "JAMMER_MODULE";
            Value: "JAMMER_MODULE";
        }];
        Value: "JAMMER" | "SDR" | "JAMMER_MODULE";
    };
    const $yuf_sj_ui_device_type_status: ((val: "ok" | "err" | "na" | "reset-planned" | "resetting") => "ok" | "err" | "na" | "reset-planned" | "resetting") & {
        config: [((val: "ok") => "ok") & {
            config: "ok";
            Value: "ok";
        }, ((val: "err") => "err") & {
            config: "err";
            Value: "err";
        }, ((val: "na") => "na") & {
            config: "na";
            Value: "na";
        }, ((val: "reset-planned") => "reset-planned") & {
            config: "reset-planned";
            Value: "reset-planned";
        }, ((val: "resetting") => "resetting") & {
            config: "resetting";
            Value: "resetting";
        }];
        Value: "ok" | "err" | "na" | "reset-planned" | "resetting";
    };
}

declare namespace $ {
    function $mol_base64_encode(src: Uint8Array<ArrayBuffer>): string;
}

declare namespace $ {
    function $mol_base64_encode_node(str: Uint8Array<ArrayBuffer>): string;
}

declare namespace $ {
    const $yuf_sj_ui_device_updater_model_dto: ((val: {
        data?: string | null | undefined;
        progress?: number | null | undefined;
        type: "JAMMER" | "SDR" | "JAMMER_MODULE";
    }) => Readonly<{
        data?: string | null | undefined;
        progress?: number | null | undefined;
        type: "JAMMER" | "SDR" | "JAMMER_MODULE";
    }>) & {
        config: {
            type: ((val: "JAMMER" | "SDR" | "JAMMER_MODULE") => "JAMMER" | "SDR" | "JAMMER_MODULE") & {
                config: [((val: "SDR") => "SDR") & {
                    config: "SDR";
                    Value: "SDR";
                }, ((val: "JAMMER") => "JAMMER") & {
                    config: "JAMMER";
                    Value: "JAMMER";
                }, ((val: "JAMMER_MODULE") => "JAMMER_MODULE") & {
                    config: "JAMMER_MODULE";
                    Value: "JAMMER_MODULE";
                }];
                Value: "JAMMER" | "SDR" | "JAMMER_MODULE";
            };
            data: ((val: string | null | undefined) => string | null | undefined) & {
                config: {
                    sub: ((val: string | null) => string | null) & {
                        config: (val: string) => string;
                        Value: string | null;
                    };
                    fallback: (() => string | null) | undefined;
                };
                Value: string | null | undefined;
            };
            progress: ((val: number | null | undefined) => number | null | undefined) & {
                config: {
                    sub: ((val: number | null) => number | null) & {
                        config: (val: number) => number;
                        Value: number | null;
                    };
                    fallback: (() => number | null) | undefined;
                };
                Value: number | null | undefined;
            };
        };
        Value: Readonly<{
            data?: string | null | undefined;
            progress?: number | null | undefined;
            type: "JAMMER" | "SDR" | "JAMMER_MODULE";
        }>;
    };
    class $yuf_sj_ui_device_updater_model extends $yuf_ws_entity<typeof $yuf_sj_ui_device_updater_model_dto.Value> {
        type(): string;
        device(): string[];
        defaults(raw?: {}): Readonly<{
            data?: string | null | undefined;
            progress?: number | null | undefined;
            type: "JAMMER" | "SDR" | "JAMMER_MODULE";
        }>;
        protected file_buffer(file: File): Uint8Array<ArrayBuffer>;
        update(data: ReturnType<this['defaults']> & {
            file?: File;
        }): void;
        device_type(): "JAMMER" | "SDR" | "JAMMER_MODULE";
        draft_mem_only(): boolean;
        progress(next?: number | null): number | null;
        supported_options(): Record<"JAMMER" | "SDR" | "JAMMER_MODULE", string>;
    }
}

declare namespace $ {
    const password_dto: ((val: {
        password_old: string;
        password_new: string;
    }) => Readonly<{
        password_old: string;
        password_new: string;
    }>) & {
        config: {
            password_old: (val: string) => string;
            password_new: (val: string) => string;
        };
        Value: Readonly<{
            password_old: string;
            password_new: string;
        }>;
    };
    export class $yuf_sj_ui_device_reboot_model extends $yuf_ws_entity<typeof password_dto.Value> {
        type(): string;
        device(): string[];
        defaults(raw?: {}): Readonly<{
            password_old: string;
            password_new: string;
        }>;
    }
    export {};
}

declare namespace $ {
    const $yuf_sj_ui_device_info_model_dto: ((val: {
        status?: "ok" | "err" | "na" | "reset-planned" | "resetting" | null | undefined;
        type: "JAMMER" | "SDR" | "JAMMER_MODULE";
        firmware_version: string;
        serial_number: string;
        uptime: number;
        status_updated_at: number;
    }) => Readonly<{
        status?: "ok" | "err" | "na" | "reset-planned" | "resetting" | null | undefined;
        type: "JAMMER" | "SDR" | "JAMMER_MODULE";
        firmware_version: string;
        serial_number: string;
        uptime: number;
        status_updated_at: number;
    }>) & {
        config: {
            type: ((val: "JAMMER" | "SDR" | "JAMMER_MODULE") => "JAMMER" | "SDR" | "JAMMER_MODULE") & {
                config: [((val: "SDR") => "SDR") & {
                    config: "SDR";
                    Value: "SDR";
                }, ((val: "JAMMER") => "JAMMER") & {
                    config: "JAMMER";
                    Value: "JAMMER";
                }, ((val: "JAMMER_MODULE") => "JAMMER_MODULE") & {
                    config: "JAMMER_MODULE";
                    Value: "JAMMER_MODULE";
                }];
                Value: "JAMMER" | "SDR" | "JAMMER_MODULE";
            };
            firmware_version: (val: string) => string;
            serial_number: (val: string) => string;
            uptime: (val: number) => number;
            status: ((val: "ok" | "err" | "na" | "reset-planned" | "resetting" | null | undefined) => "ok" | "err" | "na" | "reset-planned" | "resetting" | null | undefined) & {
                config: {
                    sub: ((val: "ok" | "err" | "na" | "reset-planned" | "resetting" | null) => "ok" | "err" | "na" | "reset-planned" | "resetting" | null) & {
                        config: ((val: "ok" | "err" | "na" | "reset-planned" | "resetting") => "ok" | "err" | "na" | "reset-planned" | "resetting") & {
                            config: [((val: "ok") => "ok") & {
                                config: "ok";
                                Value: "ok";
                            }, ((val: "err") => "err") & {
                                config: "err";
                                Value: "err";
                            }, ((val: "na") => "na") & {
                                config: "na";
                                Value: "na";
                            }, ((val: "reset-planned") => "reset-planned") & {
                                config: "reset-planned";
                                Value: "reset-planned";
                            }, ((val: "resetting") => "resetting") & {
                                config: "resetting";
                                Value: "resetting";
                            }];
                            Value: "ok" | "err" | "na" | "reset-planned" | "resetting";
                        };
                        Value: "ok" | "err" | "na" | "reset-planned" | "resetting" | null;
                    };
                    fallback: (() => "ok" | "err" | "na" | "reset-planned" | "resetting" | null) | undefined;
                };
                Value: "ok" | "err" | "na" | "reset-planned" | "resetting" | null | undefined;
            };
            status_updated_at: (val: number) => number;
        };
        Value: Readonly<{
            status?: "ok" | "err" | "na" | "reset-planned" | "resetting" | null | undefined;
            type: "JAMMER" | "SDR" | "JAMMER_MODULE";
            firmware_version: string;
            serial_number: string;
            uptime: number;
            status_updated_at: number;
        }>;
    };
    class $yuf_sj_ui_device_info_model extends $yuf_ws_entity<typeof $yuf_sj_ui_device_info_model_dto.Value> {
        type(): string;
        device(): string[];
        defaults(raw?: {}): Readonly<{
            status?: "ok" | "err" | "na" | "reset-planned" | "resetting" | null | undefined;
            type: "JAMMER" | "SDR" | "JAMMER_MODULE";
            firmware_version: string;
            serial_number: string;
            uptime: number;
            status_updated_at: number;
        }>;
        uptime(): $mol_time_moment;
        uptime_dur(): $mol_time_duration;
        device_status(next?: 'reset-planned' | null): "ok" | "err" | "na" | "reset-planned" | "resetting" | null;
        device_status_updated_at(): $mol_time_moment;
        reboot_enabled(): boolean;
        reboot(): void;
        session(): $yuf_session;
        logout_supported(): boolean;
        logout(): void;
        serial(): string;
        device_type(): "JAMMER" | "SDR" | "JAMMER_MODULE";
        version_check_url(): string;
        version_latest(type: typeof $yuf_sj_ui_device_type.Value): string;
        protected firmware(): $yuf_sj_ui_device_updater_model;
        firmware_version(): string;
        protected password_model(): $yuf_sj_ui_device_reboot_model;
        password(next?: {
            password_old: string;
            password_new: string;
        }): null;
    }
}

declare namespace $ {

	export class $yuf_sj_ui_form_draft extends $mol_form_draft {
		submit_activate_fork( next?: any ): any
		changed_message( ): string
	}
	
}

//# sourceMappingURL=draft.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_form_draft extends $.$yuf_sj_ui_form_draft {
        submit_activate_fork(e?: Event): void;
        result(next?: string | null): any;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_sj_ui_textarea extends $mol_textarea {
		spellcheck( ): boolean
	}
	
}

//# sourceMappingURL=textarea.view.tree.d.ts.map
declare namespace $.$$ {
    const dummy_template: $mol_syntax2<{
        'brace-open': RegExp;
        'brace-close': RegExp;
        placeholder: RegExp;
    }>;
    class $yuf_sj_ui_textarea extends $.$yuf_sj_ui_textarea {
        syntax(): $mol_syntax2<{
            'brace-open': RegExp;
            'brace-close': RegExp;
            placeholder: RegExp;
        }>;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_ui_description_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_description_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_description_form['Bid'] >['required'] >[0]
	>
	type __yuf_sj_ui_description_form_2 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_description_form['min'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_description_form['Bid'] >['min'] >[0]
	>
	type __yuf_sj_ui_description_form_3 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_description_form['ip4'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_description_form['Bid'] >['ip4'] >[0]
	>
	type __yuf_sj_ui_description_form_4 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_description_form['latin_digits_alpha'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_description_form['Bid'] >['latin_digits_alpha'] >[0]
	>
	type $mol_string__value_yuf_sj_ui_description_form_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_string__submit_yuf_sj_ui_description_form_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__length_max_yuf_sj_ui_description_form_7 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_form_field__name_yuf_sj_ui_description_form_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_form['device_id_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_description_form_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__control_yuf_sj_ui_description_form_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_form['Device_id'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_sj_ui_textarea__length_max_yuf_sj_ui_description_form_11 = $mol_type_enforce<
		number
		,
		ReturnType< $yuf_sj_ui_textarea['length_max'] >
	>
	type $yuf_sj_ui_textarea__value_yuf_sj_ui_description_form_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_form['value_str'] >
		,
		ReturnType< $yuf_sj_ui_textarea['value'] >
	>
	type $mol_form_field__name_yuf_sj_ui_description_form_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_form['description_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_description_form_14 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__control_yuf_sj_ui_description_form_15 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_form['Description'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_form_bid__value_yuf_sj_ui_description_form_16 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_sj_ui_description_form extends $yuf_sj_ui_form_draft {
		required( id: any): ReturnType< ReturnType< $yuf_sj_ui_description_form['Bid'] >['required'] >
		min( id: any): ReturnType< ReturnType< $yuf_sj_ui_description_form['Bid'] >['min'] >
		ip4( id: any): ReturnType< ReturnType< $yuf_sj_ui_description_form['Bid'] >['ip4'] >
		latin_digits_alpha( id: any): ReturnType< ReturnType< $yuf_sj_ui_description_form['Bid'] >['latin_digits_alpha'] >
		device_id_name( ): string
		submit_activate_fork( next?: any ): any
		Device_id( ): $mol_string
		Device_id_field( ): $mol_form_field
		description_name( ): string
		Description( ): $yuf_sj_ui_textarea
		Description_field( ): $mol_form_field
		model( ): $yuf_sj_ui_description_model
		Bid( ): $yuf_form_bid
		form_fields( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_description_form extends $.$yuf_sj_ui_description_form {
    }
}

declare namespace $ {
    let $yuf_sj_ui_theme_gap: Record<"page_s" | "page_m" | "page_l" | "page_xl", $mol_style_func<"var", unknown>>;
}

declare namespace $ {
}

declare namespace $ {

	type $yuf_sj_ui_description_form__model_yuf_sj_ui_description_page_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_page['model'] >
		,
		ReturnType< $yuf_sj_ui_description_form['model'] >
	>
	export class $yuf_sj_ui_description_page extends $mol_page {
		Close( ): any
		model( ): $yuf_sj_ui_description_model
		Form( ): $yuf_sj_ui_description_form
		title( ): string
		param_prefix( ): string
		tools( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	type $mol_labeler__title_yuf_sj_ui_description_card_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_card['device_id_name'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_ui_description_card_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_labeler__title_yuf_sj_ui_description_card_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_description_card['description_name'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_ui_description_card_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	export class $yuf_sj_ui_description_card extends $yuf_sj_ui_dash_card {
		name( ): ReturnType< ReturnType< $yuf_sj_ui_description_card['model'] >['name'] >
		description( ): ReturnType< ReturnType< $yuf_sj_ui_description_card['model'] >['description'] >
		device_type( ): ReturnType< ReturnType< $yuf_sj_ui_description_card['info_model'] >['device_type'] >
		device_id_name( ): ReturnType< ReturnType< $yuf_sj_ui_description_card['Description_form'] >['device_id_name'] >
		description_name( ): ReturnType< ReturnType< $yuf_sj_ui_description_card['Description_form'] >['description_name'] >
		description_title( ): ReturnType< ReturnType< $yuf_sj_ui_description_card['Description_page'] >['title'] >
		Name( ): $mol_labeler
		Description( ): $mol_labeler
		model( ): $yuf_sj_ui_description_model
		info_model( ): $yuf_sj_ui_device_info_model
		Description_form( ): $yuf_sj_ui_description_form
		Description_page( ): $yuf_sj_ui_description_page
		title( ): ReturnType< $yuf_sj_ui_description_card['description_title'] >
		content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=card.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {
    export const $yuf_sj_ui_network_model_type_dto: ((val: "dhcp" | "static") => "dhcp" | "static") & {
        config: [((val: "static") => "static") & {
            config: "static";
            Value: "static";
        }, ((val: "dhcp") => "dhcp") & {
            config: "dhcp";
            Value: "dhcp";
        }];
        Value: "dhcp" | "static";
    };
    const network_settings_dto: ((val: {
        gateway?: string | undefined;
        ip?: string | undefined;
        dns?: string | undefined;
        dns2?: string | undefined;
        network_type: "dhcp" | "static";
    }) => Readonly<{
        gateway?: string | undefined;
        ip?: string | undefined;
        dns?: string | undefined;
        dns2?: string | undefined;
        network_type: "dhcp" | "static";
    }>) & {
        config: {
            network_type: ((val: "dhcp" | "static") => "dhcp" | "static") & {
                config: [((val: "static") => "static") & {
                    config: "static";
                    Value: "static";
                }, ((val: "dhcp") => "dhcp") & {
                    config: "dhcp";
                    Value: "dhcp";
                }];
                Value: "dhcp" | "static";
            };
            ip: ((val: string | undefined) => string | undefined) & {
                config: {
                    sub: (val: string) => string;
                    fallback: (() => string) | undefined;
                };
                Value: string | undefined;
            };
            gateway: ((val: string | undefined) => string | undefined) & {
                config: {
                    sub: (val: string) => string;
                    fallback: (() => string) | undefined;
                };
                Value: string | undefined;
            };
            dns: ((val: string | undefined) => string | undefined) & {
                config: {
                    sub: (val: string) => string;
                    fallback: (() => string) | undefined;
                };
                Value: string | undefined;
            };
            dns2: ((val: string | undefined) => string | undefined) & {
                config: {
                    sub: (val: string) => string;
                    fallback: (() => string) | undefined;
                };
                Value: string | undefined;
            };
        };
        Value: Readonly<{
            gateway?: string | undefined;
            ip?: string | undefined;
            dns?: string | undefined;
            dns2?: string | undefined;
            network_type: "dhcp" | "static";
        }>;
    };
    export class $yuf_sj_ui_network_model extends $yuf_ws_entity<typeof network_settings_dto.Value> {
        type(): string;
        device(): string[];
        defaults(raw?: {}): Readonly<{
            gateway?: string | undefined;
            ip?: string | undefined;
            dns?: string | undefined;
            dns2?: string | undefined;
            network_type: "dhcp" | "static";
        }>;
        ip_type(next?: typeof $yuf_sj_ui_network_model_type_dto.Value): "dhcp" | "static";
        ip(next?: string): string | undefined;
        gateway(next?: string): string | undefined;
        dns(next?: string): string | undefined;
        dns2(next?: string): string | undefined;
    }
    export {};
}

declare namespace $ {

	type $mol_check__checked_mol_check_list_1 = $mol_type_enforce<
		ReturnType< $mol_check_list['option_checked'] >
		,
		ReturnType< $mol_check['checked'] >
	>
	type $mol_check__label_mol_check_list_2 = $mol_type_enforce<
		ReturnType< $mol_check_list['option_label'] >
		,
		ReturnType< $mol_check['label'] >
	>
	type $mol_check__enabled_mol_check_list_3 = $mol_type_enforce<
		ReturnType< $mol_check_list['option_enabled'] >
		,
		ReturnType< $mol_check['enabled'] >
	>
	type $mol_check__hint_mol_check_list_4 = $mol_type_enforce<
		ReturnType< $mol_check_list['option_hint'] >
		,
		ReturnType< $mol_check['hint'] >
	>
	type $mol_check__minimal_height_mol_check_list_5 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_check['minimal_height'] >
	>
	export class $mol_check_list extends $mol_view {
		option_checked( id: any, next?: boolean ): boolean
		option_title( id: any): string
		option_label( id: any): readonly(any)[]
		enabled( ): boolean
		option_enabled( id: any): ReturnType< $mol_check_list['enabled'] >
		option_hint( id: any): string
		items( ): readonly($mol_check)[]
		dictionary( ): Record<string, any>
		Option( id: any): $mol_check
		options( ): Record<string, any>
		keys( ): readonly(string)[]
		sub( ): ReturnType< $mol_check_list['items'] >
	}
	
}

//# sourceMappingURL=list.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * List of checkboxes
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_list_demo
     */
    class $mol_check_list extends $.$mol_check_list {
        options(): {
            [key: string]: string;
        };
        dictionary(next?: Record<string, boolean>): Record<string, boolean>;
        option_checked(id: string, next?: boolean | null): boolean;
        keys(): readonly string[];
        items(): $.$mol_check[];
        option_title(key: string): string;
    }
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_switch extends $mol_check_list {
		value( next?: string ): string
	}
	
}

//# sourceMappingURL=switch.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Buttons which switching the state
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_switch_demo
     */
    class $mol_switch extends $.$mol_switch {
        value(next?: string): string;
        option_checked(key: string, next?: boolean): boolean;
    }
}

declare namespace $ {

	type __yuf_sj_ui_network_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_form['Bid'] >['required'] >[0]
	>
	type __yuf_sj_ui_network_form_2 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_form['min'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_form['Bid'] >['min'] >[0]
	>
	type __yuf_sj_ui_network_form_3 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_form['max'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_form['Bid'] >['max'] >[0]
	>
	type __yuf_sj_ui_network_form_4 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_form['ip4'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_form['Bid'] >['ip4'] >[0]
	>
	type __yuf_sj_ui_network_form_5 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_form['ip4_mask_required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_form['Bid'] >['ip4_mask_required'] >[0]
	>
	type $mol_switch__value_yuf_sj_ui_network_form_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_type'] >
		,
		ReturnType< $mol_switch['value'] >
	>
	type $mol_switch__options_yuf_sj_ui_network_form_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_type_options'] >
		,
		ReturnType< $mol_switch['options'] >
	>
	type $mol_view__sub_yuf_sj_ui_network_form_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_form_field__name_yuf_sj_ui_network_form_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_type_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__content_yuf_sj_ui_network_form_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	type $mol_string__length_max_yuf_sj_ui_network_form_11 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_string__hint_yuf_sj_ui_network_form_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_mask_hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__submit_yuf_sj_ui_network_form_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__enabled_yuf_sj_ui_network_form_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_edit_enabled'] >
		,
		ReturnType< $mol_string['enabled'] >
	>
	type $mol_string__value_yuf_sj_ui_network_form_15 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__name_yuf_sj_ui_network_form_16 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_network_form_17 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__control_yuf_sj_ui_network_form_18 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['Ip'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_string__length_max_yuf_sj_ui_network_form_19 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_string__hint_yuf_sj_ui_network_form_20 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__submit_yuf_sj_ui_network_form_21 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__enabled_yuf_sj_ui_network_form_22 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_edit_enabled'] >
		,
		ReturnType< $mol_string['enabled'] >
	>
	type $mol_string__value_yuf_sj_ui_network_form_23 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__name_yuf_sj_ui_network_form_24 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['gateway_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_network_form_25 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__control_yuf_sj_ui_network_form_26 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['Gateway'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_string__length_max_yuf_sj_ui_network_form_27 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_string__hint_yuf_sj_ui_network_form_28 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__submit_yuf_sj_ui_network_form_29 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__enabled_yuf_sj_ui_network_form_30 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_edit_enabled'] >
		,
		ReturnType< $mol_string['enabled'] >
	>
	type $mol_string__value_yuf_sj_ui_network_form_31 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__name_yuf_sj_ui_network_form_32 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['dns_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_network_form_33 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__control_yuf_sj_ui_network_form_34 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['Dns'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_string__length_max_yuf_sj_ui_network_form_35 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_string__hint_yuf_sj_ui_network_form_36 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__submit_yuf_sj_ui_network_form_37 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__enabled_yuf_sj_ui_network_form_38 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_edit_enabled'] >
		,
		ReturnType< $mol_string['enabled'] >
	>
	type $mol_string__value_yuf_sj_ui_network_form_39 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__name_yuf_sj_ui_network_form_40 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['dns2_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_network_form_41 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__control_yuf_sj_ui_network_form_42 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['Dns2'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $mol_view__sub_yuf_sj_ui_network_form_43 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['ip_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_form_bid__value_yuf_sj_ui_network_form_44 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_sj_ui_network_form extends $yuf_sj_ui_form_draft {
		required( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_form['Bid'] >['required'] >
		min( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_form['Bid'] >['min'] >
		max( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_form['Bid'] >['max'] >
		ip4( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_form['Bid'] >['ip4'] >
		ip4_mask_required( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_form['Bid'] >['ip4_mask_required'] >
		message_timeout( ): string
		ip_type_name( ): string
		ip_type( next?: string ): string
		static_title( ): string
		dhcp_title( ): string
		ip_type_options( ): ({ 
			'static': ReturnType< $yuf_sj_ui_network_form['static_title'] >,
			'dhcp': ReturnType< $yuf_sj_ui_network_form['dhcp_title'] >,
		}) 
		Ip_type( ): $mol_switch
		no_actual_ip_text( ): string
		No_actual_ip( ): $mol_view
		dhcp_actualize_content( ): readonly(any)[]
		Ip_type_field( ): $mol_form_field
		ip_name( ): string
		required_dhcp( id: any): string
		ip_mask_hint( ): string
		submit_activate_fork( next?: any ): any
		ip_edit_enabled( ): boolean
		Ip( ): $mol_string
		Ip_field( ): $mol_form_field
		gateway_name( ): string
		ip_hint( ): string
		Gateway( ): $mol_string
		Gateway_field( ): $mol_form_field
		dns_name( ): string
		Dns( ): $mol_string
		Dns_field( ): $mol_form_field
		dns2_name( ): string
		Dns2( ): $mol_string
		Dns2_field( ): $mol_form_field
		ip_content( ): readonly($mol_form_field)[]
		Ip_content( ): $mol_view
		model( ): $yuf_sj_ui_network_model
		Bid( ): $yuf_form_bid
		errors( ): Record<string, string> & ReturnType< $yuf_sj_ui_form_draft['errors'] >
		body( ): readonly($mol_form_field)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_network_form extends $.$yuf_sj_ui_network_form {
        ip_edit_enabled(): boolean;
        required_dhcp(key: string): string;
        need_actualize(): boolean;
        ip_content(): readonly $.$mol_form_field[];
        dhcp_actualize_content(): readonly any[];
        submit_activate_fork(e: Event): void;
        ip_type(next?: string): string;
        reset_dhcp_fields(): void;
        save(e?: Event): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_sj_ui_network_form__model_yuf_sj_ui_network_page_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_page['model'] >
		,
		ReturnType< $yuf_sj_ui_network_form['model'] >
	>
	export class $yuf_sj_ui_network_page extends $mol_page {
		Close( ): any
		Network_form( ): $yuf_sj_ui_network_form
		title( ): string
		param_prefix( ): string
		model( ): $yuf_sj_ui_network_model
		tools( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	type $mol_labeler__title_yuf_sj_ui_network_card_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_card['ip_type_name'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_ui_network_card_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_labeler__title_yuf_sj_ui_network_card_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_card['ip_name'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_ui_network_card_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_labeler__title_yuf_sj_ui_network_card_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_card['gateway_name'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_ui_network_card_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_labeler__title_yuf_sj_ui_network_card_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_card['dns_name'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_ui_network_card_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_labeler__title_yuf_sj_ui_network_card_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_card['dns2_name'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_ui_network_card_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	export class $yuf_sj_ui_network_card extends $yuf_sj_ui_dash_card {
		ip_type( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['model'] >['ip_type'] >
		ip( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['model'] >['ip'] >
		gateway( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['model'] >['gateway'] >
		dns( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['model'] >['dns'] >
		dns2( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['model'] >['dns2'] >
		network_title( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['Network_page'] >['title'] >
		ip_type_name( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['Network_form'] >['ip_type_name'] >
		ip_type_options( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['Network_form'] >['ip_type_options'] >
		ip_name( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['Network_form'] >['ip_name'] >
		gateway_name( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['Network_form'] >['gateway_name'] >
		dns_name( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['Network_form'] >['dns_name'] >
		dns2_name( ): ReturnType< ReturnType< $yuf_sj_ui_network_card['Network_form'] >['dns2_name'] >
		Ip_type( ): $mol_labeler
		Ip( ): $mol_labeler
		Gateway( ): $mol_labeler
		Dns( ): $mol_labeler
		Dns2( ): $mol_labeler
		network_content( ): readonly($mol_view)[]
		model( ): $yuf_sj_ui_network_model
		Network_page( ): $yuf_sj_ui_network_page
		Network_form( ): $yuf_sj_ui_network_form
		title( ): ReturnType< $yuf_sj_ui_network_card['network_title'] >
		content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=card.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_sj_ui_device_updater_version extends $mol_labeler {
		version( ): string
		title( ): string
		content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=version.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_time_duration_template__1 = $mol_type_enforce<
		`year`
		,
		string
	>
	type $yuf_time_duration_template__2 = $mol_type_enforce<
		`month`
		,
		string
	>
	type $yuf_time_duration_template__3 = $mol_type_enforce<
		`day`
		,
		string
	>
	type $yuf_time_duration_template__4 = $mol_type_enforce<
		`hour`
		,
		string
	>
	type $yuf_time_duration_template__5 = $mol_type_enforce<
		`minute`
		,
		string
	>
	type $yuf_time_duration_template__6 = $mol_type_enforce<
		`second`
		,
		string
	>
	export class $yuf_time_duration extends $mol_view {
		value( ): $mol_time_duration
		formatted( ): string
		normalized( ): ReturnType< $yuf_time_duration['value'] >
		show_minus( ): boolean
		template( ): readonly(string)[]
		year( ): string
		month( ): string
		day( ): string
		hour( ): string
		minute( ): string
		second( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=duration.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_time_duration extends $.$yuf_time_duration {
        normalized(): $mol_time_duration;
        part(key: string, index: number): string | null;
        formatted(): string;
    }
}

declare namespace $ {
    function $yuf_time_native_format(lang: string | undefined, template: string, native: Date): string;
}

declare namespace $ {

	export class $yuf_time_card extends $mol_view {
		hint( ): string
		formatted_date( ): string
		format( ): string
		format_hint( ): string
		local( ): boolean
		lang( ): string
		moment( ): $mol_time_moment | null
		attr( ): ({ 
			'title': ReturnType< $yuf_time_card['hint'] >,
		})  & ReturnType< $mol_view['attr'] >
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=card.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_time_card extends $.$yuf_time_card {
        lang(): string;
        protected native(): Date | null;
        protected format_value(format: string): string;
        formatted_date(): string;
        hint(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_time_duration__value_yuf_sj_ui_uptime_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_uptime['uptime_dur'] >
		,
		ReturnType< $yuf_time_duration['value'] >
	>
	type $yuf_time_card__moment_yuf_sj_ui_uptime_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_uptime['uptime'] >
		,
		ReturnType< $yuf_time_card['moment'] >
	>
	export class $yuf_sj_ui_uptime extends $mol_labeler {
		uptime_label( ): string
		uptime( ): $mol_time_moment
		formatted_date( ): ReturnType< ReturnType< $yuf_sj_ui_uptime['Uptime'] >['formatted_date'] >
		uptime_dur( ): $mol_time_duration
		Uptime_dur( ): $yuf_time_duration
		title( ): ReturnType< $yuf_sj_ui_uptime['uptime_label'] >
		Uptime( ): $yuf_time_card
		content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=uptime.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $.$$ {
    class $yuf_sj_ui_uptime extends $.$yuf_sj_ui_uptime {
        title(): string;
    }
}

declare namespace $ {

	export class $yuf_sj_ui_device_status extends $mol_view {
		mode_attr( ): string
		text_pending( ): string
		text( ): ReturnType< $yuf_sj_ui_device_status['text_pending'] >
		attr( ): ({ 
			'yuf_sj_ui_device_status_mode': ReturnType< $yuf_sj_ui_device_status['mode_attr'] >,
		})  & ReturnType< $mol_view['attr'] >
		value( ): any
		dict( ): Record<string, string>
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=status.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_device_status extends $.$yuf_sj_ui_device_status {
        text(): any;
        mode_attr(): any;
    }
}

declare namespace $ {
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_sj_ui_device_status__value_yuf_sj_ui_device_status_label_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_status_label['device_status'] >
		,
		ReturnType< $yuf_sj_ui_device_status['value'] >
	>
	export class $yuf_sj_ui_device_status_label extends $mol_labeler {
		device_status( ): any
		Status( ): $yuf_sj_ui_device_status
		title( ): string
		content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=label.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_ui_device_reboot_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_reboot_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_reboot_form['Bid'] >['required'] >[0]
	>
	type $yuf_password__value_yuf_sj_ui_device_reboot_form_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['value_str'] >
		,
		ReturnType< $yuf_password['value'] >
	>
	type $yuf_password__submit_yuf_sj_ui_device_reboot_form_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['submit_activate'] >
		,
		ReturnType< $yuf_password['submit'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_device_reboot_form_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_sj_ui_device_reboot_form_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['password_new_label'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_sj_ui_device_reboot_form_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['Password_new'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_password__value_yuf_sj_ui_device_reboot_form_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['value_str'] >
		,
		ReturnType< $yuf_password['value'] >
	>
	type $yuf_password__submit_yuf_sj_ui_device_reboot_form_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['submit_activate_fork'] >
		,
		ReturnType< $yuf_password['submit'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_device_reboot_form_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_sj_ui_device_reboot_form_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['password_new2_label'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_sj_ui_device_reboot_form_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['Password_new2'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_form_bid__value_yuf_sj_ui_device_reboot_form_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_sj_ui_device_reboot_form extends $mol_form {
		value_str( id: any, next?: string ): string
		required( id: any): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_form['Bid'] >['required'] >
		password_new_label( ): string
		Password_new( ): $yuf_password
		Password_new_field( ): $mol_form_field
		new_password_equal( id: any): string
		password_new2_label( ): string
		submit_activate_fork( next?: ReturnType< $yuf_sj_ui_device_reboot_form['submit_activate'] > ): ReturnType< $yuf_sj_ui_device_reboot_form['submit_activate'] >
		Password_new2( ): $yuf_password
		Password_new2_field( ): $mol_form_field
		password_old( next?: string ): string
		password_new( next?: string ): string
		password_new2( next?: string ): string
		reset( next?: any ): any
		Bid( ): $yuf_form_bid
		form_fields( ): readonly(any)[]
		submit_title( ): string
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_device_reboot_form extends $.$yuf_sj_ui_device_reboot_form {
        new_password_equal(field: string): string;
        value_str(id: string, next?: string): string;
        reset(): void;
        submit_activate_fork(e: Event): any;
    }
}

declare namespace $ {

	type $yuf_sj_ui_uptime__uptime_dur_yuf_sj_ui_device_reboot_page_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_page['uptime_dur'] >
		,
		ReturnType< $yuf_sj_ui_uptime['uptime_dur'] >
	>
	type $yuf_sj_ui_uptime__uptime_yuf_sj_ui_device_reboot_page_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_page['uptime'] >
		,
		ReturnType< $yuf_sj_ui_uptime['uptime'] >
	>
	type $yuf_sj_ui_device_status_label__device_status_yuf_sj_ui_device_reboot_page_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_page['device_status'] >
		,
		ReturnType< $yuf_sj_ui_device_status_label['device_status'] >
	>
	type $mol_button_major__enabled_yuf_sj_ui_device_reboot_page_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_page['reboot_enabled'] >
		,
		ReturnType< $mol_button_major['enabled'] >
	>
	type $mol_button_major__sub_yuf_sj_ui_device_reboot_page_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_major['sub'] >
	>
	type $mol_button_major__click_yuf_sj_ui_device_reboot_page_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_page['reboot'] >
		,
		ReturnType< $mol_button_major['click'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_reboot_page_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_reboot_page_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type __yuf_sj_ui_device_reboot_page_9 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_reboot_page['password_new'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_reboot_page['Admin_form'] >['password_new'] >[0]
	>
	type __yuf_sj_ui_device_reboot_page_10 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_reboot_page['password_old'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_reboot_page['Admin_form'] >['password_old'] >[0]
	>
	type $yuf_sj_ui_device_reboot_form__save_yuf_sj_ui_device_reboot_page_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_page['save_password'] >
		,
		ReturnType< $yuf_sj_ui_device_reboot_form['save'] >
	>
	export class $yuf_sj_ui_device_reboot_page extends $mol_page {
		Close( ): any
		uptime( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['model'] >['uptime'] >
		uptime_dur( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['model'] >['uptime_dur'] >
		reboot_enabled( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['model'] >['reboot_enabled'] >
		device_status( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['model'] >['device_status'] >
		Uptime_label( ): $yuf_sj_ui_uptime
		Status_label( ): $yuf_sj_ui_device_status_label
		reboot_label( ): string
		reboot( next?: any ): any
		Reboot( ): $mol_button_major
		Reboot_block( ): $mol_view
		Top( ): $mol_view
		save_password( next?: any ): any
		password_new( next?: ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['Admin_form'] >['password_new'] > ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['Admin_form'] >['password_new'] >
		password_old( next?: ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['Admin_form'] >['password_old'] > ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['Admin_form'] >['password_old'] >
		reset( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_page['Admin_form'] >['reset'] >
		Admin_form( ): $yuf_sj_ui_device_reboot_form
		title( ): string
		param_prefix( ): string
		tools( ): readonly(any)[]
		model( ): $yuf_sj_ui_device_info_model
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_device_reboot_page extends $.$yuf_sj_ui_device_reboot_page {
        save_password(e?: Event): void;
        reboot(e?: Event): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_sj_ui_device_updater_version__version_yuf_sj_ui_device_reboot_card_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_card['firmware_version'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_version['version'] >
	>
	type $yuf_sj_ui_uptime__uptime_yuf_sj_ui_device_reboot_card_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_card['uptime'] >
		,
		ReturnType< $yuf_sj_ui_uptime['uptime'] >
	>
	type $yuf_sj_ui_uptime__uptime_dur_yuf_sj_ui_device_reboot_card_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_reboot_card['uptime_dur'] >
		,
		ReturnType< $yuf_sj_ui_uptime['uptime_dur'] >
	>
	export class $yuf_sj_ui_device_reboot_card extends $yuf_sj_ui_dash_card {
		uptime( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_card['model'] >['uptime'] >
		uptime_dur( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_card['model'] >['uptime_dur'] >
		firmware_version( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_card['model'] >['firmware_version'] >
		admin_title( ): ReturnType< ReturnType< $yuf_sj_ui_device_reboot_card['Admin_page'] >['title'] >
		Version( ): $yuf_sj_ui_device_updater_version
		Uptime( ): $yuf_sj_ui_uptime
		model( ): $yuf_sj_ui_device_info_model
		Admin_page( ): $yuf_sj_ui_device_reboot_page
		title( ): ReturnType< $yuf_sj_ui_device_reboot_card['admin_title'] >
		content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=card.view.tree.d.ts.map
declare namespace $ {

	type $yuf_sj_ui_number_string__blur_event_yuf_sj_ui_number_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_number['blur_event'] >
		,
		ReturnType< $yuf_sj_ui_number_string['blur_event'] >
	>
	type $yuf_sj_ui_number_string__type_yuf_sj_ui_number_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_number['type'] >
		,
		ReturnType< $yuf_sj_ui_number_string['type'] >
	>
	type $yuf_sj_ui_number_string__value_yuf_sj_ui_number_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_number['value_string'] >
		,
		ReturnType< $yuf_sj_ui_number_string['value'] >
	>
	type $yuf_sj_ui_number_string__hint_yuf_sj_ui_number_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_number['hint'] >
		,
		ReturnType< $yuf_sj_ui_number_string['hint'] >
	>
	type $yuf_sj_ui_number_string__enabled_yuf_sj_ui_number_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_number['string_enabled'] >
		,
		ReturnType< $yuf_sj_ui_number_string['enabled'] >
	>
	type $yuf_sj_ui_number_string__submit_yuf_sj_ui_number_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_number['submit'] >
		,
		ReturnType< $yuf_sj_ui_number_string['submit'] >
	>
	export class $yuf_sj_ui_number extends $mol_number {
		blur_event( next?: any ): any
		String( ): $yuf_sj_ui_number_string
	}
	
	export class $yuf_sj_ui_number_string extends $mol_string {
		blur_event( next?: any ): any
		event( ): ({ 
			blur( next?: ReturnType< $yuf_sj_ui_number_string['blur_event'] > ): ReturnType< $yuf_sj_ui_number_string['blur_event'] >,
		})  & ReturnType< $mol_string['event'] >
	}
	
}

//# sourceMappingURL=number.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_number extends $.$yuf_sj_ui_number {
        blur_event(): void;
    }
}

declare namespace $ {

	export class $mol_icon_arrow_up extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=up.view.tree.d.ts.map
declare namespace $ {
    /**
     * Checks for boolean and returns boolean type.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_boolean_demo
     */
    let $mol_data_boolean: (val: boolean) => boolean;
}

declare namespace $ {
    export const $yuf_sj_ui_log_model_level_dto: ((val: "error" | "warn" | "info" | "debug" | "trace") => "error" | "warn" | "info" | "debug" | "trace") & {
        config: [((val: "error") => "error") & {
            config: "error";
            Value: "error";
        }, ((val: "warn") => "warn") & {
            config: "warn";
            Value: "warn";
        }, ((val: "info") => "info") & {
            config: "info";
            Value: "info";
        }, ((val: "debug") => "debug") & {
            config: "debug";
            Value: "debug";
        }, ((val: "trace") => "trace") & {
            config: "trace";
            Value: "trace";
        }];
        Value: "error" | "warn" | "info" | "debug" | "trace";
    };
    const log_settings_dto: ((val: {
        level: "error" | "warn" | "info" | "debug" | "trace" | null;
    }) => Readonly<{
        level: "error" | "warn" | "info" | "debug" | "trace" | null;
    }>) & {
        config: {
            level: ((val: "error" | "warn" | "info" | "debug" | "trace" | null) => "error" | "warn" | "info" | "debug" | "trace" | null) & {
                config: ((val: "error" | "warn" | "info" | "debug" | "trace") => "error" | "warn" | "info" | "debug" | "trace") & {
                    config: [((val: "error") => "error") & {
                        config: "error";
                        Value: "error";
                    }, ((val: "warn") => "warn") & {
                        config: "warn";
                        Value: "warn";
                    }, ((val: "info") => "info") & {
                        config: "info";
                        Value: "info";
                    }, ((val: "debug") => "debug") & {
                        config: "debug";
                        Value: "debug";
                    }, ((val: "trace") => "trace") & {
                        config: "trace";
                        Value: "trace";
                    }];
                    Value: "error" | "warn" | "info" | "debug" | "trace";
                };
                Value: "error" | "warn" | "info" | "debug" | "trace" | null;
            };
        };
        Value: Readonly<{
            level: "error" | "warn" | "info" | "debug" | "trace" | null;
        }>;
    };
    const log_lines_dto: ((val: readonly string[]) => readonly string[]) & {
        config: (val: string) => string;
        Value: readonly string[];
    };
    export class $yuf_sj_ui_log_model_lines extends $yuf_ws_entity<typeof log_lines_dto.Value> {
        type(): string;
        defaults(raw?: typeof log_lines_dto.Value): readonly string[];
        limit(): number;
        level(): typeof $yuf_sj_ui_log_model_level_dto.Value | null | "";
        query(): Record<string, string>;
    }
    export class $yuf_sj_ui_log_model extends $yuf_ws_entity<typeof log_settings_dto.Value> {
        type(): string;
        defaults(raw?: {}): Readonly<{
            level: "error" | "warn" | "info" | "debug" | "trace" | null;
        }>;
        device(): string[];
        level(next?: typeof $yuf_sj_ui_log_model_level_dto.Value | null | ''): "" | "error" | "warn" | "info" | "debug" | "trace";
        levels_available(): Record<string, string>;
        lines_collected_max(): number;
        lines_max(next?: number): number;
        ws_logs_enabled(next?: boolean): boolean;
        server_logs_available(): boolean;
        log_enabled(): boolean;
        protected lines_sub(): $yuf_sj_ui_log_model_lines;
        lines(reset?: null): readonly string[];
        search_text(next?: string): string;
        protected search_text_debounce: null | $mol_after_timeout;
        search_text_normalized(reset?: null): readonly string[];
        visible_max(): number;
        indices(): number[];
        line(index: number): string;
    }
    export {};
}

declare namespace $ {

	type __yuf_sj_ui_log_page_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_log_page['log_level'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_log_page['model'] >['level'] >[0]
	>
	type __yuf_sj_ui_log_page_2 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_log_page['lines_max'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_log_page['model'] >['lines_max'] >[0]
	>
	type __yuf_sj_ui_log_page_3 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_log_page['search_text'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_log_page['model'] >['search_text'] >[0]
	>
	type $mol_view__sub_yuf_sj_ui_log_page_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_sj_ui_number__Dec_yuf_sj_ui_log_page_5 = $mol_type_enforce<
		any
		,
		ReturnType< $yuf_sj_ui_number['Dec'] >
	>
	type $yuf_sj_ui_number__Inc_yuf_sj_ui_log_page_6 = $mol_type_enforce<
		any
		,
		ReturnType< $yuf_sj_ui_number['Inc'] >
	>
	type $yuf_sj_ui_number__precision_change_yuf_sj_ui_log_page_7 = $mol_type_enforce<
		number
		,
		ReturnType< $yuf_sj_ui_number['precision_change'] >
	>
	type $yuf_sj_ui_number__value_min_yuf_sj_ui_log_page_8 = $mol_type_enforce<
		number
		,
		ReturnType< $yuf_sj_ui_number['value_min'] >
	>
	type $yuf_sj_ui_number__value_max_yuf_sj_ui_log_page_9 = $mol_type_enforce<
		number
		,
		ReturnType< $yuf_sj_ui_number['value_max'] >
	>
	type $yuf_sj_ui_number__hint_yuf_sj_ui_log_page_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['logs_max_title'] >
		,
		ReturnType< $yuf_sj_ui_number['hint'] >
	>
	type $yuf_sj_ui_number__value_yuf_sj_ui_log_page_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['lines_max'] >
		,
		ReturnType< $yuf_sj_ui_number['value'] >
	>
	type $mol_view__sub_yuf_sj_ui_log_page_12 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_ui_log_page_13 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_minor__hint_yuf_sj_ui_log_page_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['up_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__enabled_yuf_sj_ui_log_page_15 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['up_enabled'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__sub_yuf_sj_ui_log_page_16 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_sj_ui_log_page_17 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['up_event'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_view__sub_yuf_sj_ui_log_page_18 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_search__hint_yuf_sj_ui_log_page_19 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['filter_text_hint'] >
		,
		ReturnType< $mol_search['hint'] >
	>
	type $mol_search__query_yuf_sj_ui_log_page_20 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['search_text'] >
		,
		ReturnType< $mol_search['query'] >
	>
	type $mol_select__Filter_yuf_sj_ui_log_page_21 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_select['Filter'] >
	>
	type $mol_select__trigger_enabled_yuf_sj_ui_log_page_22 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['server_logs_available'] >
		,
		ReturnType< $mol_select['trigger_enabled'] >
	>
	type $mol_select__dictionary_yuf_sj_ui_log_page_23 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['log_levels_available'] >
		,
		ReturnType< $mol_select['dictionary'] >
	>
	type $mol_select__hint_yuf_sj_ui_log_page_24 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['log_level_hint'] >
		,
		ReturnType< $mol_select['hint'] >
	>
	type $mol_select__value_yuf_sj_ui_log_page_25 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['log_level'] >
		,
		ReturnType< $mol_select['value'] >
	>
	type $mol_view__sub_yuf_sj_ui_log_page_26 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_dimmer__minimal_height_yuf_sj_ui_log_page_27 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_dimmer['minimal_height'] >
	>
	type $mol_dimmer__needle_yuf_sj_ui_log_page_28 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['search_text'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_yuf_sj_ui_log_page_29 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['log_row'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_view__sub_yuf_sj_ui_log_page_30 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_log_page['rows'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_ui_log_page_31 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_ui_log_page extends $mol_page {
		log_level( next?: ReturnType< ReturnType< $yuf_sj_ui_log_page['model'] >['level'] > ): ReturnType< ReturnType< $yuf_sj_ui_log_page['model'] >['level'] >
		lines_max( next?: ReturnType< ReturnType< $yuf_sj_ui_log_page['model'] >['lines_max'] > ): ReturnType< ReturnType< $yuf_sj_ui_log_page['model'] >['lines_max'] >
		search_text( next?: ReturnType< ReturnType< $yuf_sj_ui_log_page['model'] >['search_text'] > ): ReturnType< ReturnType< $yuf_sj_ui_log_page['model'] >['search_text'] >
		log_levels_available( ): ReturnType< ReturnType< $yuf_sj_ui_log_page['model'] >['levels_available'] >
		server_logs_available( ): ReturnType< ReturnType< $yuf_sj_ui_log_page['model'] >['server_logs_available'] >
		Close( ): any
		Logs_max_number_label( ): $mol_view
		logs_max_title( ): string
		Logs_max_number( ): $yuf_sj_ui_number
		Logs_max_group( ): $mol_view
		Foot_tools_left( ): $mol_view
		up_hint( ): string
		up_enabled( ): boolean
		Up_icon( ): $mol_icon_arrow_up
		up_event( next?: any ): any
		Up( ): $mol_button_minor
		Foot_tools_right( ): $mol_view
		filter_text_hint( ): string
		Filter_text( ): $mol_search
		log_level_hint( ): string
		Log_level( ): $mol_select
		empty_text( ): string
		Empty_row( ): $mol_view
		empty_content( ): readonly(any)[]
		log_row( id: any): string
		Item( id: any): $mol_dimmer
		rows( ): readonly(any)[]
		List_dummy( ): $mol_view
		log_content( ): readonly(any)[]
		title( ): string
		param_prefix( ): string
		model( ): $yuf_sj_ui_log_model
		tools( ): readonly(any)[]
		foot( ): readonly(any)[]
		Title( ): $mol_view
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_log_page extends $.$yuf_sj_ui_log_page {
        log_row(index: number): string;
        rows(): $.$mol_dimmer[];
        scroll_reset(): null;
        log_content(): readonly any[];
        empty_content(): readonly any[];
        up_enabled(): boolean;
        up_event(): void;
        auto(): any;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_meter extends $mol_plugin {
		zoom( ): number
		width( next?: number ): number
		height( next?: number ): number
		left( next?: number ): number
		right( next?: number ): number
		bottom( next?: number ): number
		top( next?: number ): number
	}
	
}

//# sourceMappingURL=meter.view.tree.d.ts.map
declare namespace $.$$ {
    /** @deprecated Use $mol_view..view_rect **/
    class $mol_meter extends $.$mol_meter {
        rect(): {
            left: number;
            top: number;
            right: number;
            bottom: number;
            width: number;
            height: number;
            zoom: number;
        };
        top(): number;
        bottom(): number;
        left(): number;
        right(): number;
        width(): number;
        height(): number;
        zoom(): number;
    }
}

declare namespace $ {
    class $mol_vector<Value, Length extends number> extends Array<Value> {
        get length(): Length;
        constructor(...values: Value[] & {
            length: Length;
        });
        map<Res>(convert: (value: Value, index: number, array: this) => Res, self?: any): $mol_vector<Res, Length>;
        merged<Patch>(patches: readonly Patch[] & {
            length: Length;
        }, combine: (value: Value, patch: Patch) => Value): this;
        limited(this: $mol_vector<number, Length>, limits: readonly (readonly [number, number])[] & {
            length: Length;
        }): this;
        added0(this: $mol_vector<number, Length>, diff: number): this;
        added1(this: $mol_vector<number, Length>, diff: readonly number[] & {
            length: Length;
        }): this;
        substracted1(this: $mol_vector<number, Length>, diff: readonly number[] & {
            length: Length;
        }): this;
        multed0(this: $mol_vector<number, Length>, mult: number): this;
        multed1(this: $mol_vector<number, Length>, mults: readonly number[] & {
            length: Length;
        }): this;
        divided1(this: $mol_vector<number, Length>, mults: readonly number[] & {
            length: Length;
        }): this;
        powered0(this: $mol_vector<number, Length>, mult: number): this;
        expanded1(this: $mol_vector<$mol_vector_range<number>, Length>, point: readonly number[] & {
            length: Length;
        }): this;
        expanded2(this: $mol_vector<$mol_vector_range<number>, Length>, point: readonly (readonly [number, number])[] & {
            length: Length;
        }): this;
        center<Item extends $mol_vector<number, number>>(this: $mol_vector<Item, Length>): Item;
        distance(this: $mol_vector<$mol_vector<number, number>, Length>): number;
        transponed(this: $mol_vector<$mol_vector<number, number>, Length>): $mol_vector<$mol_vector<number, Length>, typeof this[0]['length']>;
        get x(): Value;
        set x(next: Value);
        get y(): Value;
        set y(next: Value);
        get z(): Value;
        set z(next: Value);
    }
    class $mol_vector_1d<Value> extends $mol_vector<Value, 1> {
    }
    class $mol_vector_2d<Value> extends $mol_vector<Value, 2> {
    }
    class $mol_vector_3d<Value> extends $mol_vector<Value, 3> {
    }
    class $mol_vector_range<Value> extends $mol_vector<Value, 2> {
        0: Value;
        1: Value;
        constructor(min: Value, max?: Value);
        get min(): Value;
        set min(next: Value);
        get max(): Value;
        set max(next: Value);
        get inversed(): $mol_vector_range<Value>;
        expanded0(value: Value): $mol_vector_range<Value>;
    }
    let $mol_vector_range_full: $mol_vector_range<number>;
    class $mol_vector_matrix<Width extends number, Height extends number> extends $mol_vector<readonly number[] & {
        length: Width;
    }, Height> {
        added2(diff: readonly (readonly number[] & {
            length: Width;
        })[] & {
            length: Height;
        }): this;
        multed2(diff: readonly (readonly number[] & {
            length: Width;
        })[] & {
            length: Height;
        }): this;
    }
}

declare namespace $ {

	type $mol_vector_2d__mol_touch_1 = $mol_type_enforce<
		[ number, number ]
		,
		ConstructorParameters< typeof $mol_vector_2d<number> >
	>
	type $mol_vector_2d__mol_touch_2 = $mol_type_enforce<
		[ number, number ]
		,
		ConstructorParameters< typeof $mol_vector_2d<number> >
	>
	type $mol_vector_2d__mol_touch_3 = $mol_type_enforce<
		[ number, number ]
		,
		ConstructorParameters< typeof $mol_vector_2d<number> >
	>
	export class $mol_touch extends $mol_plugin {
		event_start( next?: any ): any
		event_move( next?: any ): any
		event_end( next?: any ): any
		event_leave( next?: any ): any
		event_wheel( next?: any ): any
		start_zoom( next?: number ): number
		start_distance( next?: number ): number
		zoom( next?: number ): number
		allow_draw( ): boolean
		allow_pan( ): boolean
		allow_zoom( ): boolean
		action_type( next?: string ): string
		action_point( next?: $mol_vector_2d<number> ): $mol_vector_2d<number>
		start_pan( next?: readonly(any)[] ): readonly(any)[]
		pan( next?: $mol_vector_2d<number> ): $mol_vector_2d<number>
		pointer_center( ): $mol_vector_2d<number>
		start_pos( next?: any ): any
		swipe_precision( ): number
		swipe_right( next?: any ): any
		swipe_bottom( next?: any ): any
		swipe_left( next?: any ): any
		swipe_top( next?: any ): any
		swipe_from_right( next?: any ): any
		swipe_from_bottom( next?: any ): any
		swipe_from_left( next?: any ): any
		swipe_from_top( next?: any ): any
		swipe_to_right( next?: any ): any
		swipe_to_bottom( next?: any ): any
		swipe_to_left( next?: any ): any
		swipe_to_top( next?: any ): any
		draw_start( next?: any ): any
		draw( next?: any ): any
		draw_end( next?: any ): any
		style( ): ({ 
			'touch-action': string,
			'overscroll-behavior': string,
		})  & ReturnType< $mol_plugin['style'] >
		event( ): ({ 
			pointerdown( next?: ReturnType< $mol_touch['event_start'] > ): ReturnType< $mol_touch['event_start'] >,
			pointermove( next?: ReturnType< $mol_touch['event_move'] > ): ReturnType< $mol_touch['event_move'] >,
			pointerup( next?: ReturnType< $mol_touch['event_end'] > ): ReturnType< $mol_touch['event_end'] >,
			pointerleave( next?: ReturnType< $mol_touch['event_leave'] > ): ReturnType< $mol_touch['event_leave'] >,
			wheel( next?: ReturnType< $mol_touch['event_wheel'] > ): ReturnType< $mol_touch['event_wheel'] >,
		})  & ReturnType< $mol_plugin['event'] >
	}
	
}

//# sourceMappingURL=touch.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Plugin for touch gestures.
     * @see [mol_plugin](../plugin/readme.md)
     */
    class $mol_touch extends $.$mol_touch {
        auto(): void;
        pointer_events(next?: readonly PointerEvent[]): readonly PointerEvent[];
        pointer_coords(): $mol_vector<$mol_vector_2d<number>, number>;
        pointer_center(): $mol_vector_2d<number>;
        event_coords(event: PointerEvent | WheelEvent): $mol_vector_2d<number>;
        action_point(): $mol_vector_2d<number>;
        event_eat(event: PointerEvent | WheelEvent): string;
        event_start(event: PointerEvent): void;
        event_move(event: PointerEvent): void;
        event_end(event: PointerEvent): void;
        event_leave(event: PointerEvent): void;
        swipe_left(event: PointerEvent): void;
        swipe_right(event: PointerEvent): void;
        swipe_top(event: PointerEvent): void;
        swipe_bottom(event: PointerEvent): void;
        event_wheel(event: WheelEvent): void;
    }
}

declare namespace $ {

	type $mol_touch__swipe_from_left_mol_book_1 = $mol_type_enforce<
		ReturnType< $mol_book['event_front_up'] >
		,
		ReturnType< $mol_touch['swipe_from_left'] >
	>
	type $mol_touch__swipe_to_left_mol_book_2 = $mol_type_enforce<
		ReturnType< $mol_book['event_front_down'] >
		,
		ReturnType< $mol_touch['swipe_to_left'] >
	>
	type $mol_book_page__Sub_mol_book_3 = $mol_type_enforce<
		ReturnType< $mol_book['page'] >
		,
		ReturnType< $mol_book_page['Sub'] >
	>
	type $mol_book_page__visible_mol_book_4 = $mol_type_enforce<
		ReturnType< $mol_book['page_visible'] >
		,
		ReturnType< $mol_book_page['visible'] >
	>
	type $mol_book_placeholder__title_mol_book_5 = $mol_type_enforce<
		ReturnType< $mol_book['title'] >
		,
		ReturnType< $mol_book_placeholder['title'] >
	>
	export class $mol_book extends $mol_view {
		pages_wrapped( ): readonly($mol_view)[]
		width( ): ReturnType< ReturnType< $mol_book['Meter'] >['width'] >
		Meter( ): $mol_meter
		event_front_up( next?: any ): any
		event_front_down( next?: any ): any
		Touch( ): $mol_touch
		page( id: any): any
		page_visible( id: any): boolean
		sub( ): ReturnType< $mol_book['pages_wrapped'] >
		minimal_width( ): number
		pages( ): readonly($mol_view)[]
		plugins( ): readonly($mol_plugin)[]
		Page( id: any): $mol_book_page
		Placeholder( ): $mol_book_placeholder
	}
	
	export class $mol_book_placeholder extends $mol_view {
		minimal_width( ): number
		attr( ): ({ 
			'tabindex': any,
		})  & ReturnType< $mol_view['attr'] >
	}
	
	export class $mol_book_page extends $mol_ghost {
		visible( ): boolean
		attr_static( ): ({ 
			'tabindex': number,
			'mol_book_page_visible': boolean,
		})  & ReturnType< $mol_ghost['attr_static'] >
		attr( ): ({ 
			'mol_book_page_focused': ReturnType< $mol_book_page['focused'] >,
			'mol_book_page_visible': ReturnType< $mol_book_page['visible'] >,
		})  & ReturnType< $mol_ghost['attr'] >
	}
	
}

//# sourceMappingURL=book.view.tree.d.ts.map
declare namespace $.$$ {
    /** @deprecated Use $mol_book2 **/
    class $mol_book extends $.$mol_book {
        pages_extended(): $mol_view[];
        break_point(): number;
        page(index: number): $mol_view;
        page_visible(index: number): boolean;
        pages_wrapped(): $mol_view[];
        title(): string;
        event_front_up(event?: Event): void;
        event_front_down(event?: Event): void;
    }
}

declare namespace $ {
}

declare namespace $ {

	type __yuf_sj_ui_device_updater_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_updater_form['version_latest'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_updater_form['model'] >['version_latest'] >[0]
	>
	type __yuf_sj_ui_device_updater_form_2 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_updater_form['progress'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_updater_form['firmware'] >['progress'] >[0]
	>
	type $mol_switch__value_yuf_sj_ui_device_updater_form_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['firmware_type'] >
		,
		ReturnType< $mol_switch['value'] >
	>
	type $mol_switch__options_yuf_sj_ui_device_updater_form_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['supported_options'] >
		,
		ReturnType< $mol_switch['options'] >
	>
	type $mol_form_field__name_yuf_sj_ui_device_updater_form_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['firmware_type_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_device_updater_form_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__content_yuf_sj_ui_device_updater_form_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_updater_form_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_updater_form_9 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_labeler__title_yuf_sj_ui_device_updater_form_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['version_title'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_ui_device_updater_form_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_button_open__title_yuf_sj_ui_device_updater_form_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['file_title'] >
		,
		ReturnType< $mol_button_open['title'] >
	>
	type $mol_button_open__multiple_yuf_sj_ui_device_updater_form_13 = $mol_type_enforce<
		boolean
		,
		ReturnType< $mol_button_open['multiple'] >
	>
	type $mol_button_open__files_yuf_sj_ui_device_updater_form_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['selected_files'] >
		,
		ReturnType< $mol_button_open['files'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_updater_form_15 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_form_field__name_yuf_sj_ui_device_updater_form_16 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['file_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_device_updater_form_17 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__content_yuf_sj_ui_device_updater_form_18 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	type __yuf_sj_ui_device_updater_form_19 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_updater_form['submit_activate'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_updater_form['Submit'] >['activate'] >[0]
	>
	type $mol_button_major__title_yuf_sj_ui_device_updater_form_20 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['submit_title'] >
		,
		ReturnType< $mol_button_major['title'] >
	>
	type $mol_button_major__enabled_yuf_sj_ui_device_updater_form_21 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['submit_allowed'] >
		,
		ReturnType< $mol_button_major['enabled'] >
	>
	type $mol_button_major__hint_yuf_sj_ui_device_updater_form_22 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['submit_hint'] >
		,
		ReturnType< $mol_button_major['hint'] >
	>
	type $mol_button_major__click_yuf_sj_ui_device_updater_form_23 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_form['submit'] >
		,
		ReturnType< $mol_button_major['click'] >
	>
	export class $yuf_sj_ui_device_updater_form extends $mol_form {
		version( ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_form['model'] >['firmware_version'] >
		version_latest( id: any): ReturnType< ReturnType< $yuf_sj_ui_device_updater_form['model'] >['version_latest'] >
		firmware( ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_form['model'] >['firmware'] >
		supported_options( ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_form['firmware'] >['supported_options'] >
		progress( next?: ReturnType< ReturnType< $yuf_sj_ui_device_updater_form['firmware'] >['progress'] > ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_form['firmware'] >['progress'] >
		firmware_type_name( ): string
		required_firmware_type( ): string
		firmware_type( next?: string ): string
		Firmware_type( ): $mol_switch
		Firmware_type_field( ): $mol_form_field
		version_title( ): string
		version_formatted( ): string
		Version_actual( ): $mol_view
		version_latest_formatted( ): string
		Version_latest( ): $mol_view
		Version_label( ): $mol_labeler
		file_name( ): string
		required_selected_file( ): string
		file_title( ): string
		selected_files( next?: readonly(File)[] ): readonly(File)[]
		File( ): $mol_button_open
		selected_file_name( ): string
		Selected_file( ): $mol_view
		selected_file_content( ): readonly(any)[]
		File_field( ): $mol_form_field
		submit_activate( next?: ReturnType< ReturnType< $yuf_sj_ui_device_updater_form['Submit'] >['activate'] > ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_form['Submit'] >['activate'] >
		selected_file( next?: any ): any
		version_min( id: any): string
		firmware_type_select_message( ): string
		model( ): $yuf_sj_ui_device_info_model
		body( ): readonly(any)[]
		submit_title( ): string
		message_done( ): string
		message_empty_firmware( ): string
		message_empty_firmware_type( ): string
		Submit( ): $mol_button_major
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_device_updater_form extends $.$yuf_sj_ui_device_updater_form {
        version_formatted(): string;
        version_latest_formatted(): string;
        selected_file(): File;
        selected_file_name(): string;
        required_firmware_type(): string;
        selected_files(next?: readonly File[]): readonly File[];
        required_selected_file(): string;
        form_invalid(): string;
        selected_file_content(): readonly any[];
        result(next?: string | Error): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_ui_device_updater_page_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_updater_page['progress'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_updater_page['firmware'] >['progress'] >[0]
	>
	type __yuf_sj_ui_device_updater_page_2 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_updater_page['firmware_type'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_updater_page['Updater_form'] >['firmware_type'] >[0]
	>
	type $yuf_sj_ui_device_updater_form__model_yuf_sj_ui_device_updater_page_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_page['model'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_form['model'] >
	>
	type $yuf_sj_ui_device_updater_form__version_min_yuf_sj_ui_device_updater_page_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_page['version_min'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_form['version_min'] >
	>
	type $yuf_sj_ui_device_updater_form__save_yuf_sj_ui_device_updater_page_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_page['upload'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_form['save'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_updater_page_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_updater_page_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_page['progress_status_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_button_major__title_yuf_sj_ui_device_updater_page_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_page['reset_title'] >
		,
		ReturnType< $mol_button_major['title'] >
	>
	type $mol_button_major__click_yuf_sj_ui_device_updater_page_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_page['reset'] >
		,
		ReturnType< $mol_button_major['click'] >
	>
	type $yuf_sj_ui_device_updater_page_progress_content__10 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_page['reset_content'] >[number]
		,
		$mol_view
	>
	type $mol_view__sub_yuf_sj_ui_device_updater_page_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_page['progress_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_ui_device_updater_page extends $mol_page {
		firmware( ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_page['model'] >['firmware'] >
		progress( next?: ReturnType< ReturnType< $yuf_sj_ui_device_updater_page['firmware'] >['progress'] > ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_page['firmware'] >['progress'] >
		device_type( ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_page['firmware'] >['device_type'] >
		Close( ): any
		version_min( id: any): string
		upload( next?: any ): any
		firmware_type( next?: ReturnType< ReturnType< $yuf_sj_ui_device_updater_page['Updater_form'] >['firmware_type'] > ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_page['Updater_form'] >['firmware_type'] >
		selected_file( ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_page['Updater_form'] >['selected_file'] >
		Updater_form( ): $yuf_sj_ui_device_updater_form
		form_content( ): readonly($mol_view)[]
		info( ): string
		Info( ): $mol_view
		progress_status_text( ): string
		success_jammer( ): string
		success_module( ): string
		progress_status_content( ): readonly($mol_view_content)[]
		Progress_status( ): $mol_view
		reset_title( ): string
		reset( next?: any ): any
		Reset( ): $mol_button_major
		reset_content( ): readonly($mol_view)[]
		progress_content( ): readonly($mol_view)[]
		Progress_block( ): $mol_view
		title( ): string
		param_prefix( ): string
		model( ): $yuf_sj_ui_device_info_model
		tools( ): readonly(any)[]
		file_name( next?: string ): string
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_device_updater_page extends $.$yuf_sj_ui_device_updater_page {
        upload(e?: Event): null | undefined;
        form_content(): readonly $mol_view[];
        progress_content(): readonly $mol_view[];
        reset_content(): readonly $mol_view[];
        protected success_reboot_task(): $mol_after_timeout;
        progress_status_content(): string[];
        info(): string;
        reset(e?: Event): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
    const auth_dto: ((val: {
        login?: string | null | undefined;
        password?: string | null | undefined;
        token?: string | null | undefined;
    }) => Readonly<{
        login?: string | null | undefined;
        password?: string | null | undefined;
        token?: string | null | undefined;
    }>) & {
        config: {
            login: ((val: string | null | undefined) => string | null | undefined) & {
                config: {
                    sub: ((val: string | null) => string | null) & {
                        config: (val: string) => string;
                        Value: string | null;
                    };
                    fallback: (() => string | null) | undefined;
                };
                Value: string | null | undefined;
            };
            password: ((val: string | null | undefined) => string | null | undefined) & {
                config: {
                    sub: ((val: string | null) => string | null) & {
                        config: (val: string) => string;
                        Value: string | null;
                    };
                    fallback: (() => string | null) | undefined;
                };
                Value: string | null | undefined;
            };
            token: ((val: string | null | undefined) => string | null | undefined) & {
                config: {
                    sub: ((val: string | null) => string | null) & {
                        config: (val: string) => string;
                        Value: string | null;
                    };
                    fallback: (() => string | null) | undefined;
                };
                Value: string | null | undefined;
            };
        };
        Value: Readonly<{
            login?: string | null | undefined;
            password?: string | null | undefined;
            token?: string | null | undefined;
        }>;
    };
    export class $yuf_sj_ui_login_model extends $yuf_ws_entity<typeof auth_dto.Value> {
        type(): string;
        device(): string[];
        defaults(raw?: {}): Readonly<{
            login?: string | null | undefined;
            password?: string | null | undefined;
            token?: string | null | undefined;
        }>;
        session(): $yuf_session;
        login(next?: string | null): string | null | undefined;
        password(next?: string | null): string | null | undefined;
    }
    export {};
}

declare namespace $ {
    class $yuf_sj_ui_device_model extends $mol_object {
        ws(): $yuf_ws_statefull;
        devices(): $yuf_sj_ui_device_store;
        ws_url(): string;
        code_to_error(error: number | string): string;
        ws_enabled(): boolean;
        heatbeat_enabled(): boolean;
        watchdog_enabled(): boolean;
        id(): string;
        session(): $yuf_session;
        auto(): unknown[];
        info(): $yuf_sj_ui_device_info_model;
        description(): $yuf_sj_ui_description_model;
        title(): string;
        network(): $yuf_sj_ui_network_model;
        log(): $yuf_sj_ui_log_model;
        auth(): $yuf_sj_ui_login_model;
    }
}

declare namespace $ {
    class $yuf_sj_ui_device_store extends $yuf_ws_entity<readonly string[]> {
        type(): string;
        defaults(raw?: []): readonly string[];
        ids(next?: ReturnType<this['defaults']>): readonly string[];
        by_id(id: string): $yuf_sj_ui_device_model;
        version_min(type: typeof $yuf_sj_ui_device_type.Value): string;
    }
}

declare namespace $ {

	export class $yuf_sj_ui_device_page extends $yuf_sj_ui_device_updater_page {
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	type $mol_view__sub_yuf_sj_ui_device_link_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_sj_ui_device_status__value_yuf_sj_ui_device_link_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_link['device_status'] >
		,
		ReturnType< $yuf_sj_ui_device_status['value'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_link_3 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_link_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_sj_ui_device_link_label__title_yuf_sj_ui_device_link_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_link['device_type_label'] >
		,
		ReturnType< $yuf_sj_ui_device_link_label['title'] >
	>
	type $yuf_sj_ui_device_link_label__content_yuf_sj_ui_device_link_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_sj_ui_device_link_label['content'] >
	>
	type $yuf_time_card__moment_yuf_sj_ui_device_link_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_link['uptime'] >
		,
		ReturnType< $yuf_time_card['moment'] >
	>
	type $yuf_time_card__hint_yuf_sj_ui_device_link_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_link['uptime_hint'] >
		,
		ReturnType< $yuf_time_card['hint'] >
	>
	type $yuf_sj_ui_device_link_label__title_yuf_sj_ui_device_link_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_link['uptime_label'] >
		,
		ReturnType< $yuf_sj_ui_device_link_label['title'] >
	>
	type $yuf_sj_ui_device_link_label__content_yuf_sj_ui_device_link_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_sj_ui_device_link_label['content'] >
	>
	type $yuf_sj_ui_device_link_label__title_yuf_sj_ui_device_link_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_link['version_label'] >
		,
		ReturnType< $yuf_sj_ui_device_link_label['title'] >
	>
	type $yuf_sj_ui_device_link_label__content_yuf_sj_ui_device_link_12 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_sj_ui_device_link_label['content'] >
	>
	type $yuf_sj_ui_device_link_label__title_yuf_sj_ui_device_link_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_link['serial_title'] >
		,
		ReturnType< $yuf_sj_ui_device_link_label['title'] >
	>
	type $yuf_sj_ui_device_link_label__content_yuf_sj_ui_device_link_14 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_sj_ui_device_link_label['content'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_link_15 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_ui_device_link extends $yuf_link {
		id( ): ReturnType< ReturnType< $yuf_sj_ui_device_link['model'] >['id'] >
		device_type( ): ReturnType< ReturnType< $yuf_sj_ui_device_link['model'] >['device_type'] >
		device_status( ): ReturnType< ReturnType< $yuf_sj_ui_device_link['model'] >['device_status'] >
		uptime( ): ReturnType< ReturnType< $yuf_sj_ui_device_link['model'] >['uptime'] >
		serial( ): ReturnType< ReturnType< $yuf_sj_ui_device_link['model'] >['serial'] >
		version( ): ReturnType< ReturnType< $yuf_sj_ui_device_link['model'] >['firmware_version'] >
		name_id( ): ReturnType< $yuf_sj_ui_device_link['id'] >
		Title( ): $mol_view
		Status( ): $yuf_sj_ui_device_status
		Status_block( ): $mol_view
		Description( ): $mol_view
		device_type_label( ): string
		device_type_formatted( ): string
		Device_type_label( ): $yuf_sj_ui_device_link_label
		uptime_label( ): string
		uptime_hint( ): string
		Uptime( ): $yuf_time_card
		Uptime_label( ): $yuf_sj_ui_device_link_label
		version_label( ): string
		Version_label( ): $yuf_sj_ui_device_link_label
		serial_title( ): string
		Serial_label( ): $yuf_sj_ui_device_link_label
		serial_content( ): readonly(any)[]
		Footer( ): $mol_view
		name( ): string
		model( ): $yuf_sj_ui_device_info_model
		minimal_height( ): number
		sub( ): readonly(any)[]
	}
	
	type $mol_view__sub_yuf_sj_ui_device_link_label_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_link_label['label'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_ui_device_link_label extends $mol_labeler {
		Label( ): $mol_view
	}
	
}

//# sourceMappingURL=link.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_device_link extends $.$yuf_sj_ui_device_link {
        name_id(): string;
        serial_content(): readonly any[];
        device_type_formatted(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_power extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=power.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_button_reset extends $mol_button_minor {
		Icon( ): $mol_icon_refresh
		title( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=reset.view.tree.d.ts.map
declare namespace $ {

	type __yuf_sj_ui_device_catalog_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_catalog['model'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_catalog['store'] >['by_id'] >[0]
	>
	type __yuf_sj_ui_device_catalog_2 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_catalog['info'] >[0]
		,
		Parameters< $yuf_sj_ui_device_catalog['model'] >[0]
	>
	type $yuf_sj_ui_device_catalog_item__arg_yuf_sj_ui_device_catalog_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog['arg'] >
		,
		ReturnType< $yuf_sj_ui_device_catalog_item['arg'] >
	>
	type $yuf_sj_ui_device_catalog_item__model_yuf_sj_ui_device_catalog_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog['info'] >
		,
		ReturnType< $yuf_sj_ui_device_catalog_item['model'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_catalog_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_sj_ui_device_page__title_yuf_sj_ui_device_catalog_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog['spread_title'] >
		,
		ReturnType< $yuf_sj_ui_device_page['title'] >
	>
	type $yuf_sj_ui_device_page__model_yuf_sj_ui_device_catalog_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog['info'] >
		,
		ReturnType< $yuf_sj_ui_device_page['model'] >
	>
	type $yuf_sj_ui_device_page__Close_yuf_sj_ui_device_catalog_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog['Spread_close'] >
		,
		ReturnType< $yuf_sj_ui_device_page['Close'] >
	>
	export class $yuf_sj_ui_device_catalog extends $yuf_catalog {
		Close( ): any
		model( id: any): ReturnType< ReturnType< $yuf_sj_ui_device_catalog['store'] >['by_id'] >
		info( id: any): ReturnType< ReturnType< $yuf_sj_ui_device_catalog['model'] >['info'] >
		spread_ids( ): ReturnType< ReturnType< $yuf_sj_ui_device_catalog['store'] >['ids'] >
		empty_message( ): string
		menu_title( ): string
		param_suffix( ): string
		menu_tools( ): readonly(any)[]
		device_type( ): string
		store( ): $yuf_sj_ui_device_store
		Menu_item( id: any): $yuf_sj_ui_device_catalog_item
		Menu_links_empty( ): $mol_view
		Spread( id: any): $yuf_sj_ui_device_page
	}
	
	type $yuf_sj_ui_device_link__arg_yuf_sj_ui_device_catalog_item_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog_item['arg'] >
		,
		ReturnType< $yuf_sj_ui_device_link['arg'] >
	>
	type $yuf_sj_ui_device_link__click_yuf_sj_ui_device_catalog_item_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog_item['click'] >
		,
		ReturnType< $yuf_sj_ui_device_link['click'] >
	>
	type $yuf_sj_ui_device_link__model_yuf_sj_ui_device_catalog_item_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog_item['model'] >
		,
		ReturnType< $yuf_sj_ui_device_link['model'] >
	>
	type $yuf_button_reset__sub_yuf_sj_ui_device_catalog_item_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_button_reset['sub'] >
	>
	type $yuf_button_reset__hint_yuf_sj_ui_device_catalog_item_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog_item['reset_title'] >
		,
		ReturnType< $yuf_button_reset['hint'] >
	>
	type $yuf_button_reset__click_yuf_sj_ui_device_catalog_item_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_catalog_item['reset_event'] >
		,
		ReturnType< $yuf_button_reset['click'] >
	>
	type $mol_view__sub_yuf_sj_ui_device_catalog_item_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_ui_device_catalog_item extends $mol_view {
		arg( ): Record<string, any>
		click( next?: any ): any
		model( ): $yuf_sj_ui_device_info_model
		Link( ): $yuf_sj_ui_device_link
		Reset_icon( ): $mol_icon_power
		reset_title( ): string
		reset_event( next?: any ): any
		Reset( ): $yuf_button_reset
		Buttons( ): $mol_view
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=catalog.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_device_catalog extends $.$yuf_sj_ui_device_catalog {
        spread_title(id: string): string;
        spread_ids_filtered(): readonly string[];
    }
    class $yuf_sj_ui_device_catalog_item extends $.$yuf_sj_ui_device_catalog_item {
        reset_event(e?: Event): void;
        click(e?: Event): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_sj_ui_device_updater_page__param_prefix_yuf_sj_ui_device_updater_book_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_book['param_prefix'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_page['param_prefix'] >
	>
	type $yuf_sj_ui_device_updater_page__Close_yuf_sj_ui_device_updater_book_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_book['Close_main'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_page['Close'] >
	>
	type $yuf_sj_ui_device_updater_page__model_yuf_sj_ui_device_updater_book_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_book['info'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_page['model'] >
	>
	type $yuf_sj_ui_device_updater_page__version_min_yuf_sj_ui_device_updater_book_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_book['version_min'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_page['version_min'] >
	>
	type __yuf_sj_ui_device_updater_book_5 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_device_updater_book['version_min'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_device_updater_book['devices'] >['version_min'] >[0]
	>
	type $yuf_sj_ui_device_catalog__param_prefix_yuf_sj_ui_device_updater_book_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_book['param_prefix'] >
		,
		ReturnType< $yuf_sj_ui_device_catalog['param_prefix'] >
	>
	type $yuf_sj_ui_device_catalog__Close_yuf_sj_ui_device_updater_book_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_book['Close'] >
		,
		ReturnType< $yuf_sj_ui_device_catalog['Close'] >
	>
	type $yuf_sj_ui_device_catalog__device_type_yuf_sj_ui_device_updater_book_8 = $mol_type_enforce<
		string
		,
		ReturnType< $yuf_sj_ui_device_catalog['device_type'] >
	>
	type $yuf_sj_ui_device_catalog__store_yuf_sj_ui_device_updater_book_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_device_updater_book['devices'] >
		,
		ReturnType< $yuf_sj_ui_device_catalog['store'] >
	>
	export class $yuf_sj_ui_device_updater_book extends $mol_book {
		param_prefix( ): string
		title( ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_book['Main'] >['title'] >
		firmware_type( ): ReturnType< ReturnType< $yuf_sj_ui_device_updater_book['Main'] >['firmware_type'] >
		Close( ): any
		Close_main( ): ReturnType< $yuf_sj_ui_device_updater_book['Close'] >
		info( ): $yuf_sj_ui_device_info_model
		Main( ): $yuf_sj_ui_device_updater_page
		version_min( id: any): ReturnType< ReturnType< $yuf_sj_ui_device_updater_book['devices'] >['version_min'] >
		devices( ): $yuf_sj_ui_device_store
		Dev_list( ): $yuf_sj_ui_device_catalog
		dev_list_content( ): readonly($mol_view)[]
		pages( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=book.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_device_updater_book extends $.$yuf_sj_ui_device_updater_book {
        dev_list_content(): readonly $mol_view[];
        Close_main(): any;
    }
}

declare namespace $ {

	type $yuf_sj_ui_login_form__enter_yuf_sj_ui_app_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['enter'] >
		,
		ReturnType< $yuf_sj_ui_login_form['enter'] >
	>
	type $mol_status__message_yuf_sj_ui_app_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['server_offline'] >
		,
		ReturnType< $mol_status['message'] >
	>
	type $yuf_ws_status__ws_yuf_sj_ui_app_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['ws'] >
		,
		ReturnType< $yuf_ws_status['ws'] >
	>
	type $yuf_sj_ui_description_card__model_yuf_sj_ui_app_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['description_model'] >
		,
		ReturnType< $yuf_sj_ui_description_card['model'] >
	>
	type $yuf_sj_ui_description_card__arg_yuf_sj_ui_app_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['menu_link_arg'] >
		,
		ReturnType< $yuf_sj_ui_description_card['arg'] >
	>
	type $yuf_sj_ui_network_card__model_yuf_sj_ui_app_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['network'] >
		,
		ReturnType< $yuf_sj_ui_network_card['model'] >
	>
	type $yuf_sj_ui_network_card__arg_yuf_sj_ui_app_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['menu_link_arg'] >
		,
		ReturnType< $yuf_sj_ui_network_card['arg'] >
	>
	type $yuf_sj_ui_network_card__network_content_yuf_sj_ui_app_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['placeholder_network_content'] >
		,
		ReturnType< $yuf_sj_ui_network_card['network_content'] >
	>
	type $yuf_sj_ui_device_reboot_card__model_yuf_sj_ui_app_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['info_model'] >
		,
		ReturnType< $yuf_sj_ui_device_reboot_card['model'] >
	>
	type $yuf_sj_ui_device_reboot_card__arg_yuf_sj_ui_app_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['menu_link_arg'] >
		,
		ReturnType< $yuf_sj_ui_device_reboot_card['arg'] >
	>
	type $yuf_sj_ui_description_page__param_prefix_yuf_sj_ui_app_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['param'] >
		,
		ReturnType< $yuf_sj_ui_description_page['param_prefix'] >
	>
	type $yuf_sj_ui_description_page__Close_yuf_sj_ui_app_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_ui_description_page['Close'] >
	>
	type $yuf_sj_ui_description_page__model_yuf_sj_ui_app_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['description_model'] >
		,
		ReturnType< $yuf_sj_ui_description_page['model'] >
	>
	type $yuf_sj_ui_network_page__param_prefix_yuf_sj_ui_app_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['param'] >
		,
		ReturnType< $yuf_sj_ui_network_page['param_prefix'] >
	>
	type $yuf_sj_ui_network_page__Close_yuf_sj_ui_app_15 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_ui_network_page['Close'] >
	>
	type $yuf_sj_ui_network_page__model_yuf_sj_ui_app_16 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['network'] >
		,
		ReturnType< $yuf_sj_ui_network_page['model'] >
	>
	type $yuf_sj_ui_log_page__param_prefix_yuf_sj_ui_app_17 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['param'] >
		,
		ReturnType< $yuf_sj_ui_log_page['param_prefix'] >
	>
	type $yuf_sj_ui_log_page__Close_yuf_sj_ui_app_18 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_ui_log_page['Close'] >
	>
	type $yuf_sj_ui_log_page__model_yuf_sj_ui_app_19 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['log_model'] >
		,
		ReturnType< $yuf_sj_ui_log_page['model'] >
	>
	type $yuf_sj_ui_device_updater_book__param_prefix_yuf_sj_ui_app_20 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['param'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_book['param_prefix'] >
	>
	type $yuf_sj_ui_device_updater_book__Close_yuf_sj_ui_app_21 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_book['Close'] >
	>
	type $yuf_sj_ui_device_updater_book__info_yuf_sj_ui_app_22 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['info_model'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_book['info'] >
	>
	type $yuf_sj_ui_device_updater_book__devices_yuf_sj_ui_app_23 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['devices'] >
		,
		ReturnType< $yuf_sj_ui_device_updater_book['devices'] >
	>
	type $yuf_sj_ui_device_reboot_page__param_prefix_yuf_sj_ui_app_24 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['param'] >
		,
		ReturnType< $yuf_sj_ui_device_reboot_page['param_prefix'] >
	>
	type $yuf_sj_ui_device_reboot_page__Close_yuf_sj_ui_app_25 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_ui_device_reboot_page['Close'] >
	>
	type $yuf_sj_ui_device_reboot_page__model_yuf_sj_ui_app_26 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['info_model'] >
		,
		ReturnType< $yuf_sj_ui_device_reboot_page['model'] >
	>
	type $mol_page__title_yuf_sj_ui_app_27 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_app['placeholder_title'] >
		,
		ReturnType< $mol_page['title'] >
	>
	type $mol_page__body_yuf_sj_ui_app_28 = $mol_type_enforce<
		readonly($mol_view)[]
		,
		ReturnType< $mol_page['body'] >
	>
	export class $yuf_sj_ui_app extends $yuf_catalog_app {
		enter( next?: any ): any
		login( ): ReturnType< ReturnType< $yuf_sj_ui_app['Login_form'] >['login'] >
		password( ): ReturnType< ReturnType< $yuf_sj_ui_app['Login_form'] >['password'] >
		Login_form( ): $yuf_sj_ui_login_form
		server_offline( ): string
		Server_offline( ): $mol_status
		Ws_status( ): $yuf_ws_status
		ws( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['ws'] >
		session( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['session'] >
		logged( ): ReturnType< ReturnType< $yuf_sj_ui_app['session'] >['logged'] >
		model_auto( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['auto'] >
		auth( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['auth'] >
		log_model( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['log'] >
		devices( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['devices'] >
		network( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['network'] >
		description_model( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['description'] >
		info_model( ): ReturnType< ReturnType< $yuf_sj_ui_app['model'] >['info'] >
		version( ): ReturnType< ReturnType< $yuf_sj_ui_app['info_model'] >['firmware_version'] >
		placeholder_title( ): string
		Description_block( ): $yuf_sj_ui_description_card
		placeholder_network_content( ): readonly($mol_view)[]
		Network_block( ): $yuf_sj_ui_network_card
		Admin_block( ): $yuf_sj_ui_device_reboot_card
		Description( ): $yuf_sj_ui_description_page
		Network( ): $yuf_sj_ui_network_page
		spreads_mid( ): Record<string, any>
		Logging( ): $yuf_sj_ui_log_page
		Updater( ): $yuf_sj_ui_device_updater_book
		Admin( ): $yuf_sj_ui_device_reboot_page
		login_body( ): readonly(any)[]
		foot_second_post( ): readonly(any)[]
		model( ): $yuf_sj_ui_device_model
		auto( ): readonly(any)[]
		Placeholder( ): $mol_page
		param( ): string
		spreads( ): ({ 
			'description': ReturnType< $yuf_sj_ui_app['Description'] >,
			'network': ReturnType< $yuf_sj_ui_app['Network'] >,
			'logging': ReturnType< $yuf_sj_ui_app['Logging'] >,
			'updater': ReturnType< $yuf_sj_ui_app['Updater'] >,
			'admin': ReturnType< $yuf_sj_ui_app['Admin'] >,
		})  & ReturnType< $yuf_sj_ui_app['spreads_mid'] >
	}
	
}

//# sourceMappingURL=app.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_app extends $.$yuf_sj_ui_app {
        get $(): typeof $$;
        logout(e?: Event): void;
        server_offline(): string;
        enter(): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_list__item_width_min_yuf_sj_ui_book_list_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_list['item_width_min'] >
		,
		ReturnType< $mol_list['item_width_min'] >
	>
	type $mol_list__item_height_min_yuf_sj_ui_book_list_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_list['item_height_min'] >
		,
		ReturnType< $mol_list['item_height_min'] >
	>
	type $mol_list__rows_yuf_sj_ui_book_list_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_list['rows'] >
		,
		ReturnType< $mol_list['rows'] >
	>
	type $mol_view__sub_yuf_sj_ui_book_list_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_list['draft_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_ui_book_list extends $mol_page {
		Close( ): any
		tools_foot( ): readonly(any)[]
		item_width_min( ): number
		item_height_min( ): number
		Row( id: any): $mol_view
		rows( ): readonly(any)[]
		Rows( ): $mol_list
		Row_draft( id: any): $mol_view
		draft_content( ): readonly(any)[]
		Draft_label( ): $mol_view
		draft_id( next?: string ): string
		param_prefix( ): string
		ids( ): readonly(string)[]
		tools( ): readonly(any)[]
		max_rows( ): number
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=list.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_book_list extends $.$yuf_sj_ui_book_list {
        rows(): $mol_view[];
        draft_id(next?: string): string;
        draft_content(): $mol_view[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {
    function $yuf_sj_ui_range_expanded(bands: Record<string, readonly number[]>): $mol_vector_range<number>;
}

declare namespace $ {
    const $yuf_sj_jammer_slave_model_dto: ((val: {
        uri: string;
    }) => Readonly<{
        uri: string;
    }>) & {
        config: {
            uri: (val: string) => string;
        };
        Value: Readonly<{
            uri: string;
        }>;
    };
    class $yuf_sj_jammer_slave_model extends $yuf_ws_entity<typeof $yuf_sj_jammer_slave_model_dto.Value> {
        defaults(raw?: {}): Readonly<{
            uri: string;
        }>;
        uri(next?: string): string;
    }
}

declare namespace $ {
    class $yuf_entity2_store_fake<Item extends {}> extends $yuf_entity2_store<Item> {
        protected data_normalized(next?: null | Record<string, Partial<Item> | null>, cache?: 'cache'): Record<string, Item | null> | null;
        item_id(item: Item): string;
        ids(): string[];
        protected row_data(id: string, patch?: Partial<Item> | null, cache?: 'cache'): Item | null;
    }
}

declare namespace $ {
    class $yuf_ws_entity_store_fake<Item extends {}> extends $yuf_entity2_store_fake<Item> {
        type(): string;
        query(): Record<string, string | null>;
        device(): string[];
        signature(): {
            type: string;
            id: string | undefined;
            query: Record<string, string | null> | undefined;
            device: string[] | undefined;
        };
        ws(): $yuf_ws_statefull;
        actual(next?: Partial<ReturnType<this['defaults']>> | null, refresh?: 'refresh'): Partial<ReturnType<this["defaults"]>> | null;
        toString(): string;
    }
}

declare namespace $ {
    class $yuf_sj_jammer_slave_store extends $yuf_ws_entity_store_fake<typeof $yuf_sj_jammer_slave_model_dto.Value> {
        type(): string;
        defaults(raw?: []): readonly Readonly<{
            uri: string;
        }>[];
        by_id(id: string): $yuf_sj_jammer_slave_model;
    }
}

declare namespace $ {
    const sdr_limits_dto: ((val: {
        spread_factors?: readonly string[] | null | undefined;
        bands: Readonly<Record<string, readonly number[]>>;
    }) => Readonly<{
        spread_factors?: readonly string[] | null | undefined;
        bands: Readonly<Record<string, readonly number[]>>;
    }>) & {
        config: {
            bands: ((val: Readonly<Record<string, readonly number[]>>) => Readonly<Record<string, readonly number[]>>) & {
                config: ((val: readonly number[]) => readonly number[]) & {
                    config: (val: number) => number;
                    Value: readonly number[];
                };
                Value: Readonly<Record<string, readonly number[]>>;
            };
            spread_factors: ((val: readonly string[] | null | undefined) => readonly string[] | null | undefined) & {
                config: {
                    sub: ((val: readonly string[] | null) => readonly string[] | null) & {
                        config: ((val: readonly string[]) => readonly string[]) & {
                            config: (val: string) => string;
                            Value: readonly string[];
                        };
                        Value: readonly string[] | null;
                    };
                    fallback: (() => readonly string[] | null) | undefined;
                };
                Value: readonly string[] | null | undefined;
            };
        };
        Value: Readonly<{
            spread_factors?: readonly string[] | null | undefined;
            bands: Readonly<Record<string, readonly number[]>>;
        }>;
    };
    const mode_dto: ((val: "auto" | "manual") => "auto" | "manual") & {
        config: [((val: "auto") => "auto") & {
            config: "auto";
            Value: "auto";
        }, ((val: "manual") => "manual") & {
            config: "manual";
            Value: "manual";
        }];
        Value: "auto" | "manual";
    };
    export const $yuf_sj_jammer_sdr_model_dto: ((val: {
        mode: "auto" | "manual";
        bands: Readonly<Record<string, readonly number[]>>;
        master: boolean;
    }) => Readonly<{
        mode: "auto" | "manual";
        bands: Readonly<Record<string, readonly number[]>>;
        master: boolean;
    }>) & {
        config: {
            bands: ((val: Readonly<Record<string, readonly number[]>>) => Readonly<Record<string, readonly number[]>>) & {
                config: ((val: readonly number[]) => readonly number[]) & {
                    config: (val: number) => number;
                    Value: readonly number[];
                };
                Value: Readonly<Record<string, readonly number[]>>;
            };
            mode: ((val: "auto" | "manual") => "auto" | "manual") & {
                config: [((val: "auto") => "auto") & {
                    config: "auto";
                    Value: "auto";
                }, ((val: "manual") => "manual") & {
                    config: "manual";
                    Value: "manual";
                }];
                Value: "auto" | "manual";
            };
            master: (val: boolean) => boolean;
        };
        Value: Readonly<{
            mode: "auto" | "manual";
            bands: Readonly<Record<string, readonly number[]>>;
            master: boolean;
        }>;
    };
    export class $yuf_sj_jammer_sdr_model_limits extends $yuf_ws_entity<typeof sdr_limits_dto.Value> {
        type(): string;
        defaults(raw?: {}): Readonly<{
            spread_factors?: readonly string[] | null | undefined;
            bands: Readonly<Record<string, readonly number[]>>;
        }>;
        bands(next?: Record<string, readonly [number, number]>): Readonly<Record<string, readonly number[]>>;
        spread_factors(next?: readonly string[]): readonly string[];
        band_limit(): $mol_vector_range<number>;
    }
    export class $yuf_sj_jammer_sdr_model_range extends $yuf_ws_entity<{
        min: number;
        max: number;
    }> {
        defaults(raw?: {}): {
            min: number;
            max: number;
        };
        min(next?: number): number;
        max(next?: number): number;
    }
    export class $yuf_sj_jammer_sdr_model extends $yuf_ws_entity<typeof $yuf_sj_jammer_sdr_model_dto.Value> {
        defaults(raw?: {}): Readonly<{
            mode: "auto" | "manual";
            bands: Readonly<Record<string, readonly number[]>>;
            master: boolean;
        }>;
        type(): string;
        master(next?: boolean): boolean;
        slaves(): $yuf_sj_jammer_slave_store;
        mode(next?: typeof mode_dto.Value): "auto" | "manual";
        bands(next?: Record<string, readonly number[]>): Readonly<Record<string, readonly number[]>>;
        range_ids(): string[];
        protected range_data(id: string, next?: Partial<{
            min: number;
            max: number;
        }> | null): {
            min: number;
            max: number;
        } | null;
        range_by_id(id: string): $yuf_sj_jammer_sdr_model_range;
        protected hard_limits(): $yuf_sj_jammer_sdr_model_limits;
        band_limit_hard(): $mol_vector_range<number>;
        spreads_available(): readonly string[];
    }
    export {};
}

declare namespace $ {
    const $yuf_sj_ui_network_route_model_dto: ((val: {
        dev?: string | null | undefined;
        destination: string;
        gateway: string;
    }) => Readonly<{
        dev?: string | null | undefined;
        destination: string;
        gateway: string;
    }>) & {
        config: {
            destination: (val: string) => string;
            gateway: (val: string) => string;
            dev: ((val: string | null | undefined) => string | null | undefined) & {
                config: {
                    sub: ((val: string | null) => string | null) & {
                        config: (val: string) => string;
                        Value: string | null;
                    };
                    fallback: (() => string | null) | undefined;
                };
                Value: string | null | undefined;
            };
        };
        Value: Readonly<{
            dev?: string | null | undefined;
            destination: string;
            gateway: string;
        }>;
    };
    class $yuf_sj_ui_network_route_model extends $yuf_ws_entity<typeof $yuf_sj_ui_network_route_model_dto.Value> {
        defaults(raw?: {}): Readonly<{
            dev?: string | null | undefined;
            destination: string;
            gateway: string;
        }>;
        sdr(): $yuf_sj_jammer_sdr_model;
        master(): boolean;
        destination(next?: string): string;
        gateway(next?: string): string;
        dev(next?: string): string | null | undefined;
    }
}

declare namespace $ {
    class $yuf_sj_ui_network_route_store extends $yuf_ws_entity_store_fake<typeof $yuf_sj_ui_network_route_model_dto.Value> {
        type(): string;
        defaults(raw?: []): readonly Readonly<{
            dev?: string | null | undefined;
            destination: string;
            gateway: string;
        }>[];
        sdr(): $yuf_sj_jammer_sdr_model;
        by_id(id: string): $yuf_sj_ui_network_route_model;
    }
}

declare namespace $ {

	export class $mol_icon_plus extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=plus.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_button_add extends $mol_button_minor {
		Icon( ): $mol_icon_plus
		hint( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=add.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_button_save extends $mol_button_minor {
		Icon( ): $mol_icon_content_save
		hint( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=save.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_button_remove extends $mol_button_minor {
		Icon( ): $mol_icon_trash_can_outline
		hint( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=remove.view.tree.d.ts.map
declare namespace $ {

	type $mol_view__sub_yuf_sj_ui_book_form_1 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_ui_book_form_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_button_add__enabled_yuf_sj_ui_book_form_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_form['submit_allowed_and_changed'] >
		,
		ReturnType< $yuf_button_add['enabled'] >
	>
	type $yuf_button_add__click_yuf_sj_ui_book_form_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_form['submit'] >
		,
		ReturnType< $yuf_button_add['click'] >
	>
	type __yuf_sj_ui_book_form_5 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_book_form['submit_activate'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_book_form['Save'] >['activate'] >[0]
	>
	type $yuf_button_save__hint_yuf_sj_ui_book_form_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_form['submit_hint'] >
		,
		ReturnType< $yuf_button_save['hint'] >
	>
	type $yuf_button_save__enabled_yuf_sj_ui_book_form_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_form['submit_allowed_and_changed'] >
		,
		ReturnType< $yuf_button_save['enabled'] >
	>
	type $yuf_button_save__click_yuf_sj_ui_book_form_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_form['submit'] >
		,
		ReturnType< $yuf_button_save['click'] >
	>
	type $yuf_button_remove__click_yuf_sj_ui_book_form_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_form['remove_event'] >
		,
		ReturnType< $yuf_button_remove['click'] >
	>
	export class $yuf_sj_ui_book_form extends $yuf_sj_ui_form_draft {
		First( ): $mol_view
		reset_content( ): readonly(any)[]
		Second( ): $mol_view
		submit_allowed_and_changed( ): ReturnType< $yuf_sj_ui_book_form['submit_allowed'] >
		Add( ): $yuf_button_add
		add_content( ): readonly(any)[]
		submit_activate( next?: ReturnType< ReturnType< $yuf_sj_ui_book_form['Save'] >['activate'] > ): ReturnType< ReturnType< $yuf_sj_ui_book_form['Save'] >['activate'] >
		Save( ): $yuf_button_save
		save_content( ): readonly(any)[]
		remove_event( next?: any ): any
		Remove( ): $yuf_button_remove
		remove_content( ): readonly(any)[]
		draft( ): boolean
		item_height_min( ): number
		rows( ): readonly(any)[]
		buttons( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_book_form extends $.$yuf_sj_ui_book_form {
        remove_content(): readonly any[];
        save_content(): readonly any[];
        add_content(): readonly any[];
        submit_allowed_and_changed(): boolean;
        reset_content(): readonly any[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_ui_network_route_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_route_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_route_form['Bid'] >['required'] >[0]
	>
	type __yuf_sj_ui_network_route_form_2 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_route_form['ip4'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_route_form['Bid'] >['ip4'] >[0]
	>
	type __yuf_sj_ui_network_route_form_3 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_route_form['ip4_mask'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_route_form['Bid'] >['ip4_mask'] >[0]
	>
	type $mol_string__hint_yuf_sj_ui_network_route_form_4 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__length_max_yuf_sj_ui_network_route_form_5 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_string__submit_yuf_sj_ui_network_route_form_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__value_yuf_sj_ui_network_route_form_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_network_route_form_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_sj_ui_network_route_form_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['destination_hint'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__Content_yuf_sj_ui_network_route_form_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['Destination'] >
		,
		ReturnType< $mol_form_field['Content'] >
	>
	type $mol_string__hint_yuf_sj_ui_network_route_form_11 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__length_max_yuf_sj_ui_network_route_form_12 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_string__submit_yuf_sj_ui_network_route_form_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__value_yuf_sj_ui_network_route_form_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__bids_yuf_sj_ui_network_route_form_15 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_sj_ui_network_route_form_16 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['gateway_hint'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__Content_yuf_sj_ui_network_route_form_17 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['Gateway'] >
		,
		ReturnType< $mol_form_field['Content'] >
	>
	type $yuf_form_bid__value_yuf_sj_ui_network_route_form_18 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_sj_ui_network_route_form extends $yuf_sj_ui_book_form {
		required( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_route_form['Bid'] >['required'] >
		ip4( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_route_form['Bid'] >['ip4'] >
		ip4_mask( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_route_form['Bid'] >['ip4_mask'] >
		destination_hint( ): string
		Destination( ): $mol_string
		Destination_label( ): $mol_form_field
		gateway_hint( ): string
		Gateway( ): $mol_string
		Gateway_label( ): $mol_form_field
		model( ): $yuf_sj_ui_network_route_model
		Bid( ): $yuf_form_bid
		message_timeout( ): string
		timeout_success( next?: boolean ): boolean
		form_fields( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_network_route_form extends $.$yuf_sj_ui_network_route_form {
        save(e?: Event): boolean | undefined;
        result(next?: string | Error): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_ui_network_route_list_1 = $mol_type_enforce<
		Parameters< $yuf_sj_ui_network_route_list['by_id'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_ui_network_route_list['routes'] >['by_id'] >[0]
	>
	type $yuf_sj_ui_network_route_form__model_yuf_sj_ui_network_route_list_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_list['by_id'] >
		,
		ReturnType< $yuf_sj_ui_network_route_form['model'] >
	>
	type $yuf_sj_ui_network_route_form__remove_event_yuf_sj_ui_network_route_list_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_list['remove_event'] >
		,
		ReturnType< $yuf_sj_ui_network_route_form['remove_event'] >
	>
	type $yuf_sj_ui_network_route_form__draft_yuf_sj_ui_network_route_list_4 = $mol_type_enforce<
		boolean
		,
		ReturnType< $yuf_sj_ui_network_route_form['draft'] >
	>
	type $yuf_sj_ui_network_route_form__model_yuf_sj_ui_network_route_list_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_list['by_id'] >
		,
		ReturnType< $yuf_sj_ui_network_route_form['model'] >
	>
	type $yuf_sj_ui_network_route_form__remove_event_yuf_sj_ui_network_route_list_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_network_route_list['remove_event'] >
		,
		ReturnType< $yuf_sj_ui_network_route_form['remove_event'] >
	>
	export class $yuf_sj_ui_network_route_list extends $yuf_sj_ui_book_list {
		Close( ): any
		tools_foot( ): readonly(any)[]
		ids( ): ReturnType< ReturnType< $yuf_sj_ui_network_route_list['routes'] >['ids'] >
		by_id( id: any): ReturnType< ReturnType< $yuf_sj_ui_network_route_list['routes'] >['by_id'] >
		remove_event( id: any, next?: any ): any
		title( ): string
		tools( ): readonly(any)[]
		routes( ): $yuf_sj_ui_network_route_store
		Row( id: any): $yuf_sj_ui_network_route_form
		Row_draft( id: any): $yuf_sj_ui_network_route_form
	}
	
}

//# sourceMappingURL=list.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_network_route_list extends $.$yuf_sj_ui_network_route_list {
        remove_event(id: string, event?: Event): void;
        draft_id(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_number__value_yuf_number_range_1 = $mol_type_enforce<
		ReturnType< $yuf_number_range['value'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_number__enabled_yuf_number_range_2 = $mol_type_enforce<
		ReturnType< $yuf_number_range['enabled'] >
		,
		ReturnType< $mol_number['enabled'] >
	>
	type $mol_number__submit_yuf_number_range_3 = $mol_type_enforce<
		ReturnType< $yuf_number_range['submit'] >
		,
		ReturnType< $mol_number['submit'] >
	>
	type $mol_number__Dec_yuf_number_range_4 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_number['Dec'] >
	>
	type $mol_number__Inc_yuf_number_range_5 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_number['Inc'] >
	>
	type $mol_form_field__name_yuf_number_range_6 = $mol_type_enforce<
		ReturnType< $yuf_number_range['min_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_number_range_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__Content_yuf_number_range_8 = $mol_type_enforce<
		ReturnType< $yuf_number_range['Min'] >
		,
		ReturnType< $mol_form_field['Content'] >
	>
	type $mol_number__submit_yuf_number_range_9 = $mol_type_enforce<
		ReturnType< $yuf_number_range['submit'] >
		,
		ReturnType< $mol_number['submit'] >
	>
	type $mol_number__value_yuf_number_range_10 = $mol_type_enforce<
		ReturnType< $yuf_number_range['value'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_number__enabled_yuf_number_range_11 = $mol_type_enforce<
		ReturnType< $yuf_number_range['enabled'] >
		,
		ReturnType< $mol_number['enabled'] >
	>
	type $mol_number__Dec_yuf_number_range_12 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_number['Dec'] >
	>
	type $mol_number__Inc_yuf_number_range_13 = $mol_type_enforce<
		any
		,
		ReturnType< $mol_number['Inc'] >
	>
	type $mol_form_field__name_yuf_number_range_14 = $mol_type_enforce<
		ReturnType< $yuf_number_range['max_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_number_range_15 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__Content_yuf_number_range_16 = $mol_type_enforce<
		ReturnType< $yuf_number_range['Max'] >
		,
		ReturnType< $mol_form_field['Content'] >
	>
	type $mol_vector_range__yuf_number_range_17 = $mol_type_enforce<
		[ number, number ]
		,
		ConstructorParameters< typeof $mol_vector_range<number> >
	>
	export class $yuf_number_range extends $mol_labeler {
		min_name( ): string
		required_msg( ): string
		required_num( id: any): ReturnType< $yuf_number_range['required_msg'] >
		limit_msg( id: any): string
		enabled( ): boolean
		submit( next?: any ): any
		Min( ): $mol_number
		Min_field( ): $mol_form_field
		max_name( ): string
		greater_min_message( ): string
		greater_min( id: any): ReturnType< $yuf_number_range['greater_min_message'] >
		Max( ): $mol_number
		Max_field( ): $mol_form_field
		limit( ): $mol_vector_range<number>
		min( ): number
		max( ): number
		required( id: any): boolean
		value_min( next?: number ): number
		value_max( next?: number ): number
		value( id: any, next?: number ): number
		content( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=range.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_number_range extends $.$yuf_number_range {
        limit(): $mol_vector_range<number>;
        value(key: string, next?: number): number;
        required_num(key: string): string;
        limit_msg(key: string): string;
        greater_min(key: string): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_vector_range__yuf_sj_jammer_sdr_form_1 = $mol_type_enforce<
		[ number, number ]
		,
		ConstructorParameters< typeof $mol_vector_range<number> >
	>
	type $yuf_sj_jammer_sdr_form_ranges__submit_yuf_sj_jammer_sdr_form_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_form['submit_activate_fork'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form_ranges['submit'] >
	>
	type $yuf_sj_jammer_sdr_form_ranges__limit_yuf_sj_jammer_sdr_form_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_form['limit'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form_ranges['limit'] >
	>
	type $yuf_sj_jammer_sdr_form_ranges__value_yuf_sj_jammer_sdr_form_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_form['value_number'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form_ranges['value'] >
	>
	export class $yuf_sj_jammer_sdr_form extends $yuf_sj_ui_book_form {
		limit( ): $mol_vector_range<number>
		Freq_range_min_field( ): ReturnType< ReturnType< $yuf_sj_jammer_sdr_form['Freq_range_fields'] >['Min_field'] >
		Freq_range_max_field( ): ReturnType< ReturnType< $yuf_sj_jammer_sdr_form['Freq_range_fields'] >['Max_field'] >
		Freq_range_fields( ): $yuf_sj_jammer_sdr_form_ranges
		model( ): $yuf_sj_jammer_sdr_model_range
		body( ): readonly(any)[]
	}
	
	export class $yuf_sj_jammer_sdr_form_ranges extends $yuf_number_range {
		rows( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_sdr_form extends $.$yuf_sj_jammer_sdr_form {
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_jammer_sdr_page_1 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_sdr_page['mode'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['mode'] >[0]
	>
	type __yuf_sj_jammer_sdr_page_2 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_sdr_page['master'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['master'] >[0]
	>
	type __yuf_sj_jammer_sdr_page_3 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_sdr_page['range_by_id'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['range_by_id'] >[0]
	>
	type $mol_check_box__checked_yuf_sj_jammer_sdr_page_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['master'] >
		,
		ReturnType< $mol_check_box['checked'] >
	>
	type $mol_check_box__title_yuf_sj_jammer_sdr_page_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['master_title'] >
		,
		ReturnType< $mol_check_box['title'] >
	>
	type $mol_check_box__checked_yuf_sj_jammer_sdr_page_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['confirm_checked'] >
		,
		ReturnType< $mol_check_box['checked'] >
	>
	type $mol_check_box__hint_yuf_sj_jammer_sdr_page_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['mode_hint'] >
		,
		ReturnType< $mol_check_box['hint'] >
	>
	type $mol_check_box__title_yuf_sj_jammer_sdr_page_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['mode_title'] >
		,
		ReturnType< $mol_check_box['title'] >
	>
	type $mol_form_field__name_yuf_sj_jammer_sdr_page_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['mode_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__content_yuf_sj_jammer_sdr_page_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	type $mol_labeler__title_yuf_sj_jammer_sdr_page_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['frequency_range_title'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_sj_jammer_sdr_page_12 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $yuf_sj_jammer_sdr_form__model_yuf_sj_jammer_sdr_page_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['range_by_id'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form['model'] >
	>
	type $yuf_sj_jammer_sdr_form__limit_yuf_sj_jammer_sdr_page_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['band_limit_hard'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form['limit'] >
	>
	type $yuf_sj_jammer_sdr_form__remove_event_yuf_sj_jammer_sdr_page_15 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['remove_event'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form['remove_event'] >
	>
	type $yuf_sj_jammer_sdr_form__draft_yuf_sj_jammer_sdr_page_16 = $mol_type_enforce<
		boolean
		,
		ReturnType< $yuf_sj_jammer_sdr_form['draft'] >
	>
	type $yuf_sj_jammer_sdr_form__model_yuf_sj_jammer_sdr_page_17 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['range_by_id'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form['model'] >
	>
	type $yuf_sj_jammer_sdr_form__limit_yuf_sj_jammer_sdr_page_18 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['band_limit_hard'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form['limit'] >
	>
	type $yuf_sj_jammer_sdr_form__remove_event_yuf_sj_jammer_sdr_page_19 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_page['remove_event'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_form['remove_event'] >
	>
	export class $yuf_sj_jammer_sdr_page extends $yuf_sj_ui_book_list {
		ids( ): ReturnType< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['range_ids'] >
		mode( next?: ReturnType< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['mode'] > ): ReturnType< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['mode'] >
		master( next?: ReturnType< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['master'] > ): ReturnType< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['master'] >
		band_limit_hard( ): ReturnType< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['band_limit_hard'] >
		range_by_id( id: any): ReturnType< ReturnType< $yuf_sj_jammer_sdr_page['model'] >['range_by_id'] >
		remove_event( id: any, next?: any ): any
		mode_name( ): string
		master_title( ): string
		Master( ): $mol_check_box
		confirm_checked( next?: boolean ): boolean
		mode_hint( ): string
		mode_title( ): string
		Mode( ): $mol_check_box
		mode_content( ): readonly($mol_view)[]
		Mode_field( ): $mol_form_field
		frequency_range_title( ): string
		Rows_block( ): $mol_labeler
		freq_content( ): readonly($mol_view)[]
		title( ): string
		model( ): $yuf_sj_jammer_sdr_model
		max_rows( ): number
		Row( id: any): $yuf_sj_jammer_sdr_form
		Row_draft( id: any): $yuf_sj_jammer_sdr_form
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_sdr_page extends $.$yuf_sj_jammer_sdr_page {
        remove_event(id: string, e?: Event): void;
        confirm_checked(next?: boolean): boolean;
        mode_content(): readonly $mol_view[];
        freq_content(): readonly $mol_view[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_jammer_slave_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_slave_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_slave_form['Bid'] >['required'] >[0]
	>
	type $mol_string__hint_yuf_sj_jammer_slave_form_2 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__length_max_yuf_sj_jammer_slave_form_3 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_string__submit_yuf_sj_jammer_slave_form_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_form['submit_activate_fork'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_string__value_yuf_sj_jammer_slave_form_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_form_field__bids_yuf_sj_jammer_slave_form_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_sj_jammer_slave_form_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_form['uri_hint'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__Content_yuf_sj_jammer_slave_form_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_form['Uri'] >
		,
		ReturnType< $mol_form_field['Content'] >
	>
	type $yuf_form_bid__value_yuf_sj_jammer_slave_form_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_sj_jammer_slave_form extends $yuf_sj_ui_book_form {
		required( id: any): ReturnType< ReturnType< $yuf_sj_jammer_slave_form['Bid'] >['required'] >
		uri_hint( ): string
		Uri( ): $mol_string
		Uri_label( ): $mol_form_field
		model( ): $yuf_sj_jammer_slave_model
		Bid( ): $yuf_form_bid
		form_fields( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_slave_form extends $.$yuf_sj_jammer_slave_form {
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_jammer_slave_page_1 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_slave_page['slave_by_id'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_slave_page['model'] >['by_id'] >[0]
	>
	type $yuf_sj_jammer_slave_form__model_yuf_sj_jammer_slave_page_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_page['slave_by_id'] >
		,
		ReturnType< $yuf_sj_jammer_slave_form['model'] >
	>
	type $yuf_sj_jammer_slave_form__remove_event_yuf_sj_jammer_slave_page_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_page['remove_event'] >
		,
		ReturnType< $yuf_sj_jammer_slave_form['remove_event'] >
	>
	type $yuf_sj_jammer_slave_form__draft_yuf_sj_jammer_slave_page_4 = $mol_type_enforce<
		boolean
		,
		ReturnType< $yuf_sj_jammer_slave_form['draft'] >
	>
	type $yuf_sj_jammer_slave_form__model_yuf_sj_jammer_slave_page_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_page['slave_by_id'] >
		,
		ReturnType< $yuf_sj_jammer_slave_form['model'] >
	>
	type $yuf_sj_jammer_slave_form__remove_event_yuf_sj_jammer_slave_page_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_slave_page['remove_event'] >
		,
		ReturnType< $yuf_sj_jammer_slave_form['remove_event'] >
	>
	export class $yuf_sj_jammer_slave_page extends $yuf_sj_ui_book_list {
		ids( ): ReturnType< ReturnType< $yuf_sj_jammer_slave_page['model'] >['ids'] >
		slave_by_id( id: any): ReturnType< ReturnType< $yuf_sj_jammer_slave_page['model'] >['by_id'] >
		remove_event( id: any, next?: any ): any
		title( ): string
		model( ): $yuf_sj_jammer_slave_store
		max_rows( ): number
		Row( id: any): $yuf_sj_jammer_slave_form
		Row_draft( id: any): $yuf_sj_jammer_slave_form
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_slave_page extends $.$yuf_sj_jammer_slave_page {
        remove_event(id: string, e?: Event): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_sj_jammer_sdr_page__param_prefix_yuf_sj_jammer_sdr_book_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_book['param_prefix'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_page['param_prefix'] >
	>
	type $yuf_sj_jammer_sdr_page__model_yuf_sj_jammer_sdr_book_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_book['model'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_page['model'] >
	>
	type $yuf_sj_jammer_sdr_page__Close_yuf_sj_jammer_sdr_book_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_book['Close'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_page['Close'] >
	>
	type $yuf_sj_jammer_slave_page__param_prefix_yuf_sj_jammer_sdr_book_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_book['param_prefix'] >
		,
		ReturnType< $yuf_sj_jammer_slave_page['param_prefix'] >
	>
	type $yuf_sj_jammer_slave_page__model_yuf_sj_jammer_sdr_book_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_sdr_book['slaves_model'] >
		,
		ReturnType< $yuf_sj_jammer_slave_page['model'] >
	>
	export class $yuf_sj_jammer_sdr_book extends $yuf_catalog {
		title( ): ReturnType< ReturnType< $yuf_sj_jammer_sdr_book['Main'] >['title'] >
		param_prefix( ): string
		slaves_model( ): ReturnType< ReturnType< $yuf_sj_jammer_sdr_book['model'] >['slaves'] >
		model( ): $yuf_sj_jammer_sdr_model
		Close( ): any
		Main( ): $yuf_sj_jammer_sdr_page
		Slaves( ): $yuf_sj_jammer_slave_page
		slave_content( ): readonly($mol_view)[]
		pages( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=book.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_sdr_book extends $.$yuf_sj_jammer_sdr_book {
        slave_content(): readonly $mol_view[];
    }
}

declare namespace $ {
    const $yuf_sj_jammer_task_model_status_dto: ((val: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled") => "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled") & {
        config: [((val: "idle") => "idle") & {
            config: "idle";
            Value: "idle";
        }, ((val: "scanning") => "scanning") & {
            config: "scanning";
            Value: "scanning";
        }, ((val: "receiving") => "receiving") & {
            config: "receiving";
            Value: "receiving";
        }, ((val: "jamming") => "jamming") & {
            config: "jamming";
            Value: "jamming";
        }, ((val: "waiting") => "waiting") & {
            config: "waiting";
            Value: "waiting";
        }, ((val: "confirmed") => "confirmed") & {
            config: "confirmed";
            Value: "confirmed";
        }, ((val: "cancelled") => "cancelled") & {
            config: "cancelled";
            Value: "cancelled";
        }];
        Value: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled";
    };
    const $yuf_sj_jammer_task_model_dto: ((val: {
        status?: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null | undefined;
        auto?: boolean | null | undefined;
        comment?: string | null | undefined;
        id: string;
        freq_range: readonly number[];
    }) => Readonly<{
        status?: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null | undefined;
        auto?: boolean | null | undefined;
        comment?: string | null | undefined;
        id: string;
        freq_range: readonly number[];
    }>) & {
        config: {
            id: (val: string) => string;
            status: ((val: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null | undefined) => "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null | undefined) & {
                config: {
                    sub: ((val: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null) => "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null) & {
                        config: ((val: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled") => "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled") & {
                            config: [((val: "idle") => "idle") & {
                                config: "idle";
                                Value: "idle";
                            }, ((val: "scanning") => "scanning") & {
                                config: "scanning";
                                Value: "scanning";
                            }, ((val: "receiving") => "receiving") & {
                                config: "receiving";
                                Value: "receiving";
                            }, ((val: "jamming") => "jamming") & {
                                config: "jamming";
                                Value: "jamming";
                            }, ((val: "waiting") => "waiting") & {
                                config: "waiting";
                                Value: "waiting";
                            }, ((val: "confirmed") => "confirmed") & {
                                config: "confirmed";
                                Value: "confirmed";
                            }, ((val: "cancelled") => "cancelled") & {
                                config: "cancelled";
                                Value: "cancelled";
                            }];
                            Value: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled";
                        };
                        Value: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null;
                    };
                    fallback: (() => "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null) | undefined;
                };
                Value: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null | undefined;
            };
            freq_range: ((val: readonly number[]) => readonly number[]) & {
                config: (val: number) => number;
                Value: readonly number[];
            };
            comment: ((val: string | null | undefined) => string | null | undefined) & {
                config: {
                    sub: ((val: string | null) => string | null) & {
                        config: (val: string) => string;
                        Value: string | null;
                    };
                    fallback: (() => string | null) | undefined;
                };
                Value: string | null | undefined;
            };
            auto: ((val: boolean | null | undefined) => boolean | null | undefined) & {
                config: {
                    sub: ((val: boolean | null) => boolean | null) & {
                        config: (val: boolean) => boolean;
                        Value: boolean | null;
                    };
                    fallback: (() => boolean | null) | undefined;
                };
                Value: boolean | null | undefined;
            };
        };
        Value: Readonly<{
            status?: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null | undefined;
            auto?: boolean | null | undefined;
            comment?: string | null | undefined;
            id: string;
            freq_range: readonly number[];
        }>;
    };
    class $yuf_sj_jammer_task_model extends $yuf_ws_entity<typeof $yuf_sj_jammer_task_model_dto.Value> {
        type(): string;
        defaults(raw?: {}): Readonly<{
            status?: "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null | undefined;
            auto?: boolean | null | undefined;
            comment?: string | null | undefined;
            id: string;
            freq_range: readonly number[];
        }>;
        sdr(): $yuf_sj_jammer_sdr_model;
        status(next?: typeof $yuf_sj_jammer_task_model_status_dto.Value): "idle" | "scanning" | "receiving" | "jamming" | "waiting" | "confirmed" | "cancelled" | null;
        freq_range(next?: readonly number[]): readonly number[];
        freq_min(next?: number): number | null;
        freq_max(next?: number): number | null;
        comment(next?: string): string;
        auto(next?: boolean): boolean;
        master(): boolean;
        title(): string;
    }
}

declare namespace $ {
    class $yuf_sj_jammer_task_store extends $yuf_ws_entity_store {
        type(): string;
        sdr(): $yuf_sj_jammer_sdr_model;
        by_id(id: string): $yuf_sj_jammer_task_model;
    }
}

declare namespace $ {

	type $yuf_link__arg_yuf_sj_ui_book_item_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_item['arg'] >
		,
		ReturnType< $yuf_link['arg'] >
	>
	type $mol_view__minimal_width_yuf_sj_ui_book_item_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_item['buttons_minimal_width'] >
		,
		ReturnType< $mol_view['minimal_width'] >
	>
	type $mol_view__sub_yuf_sj_ui_book_item_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_book_item['buttons'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_ui_book_item extends $mol_view {
		arg( ): Record<string, any>
		Link( ): $yuf_link
		buttons_minimal_width( ): number
		buttons( ): readonly($mol_view)[]
		Buttons( ): $mol_view
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=item.view.tree.d.ts.map
declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_sj_jammer_task_status extends $mol_view {
		mode_attr( ): string
		text_pending( ): string
		text( ): ReturnType< $yuf_sj_jammer_task_status['text_pending'] >
		attr( ): ({ 
			'yuf_sj_jammer_task_status_mode': ReturnType< $yuf_sj_jammer_task_status['mode_attr'] >,
		})  & ReturnType< $mol_view['attr'] >
		status( ): any
		dict( ): Record<string, string>
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=status.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_task_status extends $.$yuf_sj_jammer_task_status {
        text(): any;
        mode_attr(): any;
    }
}

declare namespace $ {
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_account extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=account.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_sj_jammer_task_icon_auto extends $mol_icon_account {
	}
	
}

//# sourceMappingURL=icon.view.tree.d.ts.map
declare namespace $ {

	type $yuf_sj_jammer_task_status__status_yuf_sj_jammer_task_link_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_link['status'] >
		,
		ReturnType< $yuf_sj_jammer_task_status['status'] >
	>
	type $mol_dimmer__needle_yuf_sj_jammer_task_link_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_link['needle'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_yuf_sj_jammer_task_link_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_link['freq_range_formatted'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_view__sub_yuf_sj_jammer_task_link_4 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_jammer_task_link_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_dimmer__needle_yuf_sj_jammer_task_link_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_link['needle'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_yuf_sj_jammer_task_link_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_link['comment'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	export class $yuf_sj_jammer_task_link extends $yuf_link {
		comment( ): ReturnType< ReturnType< $yuf_sj_jammer_task_link['model'] >['comment'] >
		status( ): ReturnType< ReturnType< $yuf_sj_jammer_task_link['model'] >['status'] >
		task_auto( ): ReturnType< ReturnType< $yuf_sj_jammer_task_link['model'] >['auto'] >
		freq_min( ): ReturnType< ReturnType< $yuf_sj_jammer_task_link['model'] >['freq_min'] >
		freq_max( ): ReturnType< ReturnType< $yuf_sj_jammer_task_link['model'] >['freq_max'] >
		id( ): ReturnType< ReturnType< $yuf_sj_jammer_task_link['model'] >['id'] >
		Status( ): $yuf_sj_jammer_task_status
		freq_range_formatted( ): string
		Title( ): $mol_dimmer
		User_icon( ): $yuf_sj_jammer_task_icon_auto
		user_content( ): readonly(any)[]
		Status_block( ): $mol_view
		Description( ): $mol_view
		needle( ): string
		Comment( ): $mol_dimmer
		model( ): $yuf_sj_jammer_task_model
		minimal_height( ): number
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=link.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_task_link extends $.$yuf_sj_jammer_task_link {
        user_content(): readonly any[];
        freq_range_formatted(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_access_point extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=point.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_sleep extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=sleep.view.tree.d.ts.map
declare namespace $ {

	type $yuf_button_remove__click_yuf_sj_jammer_task_controls_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_controls['remove'] >
		,
		ReturnType< $yuf_button_remove['click'] >
	>
	type $mol_button_minor__sub_yuf_sj_jammer_task_controls_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__hint_yuf_sj_jammer_task_controls_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_controls['confirm_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_yuf_sj_jammer_task_controls_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_controls['click_status'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__sub_yuf_sj_jammer_task_controls_5 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__hint_yuf_sj_jammer_task_controls_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_controls['decline_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__click_yuf_sj_jammer_task_controls_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_controls['click_status'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	export class $yuf_sj_jammer_task_controls extends $mol_view {
		remove( next?: any ): any
		Remove( ): $yuf_button_remove
		remove_content( ): readonly(any)[]
		Confirm_icon( ): $mol_icon_access_point
		confirm_hint( ): string
		click_status( id: any, next?: any ): any
		Confirm( ): $mol_button_minor
		Decline_icon( ): $mol_icon_sleep
		decline_hint( ): string
		Decline( ): $mol_button_minor
		confirm_content( ): readonly(any)[]
		model( ): $yuf_sj_jammer_task_model
		submitted( next?: any ): any
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=controls.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_task_controls extends $.$yuf_sj_jammer_task_controls {
        confirm_content(): readonly any[];
        click_status(key: 'confirmed' | 'cancelled', e?: Event): void;
        remove(next?: Event): void;
        remove_content(): readonly any[];
    }
}

declare namespace $ {

	type $yuf_sj_jammer_task_link__arg_yuf_sj_jammer_task_item_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_item['arg'] >
		,
		ReturnType< $yuf_sj_jammer_task_link['arg'] >
	>
	type $yuf_sj_jammer_task_link__needle_yuf_sj_jammer_task_item_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_item['needle'] >
		,
		ReturnType< $yuf_sj_jammer_task_link['needle'] >
	>
	type $yuf_sj_jammer_task_link__model_yuf_sj_jammer_task_item_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_item['model'] >
		,
		ReturnType< $yuf_sj_jammer_task_link['model'] >
	>
	type $yuf_sj_jammer_task_controls__model_yuf_sj_jammer_task_item_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_item['model'] >
		,
		ReturnType< $yuf_sj_jammer_task_controls['model'] >
	>
	type $yuf_sj_jammer_task_controls__submitted_yuf_sj_jammer_task_item_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_item['submitted'] >
		,
		ReturnType< $yuf_sj_jammer_task_controls['submitted'] >
	>
	type $yuf_sj_jammer_task_controls__minimal_width_yuf_sj_jammer_task_item_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_item['buttons_minimal_width'] >
		,
		ReturnType< $yuf_sj_jammer_task_controls['minimal_width'] >
	>
	export class $yuf_sj_jammer_task_item extends $yuf_sj_ui_book_item {
		needle( ): string
		model( ): $yuf_sj_jammer_task_model
		submitted( next?: any ): any
		buttons_minimal_width( ): number
		minimal_height( ): number
		Link( ): $yuf_sj_jammer_task_link
		Buttons( ): $yuf_sj_jammer_task_controls
	}
	
}

//# sourceMappingURL=item.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_task_item extends $.$yuf_sj_jammer_task_item {
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_vector_range__yuf_sj_ui_freq_range_1 = $mol_type_enforce<
		[ number, number ]
		,
		ConstructorParameters< typeof $mol_vector_range<number> >
	>
	type $yuf_number_range__title_yuf_sj_ui_freq_range_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_freq_range['freq_range_title'] >
		,
		ReturnType< $yuf_number_range['title'] >
	>
	type $yuf_number_range__limit_yuf_sj_ui_freq_range_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_freq_range['limit'] >
		,
		ReturnType< $yuf_number_range['limit'] >
	>
	type $yuf_number_range__enabled_yuf_sj_ui_freq_range_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_freq_range['enabled'] >
		,
		ReturnType< $yuf_number_range['enabled'] >
	>
	type $yuf_number_range__value_yuf_sj_ui_freq_range_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_freq_range['value'] >
		,
		ReturnType< $yuf_number_range['value'] >
	>
	type $mol_view__sub_yuf_sj_ui_freq_range_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_form_field__name_yuf_sj_ui_freq_range_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_ui_freq_range['freq_range_help_available'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__content_yuf_sj_ui_freq_range_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	export class $yuf_sj_ui_freq_range extends $mol_view {
		freq_range_title( ): string
		limit( ): $mol_vector_range<number>
		enabled( ): boolean
		value( id: any, next?: number ): number
		Freq_range_fields( ): $yuf_number_range
		freq_range_help_available( ): string
		help_message( ): string
		Freq_range_help( ): $mol_view
		Freq_range_help_field( ): $mol_form_field
		bands( ): Record<string, readonly(number)[]>
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=range.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_ui_freq_range extends $.$yuf_sj_ui_freq_range {
        protected bands_values(): (readonly number[])[];
        help_message(): string;
        limit(): $mol_vector_range<number>;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
}

declare namespace $ {

	export class $mol_form_group extends $mol_view {
	}
	
}

//# sourceMappingURL=group.view.tree.d.ts.map
declare namespace $ {

	type __yuf_sj_jammer_task_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_task_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_task_form['Bid'] >['required'] >[0]
	>
	type __yuf_sj_jammer_task_form_2 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_task_form['min'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_task_form['Bid'] >['min'] >[0]
	>
	type $yuf_sj_ui_textarea__length_max_yuf_sj_jammer_task_form_3 = $mol_type_enforce<
		number
		,
		ReturnType< $yuf_sj_ui_textarea['length_max'] >
	>
	type $yuf_sj_ui_textarea__value_yuf_sj_jammer_task_form_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_form['value_str'] >
		,
		ReturnType< $yuf_sj_ui_textarea['value'] >
	>
	type $mol_form_field__name_yuf_sj_jammer_task_form_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_form['comment_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__bids_yuf_sj_jammer_task_form_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__control_yuf_sj_jammer_task_form_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_form['Comment'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_sj_ui_freq_range__bands_yuf_sj_jammer_task_form_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_form['bands'] >
		,
		ReturnType< $yuf_sj_ui_freq_range['bands'] >
	>
	type $yuf_sj_ui_freq_range__enabled_yuf_sj_jammer_task_form_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_form['freq_range_edit_enabled'] >
		,
		ReturnType< $yuf_sj_ui_freq_range['enabled'] >
	>
	type $yuf_sj_ui_freq_range__value_yuf_sj_jammer_task_form_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_form['freq_value'] >
		,
		ReturnType< $yuf_sj_ui_freq_range['value'] >
	>
	type $mol_form_group__sub_yuf_sj_jammer_task_form_11 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_group['sub'] >
	>
	type $yuf_form_bid__value_yuf_sj_jammer_task_form_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_sj_jammer_task_form extends $yuf_sj_ui_form_draft {
		bands( ): ReturnType< ReturnType< $yuf_sj_jammer_task_form['sdr'] >['bands'] >
		required_msg( ): ReturnType< ReturnType< $yuf_sj_jammer_task_form['Bid'] >['required_msg'] >
		required( id: any): ReturnType< ReturnType< $yuf_sj_jammer_task_form['Bid'] >['required'] >
		min( id: any): ReturnType< ReturnType< $yuf_sj_jammer_task_form['Bid'] >['min'] >
		buttons_foot( ): readonly($mol_view)[]
		comment_name( ): string
		Comment( ): $yuf_sj_ui_textarea
		Comment_field( ): $mol_form_field
		freq_range_edit_enabled( ): boolean
		freq_value( id: any, next?: number ): number
		Freq_range_fields( ): $yuf_sj_ui_freq_range
		freq_range_content( ): readonly(any)[]
		Freq_group( ): $mol_form_group
		model( ): $yuf_sj_jammer_task_model
		submitted( next?: any ): any
		sdr( ): $yuf_sj_jammer_sdr_model
		Bid( ): $yuf_form_bid
		buttons( ): readonly(any)[]
		submit_title_run( ): string
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_task_form extends $.$yuf_sj_jammer_task_form {
        value_number(field: string, next?: number | null): number;
        freq_value(key: 'min' | 'max', next?: number): number;
        freq_range_content(): readonly any[];
        freq_range_edit_enabled(): boolean;
        submit(e?: Event): any;
        submit_title(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_sj_jammer_task_status__status_yuf_sj_jammer_task_page_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_page['status'] >
		,
		ReturnType< $yuf_sj_jammer_task_status['status'] >
	>
	type $mol_view__sub_yuf_sj_jammer_task_page_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $yuf_sj_jammer_task_form__submitted_yuf_sj_jammer_task_page_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_page['submitted'] >
		,
		ReturnType< $yuf_sj_jammer_task_form['submitted'] >
	>
	type $yuf_sj_jammer_task_form__model_yuf_sj_jammer_task_page_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_page['model'] >
		,
		ReturnType< $yuf_sj_jammer_task_form['model'] >
	>
	type $yuf_sj_jammer_task_form__sdr_yuf_sj_jammer_task_page_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_page['sdr'] >
		,
		ReturnType< $yuf_sj_jammer_task_form['sdr'] >
	>
	type $yuf_sj_jammer_task_controls__model_yuf_sj_jammer_task_page_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_page['model'] >
		,
		ReturnType< $yuf_sj_jammer_task_controls['model'] >
	>
	type $yuf_sj_jammer_task_controls__submitted_yuf_sj_jammer_task_page_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_page['submitted'] >
		,
		ReturnType< $yuf_sj_jammer_task_controls['submitted'] >
	>
	export class $yuf_sj_jammer_task_page extends $mol_page {
		remove_content( ): ReturnType< ReturnType< $yuf_sj_jammer_task_page['Buttons'] >['remove_content'] >
		submitted( next?: any ): any
		Status( ): $yuf_sj_jammer_task_status
		User_icon( ): $yuf_sj_jammer_task_icon_auto
		User( ): $mol_view
		user_content( ): readonly(any)[]
		Close( ): any
		title( ): ReturnType< ReturnType< $yuf_sj_jammer_task_page['model'] >['title'] >
		status( ): ReturnType< ReturnType< $yuf_sj_jammer_task_page['model'] >['status'] >
		task_auto( ): ReturnType< ReturnType< $yuf_sj_jammer_task_page['model'] >['auto'] >
		model( ): $yuf_sj_jammer_task_model
		sdr( ): $yuf_sj_jammer_sdr_model
		Form( ): $yuf_sj_jammer_task_form
		Buttons( ): $yuf_sj_jammer_task_controls
		title_content( ): readonly(any)[]
		tools( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_task_page extends $.$yuf_sj_jammer_task_page {
        user_content(): readonly any[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_button_add__click_yuf_sj_jammer_task_catalog_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['task_add_event'] >
		,
		ReturnType< $yuf_button_add['click'] >
	>
	type __yuf_sj_jammer_task_catalog_2 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_task_catalog['task'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_task_catalog['store'] >['by_id'] >[0]
	>
	type __yuf_sj_jammer_task_catalog_3 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_task_catalog['status'] >[0]
		,
		Parameters< $yuf_sj_jammer_task_catalog['task'] >[0]
	>
	type __yuf_sj_jammer_task_catalog_4 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_task_catalog['status_text'] >[0]
		,
		Parameters< $yuf_sj_jammer_task_catalog['Status'] >[0]
	>
	type $yuf_sj_jammer_task_item__arg_yuf_sj_jammer_task_catalog_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['arg'] >
		,
		ReturnType< $yuf_sj_jammer_task_item['arg'] >
	>
	type $yuf_sj_jammer_task_item__model_yuf_sj_jammer_task_catalog_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['task'] >
		,
		ReturnType< $yuf_sj_jammer_task_item['model'] >
	>
	type $yuf_sj_jammer_task_item__needle_yuf_sj_jammer_task_catalog_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['menu_filter'] >
		,
		ReturnType< $yuf_sj_jammer_task_item['needle'] >
	>
	type $yuf_sj_jammer_task_item__submitted_yuf_sj_jammer_task_catalog_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['task_submitted'] >
		,
		ReturnType< $yuf_sj_jammer_task_item['submitted'] >
	>
	type $yuf_sj_jammer_task_page__model_yuf_sj_jammer_task_catalog_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['task'] >
		,
		ReturnType< $yuf_sj_jammer_task_page['model'] >
	>
	type $yuf_sj_jammer_task_page__sdr_yuf_sj_jammer_task_catalog_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['sdr'] >
		,
		ReturnType< $yuf_sj_jammer_task_page['sdr'] >
	>
	type $yuf_sj_jammer_task_page__submitted_yuf_sj_jammer_task_catalog_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['task_submitted'] >
		,
		ReturnType< $yuf_sj_jammer_task_page['submitted'] >
	>
	type $yuf_sj_jammer_task_page__Close_yuf_sj_jammer_task_catalog_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['Spread_close'] >
		,
		ReturnType< $yuf_sj_jammer_task_page['Close'] >
	>
	type $yuf_sj_jammer_task_status__status_yuf_sj_jammer_task_catalog_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_task_catalog['status'] >
		,
		ReturnType< $yuf_sj_jammer_task_status['status'] >
	>
	export class $yuf_sj_jammer_task_catalog extends $yuf_catalog {
		task_add_event( next?: any ): any
		Add( ): $yuf_button_add
		add_content( ): readonly($mol_view)[]
		Close( ): any
		task( id: any): ReturnType< ReturnType< $yuf_sj_jammer_task_catalog['store'] >['by_id'] >
		status( id: any): ReturnType< ReturnType< $yuf_sj_jammer_task_catalog['task'] >['status'] >
		spread_ids( ): ReturnType< ReturnType< $yuf_sj_jammer_task_catalog['store'] >['ids'] >
		task_submitted( id: any, next?: any ): any
		sdr( ): $yuf_sj_jammer_sdr_model
		status_text( id: any): ReturnType< ReturnType< $yuf_sj_jammer_task_catalog['Status'] >['text'] >
		menu_title( ): string
		param_suffix( ): string
		addon_tools( ): readonly(any)[]
		store( ): $yuf_sj_jammer_task_store
		Menu_item( id: any): $yuf_sj_jammer_task_item
		Spread( id: any): $yuf_sj_jammer_task_page
		Status( id: any): $yuf_sj_jammer_task_status
	}
	
}

//# sourceMappingURL=catalog.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_task_catalog extends $.$yuf_sj_jammer_task_catalog {
        spread_ids_filtered(): string[];
        task_add_event(e?: Event): void;
        task_submitted(id: string, next?: Event | null): Event | null;
        spread_title(id: string): string;
        add_content(): readonly $mol_view[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_delete extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=delete.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_delete_forever extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=forever.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_button_remove_all extends $mol_button_minor {
		Icon( ): $mol_icon_delete_forever
		hint( ): string
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=remove.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_hand extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=hand.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_hand_back_left extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=left.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_sj_jammer_rule_icon extends $mol_icon_hand_back_left {
		Allow_icon( ): $mol_icon_check
		Deny_icon( ): $mol_icon_hand_back_left
		status( ): string
		status_icon( ): Record<string, $mol_icon>
	}
	
}

//# sourceMappingURL=icon.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_rule_icon extends $.$yuf_sj_jammer_rule_icon {
        path(): string;
    }
}

declare namespace $ {
    /**
     * Checks for value of given enum and returns expected type.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_data_enum_demo
     */
    function $mol_data_enum<Dict extends Record<number | string, number | string>>(name: string, dict: Dict): ((value: Dict[keyof Dict]) => Dict[keyof Dict]) & {
        config: {
            name: string;
            dict: Dict;
        };
        Value: Dict[keyof Dict];
    };
}

declare namespace $ {
    const $yuf_sj_jammer_rule_model_status_dto: ((value: "allow" | "deny") => "allow" | "deny") & {
        config: {
            name: string;
            dict: {
                readonly deny: "deny";
                readonly allow: "allow";
            };
        };
        Value: "allow" | "deny";
    };
    const $yuf_sj_jammer_rule_model_dto: ((val: {
        comment?: string | undefined;
        freqs?: readonly number[] | null | undefined;
        bind_uuid?: string | null | undefined;
        spread_factors?: readonly string[] | null | undefined;
        id: string;
        time: string;
        freq_range: readonly number[];
        access: "allow" | "deny";
    }) => Readonly<{
        comment?: string | undefined;
        freqs?: readonly number[] | null | undefined;
        bind_uuid?: string | null | undefined;
        spread_factors?: readonly string[] | null | undefined;
        id: string;
        time: string;
        freq_range: readonly number[];
        access: "allow" | "deny";
    }>) & {
        config: {
            id: (val: string) => string;
            freqs: ((val: readonly number[] | null | undefined) => readonly number[] | null | undefined) & {
                config: {
                    sub: ((val: readonly number[] | null) => readonly number[] | null) & {
                        config: ((val: readonly number[]) => readonly number[]) & {
                            config: (val: number) => number;
                            Value: readonly number[];
                        };
                        Value: readonly number[] | null;
                    };
                    fallback: (() => readonly number[] | null) | undefined;
                };
                Value: readonly number[] | null | undefined;
            };
            bind_uuid: ((val: string | null | undefined) => string | null | undefined) & {
                config: {
                    sub: ((val: string | null) => string | null) & {
                        config: (val: string) => string;
                        Value: string | null;
                    };
                    fallback: (() => string | null) | undefined;
                };
                Value: string | null | undefined;
            };
            freq_range: ((val: readonly number[]) => readonly number[]) & {
                config: (val: number) => number;
                Value: readonly number[];
            };
            spread_factors: ((val: readonly string[] | null | undefined) => readonly string[] | null | undefined) & {
                config: {
                    sub: ((val: readonly string[] | null) => readonly string[] | null) & {
                        config: ((val: readonly string[]) => readonly string[]) & {
                            config: (val: string) => string;
                            Value: readonly string[];
                        };
                        Value: readonly string[] | null;
                    };
                    fallback: (() => readonly string[] | null) | undefined;
                };
                Value: readonly string[] | null | undefined;
            };
            comment: ((val: string | undefined) => string | undefined) & {
                config: {
                    sub: (val: string) => string;
                    fallback: (() => string) | undefined;
                };
                Value: string | undefined;
            };
            time: (val: string) => string;
            access: ((value: "allow" | "deny") => "allow" | "deny") & {
                config: {
                    name: string;
                    dict: {
                        readonly deny: "deny";
                        readonly allow: "allow";
                    };
                };
                Value: "allow" | "deny";
            };
        };
        Value: Readonly<{
            comment?: string | undefined;
            freqs?: readonly number[] | null | undefined;
            bind_uuid?: string | null | undefined;
            spread_factors?: readonly string[] | null | undefined;
            id: string;
            time: string;
            freq_range: readonly number[];
            access: "allow" | "deny";
        }>;
    };
    class $yuf_sj_jammer_rule_model extends $yuf_ws_entity<typeof $yuf_sj_jammer_rule_model_dto.Value> {
        type(): string;
        defaults(raw?: {}): Readonly<{
            comment?: string | undefined;
            freqs?: readonly number[] | null | undefined;
            bind_uuid?: string | null | undefined;
            spread_factors?: readonly string[] | null | undefined;
            id: string;
            time: string;
            freq_range: readonly number[];
            access: "allow" | "deny";
        }>;
        sdr(): $yuf_sj_jammer_sdr_model;
        title(): string;
        bind_uuid_required(): boolean;
        bind_uuid(next?: string | null): string | null;
        access(next?: ReturnType<typeof this.defaults>['access']): "allow" | "deny";
        comment(next?: string): string;
        time_raw(next?: string): string;
        freq_range(next?: readonly number[]): readonly number[];
        freq_min(next?: number): number | null;
        freq_max(next?: number): number | null;
        spreads(next?: readonly string[]): readonly string[];
        freqs(next?: readonly number[]): readonly number[];
        freqs_str(next?: string): string;
        created_at(next?: $mol_time_moment): $mol_time_moment;
    }
}

declare namespace $ {

	type $mol_dimmer__needle_yuf_sj_jammer_rule_link_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_link['menu_filter'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_yuf_sj_jammer_rule_link_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_link['created_at_formatted'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $mol_dimmer__needle_yuf_sj_jammer_rule_link_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_link['menu_filter'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_yuf_sj_jammer_rule_link_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_link['bind_uuid'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	type $yuf_sj_jammer_rule_icon__status_yuf_sj_jammer_rule_link_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_link['access'] >
		,
		ReturnType< $yuf_sj_jammer_rule_icon['status'] >
	>
	type $mol_view__sub_yuf_sj_jammer_rule_link_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_jammer_rule_link_7 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_view__sub_yuf_sj_jammer_rule_link_8 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type $mol_dimmer__needle_yuf_sj_jammer_rule_link_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_link['menu_filter'] >
		,
		ReturnType< $mol_dimmer['needle'] >
	>
	type $mol_dimmer__haystack_yuf_sj_jammer_rule_link_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_link['comment'] >
		,
		ReturnType< $mol_dimmer['haystack'] >
	>
	export class $yuf_sj_jammer_rule_link extends $yuf_link {
		theme_normal( ): string
		card_theme( ): ReturnType< $yuf_sj_jammer_rule_link['theme_normal'] >
		comment( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_link['model'] >['comment'] >
		access( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_link['model'] >['access'] >
		freq_min( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_link['model'] >['freq_min'] >
		freq_max( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_link['model'] >['freq_max'] >
		spreads( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_link['model'] >['spreads'] >
		created_at_formatted( ): string
		Time( ): $mol_dimmer
		bind_uuid( ): string
		Uuid( ): $mol_dimmer
		bind_uuid_content( ): readonly($mol_view)[]
		Access( ): $yuf_sj_jammer_rule_icon
		Time_row( ): $mol_view
		freq_range_formatted( ): string
		freqs( ): ReturnType< $yuf_sj_jammer_rule_link['freq_range_formatted'] >
		Freqs( ): $mol_view
		spreads_formatted( ): string
		Spreads( ): $mol_view
		menu_filter( ): string
		Comment( ): $mol_dimmer
		theme_selected( ): string
		attr( ): ({ 
			'mol_theme': ReturnType< $yuf_sj_jammer_rule_link['card_theme'] >,
		})  & ReturnType< $yuf_link['attr'] >
		model( ): $yuf_sj_jammer_rule_model
		minimal_height( ): number
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=link.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_rule_link extends $.$yuf_sj_jammer_rule_link {
        card_theme(): string;
        created_at_formatted(): string;
        bind_uuid_content(): readonly $mol_view[];
        bind_uuid(): string;
        spreads_formatted(): string;
        freqs(): string;
    }
}

declare namespace $.$$ {
}

declare namespace $ {
    class $yuf_sj_jammer_rule_store extends $yuf_ws_entity_store {
        type(): string;
        query(): {
            access: "allow" | "deny";
        };
        sdr(): $yuf_sj_jammer_sdr_model;
        access_type(): typeof $yuf_sj_jammer_rule_model_status_dto.Value;
        id_add(id: string): void;
        by_id(id: string): $yuf_sj_jammer_rule_model;
    }
}

declare namespace $ {

	type $yuf_sj_jammer_rule_icon__status_yuf_sj_jammer_rule_switch_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_switch['icon_status'] >
		,
		ReturnType< $yuf_sj_jammer_rule_icon['status'] >
	>
	export class $yuf_sj_jammer_rule_switch extends $mol_switch {
		access_allow( ): string
		access_deny( ): string
		icon_status( id: any): string
		options( ): ({ 
			'allow': ReturnType< $yuf_sj_jammer_rule_switch['access_allow'] >,
			'deny': ReturnType< $yuf_sj_jammer_rule_switch['access_deny'] >,
		}) 
		Icon( id: any): $yuf_sj_jammer_rule_icon
		option_label( id: any): readonly(any)[]
	}
	
}

//# sourceMappingURL=switch.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_rule_switch extends $.$yuf_sj_jammer_rule_switch {
        icon_status(id: 'allow' | 'deny'): "allow" | "deny";
    }
}

declare namespace $ {

	export class $mol_icon_check_all extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=all.view.tree.d.ts.map
declare namespace $ {

	export class $mol_check_group extends $mol_check_box {
		checks( ): readonly($mol_check)[]
		full( ): boolean
	}
	
}

//# sourceMappingURL=group.view.tree.d.ts.map
declare namespace $.$$ {
    /**
     * Checkbox for group of check boxes.
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_group_demo
     */
    class $mol_check_group extends $.$mol_check_group {
        checked(next?: boolean): boolean;
        full(): boolean;
        Icon(): $mol_icon_tick | $mol_icon_check_all;
    }
}

declare namespace $ {

	type $mol_check_group__title_yuf_check_list_1 = $mol_type_enforce<
		string
		,
		ReturnType< $mol_check_group['title'] >
	>
	type $mol_check_group__checks_yuf_check_list_2 = $mol_type_enforce<
		ReturnType< $yuf_check_list['checks'] >
		,
		ReturnType< $mol_check_group['checks'] >
	>
	type $mol_check_box__checked_yuf_check_list_3 = $mol_type_enforce<
		ReturnType< $yuf_check_list['item_checked'] >
		,
		ReturnType< $mol_check_box['checked'] >
	>
	type $mol_check_box__title_yuf_check_list_4 = $mol_type_enforce<
		ReturnType< $yuf_check_list['item_title'] >
		,
		ReturnType< $mol_check_box['title'] >
	>
	export class $yuf_check_list extends $mol_view {
		All( ): $mol_check_group
		item_checked( id: any, next?: boolean ): boolean
		item_title( id: any): string
		Item( id: any): $mol_check_box
		checks( ): readonly($mol_check)[]
		value( next?: readonly(string)[] ): readonly(string)[]
		options( ): readonly(string)[]
		dictionary( ): Record<string, string>
		sub( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=list.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_check_list extends $.$yuf_check_list {
        checks(): $mol_check_box[];
        item_title(id: string): string;
        item_checked(id: string, next?: boolean): boolean;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_jammer_rule_form_1 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_rule_form['required'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_rule_form['Bid'] >['required'] >[0]
	>
	type $mol_button_minor__enabled_yuf_sj_jammer_rule_form_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['rule_allowed'] >
		,
		ReturnType< $mol_button_minor['enabled'] >
	>
	type $mol_button_minor__click_yuf_sj_jammer_rule_form_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['rule_event'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $mol_button_minor__title_yuf_sj_jammer_rule_form_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['rule_title'] >
		,
		ReturnType< $mol_button_minor['title'] >
	>
	type $yuf_sj_jammer_rule_form_buttons_extra__5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['rule_content'] >[number]
		,
		$mol_view
	>
	type $mol_string__hint_yuf_sj_jammer_rule_form_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['bind_uuid_hint'] >
		,
		ReturnType< $mol_string['hint'] >
	>
	type $mol_string__length_max_yuf_sj_jammer_rule_form_7 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_string['length_max'] >
	>
	type $mol_string__value_yuf_sj_jammer_rule_form_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['value_str'] >
		,
		ReturnType< $mol_string['value'] >
	>
	type $mol_string__submit_yuf_sj_jammer_rule_form_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['submit'] >
		,
		ReturnType< $mol_string['submit'] >
	>
	type $mol_form_field__bids_yuf_sj_jammer_rule_form_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['bids'] >
	>
	type $mol_form_field__name_yuf_sj_jammer_rule_form_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['bind_uuid_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_sj_jammer_rule_form_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['Bind_uuid'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_sj_jammer_rule_switch__value_yuf_sj_jammer_rule_form_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['value_str'] >
		,
		ReturnType< $yuf_sj_jammer_rule_switch['value'] >
	>
	type $mol_form_field__name_yuf_sj_jammer_rule_form_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['access_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_sj_jammer_rule_form_15 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['Access'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_sj_ui_textarea__length_max_yuf_sj_jammer_rule_form_16 = $mol_type_enforce<
		number
		,
		ReturnType< $yuf_sj_ui_textarea['length_max'] >
	>
	type $yuf_sj_ui_textarea__value_yuf_sj_jammer_rule_form_17 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['value_str'] >
		,
		ReturnType< $yuf_sj_ui_textarea['value'] >
	>
	type $yuf_sj_ui_textarea__submit_yuf_sj_jammer_rule_form_18 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['submit'] >
		,
		ReturnType< $yuf_sj_ui_textarea['submit'] >
	>
	type $mol_form_field__name_yuf_sj_jammer_rule_form_19 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['comment_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_sj_jammer_rule_form_20 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['Comment'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_sj_ui_freq_range__bands_yuf_sj_jammer_rule_form_21 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['bands'] >
		,
		ReturnType< $yuf_sj_ui_freq_range['bands'] >
	>
	type $yuf_sj_ui_freq_range__value_yuf_sj_jammer_rule_form_22 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['freq_value'] >
		,
		ReturnType< $yuf_sj_ui_freq_range['value'] >
	>
	type $yuf_check_list__value_yuf_sj_jammer_rule_form_23 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['list_string'] >
		,
		ReturnType< $yuf_check_list['value'] >
	>
	type $yuf_check_list__options_yuf_sj_jammer_rule_form_24 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['spreads_available'] >
		,
		ReturnType< $yuf_check_list['options'] >
	>
	type $mol_form_field__name_yuf_sj_jammer_rule_form_25 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['spreads_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__control_yuf_sj_jammer_rule_form_26 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['Spreads'] >
		,
		ReturnType< $mol_form_field['control'] >
	>
	type $yuf_form_bid__value_yuf_sj_jammer_rule_form_27 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_form['value_str'] >
		,
		ReturnType< $yuf_form_bid['value'] >
	>
	export class $yuf_sj_jammer_rule_form extends $yuf_sj_ui_form_draft {
		bind_uuid_required( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_form['model'] >['bind_uuid_required'] >
		sdr( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_form['model'] >['sdr'] >
		bands( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_form['sdr'] >['bands'] >
		spreads_available( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_form['sdr'] >['spreads_available'] >
		required( id: any): ReturnType< ReturnType< $yuf_sj_jammer_rule_form['Bid'] >['required'] >
		rule_allowed( ): boolean
		rule_event( next?: any ): any
		rule_title( ): string
		Whitelist( ): $mol_button_minor
		rule_content( ): readonly($mol_view)[]
		buttons_extra( ): readonly($mol_view)[]
		bind_uuid_required_bid( ): ReturnType< $yuf_sj_jammer_rule_form['required'] >
		numbers_check( id: any): string
		bind_uuid_name( ): string
		bind_uuid_hint( ): string
		Bind_uuid( ): $mol_string
		Bind_uuid_field( ): $mol_form_field
		bind_uuid_content( ): readonly($mol_view)[]
		access_name( ): string
		Access( ): $yuf_sj_jammer_rule_switch
		Access_field( ): $mol_form_field
		comment_name( ): string
		Comment( ): $yuf_sj_ui_textarea
		Comment_field( ): $mol_form_field
		freq_value( id: any, next?: number ): number
		Freq_range( ): $yuf_sj_ui_freq_range
		spreads_name( ): string
		Spreads( ): $yuf_check_list
		Spreads_field( ): $mol_form_field
		model( ): $yuf_sj_jammer_rule_model
		done( next?: boolean ): boolean
		Bid( ): $yuf_form_bid
		buttons( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=form.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_rule_form extends $.$yuf_sj_jammer_rule_form {
        freq_value(key: 'min' | 'max', next?: number): number;
        numbers_check(key: string): string;
        bind_uuid_required_bid(): string;
        bind_uuid_content(): readonly $mol_view[];
        access(next?: 'a' | 'd'): "a" | "d";
        rule_content(): readonly $mol_view[];
        rule_allowed(): boolean;
        rule_event(next?: Event): void;
        submit(e?: Event): any;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $mol_button_minor__hint_yuf_sj_jammer_rule_page_1 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_page['remove_hint'] >
		,
		ReturnType< $mol_button_minor['hint'] >
	>
	type $mol_button_minor__sub_yuf_sj_jammer_rule_page_2 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_minor['sub'] >
	>
	type $mol_button_minor__click_yuf_sj_jammer_rule_page_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_page['remove_event'] >
		,
		ReturnType< $mol_button_minor['click'] >
	>
	type $yuf_sj_jammer_rule_form__model_yuf_sj_jammer_rule_page_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_page['model'] >
		,
		ReturnType< $yuf_sj_jammer_rule_form['model'] >
	>
	type $yuf_sj_jammer_rule_form__done_yuf_sj_jammer_rule_page_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_page['done'] >
		,
		ReturnType< $yuf_sj_jammer_rule_form['done'] >
	>
	export class $yuf_sj_jammer_rule_page extends $mol_page {
		remove_hint( ): string
		Delete_icon( ): $mol_icon_trash_can_outline
		remove_event( next?: any ): any
		Remove( ): $mol_button_minor
		remove_content( ): readonly($mol_view)[]
		Close( ): any
		done( next?: boolean ): boolean
		Form( ): $yuf_sj_jammer_rule_form
		model( ): $yuf_sj_jammer_rule_model
		tools( ): readonly(any)[]
		body( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=page.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_rule_page extends $.$yuf_sj_jammer_rule_page {
        title(): string;
        remove_content(): readonly $mol_view[];
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type __yuf_sj_jammer_rule_catalog_1 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_rule_catalog['rule'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_rule_catalog['store'] >['by_id'] >[0]
	>
	type $yuf_button_add__click_yuf_sj_jammer_rule_catalog_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['add_event'] >
		,
		ReturnType< $yuf_button_add['click'] >
	>
	type $yuf_button_remove_all__click_yuf_sj_jammer_rule_catalog_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['remove_all_event'] >
		,
		ReturnType< $yuf_button_remove_all['click'] >
	>
	type $yuf_sj_jammer_rule_link__arg_yuf_sj_jammer_rule_catalog_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['arg'] >
		,
		ReturnType< $yuf_sj_jammer_rule_link['arg'] >
	>
	type $yuf_sj_jammer_rule_link__model_yuf_sj_jammer_rule_catalog_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['rule'] >
		,
		ReturnType< $yuf_sj_jammer_rule_link['model'] >
	>
	type $yuf_sj_jammer_rule_link__menu_filter_yuf_sj_jammer_rule_catalog_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['menu_filter'] >
		,
		ReturnType< $yuf_sj_jammer_rule_link['menu_filter'] >
	>
	type $yuf_sj_jammer_rule_catalog_menu_tools__7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['add_content'] >[number]
		,
		$mol_view_content
	>
	type $yuf_sj_jammer_rule_catalog_menu_tools__8 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['remove_content'] >[number]
		,
		$mol_view_content
	>
	type $mol_search__hint_yuf_sj_jammer_rule_catalog_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['menu_filter_hint'] >
		,
		ReturnType< $mol_search['hint'] >
	>
	type $mol_search__query_yuf_sj_jammer_rule_catalog_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['menu_filter'] >
		,
		ReturnType< $mol_search['query'] >
	>
	type $yuf_sj_jammer_rule_page__model_yuf_sj_jammer_rule_catalog_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['rule'] >
		,
		ReturnType< $yuf_sj_jammer_rule_page['model'] >
	>
	type $yuf_sj_jammer_rule_page__remove_event_yuf_sj_jammer_rule_catalog_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['remove_event'] >
		,
		ReturnType< $yuf_sj_jammer_rule_page['remove_event'] >
	>
	type $yuf_sj_jammer_rule_page__done_yuf_sj_jammer_rule_catalog_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['done'] >
		,
		ReturnType< $yuf_sj_jammer_rule_page['done'] >
	>
	type $yuf_sj_jammer_rule_page__Close_yuf_sj_jammer_rule_catalog_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['Spread_close'] >
		,
		ReturnType< $yuf_sj_jammer_rule_page['Close'] >
	>
	type $mol_view__minimal_height_yuf_sj_jammer_rule_catalog_15 = $mol_type_enforce<
		number
		,
		ReturnType< $mol_view['minimal_height'] >
	>
	type $mol_view__sub_yuf_sj_jammer_rule_catalog_16 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_rule_catalog['menu_item_content'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_sj_jammer_rule_catalog extends $yuf_catalog {
		rule( id: any): ReturnType< ReturnType< $yuf_sj_jammer_rule_catalog['store'] >['by_id'] >
		spread_ids( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_catalog['store'] >['ids'] >
		access_type( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_catalog['store'] >['access_type'] >
		sdr( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_catalog['store'] >['sdr'] >
		master( ): ReturnType< ReturnType< $yuf_sj_jammer_rule_catalog['sdr'] >['master'] >
		add_event( next?: any ): any
		Add( ): $yuf_button_add
		add_content( ): readonly($mol_view)[]
		remove_all_event( next?: any ): any
		Remove_all( ): $yuf_button_remove_all
		remove_content( ): readonly($mol_view)[]
		Close( ): any
		menu_filter_hint( ): string
		remove_event( id: any, next?: any ): any
		done( id: any, next?: boolean ): boolean
		Menu_link( id: any): $yuf_sj_jammer_rule_link
		menu_item_content( id: any): readonly(any)[]
		menu_title( ): string
		menu_title_blacklist( ): string
		param_suffix( ): string
		store( ): $yuf_sj_jammer_rule_store
		menu_tools( ): readonly($mol_view_content)[]
		menu_head( ): readonly(any)[]
		menu_body( ): readonly(any)[]
		Menu_filter( ): $mol_search
		Spread( id: any): $yuf_sj_jammer_rule_page
		Menu_item( id: any): $mol_view
	}
	
}

//# sourceMappingURL=catalog.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_rule_catalog extends $.$yuf_sj_jammer_rule_catalog {
        menu_title(): string;
        menu_filter_hint(): string;
        spread_ids_filtered(): string[];
        spread_title(id: string): string;
        rule(id: string): $yuf_sj_jammer_rule_model;
        remove_event(id: string, e?: Event): void;
        done(id: string, next?: boolean): boolean;
        add_content(): readonly $mol_view[];
        remove_content(): readonly $mol_view[];
        add_event(next?: Event): void;
        remove_all_event(e?: Event): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $mol_icon_rocket extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=rocket.view.tree.d.ts.map
declare namespace $ {

	export class $mol_icon_rocket_launch extends $mol_icon {
		path( ): string
	}
	
}

//# sourceMappingURL=launch.view.tree.d.ts.map
declare namespace $ {
    class $yuf_sj_jammer_model extends $yuf_sj_ui_device_model {
        sdr(): $yuf_sj_jammer_sdr_model;
        auto(): unknown[];
        tasks(): $yuf_sj_jammer_task_store;
        rules(access_type: 'allow' | 'deny'): $yuf_sj_jammer_rule_store;
        routes(): $yuf_sj_ui_network_route_store;
    }
}

declare namespace $ {

	type __yuf_sj_jammer_app_1 = $mol_type_enforce<
		Parameters< $yuf_sj_jammer_app['rules'] >[0]
		,
		Parameters< ReturnType< $yuf_sj_jammer_app['model'] >['rules'] >[0]
	>
	type $yuf_sj_ui_network_route_list__param_prefix_yuf_sj_jammer_app_2 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['param'] >
		,
		ReturnType< $yuf_sj_ui_network_route_list['param_prefix'] >
	>
	type $yuf_sj_ui_network_route_list__routes_yuf_sj_jammer_app_3 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['routes'] >
		,
		ReturnType< $yuf_sj_ui_network_route_list['routes'] >
	>
	type $yuf_sj_ui_network_route_list__Close_yuf_sj_jammer_app_4 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_ui_network_route_list['Close'] >
	>
	type $yuf_sj_jammer_sdr_book__param_prefix_yuf_sj_jammer_app_5 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['param'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_book['param_prefix'] >
	>
	type $yuf_sj_jammer_sdr_book__model_yuf_sj_jammer_app_6 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['sdr'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_book['model'] >
	>
	type $yuf_sj_jammer_sdr_book__Close_yuf_sj_jammer_app_7 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_jammer_sdr_book['Close'] >
	>
	type $yuf_sj_jammer_task_catalog__param_prefix_yuf_sj_jammer_app_8 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['param'] >
		,
		ReturnType< $yuf_sj_jammer_task_catalog['param_prefix'] >
	>
	type $yuf_sj_jammer_task_catalog__sdr_yuf_sj_jammer_app_9 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['sdr'] >
		,
		ReturnType< $yuf_sj_jammer_task_catalog['sdr'] >
	>
	type $yuf_sj_jammer_task_catalog__store_yuf_sj_jammer_app_10 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['tasks'] >
		,
		ReturnType< $yuf_sj_jammer_task_catalog['store'] >
	>
	type $yuf_sj_jammer_task_catalog__Close_yuf_sj_jammer_app_11 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_jammer_task_catalog['Close'] >
	>
	type $yuf_sj_jammer_rule_catalog__param_prefix_yuf_sj_jammer_app_12 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['param'] >
		,
		ReturnType< $yuf_sj_jammer_rule_catalog['param_prefix'] >
	>
	type $yuf_sj_jammer_rule_catalog__store_yuf_sj_jammer_app_13 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['rules'] >
		,
		ReturnType< $yuf_sj_jammer_rule_catalog['store'] >
	>
	type $yuf_sj_jammer_rule_catalog__Close_yuf_sj_jammer_app_14 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_jammer_rule_catalog['Close'] >
	>
	type $yuf_sj_ui_device_catalog__param_prefix_yuf_sj_jammer_app_15 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['param'] >
		,
		ReturnType< $yuf_sj_ui_device_catalog['param_prefix'] >
	>
	type $yuf_sj_ui_device_catalog__store_yuf_sj_jammer_app_16 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['devices'] >
		,
		ReturnType< $yuf_sj_ui_device_catalog['store'] >
	>
	type $yuf_sj_ui_device_catalog__Close_yuf_sj_jammer_app_17 = $mol_type_enforce<
		ReturnType< $yuf_sj_jammer_app['Spread_close'] >
		,
		ReturnType< $yuf_sj_ui_device_catalog['Close'] >
	>
	export class $yuf_sj_jammer_app extends $yuf_sj_ui_app {
		ws( ): ReturnType< ReturnType< $yuf_sj_jammer_app['model'] >['ws'] >
		sdr( ): ReturnType< ReturnType< $yuf_sj_jammer_app['model'] >['sdr'] >
		tasks( ): ReturnType< ReturnType< $yuf_sj_jammer_app['model'] >['tasks'] >
		rules( id: any): ReturnType< ReturnType< $yuf_sj_jammer_app['model'] >['rules'] >
		routes( ): ReturnType< ReturnType< $yuf_sj_jammer_app['model'] >['routes'] >
		devices( ): ReturnType< ReturnType< $yuf_sj_jammer_app['model'] >['devices'] >
		Routes( ): $yuf_sj_ui_network_route_list
		Settings( ): $yuf_sj_jammer_sdr_book
		Task( ): $yuf_sj_jammer_task_catalog
		Blacklist( ): $yuf_sj_jammer_rule_catalog
		Devices( ): $yuf_sj_ui_device_catalog
		menu_title( ): string
		Menu_logo( ): $mol_icon_rocket_launch
		model( ): $yuf_sj_jammer_model
		spreads_mid( ): ({ 
			'routes': ReturnType< $yuf_sj_jammer_app['Routes'] >,
			'settings': ReturnType< $yuf_sj_jammer_app['Settings'] >,
			'task': ReturnType< $yuf_sj_jammer_app['Task'] >,
			'blacklist': ReturnType< $yuf_sj_jammer_app['Blacklist'] >,
			'devices': ReturnType< $yuf_sj_jammer_app['Devices'] >,
		}) 
	}
	
}

//# sourceMappingURL=app.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_app extends $.$yuf_sj_jammer_app {
        version(): string;
    }
}

declare namespace $ {
    class $yuf_sj_ui_login_model_mock extends $yuf_sj_ui_login_model {
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    class $yuf_sj_ui_network_model_mock extends $yuf_sj_ui_network_model {
        protected prev: ReturnType<typeof this.defaults> | null;
        mock(next?: ReturnType<typeof this.defaults> | null): {
            network_type: "dhcp" | "static";
            ip: string;
            gateway: string;
            dns: string;
            dns2: string;
        } | null;
    }
}

declare namespace $ {
    class $yuf_sj_ui_device_reboot_model_mock extends $yuf_sj_ui_device_reboot_model {
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    class $yuf_sj_ui_device_updater_model_mock extends $yuf_sj_ui_device_updater_model {
        mock_periodically(): boolean;
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    class $yuf_sj_ui_device_store_mock extends $yuf_sj_ui_device_store {
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    class $yuf_sj_ui_device_info_model_mock extends $yuf_sj_ui_device_info_model {
        protected booted_at: number;
        mock_periodically(): boolean;
        mock(next?: ReturnType<this['defaults']>): ReturnType<this["defaults"]>;
        protected pick_version_type(type: typeof $yuf_sj_ui_device_type.Value): string;
        version_latest(key: typeof $yuf_sj_ui_device_type.Value): "1.0.1" | "0.0.5";
    }
}

declare namespace $ {
    class $yuf_sj_ui_description_model_mock extends $yuf_sj_ui_description_model {
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]> | undefined;
    }
}

declare namespace $ {
    class $yuf_sj_ui_log_model_mock extends $yuf_sj_ui_log_model {
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
    }
    class $yuf_sj_ui_log_model_mock_lines extends $yuf_sj_ui_log_model_lines {
        mock_periodically(): boolean;
        line_parameters(): {
            max_lines: number;
            max_line_length: number;
            max_level: "error" | "warn" | "info" | "debug" | "trace";
        };
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    function $yuf_sj_ui_device_mock_context(this: $): {
        $yuf_ws_socket: typeof $yuf_ws_statefull_socket_mock;
        $yuf_sj_ui_login_model: typeof $yuf_sj_ui_login_model_mock;
        $yuf_sj_ui_network_model: typeof $yuf_sj_ui_network_model_mock;
        $yuf_sj_ui_device_reboot_model: typeof $yuf_sj_ui_device_reboot_model_mock;
        $yuf_sj_ui_device_updater_model: typeof $yuf_sj_ui_device_updater_model_mock;
        $yuf_sj_ui_device_store: typeof $yuf_sj_ui_device_store_mock;
        $yuf_sj_ui_device_info_model: typeof $yuf_sj_ui_device_info_model_mock;
        $yuf_sj_ui_description_model: typeof $yuf_sj_ui_description_model_mock;
        $yuf_sj_ui_log_model: typeof $yuf_sj_ui_log_model_mock;
        $yuf_sj_ui_log_model_lines: typeof $yuf_sj_ui_log_model_mock_lines;
    };
}

declare namespace $ {
    class $yuf_sj_jammer_rule_store_mock extends $yuf_sj_jammer_rule_store {
        max_rules(): number;
        pick_ids(): ReturnType<this["defaults"]>;
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    class $yuf_sj_jammer_rule_model_mock extends $yuf_sj_jammer_rule_model {
        pick_freqs(): number[];
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    class $yuf_sj_ui_network_route_store_mock extends $yuf_sj_ui_network_route_store {
        mock(next?: ReturnType<this['defaults']>): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    class $yuf_sj_jammer_slave_store_mock extends $yuf_sj_jammer_slave_store {
        mock(next?: ReturnType<this['defaults']>): ReturnType<this["defaults"]>;
    }
}

declare namespace $ {
    class $yuf_sj_jammer_sdr_model_mock_limits extends $yuf_sj_jammer_sdr_model_limits {
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this['defaults']> | null;
    }
    class $yuf_sj_jammer_sdr_model_mock extends $yuf_sj_jammer_sdr_model {
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this['defaults']> | null;
    }
}

declare namespace $ {
    class $yuf_sj_jammer_task_model_mock extends $yuf_sj_jammer_task_model {
        pick_status(): "idle" | "scanning" | "receiving" | "jamming";
        mock_periodically(): boolean;
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]> | undefined;
    }
}

declare namespace $ {
    class $yuf_sj_jammer_task_store_mock extends $yuf_sj_jammer_task_store {
        tasks_count(): number;
        mock(next?: ReturnType<this['defaults']> | null): ReturnType<this["defaults"]>;
        draft_ids(next?: readonly string[]): string[];
    }
}

declare namespace $ {

	export class $yuf_sj_jammer_app_mocked extends $yuf_sj_jammer_app {
	}
	
}

//# sourceMappingURL=mocked.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_sj_jammer_app_mocked extends $.$yuf_sj_jammer_app_mocked {
        get $(): typeof $$;
    }
}

declare namespace $ {

	export class $yuf_sj_jammer_app_demo extends $mol_example_large {
		Jammer( ): $yuf_sj_jammer_app_mocked
		title( ): string
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $ {

	export class $yuf_drop extends $mol_drop {
		id( ): string
		param( ): string
		ids( ): readonly(string)[]
		is_before( id: any): boolean
		fix_destruct( ): boolean
	}
	
}

//# sourceMappingURL=drop.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_drop extends $.$yuf_drop {
        static dragging: Set<string>;
        adopt(transfer: DataTransfer): any;
        is_before(moved_id: string): boolean;
        destructor(): void;
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	export class $yuf_drag extends $mol_drag {
		id( ): string
		param( ): string
		args( ): Record<string, any>
		receive_outside( next?: any ): any
		Drag_image( ): any
		fix_destruct( ): boolean
	}
	
}

//# sourceMappingURL=drag.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_drag extends $.$yuf_drag {
        args(): {
            [x: string]: string;
        };
        uris(): string;
        start(e?: DragEvent): void;
        end(e?: Event): void;
        destructor(): void;
    }
}

declare namespace $ {

	type $yuf_drop__id_yuf_drag_drop_1 = $mol_type_enforce<
		ReturnType< $yuf_drag_drop['id'] >
		,
		ReturnType< $yuf_drop['id'] >
	>
	type $yuf_drop__fix_destruct_yuf_drag_drop_2 = $mol_type_enforce<
		ReturnType< $yuf_drag_drop['fix_destruct'] >
		,
		ReturnType< $yuf_drop['fix_destruct'] >
	>
	type $yuf_drop__param_yuf_drag_drop_3 = $mol_type_enforce<
		ReturnType< $yuf_drag_drop['param'] >
		,
		ReturnType< $yuf_drop['param'] >
	>
	type $yuf_drop__Sub_yuf_drag_drop_4 = $mol_type_enforce<
		ReturnType< $yuf_drag_drop['Item'] >
		,
		ReturnType< $yuf_drop['Sub'] >
	>
	type $yuf_drop__ids_yuf_drag_drop_5 = $mol_type_enforce<
		ReturnType< $yuf_drag_drop['ids'] >
		,
		ReturnType< $yuf_drop['ids'] >
	>
	type $yuf_drop__receive_yuf_drag_drop_6 = $mol_type_enforce<
		ReturnType< $yuf_drag_drop['receive'] >
		,
		ReturnType< $yuf_drop['receive'] >
	>
	export class $yuf_drag_drop extends $yuf_drag {
		fix_destruct( ): boolean
		Item( ): $mol_view
		ids( ): readonly(string)[]
		receive( next?: any ): any
		Drop( ): $yuf_drop
		Sub( ): ReturnType< $yuf_drag_drop['Drop'] >
	}
	
}

//# sourceMappingURL=drop.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_drag_drop extends $.$yuf_drag_drop {
    }
}

declare namespace $ {

	type $mol_view__sub_yuf_drop_empty_1 = $mol_type_enforce<
		ReturnType< $yuf_drop_empty['sub_sub'] >
		,
		ReturnType< $mol_view['sub'] >
	>
	export class $yuf_drop_empty extends $yuf_drop {
		sub_sub( ): readonly($mol_view_content)[]
		Sub( ): $mol_view
	}
	
}

//# sourceMappingURL=empty.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_drop_empty extends $.$yuf_drop_empty {
    }
}

declare namespace $.$$ {
}

declare namespace $ {

	type $yuf_drag_drop__fix_destruct_yuf_drop_list_1 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['fix_destruct'] >
		,
		ReturnType< $yuf_drag_drop['fix_destruct'] >
	>
	type $yuf_drag_drop__param_yuf_drop_list_2 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['param'] >
		,
		ReturnType< $yuf_drag_drop['param'] >
	>
	type $yuf_drag_drop__receive_yuf_drop_list_3 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['receive'] >
		,
		ReturnType< $yuf_drag_drop['receive'] >
	>
	type $yuf_drag_drop__receive_outside_yuf_drop_list_4 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['receive_outside'] >
		,
		ReturnType< $yuf_drag_drop['receive_outside'] >
	>
	type $yuf_drag_drop__id_yuf_drop_list_5 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['id'] >
		,
		ReturnType< $yuf_drag_drop['id'] >
	>
	type $yuf_drag_drop__ids_yuf_drop_list_6 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['ids_actual'] >
		,
		ReturnType< $yuf_drag_drop['ids'] >
	>
	type $yuf_drag_drop__Item_yuf_drop_list_7 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['Item'] >
		,
		ReturnType< $yuf_drag_drop['Item'] >
	>
	type $yuf_drop_empty__param_yuf_drop_list_8 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['param'] >
		,
		ReturnType< $yuf_drop_empty['param'] >
	>
	type $yuf_drop_empty__receive_yuf_drop_list_9 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['receive'] >
		,
		ReturnType< $yuf_drop_empty['receive'] >
	>
	type $mol_button_major__sub_yuf_drop_list_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_button_major['sub'] >
	>
	type $mol_button_major__hint_yuf_drop_list_11 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['cancel_title'] >
		,
		ReturnType< $mol_button_major['hint'] >
	>
	type $mol_button_major__click_yuf_drop_list_12 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['cancel'] >
		,
		ReturnType< $mol_button_major['click'] >
	>
	type $mol_button_major__error_yuf_drop_list_13 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['error_message'] >
		,
		ReturnType< $mol_button_major['error'] >
	>
	type $yuf_drop_list_rows__14 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['items'] >[number]
		,
		$mol_view
	>
	type $yuf_drop_list_rows__15 = $mol_type_enforce<
		ReturnType< $yuf_drop_list['last'] >[number]
		,
		$mol_view
	>
	export class $yuf_drop_list extends $mol_list {
		ids_actual( next?: readonly(string)[] ): readonly(string)[]
		ids_next( ): readonly(string)[]
		Status( ): $mol_view | null
		Cancel_icon( ): $mol_icon_close
		cancel_title( ): string
		cancel( next?: Event|null | null ): Event|null | null
		error_message( ): string
		fix_destruct( ): boolean
		param( ): string
		receive( id: any, next?: any ): any
		receive_outside( id: any, next?: any ): any
		id( id: any): string
		Item( id: any): $mol_view
		Drop( id: any): $yuf_drag_drop
		items( ): readonly($mol_view)[]
		Drop_last( ): $yuf_drop_empty
		last( ): readonly($mol_view)[]
		ids_filtered( ): ReturnType< $yuf_drop_list['ids_actual'] >
		ids_current( ): ReturnType< $yuf_drop_list['ids_next'] >
		removable( ): boolean
		dragged_id( next?: string | null ): string | null
		before_id( next?: string | null ): string | null
		item_pending( id: any): any
		status( ): any
		error( ): Error | null
		retry( next?: Event|null | null ): Event|null | null
		retry_count( next?: number ): number
		Item_status( id: any): ReturnType< $yuf_drop_list['Status'] >
		Cancel_button( ): $mol_button_major
		rows( ): readonly($mol_view)[]
	}
	
}

//# sourceMappingURL=list.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_drop_list extends $.$yuf_drop_list {
        receive(before_id: string, adopted?: Record<string, string>): string | null;
        receive_outside(dragged_id: string): string | null;
        ids_actual_grab(): readonly string[];
        ids_next(): string[];
        ids_current(): readonly string[];
        id(id: string): string;
        items(): $.$yuf_drag_drop[];
        status(): null;
        item_pending(id: string): null;
        Item_status(id: string): $mol_button_major | null;
        auto(): void;
        error(): Error | null;
        error_message(): string;
        Status(): $mol_button_major | null;
        retry(e?: Event | null): null;
        cancel(e?: Event | null): null;
    }
}

declare namespace $ {

	type $mol_number__value_yuf_drop_list_demo_1 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['item_count'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_form_field__name_yuf_drop_list_demo_2 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['item_count_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__content_yuf_drop_list_demo_3 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	type $mol_check_box__title_yuf_drop_list_demo_4 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['hide_pages_title'] >
		,
		ReturnType< $mol_check_box['title'] >
	>
	type $mol_check_box__checked_yuf_drop_list_demo_5 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['hided'] >
		,
		ReturnType< $mol_check_box['checked'] >
	>
	type $mol_check_box__title_yuf_drop_list_demo_6 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['toggling_title'] >
		,
		ReturnType< $mol_check_box['title'] >
	>
	type $mol_check_box__checked_yuf_drop_list_demo_7 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['toggling'] >
		,
		ReturnType< $mol_check_box['checked'] >
	>
	type $mol_number__value_yuf_drop_list_demo_8 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['every_count_wait'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_form_field__name_yuf_drop_list_demo_9 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['every_field_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__content_yuf_drop_list_demo_10 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	type $mol_number__value_yuf_drop_list_demo_11 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['short_wait'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_form_field__name_yuf_drop_list_demo_12 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['short_wait_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__content_yuf_drop_list_demo_13 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	type $mol_number__value_yuf_drop_list_demo_14 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['long_wait'] >
		,
		ReturnType< $mol_number['value'] >
	>
	type $mol_form_field__name_yuf_drop_list_demo_15 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['long_wait_name'] >
		,
		ReturnType< $mol_form_field['name'] >
	>
	type $mol_form_field__content_yuf_drop_list_demo_16 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_form_field['content'] >
	>
	type $mol_labeler__title_yuf_drop_list_demo_17 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['counter_title'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_drop_list_demo_18 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_labeler__title_yuf_drop_list_demo_19 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['cat_puller_title'] >
		,
		ReturnType< $mol_labeler['title'] >
	>
	type $mol_labeler__content_yuf_drop_list_demo_20 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_labeler['content'] >
	>
	type $mol_page__body_yuf_drop_list_demo_21 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_page['body'] >
	>
	type $yuf_drop_list_demo_catalog__menu_title_yuf_drop_list_demo_22 = $mol_type_enforce<
		string
		,
		ReturnType< $yuf_drop_list_demo_catalog['menu_title'] >
	>
	type $yuf_drop_list_demo_catalog__items_max_yuf_drop_list_demo_23 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo['item_count'] >
		,
		ReturnType< $yuf_drop_list_demo_catalog['items_max'] >
	>
	type $yuf_drop_list_demo_catalog__param_yuf_drop_list_demo_24 = $mol_type_enforce<
		string
		,
		ReturnType< $yuf_drop_list_demo_catalog['param'] >
	>
	type $mol_book2__pages_yuf_drop_list_demo_25 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_book2['pages'] >
	>
	export class $yuf_drop_list_demo extends $mol_example_large {
		toggling_task( ): any
		item_count_name( ): string
		item_count( next?: number ): number
		Item_count( ): $mol_number
		Item_count_field( ): $mol_form_field
		hide_pages_title( ): string
		hided( next?: boolean ): boolean
		Hide_pages( ): $mol_check_box
		toggling_title( ): string
		toggling( next?: boolean ): boolean
		Toggling_check( ): $mol_check_box
		every_field_name( ): string
		every_count_wait( next?: number ): number
		Every_count( ): $mol_number
		Every_field( ): $mol_form_field
		short_wait_name( ): string
		short_wait( next?: number ): number
		Short_wait( ): $mol_number
		Short_wait_field( ): $mol_form_field
		long_wait_name( ): string
		long_wait( next?: number ): number
		Long_wait( ): $mol_number
		Long_wait_field( ): $mol_form_field
		counter_title( ): string
		waiting( ): string
		count_msg( ): ReturnType< $yuf_drop_list_demo['waiting'] >
		Counter( ): $mol_labeler
		cat_puller_title( ): string
		Cat_puller( ): $mol_labeler
		Settings_page( ): $mol_page
		cat_title( ): ReturnType< ReturnType< $yuf_drop_list_demo['Catalog'] >['title'] >
		Catalog( ): $yuf_drop_list_demo_catalog
		pages( ): readonly($mol_view)[]
		Book( ): $mol_book2
		auto( ): readonly(any)[]
		count( next?: number ): number
		sub( ): readonly(any)[]
		tags( ): readonly(any)[]
		aspects( ): readonly(any)[]
	}
	
	type $mol_check_box__title_yuf_drop_list_demo_catalog_1 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['errors_on_title'] >
		,
		ReturnType< $mol_check_box['title'] >
	>
	type $mol_check_box__checked_yuf_drop_list_demo_catalog_2 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['errors_on'] >
		,
		ReturnType< $mol_check_box['checked'] >
	>
	type $mol_view__sub_yuf_drop_list_demo_catalog_3 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $mol_view['sub'] >
	>
	type __yuf_drop_list_demo_catalog_4 = $mol_type_enforce<
		Parameters< $yuf_drop_list_demo_catalog['item_pending'] >[0]
		,
		Parameters< ReturnType< $yuf_drop_list_demo_catalog['Menu_links'] >['item_pending'] >[0]
	>
	type __yuf_drop_list_demo_catalog_5 = $mol_type_enforce<
		Parameters< $yuf_drop_list_demo_catalog['Item_status'] >[0]
		,
		Parameters< ReturnType< $yuf_drop_list_demo_catalog['Menu_links'] >['Item_status'] >[0]
	>
	type $yuf_drop_list_demo_catalog_item__sub_yuf_drop_list_demo_catalog_6 = $mol_type_enforce<
		readonly(any)[]
		,
		ReturnType< $yuf_drop_list_demo_catalog_item['sub'] >
	>
	type $yuf_drop_list__Empty_yuf_drop_list_demo_catalog_7 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['Menu_links_empty'] >
		,
		ReturnType< $yuf_drop_list['Empty'] >
	>
	type $yuf_drop_list__param_yuf_drop_list_demo_catalog_8 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['param'] >
		,
		ReturnType< $yuf_drop_list['param'] >
	>
	type $yuf_drop_list__ids_actual_yuf_drop_list_demo_catalog_9 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['ids_actual'] >
		,
		ReturnType< $yuf_drop_list['ids_actual'] >
	>
	type $yuf_drop_list__id_yuf_drop_list_demo_catalog_10 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['id'] >
		,
		ReturnType< $yuf_drop_list['id'] >
	>
	type $yuf_drop_list__ids_filtered_yuf_drop_list_demo_catalog_11 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['spread_ids_filtered'] >
		,
		ReturnType< $yuf_drop_list['ids_filtered'] >
	>
	type $yuf_drop_list__Item_yuf_drop_list_demo_catalog_12 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['Menu_item'] >
		,
		ReturnType< $yuf_drop_list['Item'] >
	>
	type $yuf_drop_list_demo_catalog_menu_foot__13 = $mol_type_enforce<
		ReturnType< $mol_book2_catalog['menu_foot'] >[number]
		,
		$mol_view
	>
	type $yuf_drop_list_demo_catalog_menu_foot__14 = $mol_type_enforce<
		ReturnType< $yuf_drop_list_demo_catalog['status_content'] >[number]
		,
		$mol_view
	>
	export class $yuf_drop_list_demo_catalog extends $mol_book2_catalog {
		errors_on_title( ): string
		errors_on( next?: boolean ): boolean
		Errors_on( ): $mol_check_box
		status_content( ): readonly($mol_view)[]
		Foot_title( ): $mol_view
		item_pending( id: any): ReturnType< ReturnType< $yuf_drop_list_demo_catalog['Menu_links'] >['item_pending'] >
		Item_status( id: any): ReturnType< ReturnType< $yuf_drop_list_demo_catalog['Menu_links'] >['Item_status'] >
		Status( ): ReturnType< ReturnType< $yuf_drop_list_demo_catalog['Menu_links'] >['Status'] >
		ids_current( ): ReturnType< ReturnType< $yuf_drop_list_demo_catalog['Menu_links'] >['ids_current'] >
		ids_actual( next?: readonly(string)[] ): readonly(string)[]
		id( id: any): string
		item_status_content( id: any): readonly($mol_view_content)[]
		Menu_item( id: any): $yuf_drop_list_demo_catalog_item
		Menu_links( ): $yuf_drop_list
		items_max( ): number
		menu_tools( ): readonly(any)[]
		menu_foot( ): readonly($mol_view)[]
		menu_body( ): readonly($mol_view)[]
		menu_link_content( id: any): readonly($mol_view_content)[]
		spread_ids( ): ReturnType< $yuf_drop_list_demo_catalog['ids_actual'] >
		spread_title( id: any): ReturnType< $yuf_drop_list_demo_catalog['id'] >
	}
	
	export class $yuf_drop_list_demo_catalog_item extends $mol_view {
	}
	
}

//# sourceMappingURL=demo.view.tree.d.ts.map
declare namespace $.$$ {
    class $yuf_drop_list_demo extends $.$yuf_drop_list_demo {
        pages(): readonly $mol_view[];
        toggling_task(): null;
        toggling_title(): string;
        count_msg(): string;
    }
    class $yuf_drop_list_demo_catalog extends $.$yuf_drop_list_demo_catalog {
        ids_actual(next?: readonly string[]): readonly string[];
        id(id: string): string;
    }
    class $yuf_drop_list_demo_catalog_item extends $.$yuf_drop_list_demo_catalog_item {
    }
}

declare namespace $.$$ {
}

export = $;
//# sourceMappingURL=node.d.ts.map
