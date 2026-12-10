const assert = require('node:assert').strict;
const {
    applyActive,
    collectStateUsages,
    filterStateUsages,
    getProfileStateId,
    patternToRegExp,
    StateUsageCache,
} = require('../build/lib/stateUsages');

const NAMESPACE = 'scheduler.0';
const OBJECT_ID = 'system.adapter.scheduler.0';
const LINK = '#tab-instances/config/system.adapter.scheduler.0';

function folder(id, title, parent) {
    return { id, title, parent: parent || '', type: 'folder', data: {} };
}

function profile(id, title, parent, data) {
    return {
        id,
        title,
        parent: parent || '',
        type: 'profile',
        data: {
            enabled: true,
            members: [],
            type: 'temperature',
            prio: 0,
            dow: [1, 2, 3, 4, 5],
            intervalDuration: 1,
            intervals: Array(24).fill(21),
            state: true,
            ...data,
        },
    };
}

/** A folder "Heating" with the profile "Living room" (two data points, its own switch) */
function heating(data) {
    return [
        folder('f1', 'Heating'),
        profile('p1', 'Living room', 'f1', { members: ['hm-rpc.0.ABC.SET_TEMPERATURE', 'zigbee.0.x.target'], ...data }),
    ];
}

function collect(profiles, options) {
    return collectStateUsages({ profiles, namespace: NAMESPACE, lang: 'en', ...options });
}

