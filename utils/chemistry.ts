// Map Noble Gas cores to their full configuration
const CORE_CONFIGS: Record<string, string> = {
    '[He]': '1s2',
    '[Ne]': '1s2 2s2 2p6',
    '[Ar]': '1s2 2s2 2p6 3s2 3p6',
    '[Kr]': '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6',
    '[Xe]': '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6',
    '[Rn]': '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6'
};

export interface OrbitalData {
    n: number;      // Principal quantum number (1, 2, 3...)
    type: string;   // 's', 'p', 'd', 'f'
    electrons: number; // Number of electrons in this subshell
}

export const parseElectronConfiguration = (configStr: string): OrbitalData[] => {
    let fullConfig = configStr;

    // Expand cores
    Object.keys(CORE_CONFIGS).forEach(core => {
        if (fullConfig.includes(core)) {
            fullConfig = fullConfig.replace(core, CORE_CONFIGS[core]);
        }
    });

    // Split by spaces to get parts like "1s2", "2s2", "2p6"
    const parts = fullConfig.trim().split(/\s+/);
    
    const orbitals: OrbitalData[] = [];

    parts.forEach(part => {
        // Regex to match "1s2" -> n=1, type=s, electrons=2
        const match = part.match(/^(\d+)([spdf])(\d+)$/);
        if (match) {
            orbitals.push({
                n: parseInt(match[1]),
                type: match[2],
                electrons: parseInt(match[3])
            });
        }
    });

    return orbitals;
};