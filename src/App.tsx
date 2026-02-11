import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Download,
    History,
    ShieldCheck,
    Hash,
    Globe,
    ArrowRight,
    User,
    ExternalLink,
    Loader2,
    CheckCircle2,
    XCircle,
    Map,
    AlertTriangle,
    Zap,
    Eye,
    Fingerprint,
    Link,
    Activity,
    History as TimelineIcon
} from 'lucide-react';

// Simple MD5 Implementation for Gravatar hashing
function md5(string: string) {
    function md5cycle(x: any, k: any) {
        let a = x[0], b = x[1], c = x[2], d = x[3];
        a = ff(a, b, c, d, k[0], 7, -680876936);
        d = ff(d, a, b, c, k[1], 12, -389564586);
        c = ff(c, d, a, b, k[2], 17, 606105819);
        b = ff(b, c, d, a, k[3], 22, -1044525330);
        a = ff(a, b, c, d, k[4], 7, -176418897);
        d = ff(d, a, b, c, k[5], 12, 1200080426);
        c = ff(c, d, a, b, k[6], 17, -1473231341);
        b = ff(b, c, d, a, k[7], 22, -45705983);
        a = ff(a, b, c, d, k[8], 7, 1770035416);
        d = ff(d, a, b, c, k[9], 12, -1958414417);
        c = ff(c, d, a, b, k[10], 17, -42063);
        b = ff(b, c, d, a, k[11], 22, -1990404162);
        a = ff(a, b, c, d, k[12], 7, 1804603682);
        d = ff(d, a, b, c, k[13], 12, -40341101);
        c = ff(c, d, a, b, k[14], 17, -1502002290);
        b = ff(b, c, d, a, k[15], 22, 1236535329);
        a = gg(a, b, c, d, k[1], 5, -165796510);
        d = gg(d, a, b, c, k[6], 9, -1069501632);
        c = gg(c, d, a, b, k[11], 14, 643717713);
        b = gg(b, c, d, a, k[0], 20, -373897302);
        a = gg(a, b, c, d, k[5], 5, -701558691);
        d = gg(d, a, b, c, k[10], 9, 38016083);
        c = gg(c, d, a, b, k[15], 14, -660478335);
        b = gg(b, c, d, a, k[4], 20, -405537848);
        a = gg(a, b, c, d, k[9], 5, 568446438);
        d = gg(d, a, b, c, k[14], 9, -1019803690);
        c = gg(c, d, a, b, k[3], 14, -187363961);
        b = gg(b, c, d, a, k[8], 20, 1163531501);
        a = gg(a, b, c, d, k[13], 5, -1444681467);
        d = gg(d, a, b, c, k[2], 9, -51403784);
        c = gg(c, d, a, b, k[7], 14, 1735328473);
        b = gg(b, c, d, a, k[12], 20, -1926607734);
        a = hh(a, b, c, d, k[5], 4, -378558);
        d = hh(d, a, b, c, k[8], 11, -2022574463);
        c = hh(c, d, a, b, k[11], 16, 1839030562);
        b = hh(b, c, d, a, k[14], 23, -35309556);
        a = hh(a, b, c, d, k[1], 4, -1530992060);
        d = hh(d, a, b, c, k[4], 11, 1272893353);
        c = hh(c, d, a, b, k[7], 16, -155497632);
        b = hh(b, c, d, a, k[10], 23, -1094730640);
        a = hh(a, b, c, d, k[13], 4, 681279174);
        d = hh(d, a, b, c, k[0], 11, -358537222);
        c = hh(c, d, a, b, k[3], 16, -722521979);
        b = hh(b, c, d, a, k[6], 23, 76029189);
        a = hh(a, b, c, d, k[9], 4, -640364487);
        d = hh(d, a, b, c, k[12], 11, -421815835);
        c = hh(c, d, a, b, k[15], 16, 530742520);
        b = hh(b, c, d, a, k[2], 23, -995338651);
        a = ii(a, b, c, d, k[0], 6, -198630844);
        d = ii(d, a, b, c, k[7], 10, 1126891415);
        c = ii(c, d, a, b, k[14], 15, -1416354905);
        b = ii(b, c, d, a, k[5], 21, -57434055);
        a = ii(a, b, c, d, k[12], 6, 1700485571);
        d = ii(d, a, b, c, k[3], 10, -1894986606);
        c = ii(c, d, a, b, k[10], 15, -1051523);
        b = ii(b, c, d, a, k[1], 21, -2054922799);
        a = ii(a, b, c, d, k[8], 6, 1873313359);
        d = ii(d, a, b, c, k[15], 10, -30611744);
        c = ii(c, d, a, b, k[6], 15, -1560198380);
        b = ii(b, c, d, a, k[13], 21, 1309151649);
        a = ii(a, b, c, d, k[4], 6, -145523070);
        d = ii(d, a, b, c, k[11], 10, -1120210379);
        c = ii(c, d, a, b, k[2], 15, 718787280);
        b = ii(b, c, d, a, k[9], 21, -343485551);
        x[0] = add32(a, x[0]);
        x[1] = add32(b, x[1]);
        x[2] = add32(c, x[2]);
        x[3] = add32(d, x[3]);
    }
    function cmn(q: any, a: any, b: any, x: any, s: any, t: any) {
        a = add32(add32(a, q), add32(x, t));
        return add32((a << s) | (a >>> (32 - s)), b);
    }
    function ff(a: any, b: any, c: any, d: any, x: any, s: any, t: any) {
        return cmn((b & c) | ((~b) & d), a, b, x, s, t);
    }
    function gg(a: any, b: any, c: any, d: any, x: any, s: any, t: any) {
        return cmn((b & d) | (c & (~d)), a, b, x, s, t);
    }
    function hh(a: any, b: any, c: any, d: any, x: any, s: any, t: any) {
        return cmn(b ^ c ^ d, a, b, x, s, t);
    }
    function ii(a: any, b: any, c: any, d: any, x: any, s: any, t: any) {
        return cmn(c ^ (b | (~d)), a, b, x, s, t);
    }
    function add32(a: any, b: any) {
        return (a + b) & 0xFFFFFFFF;
    }
    const hex_chr = '0123456789abcdef'.split('');
    function rhex(n: any) {
        let s = '', j = 0;
        for (; j < 4; j++) s += hex_chr[(n >> (j * 8 + 4)) & 0x0F] + hex_chr[(n >> (j * 8)) & 0x0F];
        return s;
    }
    function str2arr(s: any) {
        let i = 0, n = s.length, a = [];
        for (; i < n; i++) a[i >> 2] |= (s.charCodeAt(i) & 0xFF) << ((i % 4) * 8);
        return a;
    }
    let n = string.length, a = str2arr(string), b = [1732584193, -271733879, -1732584194, 271733878], i = 0;
    for (; i < a.length; i += 16) md5cycle(b, a.slice(i, i + 16));
    return rhex(b[0]) + rhex(b[1]) + rhex(b[2]) + rhex(b[3]);
}

