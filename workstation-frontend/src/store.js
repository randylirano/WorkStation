import { v4 as uuidv4 } from 'uuid';

// All demo data lives in the browser's localStorage under one key, so nothing
// needs a server or an account.
const STORAGE_KEY = 'workstation-demo:v1';

export const COMPONENT_TYPES = {
    POST_IT: 'post-it',
    CHECKLIST: 'checklist',
    IMAGE: 'image',
};

const DEFAULTS = {
    [COMPONENT_TYPES.POST_IT]: {
        title: 'Post-It',
        width: 240,
        height: 200,
        data: { text: '' },
    },
    [COMPONENT_TYPES.CHECKLIST]: {
        title: 'Checklist',
        width: 280,
        height: 260,
        data: { items: [] },
    },
    [COMPONENT_TYPES.IMAGE]: {
        title: 'Image',
        width: 300,
        height: 260,
        data: { url: '' },
    },
};

function readAll() {
    try {
        const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
        return Array.isArray(parsed?.workstations) ? parsed.workstations : [];
    } catch {
        return [];
    }
}

function writeAll(workstations) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ workstations }));
}

export function listWorkstations() {
    return readAll().sort((a, b) => b.updatedAt - a.updatedAt);
}

export function getWorkstation(id) {
    return readAll().find((ws) => ws.id === id) || null;
}

export function createWorkstation() {
    const all = readAll();
    const now = Date.now();
    const workstation = {
        id: uuidv4(),
        name: `Workstation ${all.length + 1}`,
        background: '',
        components: [],
        createdAt: now,
        updatedAt: now,
    };
    writeAll([...all, workstation]);
    return workstation;
}

export function saveWorkstation(workstation) {
    const all = readAll();
    const index = all.findIndex((ws) => ws.id === workstation.id);
    if (index === -1) {
        all.push(workstation);
    } else {
        all[index] = workstation;
    }
    writeAll(all);
}

export function deleteWorkstation(id) {
    writeAll(readAll().filter((ws) => ws.id !== id));
}

// A new component, cascaded a little from the last one so they don't stack
// exactly on top of each other.
export function newComponent(type, index = 0, z = 0) {
    const defaults = DEFAULTS[type];
    const offset = (index % 8) * 30;
    return {
        id: uuidv4(),
        type,
        title: defaults.title,
        x: 200 + offset,
        y: 100 + offset,
        width: defaults.width,
        height: defaults.height,
        collapsed: false,
        z,
        data: { ...defaults.data },
    };
}
