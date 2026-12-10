/**
 * Where the profiles use states - the answer to the message `getStateUsages`, which admin sends to every instance
 * with `common.supportedMessages.stateUsages`. admin shows it in the object browser (tab "Usage", markers in the
 * tree) and warns with it before an object is deleted.
 *
 * The profiles live in `native.profiles` of the instance object, so the list is built from the configuration the
 * instance already holds and is kept until it changes: admin asks whenever its object browser opens. Only whether a
 * profile is switched on is read at request time, see {@link applyActive}.
 */
import type { SchedulerProfile } from '../types';

// The contract of js-controller (`StateUsagesRequest`, `StateUsagesAnswer`, `StateUsage` in objects.d.ts). The
// published @iobroker/types may not have it yet, so it is repeated here.

/** read: the value is read or shown, write: it is written or controlled, trigger: its change starts something */
export type StateUsageAccess = 'read' | 'write' | 'trigger';

/** The request of admin */
export interface StateUsagesRequest {
    /** Only the usages of these IDs, including the patterns that match one of them. Without it: all usages */
    ids?: string[];
    /** Language of the texts in `StateUsage.where` */
    lang?: ioBroker.Languages;
}

/** The answer to `getStateUsages` */
export interface StateUsagesAnswer {
    version: 1;
    usages: StateUsage[];
    error?: string;
}

/** One usage of a state: one entry per ID and place */
export interface StateUsage {
    /** ID of the state or object, or a pattern if `pattern` is set */
    id: string;
    /** `*` wildcard (like subscribeForeignStates) or a regular expression as `/.../flags` */
    pattern?: boolean;
    access?: StateUsageAccess[];
    /** The place, coarse to fine, in the requested language, e.g. `['Heating', 'Profile "Living room"', 'Data point 2']` */
    where: string[];
    /** The object that holds the usage: the instance object, the profiles are in its `native` */
    objectId?: string;
    /** Starting with `#`: a route inside admin; otherwise a URL */
    link?: string;
    /** false if the usage is not active now (the profile is switched off) */
    active?: boolean;
    /** Only seen at runtime */
    runtime?: boolean;
}

/** A usage before the switches of the profiles are known */
export interface ProfileStateUsage {
    usage: StateUsage;
    /**
     * The usage is active only while the profile runs: the ID of its switch, or null if it has none and never runs.
     * Missing: the usage does not depend on a switch.
     */
    switchId?: string | null;
}