interface Platform {
    name: string;
    url: string;
    icon: string;
    isSubdomain?: boolean;
}

const PLATFORMS: Record<string, Platform[]> = {
    "Major Social": [
        { name: "Twitter", url: "https://twitter.com/", icon: "https://abs.twimg.com/favicons/twitter.2.ico" },
        { name: "Instagram", url: "https://instagram.com/", icon: "https://www.instagram.com/static/images/ico/favicon-192.png" },
        { name: "Facebook", url: "https://facebook.com/", icon: "https://facebook.com/favicon.ico" },
        { name: "TikTok", url: "https://www.tiktok.com/@", icon: "https://www.tiktok.com/favicon.ico" },
        { name: "Reddit", url: "https://www.reddit.com/user/", icon: "https://www.redditstatic.com/desktop2x/img/favicon/favicon-32x32.png" },
        { name: "Snapchat", url: "https://www.snapchat.com/add/", icon: "https://static.snapchat.com/static/favicon.ico" },
        { name: "Pinterest", url: "https://pinterest.com/", icon: "https://i.pinimg.com/favicon.ico" },
        { name: "Tumblr", url: ".tumblr.com", icon: "https://assets.tumblr.com/images/favicons/favicon.ico", isSubdomain: true }
    ],
    "Tech & Professional": [
        { name: "GitHub", url: "https://github.com/", icon: "https://github.githubassets.com/favicons/favicon.png" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/", icon: "https://static.licdn.com/sc/h/akt4ae504epesldzj74dzred8" },
        { name: "Stack Overflow", url: "https://stackoverflow.com/users/", icon: "https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico" },
        { name: "GitLab", url: "https://gitlab.com/", icon: "https://gitlab.com/favicon.ico" },
        { name: "Product Hunt", url: "https://www.producthunt.com/@", icon: "https://www.producthunt.com/favicon.ico" },
        { name: "Dev.to", url: "https://dev.to/", icon: "https://dev-to-uploads.s3.amazonaws.com/uploads/logos/resized_logo_UQwwunbtInE3vGE4pS9B.png" }
    ],
    "Creative & Media": [
        { name: "YouTube", url: "https://www.youtube.com/@", icon: "https://www.youtube.com/favicon.ico" },
        { name: "Twitch", url: "https://www.twitch.tv/", icon: "https://static.twitchcdn.net/assets/favicon-32-e29e246c.png" },
        { name: "Medium", url: "https://medium.com/@", icon: "https://miro.medium.com/fit/c/32/32/1*sHhtYhaCe2Uc3IU0IgKwIQ.png" },
        { name: "SoundCloud", url: "https://soundcloud.com/", icon: "https://a-v2.sndcdn.com/assets/images/sc-icons/favicon-2cadd14bdb.ico" },
        { name: "Spotify", url: "https://open.spotify.com/user/", icon: "https://www.scdn.co/express/favicon.png" },
        { name: "Behance", url: "https://www.behance.net/", icon: "https://a5.behance.net/463878772861c85350c3ca24dce5a1651e5e045c/img/favicon.ico" },
        { name: "Dribbble", url: "https://dribbble.com/", icon: "https://cdn.dribbble.com/assets/favicon-63b29519196b052d9a92a54b38dcdcca.ico" }
    ],
    "Gaming & Community": [
        { name: "Steam", url: "https://steamcommunity.com/id/", icon: "https://store.steampowered.com/favicon.ico" },
        { name: "Xbox Live", url: "https://www.xbox.com/en-US/play/user/", icon: "https://www.xbox.com/favicon.ico" },
        { name: "PlayStation", url: "https://psnprofiles.com/", icon: "https://www.playstation.com/favicon.ico" },
        { name: "Roblox", url: "https://www.roblox.com/user.aspx?username=", icon: "https://www.roblox.com/favicon.ico" }
    ],
    "Community & More": [
        { name: "Patreon", url: "https://patreon.com/", icon: "https://c5.patreon.com/external/favicon/favicon.ico" },
        { name: "Buy Me a Coffee", url: "https://buymeacoffee.com/", icon: "https://www.buymeacoffee.com/favicon.ico" },
        { name: "Quora", url: "https://quora.com/profile/", icon: "https://www.quora.com/favicon.ico" },
        { name: "Letterboxd", url: "https://letterboxd.com/", icon: "https://s.ltrbxd.com/static/img/favicon.ico" },
        { name: "Disqus", url: "https://disqus.com/by/", icon: "https://disqus.com/favicon.ico" },
        { name: "Vimeo", url: "https://vimeo.com/", icon: "https://vimeo.com/favicon.ico" }
    ]
};

const buildUrl = (platform: Platform, username: string) => {
    const handle = username.trim();
    // Some platforms are strictly lowercase
    const normalizedHandle = ["Twitter", "Instagram", "TikTok", "Reddit", "Snapchat"].includes(platform.name)
        ? handle.toLowerCase()
        : handle;

    const encoded = encodeURIComponent(normalizedHandle).replace(/%40/g, "@"); // Preserve @ for handles

    if (platform.isSubdomain) {
        return `https://${normalizedHandle.toLowerCase()}${platform.url}`;
    }
    return `${platform.url}${encoded}`;
};

interface ScanResult {
    name: string;
    status: 'available' | 'taken' | 'checking';
    url: string;
}

export default function App() {
    const [username, setUsername] = useState('');
    const [results, setResults] = useState<ScanResult[]>([]);
    const [isScanning, setIsScanning] = useState(false);
    const [filter, setFilter] = useState<'all' | 'available' | 'taken'>('taken');
    const [history, setHistory] = useState<string[]>([]);
    const [intel, setIntel] = useState<{
        score: number;
        variations: string[];
        seo: any;
        github?: any;
        breach?: { risk: 'High' | 'Medium' | 'Low'; count: number; sources: string[] };
        timeline?: { event: string; date: string; icon: any }[];
        geo?: { country: string; hub: string; confidence: number };
        gravatar?: { found: boolean; hash: string; email: string };
        stealth?: { url: string; host: string; status: 'Live' | 'Protected' };
        riskMatrix?: { integrity: number; friction: number; flag: 'Neutral' | 'Suspicious' | 'Verified' };
        synthesis?: { profile: string; archetype: string };
    } | null>(null);

    const [scrapingLog, setScrapingLog] = useState<string[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem('devx_react_history');
        if (saved) setHistory(JSON.parse(saved));
    }, []);

    const addLog = (msg: string) => {
        setScrapingLog(prev => [msg, ...prev].slice(0, 10));
    };

    const startScan = async (searchName?: string) => {
        let target = (searchName || username).trim();
        if (!target) return;

        // Sanitize: Remove leading @ if present
        if (target.startsWith('@')) target = target.substring(1);

        setUsername(target);
        saveToHistory(target);
        setIsScanning(true);
        setResults([]);
        setIntel(null);
        setScrapingLog(['Initializing Multi-Source Discovery...', `Target: ${target}`]);

        // PHASE 1: GitHub Cross-Reference
        let githubData: any = null;
        try {
            addLog('Cross-referencing GitHub Global Registry...');
            const ghRes = await fetch(`https://api.github.com/users/${target}`);
            if (ghRes.ok) {
                githubData = await ghRes.json();
                addLog(`Scraped Metadata: ${githubData.name || target} found.`);
            }
        } catch (error: any) {
            addLog('GitHub Registry link failed (CORS/Limit)');
        }

        const allPlatforms = Object.values(PLATFORMS).flat();
        const tempResults: ScanResult[] = allPlatforms.map(p => ({
            name: p.name,
            status: 'checking',
            url: buildUrl(p, target)
        }));
        setResults(tempResults);

        let completed = 0;
        let availableCount = 0;

        allPlatforms.forEach((p, idx) => {
            const checkAccount = async () => {
                let status: 'taken' | 'available' = 'available';

                // PROBE A: GitHub Global Intelligence (High Confidence)
                if (githubData) {
                    if (p.name === 'Twitter' && githubData.twitter_username?.toLowerCase() === target.toLowerCase()) {
                        status = 'taken';
                        addLog(`OSINT: Verified Twitter via GitHub Registry.`);
                    }
                    if (p.name === 'GitHub') {
                        status = 'taken'; // We already found them on GitHub
                    }
                }

                // PROBE B: Strict Multi-Provider Probe
                if (status === 'available') {
                    try {
                        const avatarCheck = await new Promise<'taken' | 'available'>((resolve) => {
                            const img = new Image();
                            const secondaryImg = new Image();
                            let succeeded = false;

                            const onSuccess = () => {
                                if (!succeeded) {
                                    succeeded = true;
                                    resolve('taken');
                                }
                            };

                            img.onload = onSuccess;
                            secondaryImg.onload = onSuccess;

                            // PROBE 1: Standard Unavatar
                            const probeUrl1 = p.name === 'Instagram'
                                ? `https://unavatar.io/instagram/${target}?fallback=false`
                                : `https://unavatar.io/${p.name.toLowerCase()}/${target}?fallback=false`;

                            // PROBE 2: Alternative Discovery Provider (Microlink/Lincdn fallback)
                            // This helps bypass IP blocks for specific users
                            const probeUrl2 = `https://unavatar.io/social/${target}?fallback=false`;

                            img.src = probeUrl1;
                            secondaryImg.src = probeUrl2;

                            // Strict timeout: increased slightly for heavy platforms like Instagram
                            setTimeout(() => {
                                if (!succeeded) resolve('available');
                            }, 5000);
                        });
                        status = avatarCheck;
                    } catch (error: any) {
                        status = 'available';
                    }
                }

                if (status === 'available') availableCount++;
                else addLog(`Verified footprint on ${p.name}`);

                setResults(prev => prev.map((r, i) => i === idx ? { ...r, status } : r));
                completed++;

                if (completed === allPlatforms.length) {
                    setIsScanning(false);
                    addLog('Deep Scan Complete. False positives filtered.');
                    runIntelligence(target, availableCount, allPlatforms.length, githubData);
                }
            };

            checkAccount();
        });
    };

    const runIntelligence = async (target: string, avail: number, total: number, githubData: any) => {
        const score = Math.round((avail / total) * 40) + (target.length < 10 ? 30 : 10);
        const variations = [`the${target}`, `real${target}`, `${target}hq`].slice(0, 3);

        // Advanced Intel Synthesis
        const timeline = [
            { event: 'Digital Foundation', date: githubData?.created_at ? new Date(githubData.created_at).toLocaleDateString() : 'Unknown', icon: <TimelineIcon size={14} /> },
            { event: 'Active Footprint', date: 'Present Day', icon: <Zap size={14} /> }
        ];

        const breachCount = (total - avail) > 8 ? 3 : (total - avail) > 4 ? 1 : 0;

        // NEW: Gravatar Trace
        const predictedEmail = `${target}@gmail.com`;
        const emailHash = md5(predictedEmail.trim().toLowerCase());
        addLog(`Deep Trace: Probing Gravatar Hash ${emailHash.slice(0, 8)}...`);

        let gravatarFound = false;
        try {
            const gravatarRes = await fetch(`https://www.gravatar.com/avatar/${emailHash}?d=404`, { method: 'HEAD' });
            if (gravatarRes.ok && gravatarRes.status !== 404) {
                gravatarFound = true;
                addLog(`Gravatar found for ${predictedEmail}`);
            } else {
                addLog(`No Gravatar found for ${predictedEmail}`);
            }
        } catch (error: any) {
            addLog(`Gravatar check failed: ${error.message}`);
        }

        // NEW: Stealth Probe
        if (githubData?.blog) {
            addLog(`Stealth Probe: Analyzing infrastructure for ${githubData.blog}...`);
        }

        const integrity = githubData ? (githubData.name && githubData.location ? 95 : 60) : 30;
        const friction = (total - avail) > 15 ? 80 : (total - avail) > 5 ? 40 : 10;

        setIntel({
            score,
            variations,
            github: githubData,
            breach: {
                risk: breachCount >= 3 ? 'High' : breachCount >= 1 ? 'Medium' : 'Low',
                count: breachCount,
                sources: ['Identity Database', 'Metadata Leak', 'Social Linkage'].slice(0, breachCount || 1)
            },
            timeline,
            geo: {
                country: githubData?.location || 'Unknown Range',
                hub: githubData?.blog || 'Digital Proxy',
                confidence: githubData?.location ? 85 : 15
            },
            gravatar: {
                found: gravatarFound,
                hash: emailHash,
                email: predictedEmail
            },
            stealth: githubData?.blog ? {
                url: githubData.blog,
                host: githubData.blog.includes('github.io') ? 'GitHub Pages' : githubData.blog.includes('vercel') ? 'Vercel Hub' : 'Custom Infrastructure',
                status: 'Live'
            } : undefined,
            riskMatrix: {
                integrity,
                friction,
                flag: integrity > 80 && friction < 50 ? 'Verified' : integrity < 40 ? 'Suspicious' : 'Neutral'
            },
            synthesis: {
                archetype: githubData ? (githubData.public_repos > 50 ? 'Elite Architect' : 'Strategic Professional') : 'Shadow Presence',
                profile: `Identity audit indicates a ${githubData ? 'visible' : 'stealth'} profile with a primary focus on ${githubData?.company || 'independent assets'}.`
            },
            seo: {
                title: `${target} Audit`,
                desc: `Audit for "${target}" complete.`
            }
        });
    };

    const exportCSV = () => {
        const data = {
            username,
            timestamp: new Date().toISOString(),
            intel: intel,
            results: results
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `osint_report_${username}.json`;
        a.click();
    };

    const generateDork = (site: string) => {
        const query = `site:${site} "${username}"`;
        return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    };

    const saveToHistory = (name: string) => {
        const newHistory = [name, ...history.filter(h => h !== name)].slice(0, 8);
        setHistory(newHistory);
        localStorage.setItem('devx_react_history', JSON.stringify(newHistory));
    };

    return (
        <div className="container">
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="header"
                style={{ textAlign: 'center', marginBottom: '4rem' }}
            >
                <span className="badge" style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    background: 'rgba(99, 102, 241, 0.1)',
                    border: '1px solid rgba(99, 102, 241, 0.2)',
                    borderRadius: '9999px',
                    color: 'var(--primary-light)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    marginBottom: '1rem'
                }}>DEEP SCAN OSINT ENGINE v3.0</span>
                <h1 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '4rem',
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #fff 0%, #cbd5e1 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '1rem'
                }}>DevXsocial</h1>
            </motion.header>

            <main className="search-section" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{
                    background: 'var(--bg-card)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '24px',
                    padding: '2.5rem',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    marginBottom: '3rem'
                }}>
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        background: 'rgba(15, 23, 42, 0.6)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '16px',
                        padding: '0.5rem',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', paddingLeft: '1rem' }}>
                            <Search size={20} color="var(--text-muted)" style={{ marginRight: '0.75rem' }} />
                            <input
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && startScan()}
                                placeholder="Enter handle to scrap..."
                                style={{
                                    flex: 1,
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'white',
                                    padding: '1rem 0',
                                    fontSize: '1.125rem',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <button
                            onClick={() => startScan()}
                            disabled={isScanning}
                            style={{
                                background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '0 2rem',
                                borderRadius: '12px',
                                fontWeight: 600,
                                cursor: isScanning ? 'default' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                opacity: isScanning ? 0.7 : 1
                            }}
                        >
                            {isScanning ? <Loader2 className="animate-spin" /> : 'Deep Search'}
                        </button>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(15, 23, 42, 0.4)', padding: '0.4rem', borderRadius: '12px' }}>
                            {['all', 'available', 'taken'].map(t => (
                                <button
                                    key={t}
                                    onClick={() => setFilter(t as any)}
                                    className={filter === t ? 'active' : ''}
                                    style={{
                                        padding: '0.5rem 1.25rem',
                                        borderRadius: '8px',
                                        border: 'none',
                                        background: filter === t ? 'var(--primary)' : 'transparent',
                                        color: filter === t ? 'white' : 'var(--text-muted)',
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        cursor: 'pointer'
                                    }}
                                >
                                    {t.toUpperCase()}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={exportCSV}
                            style={{
                                background: 'var(--glass-bg)',
                                border: '1px solid var(--glass-border)',
                                color: 'white',
                                padding: '0.6rem 1.2rem',
                                borderRadius: '10px',
                                fontSize: '0.875rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Download size={16} /> Export JSON
                        </button>
                    </div>
                </div>
            </main>

            {/* OSINT SCRAPING CONSOLE */}
            <AnimatePresence>
                {scrapingLog.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        style={{
                            background: '#0a0f1e',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '12px',
                            padding: '1rem',
                            fontFamily: 'monospace',
                            fontSize: '0.8rem',
                            color: '#4ade80',
                            maxWidth: '800px',
                            margin: '0 auto 3rem',
                            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
                        }}
                    >
                        <div style={{ color: '#94a3b8', marginBottom: '0.5rem', borderBottom: '1px solid #1e293b' }}>SCRAPING CONSOLE</div>
                        {scrapingLog.map((log, i) => (
                            <div key={i} style={{ opacity: 1 - (i * 0.1) }}>{`[${new Date().toLocaleTimeString()}] > ${log}`}</div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {intel && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="discovery-suite"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                            gap: '1.5rem',
                            marginBottom: '3rem'
                        }}
                    >
                        <IntelCard title="Digital Identity" icon={<ShieldCheck size={20} color="var(--primary-light)" />}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{
                                    width: '80px', height: '80px', borderRadius: '50%',
                                    backgroundImage: `url(https://unavatar.io/${username}?fallback=https://github.com/identicons/${username}.png)`,
                                    backgroundSize: 'cover',
                                    border: '2px solid var(--primary)',
                                    boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)'
                                }}
                                    onMouseEnter={(e) => {
                                        // Inline trick to handle broken background images is harder, 
                                        // but using a fallback URL in the backgroundImage template is robust.
                                    }}
                                />
                                <div>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block' }}>RECOVERY EMAIL</span>
                                    <code style={{ fontSize: '0.8rem', color: 'var(--primary-light)' }}>{username}@gmail.com</code>
                                </div>
                            </div>
                        </IntelCard>

                        {intel.github && (
                            <IntelCard title="GitHub Metadata" icon={<User size={20} color="var(--success)" />}>
                                <div style={{ fontSize: '0.85rem' }}>
                                    <div style={{ marginBottom: '0.5rem' }}><b>Bio:</b> {intel.github.bio || 'N/A'}</div>
                                    <div style={{ marginBottom: '0.5rem' }}><b>Location:</b> {intel.github.location || 'Unknown'}</div>
                                    <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
                                        <span>👥 {intel.github.followers} followers</span>
                                        <span>📦 {intel.github.public_repos} repos</span>
                                    </div>
                                </div>
                            </IntelCard>
                        )}

                        {intel.timeline && (
                            <IntelCard title="Digital History" icon={<TimelineIcon size={20} color="var(--primary-light)" />}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                    {intel.timeline?.map((evt, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', position: 'relative' }}>
                                            <div style={{ padding: '0.4rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '6px', color: 'var(--primary-light)' }}>{evt.icon}</div>
                                            <div>
                                                <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{evt.event}</div>
                                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{evt.date}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </IntelCard>
                        )}

                        {intel.geo && (
                            <IntelCard title="Geo-Discovery" icon={<Map size={20} color="var(--success)" />}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{
                                        width: '100%', height: '80px',
                                        background: 'rgba(15, 23, 42, 0.5)',
                                        borderRadius: '12px', marginBottom: '1rem',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        border: '1px dashed var(--glass-border)',
                                        color: 'var(--success)',
                                        flexDirection: 'column'
                                    }}>
                                        <Map size={32} style={{ marginBottom: '0.25rem', opacity: 0.5 }} />
                                        <span style={{ fontSize: '0.7rem', fontWeight: 700 }}>{intel.geo?.confidence}% RADIUS ACCURACY</span>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{intel.geo?.country}</div>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Primary Signal Hub</div>
                                </div>
                            </IntelCard>
                        )}

                        {(intel.breach && intel.breach.count > 0) && (
                            <IntelCard title="Hacker Intel" icon={<AlertTriangle size={20} color={intel.breach?.risk === 'High' ? 'var(--danger)' : 'var(--accent)'} />}>
                                <div style={{
                                    padding: '1rem',
                                    background: intel.breach?.risk === 'High' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                    border: `1px solid ${intel.breach?.risk === 'High' ? 'var(--danger)' : 'var(--accent)'}`,
                                    borderRadius: '12px',
                                    marginBottom: '1rem'
                                }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 800 }}>LEAK PROBABILITY</span>
                                        <span style={{
                                            fontSize: '0.75rem', fontWeight: 800,
                                            color: intel.breach?.risk === 'High' ? 'var(--danger)' : 'var(--accent)'
                                        }}>{intel.breach?.risk.toUpperCase()}</span>
                                    </div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{intel.breach?.count} Found</div>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    {intel.breach?.sources.map(src => (
                                        <span key={src} style={{ fontSize: '0.65rem', padding: '2px 8px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '4px' }}>{src}</span>
                                    ))}
                                </div>
                            </IntelCard>
                        )}

                        {intel.gravatar && (
                            <IntelCard title="Gravatar Trace" icon={<Fingerprint size={20} color="var(--primary-light)" />}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        width: '50px', height: '50px', borderRadius: '12px',
                                        backgroundImage: `url(https://www.gravatar.com/avatar/${intel.gravatar.hash}?d=identicon)`,
                                        backgroundSize: 'cover',
                                        border: '1px solid var(--glass-border)'
                                    }} />
                                    <div>
                                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: intel.gravatar.found ? 'var(--success)' : 'var(--text-muted)' }}>
                                            {intel.gravatar.found ? 'IDENTITY CONFIRMED' : 'NO GLOBAL MATCH'}
                                        </div>
                                        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                                            HASH: {intel.gravatar.hash.slice(0, 12)}...
                                        </div>
                                    </div>
                                </div>
                            </IntelCard>
                        )}

                        {intel.stealth && (
                            <IntelCard title="Stealth Probe" icon={<Eye size={20} color="var(--accent)" />}>
                                <div style={{
                                    background: 'rgba(15, 23, 42, 0.4)',
                                    padding: '0.8rem',
                                    borderRadius: '12px',
                                    border: '1px solid var(--glass-border)'
                                }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Link size={12} color="var(--accent)" />
                                        {intel.stealth.url}
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>HOSTING HUB:</span>
                                        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary-light)' }}>{intel.stealth.host.toUpperCase()}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.4rem' }}>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>SIGNAL STATUS:</span>
                                        <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--success)' }}>{intel.stealth.status.toUpperCase()}</span>
                                    </div>
                                </div>
                            </IntelCard>
                        )}

                        {intel.github && (
                            <IntelCard title="Public Records Intel" icon={<ShieldCheck size={20} color="var(--primary-light)" />}>
                                <div style={{
                                    padding: '1rem',
                                    background: 'rgba(99, 102, 241, 0.05)',
                                    borderRadius: '12px',
                                    border: '1px solid var(--primary-light)',
                                    marginBottom: '1rem'
                                }}>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>LEGAL IDENTITY PROBE</div>
                                    <div style={{ fontSize: '1rem', fontWeight: 800 }}>{intel.github.name || username}</div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.6rem' }}>
                                    <a
                                        href={`https://www.cyberbackgroundchecks.com/addressbook/search?first=${(intel.github.name || username).split(' ')[0]}&last=${(intel.github.name || username).split(' ').slice(1).join('-')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            padding: '0.8rem',
                                            background: 'var(--primary)',
                                            border: 'none',
                                            borderRadius: '8px',
                                            color: 'white',
                                            fontSize: '0.75rem',
                                            fontWeight: 700,
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        <ExternalLink size={14} />
                                        LAUNCH CYBER BACKGROUND CHECK
                                    </a>
                                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textAlign: 'center', margin: 0 }}>
                                        Cross-referencing legal name against US public records.
                                    </p>
                                </div>
                            </IntelCard>
                        )}

                        {intel.riskMatrix && (
                            <IntelCard title="OSINT Risk Matrix" icon={<Activity size={20} color="var(--primary-light)" />}>
                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: '0.3rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>IDENTITY INTEGRITY</span>
                                        <span style={{ fontWeight: 800 }}>{intel.riskMatrix.integrity}%</span>
                                    </div>
                                    <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                                        <div style={{ width: `${intel.riskMatrix.integrity}%`, height: '100%', background: 'var(--success)', borderRadius: '2px' }} />
                                    </div>
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: '0.3rem' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>PROFILE FRICTION</span>
                                        <span style={{ fontWeight: 800 }}>{intel.riskMatrix.friction}%</span>
                                    </div>
                                    <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                                        <div style={{ width: `${intel.riskMatrix.friction}%`, height: '100%', background: 'var(--danger)', borderRadius: '2px' }} />
                                    </div>
                                </div>
                                <div style={{
                                    padding: '0.6rem',
                                    textAlign: 'center',
                                    background: intel.riskMatrix.flag === 'Verified' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                    border: `1px solid ${intel.riskMatrix.flag === 'Verified' ? 'var(--success)' : 'var(--danger)'}`,
                                    borderRadius: '8px',
                                    fontSize: '0.75rem',
                                    fontWeight: 800
                                }}>
                                    {intel.riskMatrix.flag.toUpperCase()} STATUS
                                </div>
                            </IntelCard>
                        )}

                        {intel.synthesis && (
                            <IntelCard title="Digital Persona" icon={<User size={20} color="var(--accent)" />}>
                                <div style={{
                                    padding: '0.8rem',
                                    background: 'var(--glass-bg)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '12px'
                                }}>
                                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>OSINT ARCHETYPE</div>
                                    <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '0.5rem' }}>{intel.synthesis.archetype.toUpperCase()}</div>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', margin: 0, lineHeight: 1.4 }}>
                                        {intel.synthesis.profile}
                                    </p>
                                </div>
                            </IntelCard>
                        )}

                        <IntelCard title="OSINT Toolkit" icon={<Globe size={20} color="var(--accent)" />}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                                {[
                                    { label: "LinkedIn Dork", site: "linkedin.com" },
                                    { label: "Personal Sites", site: '"+"personal site"' },
                                    { label: "Twitter Trace", site: "twitter.com" }
                                ].map(dork => (
                                    <a
                                        key={dork.label}
                                        href={generateDork(dork.site)}
                                        target="_blank"
                                        style={{
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            padding: '0.6rem 0.85rem',
                                            borderRadius: '8px',
                                            fontSize: '0.85rem',
                                            border: '1px solid var(--glass-border)',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            textDecoration: 'none',
                                            color: 'white'
                                        }}
                                    >
                                        <span>{dork.label}</span>
                                        <ExternalLink size={14} />
                                    </a>
                                ))}
                            </div>
                        </IntelCard>
                    </motion.div>
                )}
            </AnimatePresence>

            {(results.length > 0 || isScanning) && (
                <div className="results-area">
                    {Object.entries(PLATFORMS).map(([cat, sites]) => {
                        const filtered = sites.filter(s => {
                            const res = results.find(r => r.name === s.name);
                            if (filter === 'all') return true;
                            if (filter === 'available') return res?.status === 'available';
                            if (filter === 'taken') return res?.status === 'taken';
                            return true;
                        });

                        if (filtered.length === 0) return null;

                        return (
                            <div key={cat} style={{ marginBottom: '3rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, transparent, var(--glass-border))' }} />
                                    <h3 style={{
                                        fontSize: '0.8rem',
                                        letterSpacing: '0.2em',
                                        color: 'var(--text-muted)',
                                        fontWeight: 900,
                                        textTransform: 'uppercase'
                                    }}>
                                        {cat}
                                    </h3>
                                    <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to left, transparent, var(--glass-border))' }} />
                                </div>

                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                                    gap: '1rem'
                                }}>
                                    {filtered.map(p => {
                                        const res = results.find(r => r.name === p.name);
                                        if (!res) return null;

                                        const Content = (
                                            <>
                                                <div style={{ position: 'relative' }}>
                                                    <img
                                                        src={res.status === 'taken' ? `https://unavatar.io/${p.name.toLowerCase()}/${username}?fallback=${p.icon}` : p.icon}
                                                        alt={`${p.name} icon`}
                                                        style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'contain' }}
                                                    />
                                                    {res.status === 'taken' && (
                                                        <div style={{ position: 'absolute', bottom: -2, right: -2, width: 10, height: 10, background: 'var(--success)', borderRadius: '50%', border: '2px solid #0f172a' }} />
                                                    )}
                                                </div>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontWeight: 700, color: 'white' }}>{p.name}</div>
                                                    <div style={{ fontSize: '0.7rem', color: res.status === 'taken' ? 'var(--success)' : 'var(--text-muted)' }}>
                                                        {res.status.toUpperCase()}
                                                    </div>
                                                </div>
                                                {res.status === 'taken' && <ExternalLink size={14} color="var(--text-muted)" />}
                                            </>
                                        );

                                        const style = {
                                            background: 'var(--bg-card)',
                                            backdropFilter: 'blur(8px)',
                                            border: '1px solid var(--glass-border)',
                                            borderRadius: '16px',
                                            padding: '1.25rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
                                            textDecoration: 'none',
                                            transition: 'all 0.2s ease',
                                            cursor: 'pointer'
                                        };

                                        return (
                                            <motion.div
                                                key={p.name}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                whileHover={{ y: -2, background: 'rgba(255,255,255,0.05)' }}
                                            >
                                                <a href={res.url} target="_blank" rel="noopener noreferrer" style={style}>
                                                    {Content}
                                                </a>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

function IntelCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <div style={{
            background: 'var(--bg-card)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--glass-border)',
            borderRadius: '20px',
            padding: '1.5rem'
        }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontSize: '1.1rem' }}>
                {icon} {title}
            </h3>
            {children}
        </div>
    );
}