describe('Test state usages', function () {
    describe('getProfileStateId', function () {
        it('builds the ID from the folders and the title like the adapter', function () {
            const profiles = [
                folder('f1', 'Ground floor'),
                folder('f2', 'Heat.ing', 'f1'),
                profile('p1', 'Living room*', 'f2'),
            ];
            assert.equal(
                getProfileStateId(profiles[2], profiles, NAMESPACE),
                'scheduler.0.Ground floor.Heat_ing.Living room_',
            );
            assert.equal(getProfileStateId(profile('p2', 'Top'), profiles, NAMESPACE), 'scheduler.0.Top');
        });

        it('is null if a folder is missing or the folders form a loop', function () {
            const lost = profile('p1', 'Lost', 'gone');
            assert.equal(getProfileStateId(lost, [lost], NAMESPACE), null);
            const loop = [folder('a', 'A', 'b'), folder('b', 'B', 'a'), profile('p', 'P', 'a')];
            assert.equal(getProfileStateId(loop[2], loop, NAMESPACE), null);
        });
    });

    describe('collectStateUsages', function () {
        it('lists the switch, the indicator and the data points of a profile', function () {
            assert.deepEqual(collect(heating()), [
                {
                    usage: {
                        id: 'scheduler.0.Heating.Living room',
                        access: ['read'],
                        where: ['Heating', 'Profile "Living room"', 'Activation state'],
                        objectId: OBJECT_ID,
                        link: `${LINK}/p1`,
                    },
                },
                {
                    usage: {
                        id: 'scheduler.0.Heating.Living room_active',
                        access: ['write'],
                        where: ['Heating', 'Profile "Living room"', 'State "active today"'],
                        objectId: OBJECT_ID,
                        link: `${LINK}/p1`,
                    },
                },
                {
                    usage: {
                        id: 'hm-rpc.0.ABC.SET_TEMPERATURE',
                        access: ['write'],
                        where: ['Heating', 'Profile "Living room"', 'Data point 1'],
                        objectId: OBJECT_ID,
                        link: `${LINK}/p1`,
                    },
                    switchId: 'scheduler.0.Heating.Living room',
                },
                {
                    usage: {
                        id: 'zigbee.0.x.target',
                        access: ['write'],
                        where: ['Heating', 'Profile "Living room"', 'Data point 2'],
                        objectId: OBJECT_ID,
                        link: `${LINK}/p1`,
                    },
                    switchId: 'scheduler.0.Heating.Living room',
                },
            ]);
        });

        it('takes the ID of a selected switch; the generated one also after the adapter replaced `true`', function () {
            const own = collect(heating({ state: 'scheduler.0.Heating.Living room' }));
            assert.deepEqual(own, collect(heating()));

            const usages = collect(heating({ state: '0_userdata.0.heatingOn', members: ['a.0.b'] }));
            assert.deepEqual(
                usages.map(({ usage, switchId }) => [usage.id, usage.access, switchId]),
                [
                    ['0_userdata.0.heatingOn', ['read'], undefined],
                    ['scheduler.0.Heating.Living room_active', ['write'], undefined],
                    ['a.0.b', ['write'], '0_userdata.0.heatingOn'],
                ],
            );
        });

        it('a profile without switch never runs: its data points depend on no switch (null)', function () {
            const usages = collect(heating({ state: null, members: ['a.0.b'] }));
            assert.deepEqual(
                usages.map(({ usage, switchId }) => [usage.id, switchId]),
                [
                    ['scheduler.0.Heating.Living room_active', undefined],
                    ['a.0.b', null],
                ],
            );
        });

        it('a profile in a missing folder has no generated states, but its data points', function () {
            const usages = collect([profile('p1', 'Lost', 'gone', { members: ['a.0.b'] })]);
            assert.deepEqual(
                usages.map(({ usage, switchId }) => [usage.id, usage.where, switchId]),
                [['a.0.b', ['Profile "Lost"', 'Data point 1'], null]],
            );
        });

        it('lists the states of the value list of a custom profile only', function () {
            const values = [
                { label: 'Off', value: '0' },
                { label: 'Comfort', id: '0_userdata.0.comfort' },
                { label: '', id: '0_userdata.0.eco' },
            ];
            const custom = collect([profile('p1', 'Hot water', '', { type: 'custom', members: [], values })]);
            assert.deepEqual(
                custom.filter(({ usage }) => usage.id.startsWith('0_userdata')),
                [
                    {
                        usage: {
                            id: '0_userdata.0.comfort',
                            access: ['read', 'trigger'],
                            where: ['Profile "Hot water"', 'Value list entry 2 "Comfort"'],
                            objectId: OBJECT_ID,
                            link: `${LINK}/p1`,
                        },
                        switchId: 'scheduler.0.Hot water',
                    },
                    {
                        usage: {
                            id: '0_userdata.0.eco',
                            access: ['read', 'trigger'],
                            where: ['Profile "Hot water"', 'Value list entry 3'],
                            objectId: OBJECT_ID,
                            link: `${LINK}/p1`,
                        },
                        switchId: 'scheduler.0.Hot water',
                    },
                ],
            );
            // a temperature profile ignores a value list, like the adapter
            const temperature = collect([profile('p1', 'Hot water', '', { values })]);
            assert.ok(!temperature.some(({ usage }) => usage.id.startsWith('0_userdata')));
        });

        it('lists a data point once per profile, in every profile that writes it', function () {
            const usages = collect([
                profile('p1', 'Week', '', { members: ['a.0.b', 'a.0.b', ''] }),
                profile('p2', 'Weekend', '', { members: ['a.0.b'], prio: 1 }),
            ]).filter(({ usage }) => usage.id === 'a.0.b');
            assert.deepEqual(
                usages.map(({ usage }) => usage.where),
                [
                    ['Profile "Week"', 'Data point 1'],
                    ['Profile "Weekend"', 'Data point 1'],
                ],
            );
        });

        it('lists the holiday state, not active if no profile runs on holidays', function () {
            const holiday = {
                usage: {
                    id: 'feiertage.0.heute.boolean',
                    access: ['read'],
                    where: ['All profiles', 'Holiday state'],
                    objectId: OBJECT_ID,
                    link: LINK,
                },
            };
            const without = collect(heating(), { holidayId: 'feiertage.0.heute.boolean' });
            assert.deepEqual(without[without.length - 1], { usage: { ...holiday.usage, active: false } });
            const used = collect(heating({ holiday: true }), { holidayId: 'feiertage.0.heute.boolean' });
            assert.deepEqual(used[used.length - 1], holiday);
            assert.ok(!collect(heating(), { holidayId: '' }).some(({ usage }) => usage.where[0] === 'All profiles'));
        });

        it('translates the places and falls back to English', function () {
            const de = collect(heating({ type: 'custom', values: [{ label: 'Komfort', id: 'x.0.y' }] }), {
                lang: 'de',
                holidayId: 'h.0.x',
            });
            assert.deepEqual(
                de.map(({ usage }) => usage.where),
                [
                    ['Heating', 'Profil "Living room"', 'Aktivierungszustand'],
                    ['Heating', 'Profil "Living room"', 'Zustand "heute aktiv"'],
                    ['Heating', 'Profil "Living room"', 'Datenpunkt 1'],
                    ['Heating', 'Profil "Living room"', 'Datenpunkt 2'],
                    ['Heating', 'Profil "Living room"', 'Eintrag 1 "Komfort" der Werteliste'],
                    ['Alle Profile', 'Feiertagszustand'],
                ],
            );
            const uk = collect(heating(), { lang: 'uk' });
            assert.equal(uk[2].usage.where[2], 'Точка даних 1');
            const unknown = collect(heating(), { lang: 'xx' });
            assert.deepEqual(unknown, collect(heating()));
        });

        it('encodes the profile ID in the link', function () {
            const usages = collect([profile('a/b c', 'P', '', { members: ['a.0.b'] })]);
            assert.equal(usages[0].usage.link, `${LINK}/a%2Fb%20c`);
        });

        it('copes with a broken configuration', function () {
            assert.deepEqual(collect(undefined), []);
            assert.deepEqual(collect([null, { id: 'x', type: 'profile', parent: '' }]), []);
        });
    });

    describe('filterStateUsages', function () {
        it('keeps the usages of the requested IDs', function () {
            const usages = collect(heating());
            assert.equal(filterStateUsages(usages), usages);
            assert.equal(filterStateUsages(usages, []), usages);
            const found = filterStateUsages(usages, ['zigbee.0.x.target', 'not.0.used']);
            assert.deepEqual(
                found.map(({ usage }) => usage.id),
                ['zigbee.0.x.target'],
            );
        });

        it('keeps the patterns that match a requested ID', function () {
            const usages = [
                { usage: { id: 'hm-rpc.0.*.SET_TEMPERATURE', pattern: true, where: [] } },
                { usage: { id: '/^zigbee\\.0\\..+$/', pattern: true, where: [] } },
                { usage: { id: '/[broken/', pattern: true, where: [] } },
                { usage: { id: 'hm-rpc.0.ABC.SET_TEMPERATURE', where: [] } },
            ];
            assert.deepEqual(
                filterStateUsages(usages, ['hm-rpc.0.ABC.SET_TEMPERATURE']).map(({ usage }) => usage.id),
                ['hm-rpc.0.*.SET_TEMPERATURE', 'hm-rpc.0.ABC.SET_TEMPERATURE'],
            );
            assert.deepEqual(
                filterStateUsages(usages, ['zigbee.0.x.target']).map(({ usage }) => usage.id),
                ['/^zigbee\\.0\\..+$/'],
            );
        });
    });

    describe('patternToRegExp', function () {
        it('converts wildcards and regular expressions', function () {
            assert.ok(patternToRegExp('a.0.*.STATE').test('a.0.x.y.STATE'));
            assert.ok(!patternToRegExp('a.0.*.STATE').test('ab0.x.STATE'));
            assert.ok(patternToRegExp('/^A\\.0/i').test('a.0.x'));
            assert.equal(patternToRegExp('/[broken/'), null);
        });
    });

    describe('applyActive', function () {
        it('marks the usages of switched off profiles', function () {
            const usages = [
                ...collect(heating({ members: ['a.0.b'] })),
                ...collect([profile('p2', 'Off', '', { members: ['c.0.d'] })]),
                ...collect([profile('p3', 'Never', '', { members: ['e.0.f'], state: null })]),
            ];
            const switches = { 'scheduler.0.Heating.Living room': true, 'scheduler.0.Off': false };
            assert.deepEqual(
                applyActive(usages, switches).map(usage => [usage.id, usage.active]),
                [
                    ['scheduler.0.Heating.Living room', undefined],
                    ['scheduler.0.Heating.Living room_active', undefined],
                    ['a.0.b', undefined],
                    ['scheduler.0.Off', undefined],
                    ['scheduler.0.Off_active', undefined],
                    ['c.0.d', false],
                    ['scheduler.0.Never_active', undefined],
                    ['e.0.f', false],
                ],
            );
            // the switches are not known: only the profile without switch is not active
            assert.deepEqual(
                applyActive(usages).map(usage => usage.active),
                [undefined, undefined, undefined, undefined, undefined, undefined, undefined, false],
            );
        });

        it('gives the usages without the switch ID and does not change the cached ones', function () {
            const usages = collect(heating());
            const result = applyActive(usages, {});
            assert.ok(result.every(usage => !('switchId' in usage) && !('usage' in usage)));
            assert.ok(usages.every(({ usage }) => !('active' in usage)));
        });
    });

    describe('StateUsageCache', function () {
        it('analyzes the configuration once per language and again after it changed', function () {
            const cache = new StateUsageCache();
            const profiles = heating();
            const en = cache.get({ profiles, namespace: NAMESPACE, lang: 'en' });
            assert.equal(cache.get({ profiles, namespace: NAMESPACE }), en);
            const de = cache.get({ profiles, namespace: NAMESPACE, lang: 'de' });
            assert.notEqual(de, en);
            assert.equal(cache.get({ profiles, namespace: NAMESPACE, lang: 'de' }), de);
            const changed = cache.get({ profiles: heating({ members: [] }), namespace: NAMESPACE, lang: 'en' });
            assert.notEqual(changed, en);
            assert.equal(changed.length, 2);
            const holiday = cache.get({ profiles, namespace: NAMESPACE, holidayId: 'h.0.x', lang: 'en' });
            assert.equal(holiday.length, en.length + 1);
        });
    });
});