/** Characters that may not be part of the generated state IDs; they become `_`, like dots in a title */
const FORBIDDEN_CHARS = /[^._\-/ :!#$%&()+=@^{}|~\p{Ll}\p{Lu}\p{Nd}]+/gu;

/**
 * The ID that the adapter builds from the titles of the folders and of the profile, e.g.
 * `scheduler.0.Heating.Living room`: the switch of the profile if `data.state` is `true`, and with `_active` the
 * indicator that the profile runs today. Must give the same ID as `getStateId()` in src-admin/src/App.tsx.
 *
 * @param profile the profile
 * @param profiles all profiles and folders
 * @param namespace the namespace of the instance, e.g. `scheduler.0`
 * @returns the ID, or null if a parent folder does not exist
 */
export function getProfileStateId(
    profile: SchedulerProfile,
    profiles: SchedulerProfile[],
    namespace: string,
): string | null {
    const parts: string[] = [];
    const seen = new Set<string>();
    let item: SchedulerProfile | undefined = profile;
    while (item) {
        parts.unshift(
            String(item.title ?? '')
                .replace(FORBIDDEN_CHARS, '_')
                .replace(/\./g, '_'),
        );
        const parent: string = item.parent;
        if (!parent) {
            return `${namespace}.${parts.join('.')}`;
        }
        if (seen.has(item.id)) {
            // the folders form a loop
            return null;
        }
        seen.add(item.id);
        item = profiles.find(entry => entry.id === parent);
    }
    return null;
}

/**
 * The titles of the folders above a profile, from the top
 *
 * @param profile the profile
 * @param profiles all profiles and folders
 */
function getFolderTitles(profile: SchedulerProfile, profiles: SchedulerProfile[]): string[] {
    const titles: string[] = [];
    const seen = new Set<string>([profile.id]);
    let parentId = profile.parent;
    while (parentId && !seen.has(parentId)) {
        seen.add(parentId);
        const folder = profiles.find(entry => entry.id === parentId);
        if (!folder) {
            break;
        }
        titles.unshift(folder.title);
        parentId = folder.parent;
    }
    return titles;
}

const WORDS: Record<string, ioBroker.Translated> = {
    'Profile "%s"': {
        en: 'Profile "%s"',
        de: 'Profil "%s"',
        ru: 'Профиль "%s"',
        pt: 'Perfil "%s"',
        nl: 'Profiel "%s"',
        fr: 'Profil "%s"',
        it: 'Profilo "%s"',
        es: 'Perfil "%s"',
        pl: 'Profil "%s"',
        uk: 'Профіль "%s"',
        'zh-cn': '配置文件 "%s"',
    },
    'Data point %s': {
        en: 'Data point %s',
        de: 'Datenpunkt %s',
        ru: 'Точка данных %s',
        pt: 'Ponto de dados %s',
        nl: 'Datapunt %s',
        fr: 'Point de données %s',
        it: 'Punto dati %s',
        es: 'Punto de datos %s',
        pl: 'Punkt danych %s',
        uk: 'Точка даних %s',
        'zh-cn': '数据点 %s',
    },
    'Activation state': {
        en: 'Activation state',
        de: 'Aktivierungszustand',
        ru: 'Состояние для активации',
        pt: 'Estado de ativação',
        nl: 'Activeringsstatus',
        fr: "État d'activation",
        it: 'Stato di attivazione',
        es: 'Estado de activación',
        pl: 'Stan aktywacji',
        uk: 'Стан активації',
        'zh-cn': '激活状态',
    },
    'State "active today"': {
        en: 'State "active today"',
        de: 'Zustand "heute aktiv"',
        ru: 'Состояние "активен сегодня"',
        pt: 'Estado "ativo hoje"',
        nl: 'Status "vandaag actief"',
        fr: 'État "actif aujourd\'hui"',
        it: 'Stato "attivo oggi"',
        es: 'Estado "activo hoy"',
        pl: 'Stan "aktywny dziś"',
        uk: 'Стан "активний сьогодні"',
        'zh-cn': '状态 "今天启用"',
    },
    'Value list entry %s': {
        en: 'Value list entry %s',
        de: 'Eintrag %s der Werteliste',
        ru: 'Элемент списка значений %s',
        pt: 'Entrada %s da lista de valores',
        nl: 'Item %s van de waardenlijst',
        fr: 'Entrée %s de la liste de valeurs',
        it: "Voce %s dell'elenco dei valori",
        es: 'Entrada %s de la lista de valores',
        pl: 'Pozycja %s listy wartości',
        uk: 'Елемент списку значень %s',
        'zh-cn': '值列表条目 %s',
    },
    'All profiles': {
        en: 'All profiles',
        de: 'Alle Profile',
        ru: 'Все профили',
        pt: 'Todos os perfis',
        nl: 'Alle profielen',
        fr: 'Tous les profils',
        it: 'Tutti i profili',
        es: 'Todos los perfiles',
        pl: 'Wszystkie profile',
        uk: 'Усі профілі',
        'zh-cn': '所有配置文件',
    },
    'Holiday state': {
        en: 'Holiday state',
        de: 'Feiertagszustand',
        ru: 'Состояние праздника',
        pt: 'Estado de feriado',
        nl: 'Feestdagstatus',
        fr: 'État jour férié',
        it: 'Stato festività',
        es: 'Estado de festivo',
        pl: 'Stan święta',
        uk: 'Стан свята',
        'zh-cn': '节假日状态',
    },
};

/**
 * Translates one of the fixed words; English if the language is unknown
 *
 * @param word the key in WORDS
 * @param lang the language
 * @param arg replaces `%s`
 */
function translate(word: keyof typeof WORDS, lang: ioBroker.Languages | undefined, arg?: string): string {
    const text = WORDS[word][lang || 'en'] || WORDS[word].en;
    return arg === undefined ? text : text.replace('%s', arg);
}

/** What `collectStateUsages` needs */
export interface CollectOptions {
    /** `native.profiles` of the instance: profiles and folders */
    profiles: SchedulerProfile[];
    /** `native.holidayId`: the state that is true on holidays */
    holidayId?: string;
    /** The namespace of the instance, e.g. `scheduler.0` */
    namespace: string;
    lang?: ioBroker.Languages;
}

/**
 * Lists every state the profiles use, in the language of the request:
 * - the data points of a profile (`data.members`): write
 * - the activation state (`data.state`, `true` = the generated `<namespace>.<folders>.<title>`): read at the start of
 *   every interval
 * - the generated indicator `<namespace>.<folders>.<title>_active`: write
 * - the states of the value list of a custom profile (`data.values[].id`): read, and their change is written at once
 *   (trigger)
 * - the holiday state of the instance (`native.holidayId`): read; not active if no profile runs on holidays
 *
 * The data points and the value list depend on the switch of the profile (`switchId`), see {@link applyActive}.
 * Every link opens the settings of the instance, those of a profile with the profile selected.
 *
 * @param options the configuration and the language
 */
export function collectStateUsages(options: CollectOptions): ProfileStateUsage[] {
    const { namespace, lang } = options;
    const profiles = Array.isArray(options.profiles) ? options.profiles.filter(Boolean) : [];
    const objectId = `system.adapter.${namespace}`;
    const link = `#tab-instances/config/${objectId}`;
    const result: ProfileStateUsage[] = [];

    for (const profile of profiles) {
        if (profile.type !== 'profile' || !profile.data) {
            continue;
        }
        const data = profile.data;
        const stateId = getProfileStateId(profile, profiles, namespace);
        const where = [...getFolderTitles(profile, profiles), translate('Profile "%s"', lang, profile.title)];
        const profileLink = `${link}/${encodeURIComponent(profile.id)}`;
        const add = (id: string, access: StateUsageAccess[], place: string, switchId?: string | null): void => {
            const usage: StateUsage = { id, access, where: [...where, place], objectId, link: profileLink };
            result.push(switchId === undefined ? { usage } : { usage, switchId });
        };

        // like main(): `true` is the generated ID, a text the ID of another state, everything else: no switch, and
        // the profile never runs
        let switchId: string | null = null;
        if (data.state === true) {
            switchId = stateId;
        } else if (typeof data.state === 'string' && data.state) {
            switchId = data.state;
        }
        if (switchId) {
            add(switchId, ['read'], translate('Activation state', lang));
        }
        if (stateId) {
            add(`${stateId}_active`, ['write'], translate('State "active today"', lang));
        }

        const members = Array.isArray(data.members) ? data.members : [];
        const seen = new Set<string>();
        members.forEach((member, i) => {
            if (typeof member === 'string' && member && !seen.has(member)) {
                seen.add(member);
                add(member, ['write'], translate('Data point %s', lang, String(i + 1)), switchId);
            }
        });

        // like main(): only a custom profile uses its value list
        if (data.type === 'custom' && Array.isArray(data.values)) {
            data.values.forEach((entry, i) => {
                if (entry && typeof entry.id === 'string' && entry.id) {
                    const label = typeof entry.label === 'string' ? entry.label.trim() : '';
                    const name = label ? `${i + 1} "${label}"` : String(i + 1);
                    add(entry.id, ['read', 'trigger'], translate('Value list entry %s', lang, name), switchId);
                }
            });
        }
    }

    if (typeof options.holidayId === 'string' && options.holidayId) {
        const usage: StateUsage = {
            id: options.holidayId,
            access: ['read'],
            where: [translate('All profiles', lang), translate('Holiday state', lang)],
            objectId,
            link,
        };
        if (!profiles.some(profile => profile.type === 'profile' && profile.data?.holiday)) {
            usage.active = false;
        }
        result.push({ usage });
    }
    return result;
}

/**
 * Converts a pattern (`*` or `/regex/flags`) into a regular expression; null if it is broken.
 *
 * @param pattern the pattern
 */
export function patternToRegExp(pattern: string): RegExp | null {
    try {
        const m = pattern.match(/^\/(.+)\/([a-z]*)$/);
        if (m) {
            return new RegExp(m[1], m[2].replace(/[gy]/g, ''));
        }
        return new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`);
    } catch {
        return null;
    }
}

/**
 * Keeps only the usages of the requested IDs, including the patterns that match one of them
 *
 * @param usages the usages
 * @param ids the requested IDs; empty or missing: all
 */
export function filterStateUsages<T extends ProfileStateUsage>(usages: T[], ids?: string[]): T[] {
    if (!ids?.length) {
        return usages;
    }
    const wanted = new Set(ids);
    const regExps = new Map<string, RegExp | null>();
    return usages.filter(({ usage }) => {
        if (!usage.pattern) {
            return wanted.has(usage.id);
        }
        let re = regExps.get(usage.id);
        if (re === undefined) {
            re = patternToRegExp(usage.id);
            regExps.set(usage.id, re);
        }
        return !!re && ids.some(id => re.test(id));
    });
}

/**
 * The usages as admin gets them: a usage that depends on the switch of its profile is not active while the switch is
 * not true - the profile does not run then.
 *
 * @param usages the usages
 * @param switches the current values of the switches; missing: unknown, `active` is left out
 */
export function applyActive(usages: ProfileStateUsage[], switches?: Record<string, ioBroker.StateValue>): StateUsage[] {
    return usages.map(({ usage, switchId }) => {
        if (switchId === undefined || (switchId && !switches)) {
            return usage;
        }
        if (switchId && switches?.[switchId]) {
            return usage;
        }
        return { ...usage, active: false };
    });
}

/** The usages of each language, built once from the configuration and rebuilt only when it changes */
export class StateUsageCache {
    private profiles: SchedulerProfile[] | null = null;
    private holidayId: string | undefined;
    private namespace = '';
    private readonly byLang = new Map<string, ProfileStateUsage[]>();

    /**
     * The usages of the configuration in a language; analyzes the configuration only if it changed
     *
     * @param options the configuration and the language
     */
    get(options: CollectOptions): ProfileStateUsage[] {
        if (
            this.profiles !== options.profiles ||
            this.holidayId !== options.holidayId ||
            this.namespace !== options.namespace
        ) {
            this.profiles = options.profiles;
            this.holidayId = options.holidayId;
            this.namespace = options.namespace;
            this.byLang.clear();
        }
        const lang = options.lang || 'en';
        let usages = this.byLang.get(lang);
        if (!usages) {
            usages = collectStateUsages({ ...options, lang });
            this.byLang.set(lang, usages);
        }
        return usages;
    }
}
